// ==UserScript==
// @name         REDDIT-Persistent-Votes
// @namespace    https://github.com/xXSalamanderXx/Salamander-Userscripts
// @version      1.0.0
// @description  Keeps your upvotes and downvotes showing when you open a post you voted on from the feed (or go back to the feed), instead of the post looking like you never voted.
// @updateURL    https://raw.githubusercontent.com/xXSalamanderXx/Salamander-Userscripts/main/REDDIT-Persistent-Votes.user.js
// @downloadURL  https://raw.githubusercontent.com/xXSalamanderXx/Salamander-Userscripts/main/REDDIT-Persistent-Votes.user.js
// @author       xXSalamanderXx
// @match        *://www.reddit.com/*
// @match        *://sh.reddit.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=reddit.com
// @grant        none
// @run-at       document-start
// ==/UserScript==

(function () {
    'use strict';

    // How it works: every vote you cast on a post is remembered for a few
    // days. When a post shows up whose vote buttons disagree with what you
    // voted (or, on a post's own page, with what Reddit's API says you
    // voted), the matching vote button is clicked for you. Reddit's vote API
    // sets a direction rather than toggling it, so repeating a vote you
    // already cast changes nothing on the server: it only brings the page
    // back in step, and later clicks on the buttons keep working normally.

    const STORE_KEY = 'salamander-persistent-votes';
    const MAX_AGE = 3 * 24 * 60 * 60 * 1000;   // forget votes after 3 days
    const MAX_ENTRIES = 3000;
    const TRUST_LOCAL_FOR = 2 * 60 * 1000;     // a fresh local vote beats the API's answer
    const MAX_FIX_ATTEMPTS = 3;
    const MAX_RENDER_WAITS = 20;               // ~10 s for the buttons to render
    const SETTLE_DELAY = 1000;                 // let a new post hydrate before clicking

    const VOTE_BUTTON = 'button[upvote], button[downvote]';
    const DIRS = { UP: 1, DOWN: -1, NONE: 0 };

    const nativeFetch = window.fetch;

    // ---------- Remembered votes ----------

    let votes = loadVotes();

    function loadVotes() {
        try {
            const parsed = JSON.parse(localStorage.getItem(STORE_KEY));
            return parsed && typeof parsed === 'object' ? parsed : {};
        } catch {
            return {};
        }
    }

    function saveVotes() {
        const now = Date.now();
        const kept = Object.entries(votes)
            .filter(([, v]) => v && now - v.t < MAX_AGE)
            .sort((a, b) => b[1].t - a[1].t)
            .slice(0, MAX_ENTRIES);
        votes = Object.fromEntries(kept);
        try {
            localStorage.setItem(STORE_KEY, JSON.stringify(votes));
        } catch { /* storage full or blocked */ }
    }

    function getVote(id) {
        const v = votes[id];
        return v && Date.now() - v.t < MAX_AGE ? v : null;
    }

    function recordVote(id, dir) {
        votes = loadVotes(); // pick up votes saved by other tabs
        votes[id] = { d: dir, t: Date.now() };
        saveVotes();
    }

    window.addEventListener('storage', e => {
        if (e.key === STORE_KEY) votes = loadVotes();
    });

    // ---------- Reading a post ----------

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

    // 1 upvoted, -1 downvoted, 0 not voted, null unknown (not rendered yet).
    function shownDir(post) {
        const { up, down } = voteButtons(post);
        if (up && down && up.hasAttribute('aria-pressed') && down.hasAttribute('aria-pressed')) {
            if (up.getAttribute('aria-pressed') === 'true') return 1;
            if (down.getAttribute('aria-pressed') === 'true') return -1;
            return 0;
        }
        const voteType = post.getAttribute('vote-type');
        if (voteType !== null) {
            return voteType === 'upvote' ? 1 : voteType === 'downvote' ? -1 : 0;
        }
        return null;
    }

    function isOwnPage(id) {
        const m = location.pathname.match(/\/comments\/([a-z0-9]+)/i);
        return !!m && 't3_' + m[1].toLowerCase() === id.toLowerCase();
    }

    // ---------- Showing the right score ----------

    function formatScore(n) {
        const abs = Math.abs(n);
        const trim = s => s.replace(/\.0$/, '');
        if (abs < 1000) return String(n);
        if (abs < 100000) return trim((n / 1000).toFixed(1)) + 'K';
        if (abs < 1000000) return Math.round(n / 1000) + 'K';
        return trim((n / 1000000).toFixed(1)) + 'M';
    }

    // The smallest element that holds both vote buttons (and the score).
    function voteBox(post) {
        const { up, down } = voteButtons(post);
        if (!up || !down) return null;
        let box = up.parentElement;
        while (box && !box.contains(down)) box = box.parentElement;
        return box;
    }

    function setScore(post, score) {
        if (typeof score !== 'number') return;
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

    // ---------- Recording your votes ----------

    // Clicks on a post's vote buttons (mouse or keyboard).
    document.addEventListener('click', e => {
        if (!e.isTrusted) return; // our own corrective clicks
        const path = e.composedPath();
        const btn = path.find(n => n.nodeType === 1 && n.matches(VOTE_BUTTON));
        if (!btn) return;
        const post = path.find(n => n.nodeType === 1 && n.localName === 'shreddit-post');
        if (!post) return;
        const id = postId(post);
        if (!id) return;

        const before = shownDir(post);
        const target = btn.hasAttribute('upvote') ? 1 : -1;
        recordVote(id, before === target ? 0 : target);

        // Prefer what the page shows once it has reacted to the click.
        setTimeout(() => {
            const after = shownDir(post);
            if (after !== null && before !== null && after !== before) recordVote(id, after);
        }, 600);
    }, true);

    // Vote requests sent by the page, as a second source.
    if (typeof nativeFetch === 'function') {
        window.fetch = function (input, init) {
            try {
                const body = init && init.body;
                if (typeof body === 'string' && /vote/i.test(body)) {
                    const id = body.match(/"(?:postId|thingId|id)"\s*:\s*"(t3_[a-z0-9]+)"/i);
                    const state = body.match(/"voteState"\s*:\s*"(UP|DOWN|NONE)"/i);
                    if (id && state) recordVote(id[1], DIRS[state[1].toUpperCase()]);
                }
            } catch { /* never get in the page's way */ }
            return nativeFetch.apply(this, arguments);
        };
    }

    // ---------- Asking Reddit ----------

    let loggedIn = null;

    function isLoggedIn() {
        if (!loggedIn) {
            loggedIn = nativeFetch('/api/me.json', { credentials: 'include', cache: 'no-store' })
                .then(r => (r.ok ? r.json() : null))
                .then(j => !!(j && j.data && j.data.name))
                .catch(() => false);
        }
        return loggedIn;
    }

    async function fetchInfo(ids) {
        const res = await nativeFetch(
            '/api/info.json?raw_json=1&id=' + ids.join(','),
            { credentials: 'include', cache: 'no-store' }
        );
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const json = await res.json();
        const map = new Map();
        for (const child of (json && json.data && json.data.children) || []) {
            if (child && child.data && child.data.name) map.set(child.data.name, child.data);
        }
        return map;
    }

    // ---------- Fixing posts ----------

    let tracked = new WeakMap(); // post element -> { id, seen, attempts, waits, clicked }
    const pending = new Set();
    let flushTimer = 0;

    function desiredDir(id, data, signedIn) {
        const local = getVote(id);
        if (local && Date.now() - local.t < TRUST_LOCAL_FOR) return local.d;
        if (signedIn && data) return data.likes === true ? 1 : data.likes === false ? -1 : 0;
        return local ? local.d : null;
    }

    function queue(post) {
        pending.add(post);
        if (!flushTimer) flushTimer = setTimeout(flush, 300);
    }

    async function flush() {
        flushTimer = 0;
        const posts = [...pending].filter(p => p.isConnected && tracked.has(p));
        pending.clear();
        for (let i = 0; i < posts.length; i += 100) {
            const batch = posts.slice(i, i + 100);
            const ids = [...new Set(batch.map(p => tracked.get(p).id))];
            let info = new Map();
            let signedIn = false;
            try {
                [signedIn, info] = await Promise.all([isLoggedIn(), fetchInfo(ids)]);
            } catch { /* fall back to remembered votes */ }
            for (const post of batch) {
                const s = tracked.get(post);
                if (s) fix(post, s, info.get(s.id), signedIn);
            }
        }
    }

    function fix(post, s, data, signedIn) {
        if (!post.isConnected || tracked.get(post) !== s) return;
        if (data && data.archived) return; // voting is closed

        const want = desiredDir(s.id, data, signedIn);
        if (want === null) return;

        const shown = shownDir(post);
        const waitForPost = Date.now() - s.seen < SETTLE_DELAY || !post.matches(':defined');
        if (shown === null || (shown !== want && waitForPost)) {
            if (s.waits++ < MAX_RENDER_WAITS) {
                setTimeout(() => fix(post, s, data, signedIn), 500);
            }
            return;
        }

        if (shown === want) {
            // After a corrective click the page adds your vote to a score
            // that may already include it: show the real score instead.
            if (s.clicked && data && !data.hide_score) setScore(post, data.score);
            return;
        }

        if (s.attempts >= MAX_FIX_ATTEMPTS) return;
        s.attempts++;

        const { up, down } = voteButtons(post);
        const btn = want === 1 ? up : want === -1 ? down : (shown === 1 ? up : down);
        if (!btn || btn.disabled) return;
        btn.click();
        s.clicked = true;
        setTimeout(() => fix(post, s, data, signedIn), 1200);
    }

    function scan() {
        for (const post of document.querySelectorAll('shreddit-post')) {
            const id = postId(post);
            if (!id) continue;
            const s = tracked.get(post);
            if (s && s.id === id) continue;
            // Only posts you voted on, plus the post whose page this is.
            if (!getVote(id) && !isOwnPage(id)) continue;
            tracked.set(post, { id, seen: Date.now(), attempts: 0, waits: 0, clicked: false });
            queue(post);
        }
    }

    let scanTimer = 0;
    function scheduleScan() {
        if (!scanTimer) {
            scanTimer = setTimeout(() => {
                scanTimer = 0;
                scan();
            }, 200);
        }
    }

    new MutationObserver(scheduleScan).observe(document.documentElement, {
        childList: true,
        subtree: true,
    });

    // Pages restored from the back/forward cache show the vote state they
    // had when you left: check them again.
    window.addEventListener('pageshow', e => {
        if (e.persisted) {
            votes = loadVotes();
            tracked = new WeakMap();
            scheduleScan();
        }
    });

    scheduleScan();
})();
