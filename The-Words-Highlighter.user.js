// ==UserScript==
// @name         The-Words-Highlighter
// @namespace    https://github.com/xXSalamanderXx/Salamander-Userscripts
// @version      1.2.0
// @description  Highlight your own list of words on every site, with your choice of colour and transparency.
// @author       xXSalamanderXx
// @license      MIT
// @match        *://*/*
// @icon         data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect x='6' y='18' width='52' height='28' rx='9' fill='%23facc1599' stroke='%23b8920c' stroke-width='3'/%3E%3Ctext x='32' y='40' font-family='Arial' font-weight='700' font-size='20' text-anchor='middle' fill='%23222'%3EAa%3C/text%3E%3C/svg%3E
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_addValueChangeListener
// @run-at       document-idle
// @homepageURL  https://github.com/xXSalamanderXx/Salamander-Userscripts
// @supportURL   https://github.com/xXSalamanderXx/Salamander-Userscripts/issues
// @downloadURL  https://raw.githubusercontent.com/xXSalamanderXx/Salamander-Userscripts/main/The-Words-Highlighter.user.js
// @updateURL    https://raw.githubusercontent.com/xXSalamanderXx/Salamander-Userscripts/main/The-Words-Highlighter.user.js
// ==/UserScript==

/* Highlights are real inline elements (<twh-hl>) so they can have rounded corners
   and a stroke; the CSS Custom Highlight API cannot draw either. Work is batched
   into idle time, only new or changed text is scanned, and editors, form fields,
   scripts and SVG are never touched. Settings are shared by every site. */
