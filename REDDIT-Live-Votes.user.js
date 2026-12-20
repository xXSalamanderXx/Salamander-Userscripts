// ==UserScript==
// @name         REDDIT-Live-Votes
// @namespace    https://github.com/xXSalamanderXx/Salamander-Userscripts
// @version      1.0.0
// @description  Keeps the vote counts of posts up to date while you scroll the feed, instead of leaving them frozen until you reload the page.
// @updateURL    https://raw.githubusercontent.com/xXSalamanderXx/Salamander-Userscripts/main/REDDIT-Live-Votes.user.js
// @downloadURL  https://raw.githubusercontent.com/xXSalamanderXx/Salamander-Userscripts/main/REDDIT-Live-Votes.user.js
// @author       xXSalamanderXx
// @match        *://www.reddit.com/*
// @match        *://sh.reddit.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=reddit.com
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function () {
    'use strict';

    // Posts on screen (and just above or below it) get their score fetched
    // from Reddit's API again once it is older than REFRESH_SECONDS, in
    // batches of up to 100 posts per request. Nothing is fetched while the
    // tab is in the background.

    const REFRESH_SECONDS = 15;     // how old a shown score may get
    const MIN_REQUEST_GAP = 3000;   // never ask more often than this
    const MAX_BACKOFF = 2 * 60 * 1000;
    const AFTER_VOTE_DELAY = 2000;  // re-check a post this long after you vote on it
    const LOOKAHEAD = '400px 0px';  // also refresh posts about to scroll into view

    const fetchFn = window.fetch.bind(window);

    // ---------- Reading and writing a post's score ----------

    function postId(post) {
        const id = post.getAttribute('id') || '';
        if (/^t3_[a-z0-9]+$/i.test(id)) return id;
        const m = (post.getAttribute('permalink') || '').match(/\/comments\/([a-z0-9]+)/i);
        return m ? 't3_' + m[1] : null;
    }

    function voteButtons(post) {
        let up = null;
        let down = null;
        for (const root of [post.shadowRoot, post]) {
            if (!root) continue;
            up = up || root.querySelector('button[upvote]');
            down = down || root.querySelector('button[downvote]');
        }
        return { up, down };
    }

    // The smallest element that holds both vote buttons (and the score).
    function voteBox(post) {
        const { up, down } = voteButtons(post);
        if (up && down) {
            let box = up.parentElement;
            while (box && !box.contains(down)) box = box.parentElement;
            if (box) return box;
        }
        for (const root of [post.shadowRoot, post]) {
            const box = root && root.querySelector(
                '[data-post-click-location="vote"], [data-testid="vote-arrows"], shreddit-post-vote-button'
            );
            if (box) return box;
        }
        return null;
    }

    function formatScore(n) {
        const abs = Math.abs(n);
        const trim = s => s.replace(/\.0$/, '');
        if (abs < 1000) return String(n);
        if (abs < 100000) return trim((n / 1000).toFixed(1)) + 'K';
        if (abs < 1000000) return Math.round(n / 1000) + 'K';
        return trim((n / 1000000).toFixed(1)) + 'M';
    }

    function setScore(post, score) {
        const box = voteBox(post);
        if (!box) return;
        const numbers = box.querySelectorAll('faceplate-number');
        if (numbers.length) {
            numbers.forEach(n => {
                if (n.getAttribute('number') !== String(score)) {
                    n.setAttribute('number', String(score));
                }
            });
            return;
        }
        // No number element: replace a text node that looks like a score.
        const walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            if (/^\s*(-?[\d.,]+\s*[KkMm]?|Vote)\s*$/.test(node.nodeValue)) {
                const text = formatScore(score);
                if (node.nodeValue.trim() !== text) node.nodeValue = text;
                return;
            }
        }
    }

    // ---------- Which posts need a refresh ----------

    const visible = new Set();
    const watched = new WeakSet();
    const refreshedAt = new WeakMap(); // post -> time its score was last current

    const io = new IntersectionObserver(entries => {
        for (const e of entries) {
            if (e.isIntersecting) visible.add(e.target);
            else visible.delete(e.target);
        }
        schedule(0);
    }, { rootMargin: LOOKAHEAD });

    function watchPosts() {
        for (const post of document.querySelectorAll('shreddit-post')) {
            if (watched.has(post)) continue;
            watched.add(post);
            // A post that just arrived came with a current score.
            refreshedAt.set(post, Date.now());
            io.observe(post);
        }
        for (const post of visible) {
            if (!post.isConnected) visible.delete(post);
        }
    }

    function duePosts() {
        const cutoff = Date.now() - REFRESH_SECONDS * 1000;
        const due = [];
        for (const post of visible) {
            if (post.isConnected && (refreshedAt.get(post) || 0) <= cutoff && postId(post)) {
                due.push(post);
            }
        }
        return due;
    }

    // ---------- Fetching ----------

    let busy = false;
    let lastRequest = 0;
    let gap = MIN_REQUEST_GAP;
    let timer = 0;

    function schedule(delay) {
        clearTimeout(timer);
        timer = setTimeout(tick, Math.max(delay, 0));
    }

    async function tick() {
        if (busy) return;
        if (document.hidden) return; // resumes on visibilitychange

        const wait = lastRequest + gap - Date.now();
        if (wait > 0) {
            schedule(wait);
            return;
        }

        const due = duePosts();
        if (!due.length) {
            schedule(1000);
            return;
        }

        const batch = due.slice(0, 100);
        const ids = [...new Set(batch.map(postId))];
        busy = true;
        lastRequest = Date.now();
        try {
            const res = await fetchFn('/api/info.json?raw_json=1&id=' + ids.join(','), {
                credentials: 'include',
                cache: 'no-store',
            });
            if (!res.ok) throw new Error('HTTP ' + res.status);
            const json = await res.json();
            const info = new Map();
            for (const child of (json && json.data && json.data.children) || []) {
                if (child && child.data && child.data.name) info.set(child.data.name, child.data);
            }
            const now = Date.now();
            for (const post of batch) {
                refreshedAt.set(post, now);
                const data = info.get(postId(post));
                if (data && !data.hide_score && typeof data.score === 'number') {
                    setScore(post, data.score);
                }
            }
            gap = MIN_REQUEST_GAP;
        } catch {
            // Rate limited or offline: slow down, and try these posts again later.
            gap = Math.min(gap * 2, MAX_BACKOFF);
        } finally {
            busy = false;
            schedule(0);
        }
    }

    // ---------- Events ----------

    // Your own vote makes the page redraw its old score plus your vote:
    // fetch the real one shortly after.
    document.addEventListener('click', e => {
        const path = e.composedPath();
        if (!path.some(n => n.nodeType === 1 && n.matches('button[upvote], button[downvote]'))) return;
        const post = path.find(n => n.nodeType === 1 && n.localName === 'shreddit-post');
        if (!post) return;
        setTimeout(() => {
            refreshedAt.set(post, 0);
            schedule(0);
        }, AFTER_VOTE_DELAY);
    }, true);

    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) schedule(0);
    });

    let watchTimer = 0;
    new MutationObserver(() => {
        if (!watchTimer) {
            watchTimer = setTimeout(() => {
                watchTimer = 0;
                watchPosts();
            }, 250);
        }
    }).observe(document.documentElement, { childList: true, subtree: true });

    watchPosts();
    schedule(0);
})();
