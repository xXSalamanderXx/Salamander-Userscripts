// ==UserScript==
// @name         DISCORD-Orbs-Video-Skip
// @namespace    https://github.com/xXSalamanderXx/Salamander-Userscripts
// @version      4.1.0
// @description  Earn Orbs Faster With This Orbs Video Skipper/Speed Up Tool
// @author       xXSalamanderXx
// @match        https://discord.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=discord.com
// @grant        none
// @run-at       document-idle
// @noframes
// ==/UserScript==
/* Manual, click-only helper. No API calls, history patching, scroll listeners,
   MutationObservers or automatic retries. The orb is only shown on Quest pages
   or while a Discord video player is on screen, so it never covers the chat bar. */
(() => {
  'use strict';
  if (self !== top) return;
  const KEY = Symbol.for('discord.orbs.helper');
  if (window[KEY]) return;
  window[KEY] = true;

  const QUEST_PATH = /^\/(?:quest-home|discovery\/quests|quests)(?:\/|$)/;
  const PLAYER = '[data-testid="discord-web-video-player-container"], [data-testid="discord-web-video-player-frame"]';
  const VIDEO = 'video[data-testid="discord-web-video-player-video"], [data-testid="discord-web-video-player-container"] video, [data-testid="discord-web-video-player-frame"] video';
  const FEED = '[data-jump-section="global"]';

  const host = document.createElement('div');
  host.id = 'orbs-click-only';
  host.hidden = true;
  const root = host.attachShadow({mode: 'closed'});
  root.innerHTML = `
    <style>
      :host { all: initial; position: fixed; right: 16px; bottom: 80px;
        z-index: 2147483647; color: #f5efff; font: 14px/1.5 system-ui,sans-serif; }
      :host([hidden]) { display: none !important; }
      * { box-sizing: border-box; }
      button, a { font: inherit; color: inherit; background: #573584; border: 1px solid #a876d9;
        border-radius: 10px; padding: 8px 12px; cursor: pointer; display: inline-block; text-decoration: none; }
      button:focus-visible, a:focus-visible { outline: 2px solid #d9b2ff; outline-offset: 2px; }
      #orb { width: 46px; height: 46px; border-radius: 50%; padding: 0;
        background: radial-gradient(circle at 33% 25%, #d9b2ff, #713aae 70%); }
      #panel { position: absolute; bottom: 56px; right: 0;
        width: min(370px, calc(100vw - 32px)); max-height: calc(100dvh - 160px);
        overflow: auto; overscroll-behavior: contain; padding: 16px;
        border: 1px solid #74549b; border-radius: 14px; background: #211b2b; }
      [hidden] { display: none !important; }
      p { margin: 16px 0; } #status { margin: 12px 0 0; min-height: 1.5em; }
      .row { display: flex; flex-wrap: wrap; gap: 8px; }
    </style>
    <button type="button" id="orb" aria-label="Toggle Discord Orbs helper"
      aria-expanded="false" aria-controls="panel"></button>
    <section id="panel" aria-label="Discord Orbs helper" hidden>
      <strong>Discord Orbs helper</strong>
      <p>Open an Orbs video and press Play before applying a speed.</p>
      <div class="row">
        <a id="home" href="/quest-home">Go to Orbs Home</a>
        <button type="button" data-rate="1.5">Apply 1.5×</button>
        <button type="button" data-rate="1">Set normal speed</button>
      </div>
      <p id="status" role="status"></p>
    </section>`;

  const orb = root.getElementById('orb');
  const panel = root.getElementById('panel');
  const status = root.getElementById('status');
  let watched = null; // {video, rate, onChange}

  const say = text => { status.textContent = text; };

  function shown(el) {
    if (!el.isConnected || el.closest('[hidden], [aria-hidden="true"]')) return false;
    if (el.checkVisibility && !el.checkVisibility({checkOpacity: true, checkVisibilityCSS: true})) return false;
    return el.getClientRects().length > 0;
  }

  function playing(v) {
    return !v.paused && !v.ended && !v.error && !v.loop &&
      Number.isFinite(v.duration) && v.duration > 0 && !v.closest(FEED) && shown(v);
  }

  // Prefer Discord's player testids; fall back to any playing video outside the
  // chat feed in case Discord renames them.
  function findVideo() {
    let list = [...document.querySelectorAll(VIDEO)].filter(playing);
    if (!list.length) list = [...document.querySelectorAll('video')].filter(playing);
    return list;
  }

  function unwatch() {
    if (!watched) return;
    for (const type of ['ratechange', 'emptied', 'ended']) watched.video.removeEventListener(type, watched.onChange);
    watched = null;
  }

  // Report (but do not fight) Discord resetting the speed or the video ending.
  function watch(video, rate) {
    unwatch();
    const onChange = event => {
      if (!watched || watched.video !== video) return;
      if (event.type !== 'ratechange') {
        say('The video ended or was replaced. Speed tracking stopped.');
        unwatch();
      } else if (video.playbackRate !== rate) {
        say(`Discord changed the speed to ${video.playbackRate}×. No automatic retries.`);
        unwatch();
      }
    };
    for (const type of ['ratechange', 'emptied', 'ended']) video.addEventListener(type, onChange);
    watched = {video, rate, onChange};
  }

  for (const button of root.querySelectorAll('button[data-rate]')) {
    button.addEventListener('click', () => {
      const candidates = findVideo();
      if (candidates.length !== 1) {
        say(candidates.length
          ? `Found ${candidates.length} playing videos. Keep only the Orbs video playing.`
          : 'No playing Orbs video found. Open the video and press Play first.');
        return;
      }
      const video = candidates[0];
      const rate = Number(button.dataset.rate);
      unwatch();
      try {
        video.playbackRate = rate;
      } catch {
        say('The player rejected the speed change.');
        return;
      }
      if (video.playbackRate !== rate) {
        say(`Player stayed at ${video.playbackRate}×.`);
        return;
      }
      say(`Player reports ${rate}×.`);
      if (rate !== 1) watch(video, rate);
    });
  }

  // Navigate inside Discord's SPA instead of a full page reload. pushState is
  // called (never patched), then popstate lets Discord's router pick it up.
  root.getElementById('home').addEventListener('click', event => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (!QUEST_PATH.test(location.pathname)) {
      history.pushState(history.state, '', '/quest-home');
      dispatchEvent(new PopStateEvent('popstate', {state: history.state}));
    }
  });

  orb.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
    orb.setAttribute('aria-expanded', String(!panel.hidden));
  });

  // Cheap 1s tick: keeps the host attached (Discord can rebuild <body>) and only
  // shows it where it is useful. Reads location and a single selector; no writes
  // unless something changed.
  function tick() {
    if (!document.body) return;
    if (!host.isConnected) document.body.append(host);
    const want = QUEST_PATH.test(location.pathname) || !!document.querySelector(PLAYER);
    if (host.hidden === want) {
      host.hidden = !want;
      if (!want) {
        panel.hidden = true;
        orb.setAttribute('aria-expanded', 'false');
      }
    }
    if (watched && !watched.video.isConnected) unwatch();
  }
  tick();
  setInterval(tick, 1000);
})();
