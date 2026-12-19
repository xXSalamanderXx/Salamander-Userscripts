// ==UserScript==
// @name         DISCORD-Orbs-Video-Skip
// @namespace    https://github.com/xXSalamanderXx/Salamander-Userscripts
// @version      4.2.0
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
      :host { all: initial; position: fixed; right: 16px; bottom: 80px; z-index: 2147483647;
        color: #f2eefa; font: 14px/1.5 "gg sans", system-ui, sans-serif; }
      :host([hidden]) { display: none !important; }
      * { box-sizing: border-box; }
      [hidden] { display: none !important; }
      button, a { font: inherit; color: inherit; cursor: pointer; }
      button:focus-visible, a:focus-visible, summary:focus-visible { outline: 2px solid #d9b2ff; outline-offset: 2px; }

      #orb { width: 48px; height: 48px; border-radius: 50%; padding: 0; border: 1px solid #d7b4ffaa;
        background: radial-gradient(circle at 33% 25%, #f1dcff, #b77cff 22%, #7440c4 55%, #2f2266 92%);
        box-shadow: 0 0 20px #a459ff66, 0 6px 16px #0007; transition: transform .15s, box-shadow .15s; }
      #orb:hover { transform: scale(1.06); box-shadow: 0 0 28px #b57bff99, 0 6px 16px #0007; }
      #orb[aria-expanded="true"] { transform: scale(.94); }

      #panel { position: absolute; bottom: 60px; right: 0; width: min(360px, calc(100vw - 32px));
        max-height: calc(100dvh - 160px); overflow: auto; overscroll-behavior: contain;
        border: 1px solid #ffffff1a; border-radius: 16px; padding: 16px;
        background: linear-gradient(160deg, #2b2340, #1a1823 60%); box-shadow: 0 18px 48px #000a;
        animation: pop .14s ease-out; }
      @keyframes pop { from { opacity: 0; transform: translateY(6px) scale(.98); } }

      header { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
      .dot { width: 28px; height: 28px; border-radius: 50%; flex: none;
        background: radial-gradient(circle at 33% 25%, #f1dcff, #9a5cf0 45%, #3a2a7a); }
      h2 { margin: 0; font-size: 15px; font-weight: 700; color: #fff; }
      header small { display: block; color: #b5aecb; font-size: 12px; }
      #close { margin-left: auto; width: 30px; height: 30px; border: 0; border-radius: 8px;
        background: #ffffff0d; font-size: 18px; line-height: 1; }
      #close:hover { background: #ffffff1f; }

      .card { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 12px;
        background: #ffffff0a; border: 1px solid #ffffff12; }
      .light { width: 10px; height: 10px; border-radius: 50%; flex: none; background: #80848e; }
      .card[data-state="ok"] .light { background: #23a55a; box-shadow: 0 0 8px #23a55a; }
      .card[data-state="warn"] .light { background: #f0b232; }
      #video strong { display: block; font-size: 13px; color: #fff; }
      #video span { font-size: 12px; color: #b5aecb; font-variant-numeric: tabular-nums; }

      .label { margin: 14px 0 6px; font-size: 11px; font-weight: 700; letter-spacing: .04em;
        text-transform: uppercase; color: #b5aecb; }
      .speeds { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
      .speeds button { padding: 10px 8px; border-radius: 12px; border: 1px solid #ffffff1a;
        background: #ffffff0a; text-align: center; transition: background .12s, border-color .12s; }
      .speeds button:hover { background: #ffffff16; }
      .speeds button b { display: block; font-size: 16px; color: #fff; }
      .speeds button small { font-size: 12px; color: #b5aecb; }
      .speeds button[aria-pressed="true"] { background: linear-gradient(135deg, #7a45d1, #5135b0);
        border-color: #b98cff; }
      .speeds button[aria-pressed="true"] small { color: #e6dbff; }

      #status { margin: 10px 0 0; min-height: 1.5em; font-size: 13px; color: #e3dcf3; }

      ol { margin: 6px 0 0; padding-left: 20px; color: #d7d0e6; font-size: 13px; }
      ol li { margin: 3px 0; }
      details { margin-top: 12px; border-top: 1px solid #ffffff14; padding-top: 10px; font-size: 13px; color: #c9c2d9; }
      summary { cursor: pointer; color: #e6dbff; font-weight: 600; }
      details ul { margin: 8px 0 0; padding-left: 18px; }
      details li { margin: 4px 0; }

      #home { display: block; margin-top: 14px; padding: 10px; border-radius: 12px; text-align: center;
        text-decoration: none; background: #ffffff0d; border: 1px solid #ffffff1a; }
      #home:hover { background: #ffffff1a; }
    </style>
    <button type="button" id="orb" aria-label="Open Orbs helper"
      aria-expanded="false" aria-controls="panel"></button>
    <section id="panel" aria-label="Orbs helper" hidden>
      <header>
        <span class="dot" aria-hidden="true"></span>
        <div><h2>Orbs Helper</h2><small>Speed up Orbs quest videos</small></div>
        <button type="button" id="close" aria-label="Close">×</button>
      </header>

      <div class="card" id="video" data-state="idle">
        <span class="light" aria-hidden="true"></span>
        <div><strong id="vtitle">No video playing</strong><span id="vinfo">Open a video quest and press Play.</span></div>
      </div>

      <div class="label">Playback speed</div>
      <div class="speeds">
        <button type="button" data-rate="1" aria-pressed="false"><b>1×</b><small>Normal</small></button>
        <button type="button" data-rate="1.5" aria-pressed="false"><b>1.5×</b><small>Faster</small></button>
      </div>
      <p id="status" role="status"></p>

      <div class="label">How to use</div>
      <ol>
        <li>Open <b>Orbs Home</b> and choose a video quest.</li>
        <li>Press <b>Play</b> on the video.</li>
        <li>Pick a speed here. The light turns green when the video is found.</li>
        <li>When the quest is done, claim your Orbs in Discord as usual.</li>
      </ol>

      <details>
        <summary>Good to know</summary>
        <ul>
          <li>Discord may reset the speed. If it does, you'll see a message here.</li>
          <li>If quest progress stops moving, switch back to <b>1×</b>. Discord may not count progress faster than real time.</li>
          <li>Quests that say <b>"Continue on your phone"</b> only work in the Discord mobile app.</li>
          <li>This helper only changes video speed in your browser. It never claims rewards or talks to Discord's servers.</li>
        </ul>
      </details>

      <a id="home" href="/quest-home">Go to Orbs Home →</a>
    </section>`;

  const $ = id => root.getElementById(id);
  const orb = $('orb');
  const panel = $('panel');
  const status = $('status');
  const speedButtons = [...root.querySelectorAll('button[data-rate]')];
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

  const clock = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;

  // Refresh the video card and the highlighted speed. Only runs while the panel is open.
  function refresh() {
    const list = findVideo();
    const card = $('video');
    let rate = null;
    if (list.length === 1) {
      const v = list[0];
      rate = v.playbackRate;
      card.dataset.state = 'ok';
      $('vtitle').textContent = 'Video found';
      $('vinfo').textContent = `${clock(v.currentTime)} / ${clock(v.duration)} · playing at ${rate}×`;
    } else if (list.length > 1) {
      card.dataset.state = 'warn';
      $('vtitle').textContent = `${list.length} videos playing`;
      $('vinfo').textContent = 'Pause the others so only the quest video plays.';
    } else {
      card.dataset.state = 'idle';
      $('vtitle').textContent = 'No video playing';
      $('vinfo').textContent = 'Open a video quest and press Play.';
    }
    for (const b of speedButtons) b.setAttribute('aria-pressed', String(Number(b.dataset.rate) === rate));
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
        say('The video ended or was replaced. Pick a speed again for the next one.');
        unwatch();
      } else if (video.playbackRate !== rate) {
        say(`Discord changed the speed to ${video.playbackRate}×. Pick a speed again if you like.`);
        unwatch();
      }
      refresh();
    };
    for (const type of ['ratechange', 'emptied', 'ended']) video.addEventListener(type, onChange);
    watched = {video, rate, onChange};
  }

  for (const button of speedButtons) {
    button.addEventListener('click', () => {
      const candidates = findVideo();
      if (candidates.length !== 1) {
        say(candidates.length
          ? 'More than one video is playing. Pause the others first.'
          : 'No playing video found. Open a video quest and press Play first.');
        refresh();
        return;
      }
      const video = candidates[0];
      const rate = Number(button.dataset.rate);
      unwatch();
      try {
        video.playbackRate = rate;
      } catch {
        say('The player refused the speed change.');
        return;
      }
      if (video.playbackRate !== rate) say(`The player stayed at ${video.playbackRate}×.`);
      else if (rate === 1) say('Back to normal speed.');
      else {
        say(`Playing at ${rate}×. Keep this tab open until the quest finishes.`);
        watch(video, rate);
      }
      refresh();
    });
  }

  // Navigate inside Discord's SPA instead of a full page reload. pushState is
  // called (never patched), then popstate lets Discord's router pick it up.
  $('home').addEventListener('click', event => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (!QUEST_PATH.test(location.pathname)) {
      history.pushState(history.state, '', '/quest-home');
      dispatchEvent(new PopStateEvent('popstate', {state: history.state}));
    }
  });

  function setOpen(open) {
    panel.hidden = !open;
    orb.setAttribute('aria-expanded', String(open));
    orb.setAttribute('aria-label', open ? 'Close Orbs helper' : 'Open Orbs helper');
    if (open) refresh();
  }
  orb.addEventListener('click', () => setOpen(panel.hidden));
  $('close').addEventListener('click', () => { setOpen(false); orb.focus(); });
  panel.addEventListener('keydown', event => {
    if (event.key === 'Escape') { event.stopPropagation(); setOpen(false); orb.focus(); }
  });

  // Cheap 1s tick: keeps the host attached (Discord can rebuild <body>), only
  // shows it where it is useful, and refreshes the video card while open.
  function tick() {
    if (!document.body) return;
    if (!host.isConnected) document.body.append(host);
    const want = QUEST_PATH.test(location.pathname) || !!document.querySelector(PLAYER);
    if (host.hidden === want) {
      host.hidden = !want;
      if (!want) setOpen(false);
    }
    if (watched && !watched.video.isConnected) unwatch();
    if (!panel.hidden) refresh();
  }
  tick();
  setInterval(tick, 1000);
})();