(() => {
  'use strict';

  const KEY = 'twh-config';
  const TAG = 'twh-hl';
  const DEFAULT_COLORS = [
    ['Red', '#ef4444'], ['Pink', '#ec4899'], ['Orange', '#f97316'],
    ['Yellow', '#facc15'], ['Green', '#22c55e'], ['Blue', '#3b82f6'],
  ];
  const DEFAULTS = {
    enabled: true,
    words: [],            // [{text, color: '#rrggbb' | null, opacity: 0..1 | null}]; null = use default
    customColors: [],     // ['#rrggbb']
    color: '#facc15',     // default style, used by every word without its own colour
    opacity: 0.45,
    excludedSites: [],    // ['youtube.com', ...]; also covers subdomains
    wholeWord: true,
    caseSensitive: false,
  };
  const isTop = window === window.top;

  // ---------- config ----------
  const load = () => {
    const raw = GM_getValue(KEY, null);
    const cfg = { ...DEFAULTS, ...(raw && typeof raw === 'object' ? raw : {}) };
    const opacity = v => (Number.isFinite(v) ? Math.min(1, Math.max(0.05, v)) : DEFAULTS.opacity);
    if (!isHex(cfg.color)) cfg.color = DEFAULTS.color;
    cfg.color = cfg.color.toLowerCase();
    cfg.opacity = opacity(cfg.opacity);
    cfg.words = (Array.isArray(cfg.words) ? cfg.words : [])
      .filter(w => w && typeof w.text === 'string' && w.text.trim())
      .map(w => {
        const own = isHex(w.color);
        return { text: w.text.trim(), color: own ? w.color.toLowerCase() : null, opacity: own ? opacity(w.opacity) : null };
      });
    // v1 stored a colour on every word; ones that match the default now follow it.
    if (!raw?.version) {
      for (const w of cfg.words) if (w.color === cfg.color && w.opacity === cfg.opacity) w.color = w.opacity = null;
    }
    cfg.version = 2;
    cfg.customColors = Array.isArray(cfg.customColors) ? cfg.customColors.filter(isHex) : [];
    cfg.excludedSites = [...new Set((Array.isArray(cfg.excludedSites) ? cfg.excludedSites : []).map(normalizeSite).filter(Boolean))];
    return cfg;
  };
  function isHex(value) { return typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value); }

  // "https://www.YouTube.com/watch" -> "youtube.com"
  function normalizeSite(value) {
    if (typeof value !== 'string') return '';
    return value.trim().toLowerCase()
      .replace(/^[a-z][a-z0-9+.-]*:\/\//, '')
      .replace(/[/?#].*$/, '')
      .replace(/:\d+$/, '')
      .replace(/^\*\./, '')
      .replace(/^www\./, '')
      .replace(/\.$/, '');
  }
  // This frame's host, plus the hosts of the pages it is embedded in (Chromium exposes these).
  const pageHosts = [location.hostname, ...[...(location.ancestorOrigins || [])].map(o => {
    try { return new URL(o).hostname; } catch { return ''; }
  })].map(h => h.toLowerCase()).filter(Boolean);
  const siteMatches = (host, site) => host === site || host.endsWith('.' + site);
  const exclusionsFor = sites => sites.filter(site => pageHosts.some(host => siteMatches(host, site)));
  const isExcluded = () => exclusionsFor(config.excludedSites).length > 0;
  const effective = w => (w.color ? w : config);
  let config = load();
  const save = () => { GM_setValue(KEY, config); apply(); };

  // ---------- colour helpers ----------
  const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  const fill = (hex, a) => `rgba(${rgb(hex).join(', ')}, ${a})`;
  // Stroke: ~25% darker and a little more opaque than the fill.
  const stroke = (hex, a) => `rgba(${rgb(hex).map(c => Math.round(c * 0.75)).join(', ')}, ${Math.min(1, a + 0.3).toFixed(2)})`;

  // ---------- page stylesheet ----------
  const pageStyle = document.createElement('style');
  pageStyle.id = 'twh-styles';
  const BASE_CSS = `
    ${TAG} {
      display: inline !important;
      color: inherit !important;
      font: inherit !important;
      text-decoration: inherit !important;
      background: var(--twh-bg) !important;
      box-shadow: inset 0 0 0 1px var(--twh-bd) !important;
      border-radius: .35em !important;
      padding: .06em .16em !important;
      margin: 0 -.16em !important;   /* cancels the padding so text does not move */
      -webkit-box-decoration-break: clone !important;
      box-decoration-break: clone !important;
    }`;
  const updatePageStyle = () => {
    pageStyle.textContent = BASE_CSS + config.words.map((w, i) =>
      `${TAG}[data-twh="${i}"]{--twh-bg:${fill(effective(w).color, effective(w).opacity)};--twh-bd:${stroke(effective(w).color, effective(w).opacity)}}`).join('');
    if (!pageStyle.isConnected) (document.head || document.documentElement).append(pageStyle);
  };

  // ---------- matching ----------
  const SKIP = new Set(['script', 'style', 'noscript', 'textarea', 'input', 'select', 'option', 'template',
    'iframe', 'canvas', 'svg', 'math', 'video', 'audio', 'object', 'embed', 'head', 'title', TAG]);
  const SKIP_SELECTOR = [...SKIP].join(',') + ',[contenteditable]:not([contenteditable="false"]),#twh-root';
  const ours = new WeakSet(); // text nodes created by wrapping, so mutations can ignore them
  let matcher = null;         // {re, test, lookup, norm}

  const buildMatcher = () => {
    matcher = null;
    if (!config.enabled || !config.words.length || isExcluded()) return;
    const norm = config.caseSensitive ? s => s : s => s.toLocaleLowerCase();
    const lookup = new Map();
    config.words.forEach((w, i) => { if (!lookup.has(norm(w.text))) lookup.set(norm(w.text), i); });
    const body = [...lookup.keys()]
      .sort((a, b) => b.length - a.length)
      .map(s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+'))
      .join('|');
    const source = config.wholeWord ? `(?<![\\p{L}\\p{N}_])(?:${body})(?![\\p{L}\\p{N}_])` : `(?:${body})`;
    const flags = 'u' + (config.caseSensitive ? '' : 'i');
    matcher = { re: new RegExp(source, 'g' + flags), test: new RegExp(source, flags), lookup, norm };
  };

  const indexFor = text => {
    const exact = matcher.lookup.get(matcher.norm(text));
    return exact ?? matcher.lookup.get(matcher.norm(text.replace(/\s+/g, ' ')));
  };

  const highlightText = node => {
    if (!node.isConnected || node.parentElement?.closest(SKIP_SELECTOR)) return;
    const text = node.data;
    const { re } = matcher;
    re.lastIndex = 0;
    let frag = null;
    let last = 0;
    for (let m; (m = re.exec(text));) {
      if (!m[0]) { re.lastIndex++; continue; }
      const index = indexFor(m[0]);
      if (index === undefined) continue;
      frag ||= document.createDocumentFragment();
      if (m.index > last) {
        const t = document.createTextNode(text.slice(last, m.index));
        ours.add(t);
        frag.append(t);
      }
      const el = document.createElement(TAG);
      el.dataset.twh = index;
      el.textContent = m[0];
      frag.append(el);
      last = m.index + m[0].length;
    }
    if (!frag) return;
    if (last < text.length) {
      const t = document.createTextNode(text.slice(last));
      ours.add(t);
      frag.append(t);
    }
    node.replaceWith(frag);
  };

  // Collect matching text nodes under root without changing the DOM mid-walk.
  const collect = (root, out) => {
    if (root.nodeType === Node.TEXT_NODE) {
      if (!ours.has(root) && matcher.test.test(root.data)) out.push(root);
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_FRAGMENT_NODE) return;
    if (root.nodeType === Node.ELEMENT_NODE && root.closest(SKIP_SELECTOR)) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (node.nodeType === Node.TEXT_NODE) {
          return node.data.length > 1 && matcher.test.test(node.data) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
        }
        return SKIP.has(node.localName) || node.isContentEditable ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP;
      },
    });
    for (let n; (n = walker.nextNode());) out.push(n);
  };

  // ---------- scheduling ----------
  const pendingRoots = new Set();
  let pendingTexts = [];
  let scheduled = false;
  const idle = window.requestIdleCallback
    ? cb => requestIdleCallback(cb, { timeout: 400 })
    : cb => setTimeout(() => cb({ timeRemaining: () => 8 }), 30);

  const schedule = () => {
    if (scheduled || !matcher) return;
    scheduled = true;
    idle(work);
  };

  const work = () => {
    scheduled = false;
    if (!matcher) { pendingRoots.clear(); pendingTexts = []; return; }
    const end = performance.now() + 10;
    for (const root of pendingRoots) {
      pendingRoots.delete(root);
      if (root.isConnected) collect(root, pendingTexts);
      if (performance.now() > end) break;
    }
    while (pendingTexts.length && performance.now() < end) highlightText(pendingTexts.pop());
    if (pendingRoots.size || pendingTexts.length) schedule();
  };

  const observer = new MutationObserver(records => {
    if (!matcher) return;
    for (const r of records) {
      if (r.type === 'characterData') {
        if (!ours.has(r.target)) pendingRoots.add(r.target);
        continue;
      }
      for (const node of r.addedNodes) {
        if (ours.has(node) || node.localName === TAG || node.id === 'twh-root') continue;
        pendingRoots.add(node);
      }
    }
    if (pendingRoots.size) schedule();
  });

  const unwrapAll = () => {
    const parents = new Set();
    for (const el of document.querySelectorAll(TAG)) {
      parents.add(el.parentNode);
      el.replaceWith(el.textContent);
    }
    for (const p of parents) p?.normalize();
  };

  // Queue a full pass. Already-highlighted text is skipped, so repeat passes are cheap.
  const rescan = () => {
    if (!matcher) return;
    pendingRoots.add(document.body || document.documentElement);
    schedule();
  };

  // Allowance for slow pages: some content arrives without a DOM mutation we can
  // see (late hydration, text set before we observed, restored from bfcache), so
  // do extra passes on load and over the first ~20 seconds.
  let lateTimers = [];
  const scheduleLatePasses = () => {
    lateTimers.forEach(clearTimeout);
    lateTimers = [1500, 4000, 9000, 20000].map(ms => setTimeout(rescan, ms));
  };
  addEventListener('load', rescan);
  addEventListener('pageshow', e => { if (e.persisted) rescan(); });
  document.addEventListener('DOMContentLoaded', rescan);

  let signature = '';
  function apply() {
    updatePageStyle();
    // Only rescan when the words, options or exclusion change, not when a colour does.
    const next = JSON.stringify([config.enabled, isExcluded(), config.wholeWord, config.caseSensitive, config.words.map(w => w.text)]);
    if (next === signature) return;
    signature = next;
    observer.disconnect();
    pendingRoots.clear();
    pendingTexts = [];
    unwrapAll();
    buildMatcher();
    if (!matcher) return;
    // Observe <html>, not <body>, so pages that swap out <body> while loading stay covered.
    observer.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
    rescan();
    scheduleLatePasses();
  }

  // ---------- settings panel (top frame only) ----------
  let ui = null;

  const PANEL_HTML = `
  <style>
    :host { all: initial; }
    * { box-sizing: border-box; }
    [hidden] { display: none !important; }
    .backdrop { position: fixed; inset: 0; z-index: 2147483647; display: grid; place-items: center;
      background: rgba(8, 10, 14, .45); backdrop-filter: blur(3px); animation: fade .15s ease-out;
      font: 14px/1.45 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; color: var(--text);
      --bg: #17191f; --card: #20232b; --edge: #2f333d; --text: #eef0f4; --muted: #9aa1ad; --accent: #7c8cff; }
    @media (prefers-color-scheme: light) {
      .backdrop { --bg: #ffffff; --card: #f4f5f8; --edge: #e2e4ea; --text: #15171c; --muted: #646b78; --accent: #4f5fe8; }
    }
    @keyframes fade { from { opacity: 0; } }
    @keyframes rise { from { opacity: 0; transform: translateY(8px) scale(.985); } }
    .panel { width: min(460px, calc(100vw - 24px)); max-height: calc(100dvh - 24px); overflow: auto;
      overscroll-behavior: contain; background: var(--bg); border: 1px solid var(--edge); border-radius: 20px;
      box-shadow: 0 24px 70px rgba(0,0,0,.45); padding: 18px; animation: rise .18s ease-out; }
    header { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; }
    .logo { width: 36px; height: 36px; border-radius: 10px; flex: none; display: grid; place-items: center;
      font-weight: 800; font-size: 14px; color: #222; background: #facc15aa; box-shadow: inset 0 0 0 1.5px #b8920c; }
    h2 { margin: 0; font-size: 16px; }
    header p { margin: 0; color: var(--muted); font-size: 12px; }
    .head-actions { margin-left: auto; display: flex; align-items: center; gap: 8px; }
    button, input { font: inherit; color: inherit; }
    button { cursor: pointer; }
    :focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
    .icon { width: 32px; height: 32px; border: 0; border-radius: 10px; background: var(--card); font-size: 18px; line-height: 1; }
    .icon:hover { background: var(--edge); }

    .switch { position: relative; width: 38px; height: 22px; appearance: none; margin: 0; border-radius: 999px;
      background: var(--edge); cursor: pointer; transition: background .15s; }
    .switch::after { content: ""; position: absolute; top: 3px; left: 3px; width: 16px; height: 16px; border-radius: 50%;
      background: #fff; transition: transform .15s; }
    .switch:checked { background: var(--accent); }
    .switch:checked::after { transform: translateX(16px); }

    .add { display: flex; gap: 8px; }
    .add input { flex: 1; min-width: 0; padding: 10px 12px; border-radius: 12px; border: 1px solid var(--edge);
      background: var(--card); outline: none; }
    .add input:focus { border-color: var(--accent); }
    .primary { border: 0; border-radius: 12px; padding: 10px 16px; background: var(--accent); color: #fff; font-weight: 600; }
    .primary:hover { filter: brightness(1.08); }
    .ghost { border: 1px solid var(--edge); border-radius: 10px; padding: 6px 10px; background: var(--card); font-size: 13px; }
    .ghost:hover { background: var(--edge); }

    .card { margin-top: 14px; padding: 14px; border-radius: 16px; background: var(--card); border: 1px solid var(--edge); }
    .card-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 10px; }
    .label { font-size: 11px; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; color: var(--muted); margin: 12px 0 8px; }
    .label:first-child { margin-top: 0; }
    #mode { font-size: 13px; color: var(--muted); }
    #mode b { color: var(--text); }

    .swatches { display: flex; flex-wrap: wrap; gap: 8px; }
    .swatch { position: relative; width: 30px; height: 30px; border-radius: 50%; padding: 0; border: 2px solid transparent;
      background: var(--c); box-shadow: inset 0 0 0 1px rgba(0,0,0,.25); transition: transform .1s; }
    .swatch:hover { transform: scale(1.08); }
    .swatch[aria-pressed="true"] { border-color: var(--text); box-shadow: inset 0 0 0 2px var(--bg); }
    .swatch .del { position: absolute; top: -6px; right: -6px; width: 16px; height: 16px; border-radius: 50%; border: 0;
      padding: 0; font-size: 11px; line-height: 16px; background: var(--text); color: var(--bg); display: none; }
    .swatch:hover .del, .swatch:focus-within .del { display: block; }
    .empty { color: var(--muted); font-size: 13px; }
    .picker { display: flex; align-items: center; gap: 8px; margin-top: 12px; }
    .picker input[type=color] { width: 40px; height: 32px; padding: 0; border: 1px solid var(--edge); border-radius: 10px;
      background: none; cursor: pointer; }
    .picker input[type=color]::-webkit-color-swatch-wrapper { padding: 3px; }
    .picker input[type=color]::-webkit-color-swatch { border: 0; border-radius: 7px; }
    #hex { font-family: ui-monospace, monospace; color: var(--muted); font-size: 13px; }

    .opacity { display: flex; align-items: center; gap: 12px; }
    .opacity input { flex: 1; accent-color: var(--accent); }
    #opv { width: 40px; text-align: right; font-variant-numeric: tabular-nums; color: var(--muted); }
    .preview { margin-top: 12px; padding: 10px 12px; border-radius: 12px; border: 1px dashed var(--edge); font-size: 14px; }
    .hl { border-radius: .35em; padding: .06em .16em; -webkit-box-decoration-break: clone; box-decoration-break: clone; }

    ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 8px; }
    li { display: flex; align-items: center; gap: 2px; padding: 3px 3px 3px 4px; border-radius: 12px; border: 1px solid transparent; }
    li[aria-current="true"] { border-color: var(--accent); background: color-mix(in srgb, var(--accent) 12%, transparent); }
    .word { border: 0; background: none; padding: 2px 4px; border-radius: 8px; max-width: 280px; overflow: hidden;
      text-overflow: ellipsis; white-space: nowrap; }
    .remove { width: 22px; height: 22px; border: 0; border-radius: 7px; background: none; color: var(--muted); font-size: 15px; line-height: 1; }
    .remove:hover { background: var(--edge); color: var(--text); }
    .options label { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 4px 0; cursor: pointer; }
    .options small { display: block; color: var(--muted); font-size: 12px; }
    .mode-actions { display: flex; gap: 6px; }
    .reset { display: inline-flex; align-items: center; gap: 4px; height: 22px; padding: 0 8px; margin-left: 2px;
      border-radius: 999px; border: 1px solid var(--edge); background: var(--bg); color: var(--muted);
      font-size: 11px; font-weight: 600; white-space: nowrap; }
    .reset:hover { color: var(--text); border-color: var(--accent); }
    .reset svg { width: 12px; height: 12px; fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
    .toast { position: sticky; bottom: 0; z-index: 1; display: flex; align-items: center; gap: 12px; margin-top: 12px;
      padding: 10px 10px 10px 14px; border-radius: 14px; background: var(--text); color: var(--bg);
      box-shadow: 0 10px 30px rgba(0,0,0,.35); font-size: 13px; animation: rise .16s ease-out; }
    .toast span { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .toast button { border: 0; border-radius: 9px; padding: 6px 12px; background: var(--accent); color: #fff; font-weight: 700; }
    .toast button:hover { filter: brightness(1.1); }
    .hint { margin: 0 0 10px; color: var(--muted); font-size: 12px; }
    .banner { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 12px;
      padding: 10px 12px; border-radius: 12px; font-size: 13px;
      background: color-mix(in srgb, #f59e0b 16%, transparent); border: 1px solid color-mix(in srgb, #f59e0b 45%, transparent); }
    .sites { margin-top: 10px; }
    .site { padding: 4px 4px 4px 10px; border-radius: 999px; border: 1px solid var(--edge); background: var(--bg); font-size: 13px; }
    .add.small input { padding: 8px 10px; }
    .add.small .primary { padding: 8px 14px; }
    #excludeHere { margin-top: 8px; }
    footer { margin-top: 12px; text-align: center; color: var(--muted); font-size: 12px; }
    .support { margin-top: 14px; padding: 14px; border-radius: 16px; background: var(--card); border: 1px solid var(--edge); }
    .support-title { display: flex; align-items: center; gap: 8px; font-weight: 700; margin-bottom: 10px; }
    .heart { width: 16px; height: 16px; fill: #ff4d6d; flex: none; }
    .bmc { display: flex; align-items: center; justify-content: center; gap: 9px; padding: 10px 14px; border-radius: 999px;
      background: #ffdd00; color: #0d0c22; font-weight: 700; text-decoration: none;
      box-shadow: inset 0 0 0 1px rgba(0,0,0,.12); transition: filter .15s, transform .1s; }
    .bmc:hover { filter: brightness(1.05); transform: translateY(-1px); }
    .bmc svg { width: 18px; height: 18px; fill: #0d0c22; flex: none; }
    .open-source { margin: 14px 0 0; padding-top: 10px; border-top: 1px solid var(--edge); color: var(--muted);
      font-size: 11px; line-height: 1.35; text-align: center; }
    .open-source a { color: inherit; font-weight: 600; text-decoration: underline; text-underline-offset: 2px; }
    .open-source a:hover { color: var(--accent); }
    kbd { font: 11px ui-monospace, monospace; padding: 1px 5px; border-radius: 5px; border: 1px solid var(--edge); background: var(--card); }
  </style>
  <div class="backdrop" id="backdrop">
    <section class="panel" role="dialog" aria-modal="true" aria-labelledby="title">
      <header>
        <div class="logo" aria-hidden="true">Aa</div>
        <div><h2 id="title">The Words Highlighter</h2><p>Your words, highlighted on every site</p></div>
        <div class="head-actions">
          <input type="checkbox" class="switch" id="enabled" role="switch" aria-label="Highlighting on">
          <button type="button" class="icon" id="close" aria-label="Close">×</button>
        </div>
      </header>

      <div class="banner" id="banner" hidden>
        <span id="bannerText"></span>
        <button type="button" class="ghost" id="unexclude">Turn back on</button>
      </div>

      <form class="add" id="add">
        <input id="word" placeholder="Add a word or phrase…" autocomplete="off" aria-label="Word or phrase to highlight">
        <button class="primary" type="submit">Add</button>
      </form>

      <div class="card">
        <div class="card-head">
          <span id="mode"></span>
          <span class="mode-actions">
            <button type="button" class="ghost" id="useDefault" hidden>Use default</button>
            <button type="button" class="ghost" id="done" hidden>Done</button>
          </span>
        </div>
        <p class="hint" id="modeHint"></p>
        <div class="label">Default colors</div>
        <div class="swatches" id="defaults"></div>
        <div class="label">Custom colors</div>
        <div class="swatches" id="customs"></div>
        <div class="picker">
          <input type="color" id="picker" aria-label="Pick any color">
          <span id="hex"></span>
          <button type="button" class="ghost" id="saveColor">Save to custom colors</button>
        </div>
        <div class="label">Transparency</div>
        <div class="opacity">
          <input type="range" id="opacity" min="5" max="100" step="5" aria-label="Highlight opacity">
          <span id="opv"></span>
        </div>
        <div class="preview">This is how a <span class="hl" id="sample">highlighted word</span> will look.</div>
      </div>

      <div class="card">
        <div class="card-head"><span class="label" style="margin:0">Your words <span id="count"></span></span></div>
        <ul id="list"></ul>
        <p class="empty" id="emptyWords">No words yet. Add one above.</p>
        <p class="hint" id="wordsHint" style="margin:10px 0 0">Click a word to give it its own color. "Default" puts it back on the default color.</p>
      </div>

      <div class="card">
        <div class="label">Excluded sites</div>
        <p class="hint">No highlighting on these sites or their subdomains.</p>
        <form class="add small" id="addSite">
          <input id="site" placeholder="e.g. youtube.com" autocomplete="off" spellcheck="false" aria-label="Site to exclude">
          <button class="primary" type="submit">Exclude</button>
        </form>
        <button type="button" class="ghost" id="excludeHere"></button>
        <ul class="sites" id="sites"></ul>
      </div>

      <div class="card options">
        <label>
          <span>Whole words only<small>"cat" will not match "category"</small></span>
          <input type="checkbox" class="switch" id="wholeWord">
        </label>
        <label>
          <span>Match case<small>"Apple" and "apple" are treated differently</small></span>
          <input type="checkbox" class="switch" id="caseSensitive">
        </label>
      </div>
      <section class="support">
        <div class="support-title">
          <svg class="heart" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.7-9.7-9A5.6 5.6 0 0 1 12 5.6 5.6 5.6 0 0 1 21.7 12c-2.2 4.3-9.7 9-9.7 9z"/></svg>
          <span>Support Continued Development</span>
        </div>
        <a class="bmc" href="https://buymeacoffee.com/SinZZzz" target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h13v2.2c1.7.3 3 1.7 3 3.4 0 2-1.6 3.6-3.6 3.6h-.5A5.5 5.5 0 0 1 10.5 20H7a3 3 0 0 1-3-3V7zm13 4.3v3.8h.4c1.1 0 2-.9 2-1.9s-.9-1.9-2-1.9h-.4zM6 9v8a1 1 0 0 0 1 1h3.5c1.7 0 3.1-1.2 3.4-2.8.1-.4.1-.8.1-1.2V9H6z"/></svg>
          <span>Buy me a coffee</span>
        </a>
      </section>
      <footer>Open this panel any time with <kbd>Alt</kbd> + <kbd>Shift</kbd> + <kbd>H</kbd></footer>
      <p class="open-source">This is an Open Source project. Inspect the code here: <a href="https://github.com/xXSalamanderXx/Salamander-Userscripts" target="_blank" rel="noopener noreferrer">GitHub</a>.</p>
      <div class="toast" id="toast" role="status" hidden><span id="toastText"></span><button type="button" id="undo">Undo</button></div>
    </section>
  </div>`;

  // Sites that enforce Trusted Types (YouTube, Google, ...) reject plain innerHTML strings.
  let htmlPolicy;
  const trustedHTML = html => {
    if (!window.trustedTypes?.createPolicy) return html;
    try { htmlPolicy ||= trustedTypes.createPolicy('the-words-highlighter', { createHTML: s => s }); } catch { return html; }
    return htmlPolicy.createHTML(html);
  };

  const buildUI = () => {
    const host = document.createElement('div');
    host.id = 'twh-root';
    const root = host.attachShadow({ mode: 'closed' });
    root.innerHTML = trustedHTML(PANEL_HTML);
    const $ = id => root.getElementById(id);
    let editing = null; // index of the word being edited, or null for the default colour

    // One-step undo for removals and colour resets, shown as a toast for a few seconds.
    let undoAction = null;
    let toastTimer = 0;
    const hideToast = () => { clearTimeout(toastTimer); undoAction = null; $('toast').hidden = true; };
    const offerUndo = (text, restore) => {
      undoAction = restore;
      $('toastText').textContent = text;
      $('toast').hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(hideToast, 7000);
    };
    const undo = () => {
      const restore = undoAction;
      hideToast();
      if (!restore) return;
      restore();
      save();
      render();
    };
    const resetWord = i => {
      const w = config.words[i];
      if (!w?.color) return;
      const before = { color: w.color, opacity: w.opacity };
      w.color = w.opacity = null;
      save();
      render();
      offerUndo(`"${w.text}" now uses the default color`, () => {
        const again = config.words.find(x => x.text === w.text);
        if (again) Object.assign(again, before);
      });
    };

    // Style shown in the controls: the default, or the edited word's own/inherited style.
    const current = () => (editing === null ? config : effective(config.words[editing]));
    // Change the default, or give the edited word its own style (starting from the default).
    const setStyle = (key, value) => {
      if (editing === null) { config[key] = value; return; }
      const w = config.words[editing];
      if (!w.color) { w.color = config.color; w.opacity = config.opacity; }
      w[key] = value;
    };

    const swatch = (color, label, removable) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'swatch';
      b.style.setProperty('--c', color);
      b.dataset.color = color.toLowerCase();
      b.setAttribute('aria-label', label);
      b.title = label;
      if (removable) {
        const del = document.createElement('span');
        del.className = 'del';
        del.textContent = '×';
        del.setAttribute('role', 'button');
        del.setAttribute('aria-label', `Remove ${label}`);
        const removeColor = () => {
          const at = config.customColors.findIndex(c => c.toLowerCase() === color.toLowerCase());
          if (at === -1) return;
          config.customColors.splice(at, 1);
          save();
          render();
          offerUndo(`Removed custom color ${color.toUpperCase()}`, () => {
            if (!config.customColors.includes(color)) config.customColors.splice(at, 0, color);
          });
        };
        del.addEventListener('click', e => { e.stopPropagation(); removeColor(); });
        b.addEventListener('keydown', e => { if (e.key === 'Delete' || e.key === 'Backspace') removeColor(); });
        b.title = `${label} (Delete key removes it)`;
        b.append(del);
      }
      b.addEventListener('click', () => setColor(color));
      return b;
    };

    const setColor = color => {
      setStyle('color', color.toLowerCase());
      save();
      render();
    };

    const render = () => {
      if (editing !== null && !config.words[editing]) editing = null;
      const style = current();
      const editedWord = editing === null ? null : config.words[editing];
      $('enabled').checked = config.enabled;
      const blockers = exclusionsFor(config.excludedSites);
      $('banner').hidden = !blockers.length;
      $('bannerText').textContent = `Highlighting is off here: ${blockers.join(', ')} is excluded.`;
      const here = normalizeSite(location.hostname);
      $('excludeHere').hidden = !here || blockers.length > 0;
      $('excludeHere').textContent = `Exclude this site (${here})`;
      $('sites').replaceChildren(...config.excludedSites.map(site => {
        const li = document.createElement('li');
        li.className = 'site';
        const name = document.createElement('span');
        name.textContent = site;
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'remove';
        remove.textContent = '×';
        remove.setAttribute('aria-label', `Stop excluding ${site}`);
        remove.addEventListener('click', () => {
          const at = config.excludedSites.indexOf(site);
          config.excludedSites = config.excludedSites.filter(x => x !== site);
          save();
          render();
          offerUndo(`${site} is no longer excluded`, () => {
            if (!config.excludedSites.includes(site)) config.excludedSites.splice(at, 0, site);
          });
        });
        li.append(name, remove);
        return li;
      }));
      $('wholeWord').checked = config.wholeWord;
      $('caseSensitive').checked = config.caseSensitive;
      $('mode').replaceChildren();
      if (editing === null) {
        $('mode').append(Object.assign(document.createElement('b'), { textContent: 'Default color' }));
        $('modeHint').textContent = 'Used by every word that does not have its own color.';
      } else {
        const b = document.createElement('b');
        b.textContent = `"${editedWord.text}"`;
        $('mode').append('Color for ', b);
        $('modeHint').textContent = editedWord.color
          ? 'This word has its own color. "Use default" puts it back on the default color.'
          : 'This word uses the default color. Pick a color to give it its own.';
      }
      $('done').hidden = editing === null;
      $('useDefault').hidden = !editedWord?.color;

      $('defaults').replaceChildren(...DEFAULT_COLORS.map(([name, c]) => swatch(c, name, false)));
      $('customs').replaceChildren(...config.customColors.map(c => swatch(c, `Custom ${c}`, true)));
      if (!config.customColors.length) {
        const p = document.createElement('span');
        p.className = 'empty';
        p.textContent = 'None saved yet. Pick a color below and save it.';
        $('customs').append(p);
      }
      for (const s of root.querySelectorAll('.swatch')) s.setAttribute('aria-pressed', String(s.dataset.color === style.color.toLowerCase()));

      $('picker').value = style.color;
      $('hex').textContent = style.color.toUpperCase();
      $('saveColor').disabled = config.customColors.some(c => c.toLowerCase() === style.color.toLowerCase());
      $('opacity').value = String(Math.round(style.opacity * 100));
      $('opv').textContent = `${Math.round(style.opacity * 100)}%`;
      paint($('sample'), style);

      $('count').textContent = config.words.length ? `(${config.words.length})` : '';
      $('emptyWords').hidden = config.words.length > 0;
      $('wordsHint').hidden = !config.words.length;
      $('list').replaceChildren(...config.words.map((w, i) => {
        const li = document.createElement('li');
        li.setAttribute('aria-current', String(i === editing));
        const word = document.createElement('button');
        word.type = 'button';
        word.className = 'word';
        word.title = 'Click to change this word’s color';
        const chip = document.createElement('span');
        chip.className = 'hl';
        chip.textContent = w.text;
        paint(chip, effective(w));
        word.append(chip);
        word.addEventListener('click', () => { editing = editing === i ? null : i; render(); });
        li.append(word);
        if (w.color) {
          // One click back to the default colour, without opening the editor.
          const reset = document.createElement('button');
          reset.type = 'button';
          reset.className = 'reset';
          reset.title = `Stop using its own color: "${w.text}" will use the default color`;
          reset.setAttribute('aria-label', `Use the default color for ${w.text}`);
          reset.innerHTML = trustedHTML('<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>');
          reset.append('Default');
          reset.addEventListener('click', () => resetWord(i));
          li.append(reset);
        }
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'remove';
        remove.textContent = '×';
        remove.setAttribute('aria-label', `Remove ${w.text}`);
        remove.addEventListener('click', () => {
          const [gone] = config.words.splice(i, 1);
          if (editing === i) editing = null;
          else if (editing > i) editing--;
          save();
          render();
          offerUndo(`Removed "${gone.text}"`, () => {
            const norm = config.caseSensitive ? t => t : t => t.toLocaleLowerCase();
            if (!config.words.some(x => norm(x.text) === norm(gone.text))) {
              config.words.splice(Math.min(i, config.words.length), 0, gone);
            }
          });
        });
        li.append(remove);
        return li;
      }));
    };

    const paint = (el, s) => {
      el.style.background = fill(s.color, s.opacity);
      el.style.boxShadow = `inset 0 0 0 1px ${stroke(s.color, s.opacity)}`;
    };

    $('add').addEventListener('submit', e => {
      e.preventDefault();
      const text = $('word').value.trim().replace(/\s+/g, ' ');
      if (!text) return;
      const norm = config.caseSensitive ? s => s : s => s.toLocaleLowerCase();
      const existing = config.words.findIndex(w => norm(w.text) === norm(text));
      if (existing === -1) {
        config.words.push({ text, color: null, opacity: null }); // follows the default
        editing = null;
        save();
      } else {
        editing = existing; // already there: jump to it
      }
      $('word').value = '';
      render();
    });
    $('done').addEventListener('click', () => { editing = null; render(); });
    $('useDefault').addEventListener('click', () => resetWord(editing));
    $('undo').addEventListener('click', undo);
    const addSite = value => {
      const site = normalizeSite(value);
      if (!site || !/^[a-z0-9.-]+$/.test(site) || !site.includes('.') && site !== 'localhost') return false;
      if (!config.excludedSites.includes(site)) config.excludedSites.push(site);
      save();
      render();
      return true;
    };
    $('addSite').addEventListener('submit', e => {
      e.preventDefault();
      if (addSite($('site').value)) $('site').value = '';
      else $('site').select();
    });
    $('excludeHere').addEventListener('click', () => addSite(location.hostname));
    $('unexclude').addEventListener('click', () => {
      const blockers = exclusionsFor(config.excludedSites);
      config.excludedSites = config.excludedSites.filter(x => !blockers.includes(x));
      save();
      render();
    });
    $('picker').addEventListener('input', e => {
      setStyle('color', e.target.value.toLowerCase());
      $('hex').textContent = e.target.value.toUpperCase();
      paint($('sample'), current());
      save();
    });
    $('picker').addEventListener('change', render);
    $('saveColor').addEventListener('click', () => {
      const c = current().color.toLowerCase();
      if (!config.customColors.includes(c)) config.customColors.push(c);
      save();
      render();
    });
    $('opacity').addEventListener('input', e => {
      setStyle('opacity', Number(e.target.value) / 100);
      $('opv').textContent = `${e.target.value}%`;
      paint($('sample'), current());
      save();
    });
    $('opacity').addEventListener('change', render);
    for (const id of ['enabled', 'wholeWord', 'caseSensitive']) {
      $(id).addEventListener('change', e => { config[id] = e.target.checked; save(); });
    }

    const close = () => { host.remove(); ui = null; };
    $('close').addEventListener('click', close);
    $('backdrop').addEventListener('mousedown', e => { if (e.target === $('backdrop')) close(); });
    // Keep the page's own shortcuts from firing while typing in the panel.
    for (const type of ['keydown', 'keyup', 'keypress']) {
      root.addEventListener(type, e => {
        e.stopPropagation();
        if (type !== 'keydown') return;
        if (e.key === 'Escape') close();
        const typing = e.composedPath()[0]?.matches?.('input:not([type=range]):not([type=checkbox]):not([type=color])');
        if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === 'z' && !typing && undoAction) {
          e.preventDefault();
          undo();
        }
      });
    }

    document.documentElement.append(host);
    render();
    $('word').focus();
    return { render, close };
  };

  const toggleUI = () => { if (ui) ui.close(); else ui = buildUI(); };

  if (isTop) {
    GM_registerMenuCommand('Words Highlighter settings', toggleUI);
    addEventListener('keydown', e => {
      if (e.altKey && e.shiftKey && !e.ctrlKey && !e.metaKey && e.code === 'KeyH') {
        e.preventDefault();
        toggleUI();
      }
    }, true);
  }

  // Changes made in another tab or frame apply here too.
  if (typeof GM_addValueChangeListener === 'function') {
    GM_addValueChangeListener(KEY, (name, oldValue, newValue) => {
      // Frames in the same tab are separate instances, so compare instead of trusting "remote".
      if (JSON.stringify(newValue) === JSON.stringify(config)) return;
      config = load();
      apply();
      ui?.render();
    });
  }

  apply();
})();
