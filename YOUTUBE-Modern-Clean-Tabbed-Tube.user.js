// ==UserScript==
// @name         YOUTUBE-Modern-Clean-Tabbed-Tube
// @namespace    https://github.com/xXSalamanderXx/Salamander-Userscripts
// @version      3.2.10
// @description  Rounded YouTube tabs with a configurable default panel.
// @updateURL    https://raw.githubusercontent.com/xXSalamanderXx/Salamander-Userscripts/main/YOUTUBE-Modern-Clean-Tabbed-Tube.user.js
// @downloadURL  https://raw.githubusercontent.com/xXSalamanderXx/Salamander-Userscripts/main/YOUTUBE-Modern-Clean-Tabbed-Tube.user.js
// @author       xXSalamanderXx
// @license      MIT
// @match        https://www.youtube.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=youtube.com
// @run-at       document-start
// @grant        GM_addElement
// @grant        GM_registerMenuCommand
// @grant        GM_getValue
// @grant        GM_setValue
// @noframes
// @exclude      /^https?:\/\/\w+\.youtube\.com\/live_chat.*$/
// @exclude      /^https?:\/\/\S+\.(txt|png|jpg|jpeg|gif|xml|svg|manifest|log|ini)[^\/]*$/
// @require      https://cdn.jsdelivr.net/gh/cyfung1031/userscript-supports@c2b707e4977f77792042d4a5015fb188aae4772e/library/nextBrowserTick.min.js
// ==/UserScript==


if (typeof trustedTypes !== 'undefined' && trustedTypes.defaultPolicy === null) {
  let s = s => s;
  trustedTypes.createPolicy('default', { createHTML: s, createScriptURL: s, createScript: s });
}

const defaultPolicy = (typeof trustedTypes !== 'undefined' && trustedTypes.defaultPolicy) || { createHTML: s => s };
function createHTML(s) {
  return defaultPolicy.createHTML(s);
}

let trustHTMLErr = null;
try {
  document.createElement('div').innerHTML = createHTML('1');
} catch (e) {
  trustHTMLErr = e;
}

if (trustHTMLErr) {
  console.log(`trustHTMLErr`, trustHTMLErr);
  trustHTMLErr(); // exit userscript
}


// -----------------------------------------------------------------------------------------------------------------------------

const VAL_ROUNDED_A1 = 12;

const executionScript = (communicationKey) => {

  const DEBUG_5084 = false;
  const DEBUG_5085 = false;
  const DEBUG_handleNavigateFactory = false;
  const TAB_AUTO_SWITCH_TO_COMMENTS = false;


  if (typeof trustedTypes !== 'undefined' && trustedTypes.defaultPolicy === null) {
    let s = s => s;
    trustedTypes.createPolicy('default', { createHTML: s, createScriptURL: s, createScript: s });
  }
  
  const defaultPolicy = (typeof trustedTypes !== 'undefined' && trustedTypes.defaultPolicy) || { createHTML: s => s };
  function createHTML(s) {
    return defaultPolicy.createHTML(s);
  }

  let trustHTMLErr = null;
  try {
    document.createElement('div').innerHTML = createHTML('1');
  } catch (e) {
    trustHTMLErr = e;
  }

  if (trustHTMLErr) {
    console.log(`trustHTMLErr`, trustHTMLErr);
    trustHTMLErr(); // exit userscript
  }

  try {

    let executionFinished = 0;

    if (typeof CustomElementRegistry === 'undefined') return;
    if (CustomElementRegistry.prototype.define000) return;
    if (typeof CustomElementRegistry.prototype.define !== 'function') return;

    /** @type {HTMLElement} */
    const HTMLElement_ = HTMLElement.prototype.constructor;

    /**
     *  @param {Element} elm
     * @param {string} selector
     * @returns {Element | null}
     *  */
    const qsOne = (elm, selector) => {
      return HTMLElement_.prototype.querySelector.call(elm, selector);
    }

    /**
     *  @param {Element} elm
     * @param {string} selector
     * @returns {NodeListOf<Element>}
     *  */
    const qsAll = (elm, selector) => {
      return HTMLElement_.prototype.querySelectorAll.call(elm, selector);
    }

    const defineProperties = (p, o) => {
      if (!p) {
        console.warn(`defineProperties ERROR: Prototype is undefined`);
        return;
      }
      for (const k of Object.keys(o)) {
        if (!o[k]) {
          console.warn(`defineProperties ERROR: Property ${k} is undefined`);
          delete o[k];
        }
      }
      return Object.defineProperties(p, o);
    }

    const replaceChildrenPolyfill = function replaceChildren(...new_children) {
      let el = this.firstChild;
      while (el) {
        const next = el.nextSibling;
        el.remove();
        el = next;
      }
      this.append(...new_children);
    };

    const pdsBaseDF = Object.getOwnPropertyDescriptors(DocumentFragment.prototype);

    if (pdsBaseDF.replaceChildren) {
      defineProperties(DocumentFragment.prototype, {
        replaceChildren000: pdsBaseDF.replaceChildren,
      });
    } else {
      DocumentFragment.prototype.replaceChildren000 = replaceChildrenPolyfill;
    }


    const pdsBaseNode = Object.getOwnPropertyDescriptors(Node.prototype);
    // console.log(pdsBaseElement.setAttribute, pdsBaseElement.getAttribute)
    if (!pdsBaseNode.appendChild000 && !pdsBaseNode.insertBefore000) {
      defineProperties(Node.prototype, {
        appendChild000: pdsBaseNode.appendChild,
        insertBefore000: pdsBaseNode.insertBefore
      });
    }

    // class BaseElement extends Element{

    // }
    const pdsBaseElement = Object.getOwnPropertyDescriptors(Element.prototype);
    // console.log(pdsBaseElement.setAttribute, pdsBaseElement.getAttribute)

    if (!pdsBaseElement.setAttribute000 && !pdsBaseElement.querySelector000) {

      const nPdsElement = {
        setAttribute000: pdsBaseElement.setAttribute,
        getAttribute000: pdsBaseElement.getAttribute,
        hasAttribute000: pdsBaseElement.hasAttribute,
        removeAttribute000: pdsBaseElement.removeAttribute,
        querySelector000: pdsBaseElement.querySelector,
      };

      if (pdsBaseElement.replaceChildren) {
        nPdsElement.replaceChildren000 = pdsBaseElement.replaceChildren;
      } else {
        Element.prototype.replaceChildren000 = replaceChildrenPolyfill;
      }

      defineProperties(Element.prototype, nPdsElement);
    }

    Element.prototype.setAttribute111 = function (p, v) {
      v = `${v}`;
      if (this.getAttribute000(p) === v) return;
      this.setAttribute000(p, v)
    }

    Element.prototype.incAttribute111 = function (p){
      let v = +this.getAttribute000(p) || 0;
      v = v > 1e9 ? v + 1 : 9;
      this.setAttribute000(p, `${v}`);
      return v;
    }

    Element.prototype.assignChildren111 = function (previousSiblings, node, nextSiblings) {
      // assume all previousSiblings, node, and nextSiblings are on the page
      //  -> only remove triggering is needed
      let nodeList = [];
      for (let t = this.firstChild; t instanceof Node; t = t.nextSibling) {
        if (t === node) continue;
        nodeList.push(t);
      }

      inPageRearrange = true;
      if (node.parentNode === this) {
        let fm = new DocumentFragment();
        if (nodeList.length > 0) {
          fm.replaceChildren000(...nodeList);
          // nodeList.length = 0;
        }
        // nodeList = null;
        if (previousSiblings && previousSiblings.length > 0) {
          fm.replaceChildren000(...previousSiblings);
          this.insertBefore000(fm, node);
        }
        if (nextSiblings && nextSiblings.length > 0) {
          fm.replaceChildren000(...nextSiblings);
          this.appendChild000(fm);
        }
        fm.replaceChildren000();
        fm = null;
      } else {
        if (!previousSiblings) previousSiblings = [];
        if (!nextSiblings) nextSiblings = [];
        this.replaceChildren000(...previousSiblings, node, ...nextSiblings);
      }
      inPageRearrange = false;
      if (nodeList.length > 0) {
        for (const t of nodeList) {
          if (t instanceof Element && t.isConnected === false) t.remove(); // remove triggering
        }
      }
      nodeList.length = 0;
      nodeList = null;
    }

    let secondaryInnerHold = 0;

    const secondaryInnerFn = (cb) => {
      if (secondaryInnerHold) {
        secondaryInnerHold++;
        let err, r;
        try {
          r = cb();
        } catch (e) {
          err = e;
        }
        secondaryInnerHold--;
        if (err) throw err;
        return r;
      } else {
        const ea = document.querySelector("#secondary-inner");
        const eb = document.querySelector("secondary-wrapper#secondary-inner-wrapper");
        if (ea && eb) {
          secondaryInnerHold++;
          let err, r;
          ea.id = "secondary-inner-";
          eb.id = "secondary-inner";
          try {
            r = cb();
          } catch (e) {
            err = e;
          }
          ea.id = "secondary-inner";
          eb.id = "secondary-inner-wrapper";
          secondaryInnerHold--;
          if (err) throw err;
          return r;
        } else {
          return cb();
        }
      }
    }

    // ==============================================================================================================================================================================================================================================================================

    const DISABLE_FLAGS_SHADYDOM_FREE = true;

    /**
     * 
     * Minified Code from https://greasyfork.org/en/scripts/475632-ytconfighacks/code (ytConfigHacks)
     * Date: 2024.04.17
     * Minifier: https://www.toptal.com/developers/javascript-minifier
     * 
     */
    (() => {
      let e = "undefined" != typeof unsafeWindow ? unsafeWindow : this instanceof Window ?
        this : window; if (!e._ytConfigHacks) {
          let t = 4; class n extends Set {
            add(e) {
              if (t <= 0) return console.warn(
                "yt.config_ is already applied on the page."); "function" == typeof e && super.add(e)
            }
          } let a = (async () => { })()
            .constructor, i = e._ytConfigHacks = new n, l = () => { let t = e.ytcsi.originalYtcsi; t && (e.ytcsi = t, l = null) },
            c = null, o = () => {
              if (t >= 1) {
                let n = (e.yt || 0).config_ || (e.ytcfg || 0).data_ || 0; if ("string" == typeof n.
                  INNERTUBE_API_KEY && "object" == typeof n.EXPERIMENT_FLAGS) for (let a of (--t <= 0 && l && l(), c = !0, i)) a(n)
              }
            }, f = 1,
            d = t => {
              if (t = t || e.ytcsi) return e.ytcsi = new Proxy(t, { get: (e, t, n) => "originalYtcsi" === t ? e : (o(), c && --f <= 0 && l && l(), e[t]) })
                , !0
            }; d() || Object.defineProperty(e, "ytcsi", {
              get() { }, set: t => (t && (delete e.ytcsi, d(t)), !0), enumerable: !1, configurable: !0
            }); let { addEventListener: s, removeEventListener: y } = Document.prototype; function r(t) {
              o(),
                t && e.removeEventListener("DOMContentLoaded", r, !1)
            } new a(e => {
              if ("undefined" != typeof AbortSignal) s.call(document,
                "yt-page-data-fetched", e, { once: !0 }), s.call(document, "yt-navigate-finish", e, { once: !0 }), s.call(document, "spfdone", e,
                  { once: !0 }); else {
                let t = () => {
                  e(), y.call(document, "yt-page-data-fetched", t, !1), y.call(document, "yt-navigate-finish", t, !1),
                    y.call(document, "spfdone", t, !1)
                }; s.call(document, "yt-page-data-fetched", t, !1), s.call(document, "yt-navigate-finish", t, !1),
                  s.call(document, "spfdone", t, !1)
              }
            }).then(o), new a(e => {
              if ("undefined" != typeof AbortSignal) s.call(document, "yt-action", e,
                { once: !0, capture: !0 }); else { let t = () => { e(), y.call(document, "yt-action", t, !0) }; s.call(document, "yt-action", t, !0) }
            }).then(o),
              a.resolve().then(() => { "loading" !== document.readyState ? r() : e.addEventListener("DOMContentLoaded", r, !1) })
        }
    })();

    let configOnce = false;
    window._ytConfigHacks.add((config_) => {
      if (configOnce) return;
      configOnce = true;

      const EXPERIMENT_FLAGS = config_.EXPERIMENT_FLAGS || 0;
      const EXPERIMENTS_FORCED_FLAGS = config_.EXPERIMENTS_FORCED_FLAGS || 0;
      for (const flags of [EXPERIMENT_FLAGS, EXPERIMENTS_FORCED_FLAGS]) {
        if (flags) {
          // flags.kevlar_watch_metadata_refresh_no_old_secondary_data = false;
          // flags.live_chat_overflow_hide_chat = false;
          flags.web_watch_chat_hide_button_killswitch = false;
          flags.web_watch_theater_chat = false; // for re-openable chat (ytd-watch-flexy's liveChatCollapsed is always undefined)
          flags.suppress_error_204_logging = true;
          flags.kevlar_watch_grid = false;  // A/B testing for watch grid

          if (DISABLE_FLAGS_SHADYDOM_FREE) {
            flags.enable_shadydom_free_scoped_node_methods = false;
            flags.enable_shadydom_free_scoped_query_methods = false;
            flags.enable_shadydom_free_scoped_readonly_properties_batch_one = false;
            flags.enable_shadydom_free_parent_node = false;
            flags.enable_shadydom_free_children = false;
            flags.enable_shadydom_free_last_child = false;
          }
        }
      }

    });

    // ==============================================================================================================================================================================================================================================================================


    /* globals WeakRef:false */

    /** @type {(o: Object | null) => WeakRef | null} */
    const mWeakRef = typeof WeakRef === 'function' ? (o => o ? new WeakRef(o) : null) : (o => o || null); // typeof InvalidVar == 'undefined'

    /** @type {(wr: Object | null) => Object | null} */
    const kRef = (wr => (wr && wr.deref) ? wr.deref() : wr);


    /** @type {globalThis.PromiseConstructor} */
    const Promise = (async () => { })().constructor; // YouTube hacks Promise in WaterFox Classic and "Promise.resolve(0)" nevers resolve.

    const delayPn = delay => new Promise((fn => setTimeout(fn, delay)));

    const fxOperator = (proto, propertyName) => {
      let propertyDescriptorGetter = null;
      try {
        propertyDescriptorGetter = Object.getOwnPropertyDescriptor(proto, propertyName).get;
      } catch (e) { }
      return typeof propertyDescriptorGetter === 'function' ? (e) => propertyDescriptorGetter.call(e) : (e) => e[propertyName];
    };

    const nodeParent = fxOperator(Node.prototype, 'parentNode');

    const insp = o => o ? (o.polymerController || o.inst || o || 0) : (o || 0);

    const setTimeout_ = setTimeout.bind(window);

    const PromiseExternal = ((resolve_, reject_) => {
      const h = (resolve, reject) => { resolve_ = resolve; reject_ = reject };
      return class PromiseExternal extends Promise {
        constructor(cb = h) {
          super(cb);
          if (cb === h) {
            /** @type {(value: any) => void} */
            this.resolve = resolve_;
            /** @type {(reason?: any) => void} */
            this.reject = reject_;
          }
        }
      };
    })();

    const _querySelector = HTMLElement.prototype.__shady_native_querySelector || HTMLElement.prototype.querySelector;
    const closestFromAnchor = HTMLElement.prototype.closest;

    // ------------------------------------------------------------------------ nextBrowserTick ------------------------------------------------------------------------
    var nextBrowserTick = void 0 !== nextBrowserTick && nextBrowserTick.version >= 2 ? nextBrowserTick : (() => {
       "use strict"; const e = "undefined" != typeof self ? self : "undefined" != typeof global ? global : this; 
       let t = !0; if (! function n(s) {
         return s ? t = !1 : e.postMessage && !e.importScripts && e.addEventListener ? (e.addEventListener("message", n, !1), e.postMessage("$$$", "*"), e.removeEventListener("message", n, !1), t) : void 0 
        }()) return void console.warn("Your browser environment cannot use nextBrowserTick");
         const n = (async () => {})().constructor; let s = null; 
         const o = new Map, { floor: r, random: i } = Math; let l;
        do { l = `$$nextBrowserTick$$${(i()+8).toString().slice(2)}$$` } while (l in e); const a = l,
        c = a.length + 9;
        e[a] = 1;
        e.addEventListener("message", (e => { if (0 !== o.size) { const t = (e || 0).data; if ("string" == typeof t && t.length === c && e.source === (e.target || 1)) { const e = o.get(t);
            e && ("p" === t[0] && (s = null), o.delete(t), e()) } } }), !1); const d = (t = o) => { if (t === o) { if (s) return s; let t;
        do { t = `p${a}${r(314159265359*i()+314159265359).toString(36)}` } while (o.has(t)); return s = new n((e => { o.set(t, e) })), e.postMessage(t, "*"), t = null, s } { let n;
        do { n = `f${a}${r(314159265359*i()+314159265359).toString(36)}` } while (o.has(n));
        o.set(n, t), e.postMessage(n, "*") } }; return d.version = 2, d })();

    // ------------------------------------------------------------------------ nextBrowserTick ------------------------------------------------------------------------

    const isPassiveArgSupport = (typeof IntersectionObserver === 'function');
    // const bubblePassive = isPassiveArgSupport ? { capture: false, passive: true } : false;
    const capturePassive = isPassiveArgSupport ? { capture: true, passive: true } : true;



    class Attributer {
      constructor(list) {
        this.list = list;
        this.flag = 0;
      }
      makeString() {
        let k = 1;
        let s = '';
        let i = 0;
        while (this.flag >= k) {
          if (this.flag & k) {
            s += this.list[i];
          }
          i++;
          k <<= 1;
        }
        return s;
      }
    }

    const mLoaded = new Attributer('icp');

    const wrSelfMap = new WeakMap();

    /** @type {Object.<string, Element | null>} */
    const elements = new Proxy({
      related: null,
      comments: null,
      infoExpander: null,
    }, {
      get(target, prop) {
        return kRef(target[prop]);
      },
      set(target, prop, value) {
        if (value) {
          let wr = wrSelfMap.get(value);
          if (!wr) {
            wr = mWeakRef(value);
            wrSelfMap.set(value, wr);
          }
          target[prop] = wr;
        } else {
          target[prop] = null;
        }
        return true;
      }
    });
    const getMainInfo = () => {
      const infoExpander = elements.infoExpander;
      if (!infoExpander) return null;
      const mainInfo = infoExpander.matches('[tyt-main-info]') ? infoExpander : infoExpander.querySelector000('[tyt-main-info]');
      return mainInfo || null;
    }
    const asyncWrap = (asyncFn) => {
      return () => {
        Promise.resolve().then(asyncFn);
      };
    }


    let pageType = null;

    let pageLang = 'en';
    const langWords = {
  'en': {
    'info': 'Info',
    'videos': 'Videos',
    'playlist': 'Playlist'
  }
};

    const svgComments = `<path d="M80 27H12A12 12 90 0 0 0 39v42a12 12 90 0 0 12 12h12v20a2 2 90 0 0 3.4 2L47 93h33a12 
  12 90 0 0 12-12V39a12 12 90 0 0-12-12zM20 47h26a2 2 90 1 1 0 4H20a2 2 90 1 1 0-4zm52 28H20a2 2 90 1 1 0-4h52a2 2 90 
  1 1 0 4zm0-12H20a2 2 90 1 1 0-4h52a2 2 90 1 1 0 4zm36-58H40a12 12 90 0 0-12 12v6h52c9 0 16 7 16 16v42h0v4l7 7a2 2 90 
  0 0 3-1V71h2a12 12 90 0 0 12-12V17a12 12 90 0 0-12-12z"/>`.trim();

    const svgVideos = `<path d="M89 10c0-4-3-7-7-7H7c-4 0-7 3-7 7v70c0 4 3 7 7 7h75c4 0 7-3 7-7V10zm-62 2h13v10H27V12zm-9 
  66H9V68h9v10zm0-56H9V12h9v10zm22 56H27V68h13v10zm-3-25V36c0-2 2-3 4-2l12 8c2 1 2 4 0 5l-12 8c-2 1-4 0-4-2zm25 
  25H49V68h13v10zm0-56H49V12h13v10zm18 56h-9V68h9v10zm0-56h-9V12h9v10z"/>`.trim();

    const svgInfo = `<path d="M30 0C13.3 0 0 13.3 0 30s13.3 30 30 30 30-13.3 30-30S46.7 0 30 0zm6.2 46.6c-1.5.5-2.6 
  1-3.6 1.3a10.9 10.9 0 0 1-3.3.5c-1.7 0-3.3-.5-4.3-1.4a4.68 4.68 0 0 1-1.6-3.6c0-.4.2-1 .2-1.5a20.9 20.9 90 0 1 
  .3-2l2-6.8c.1-.7.3-1.3.4-1.9a8.2 8.2 90 0 0 .3-1.6c0-.8-.3-1.4-.7-1.8s-1-.5-2-.5a4.53 4.53 0 0 0-1.6.3c-.5.2-1 
  .2-1.3.4l.6-2.1c1.2-.5 2.4-1 3.5-1.3s2.3-.6 3.3-.6c1.9 0 3.3.6 4.3 1.3s1.5 2.1 1.5 3.5c0 .3 0 .9-.1 1.6a10.4 10.4 
  90 0 1-.4 2.2l-1.9 6.7c-.2.5-.2 1.1-.4 1.8s-.2 1.3-.2 1.6c0 .9.2 1.6.6 1.9s1.1.5 2.1.5a6.1 6.1 90 0 0 1.5-.3 9 9 90 
  0 0 1.4-.4l-.6 2.2zm-3.8-35.2a1 1 0 010 8.6 1 1 0 010-8.6z"/>`.trim();

    const svgPlayList = `<path d="M0 3h12v2H0zm0 4h12v2H0zm0 4h8v2H0zm16 0V7h-2v4h-4v2h4v4h2v-4h4v-2z"/>`.trim();

    /*
      const svgDiag1 = `<svg stroke="currentColor" fill="none"><path d="M8 2h2v2M7 5l3-3m-6 8H2V8m0 2l3-3"/></svg>`;
      const svgDiag2 = `<svg stroke="currentColor" fill="none"><path d="M7 3v2h2M7 5l3-3M5 9V7H3m-1 3l3-3"/></svg>`;


      const getGMT = () => {
        let m = new Date('2023-01-01T00:00:00Z');
        return m.getDate() === 1 ? `+${m.getHours()}` : `-${24 - m.getHours()}`;
      };
    */

    function getWord(tag) {
      return langWords[pageLang][tag] || langWords['en'][tag] || '';
    }

    const svgElm = (w, h, vw, vh, p, m) => `<svg${m ? ` class=${m}` : ''} width="${w}" height="${h}" viewBox="0 0 ${vw} ${vh}" preserveAspectRatio="xMidYMid meet">${p}</svg>`

    let hiddenTabsByUserCSS = 0;

    function getTabsHTML() {

      const sTabBtnVideos = `${svgElm(16, 16, 90, 90, svgVideos)}<span>${getWord('videos')}</span>`;
      const sTabBtnInfo = `${svgElm(16, 16, 60, 60, svgInfo)}<span>${getWord('info')}</span>`;
      const sTabBtnPlayList = `${svgElm(16, 16, 20, 20, svgPlayList)}<span>${getWord('playlist')}</span>`;

      let str1 = `
        <paper-ripple class="style-scope yt-icon-button">
            <div id="background" class="style-scope paper-ripple" style="opacity:0;"></div>
            <div id="waves" class="style-scope paper-ripple"></div>
        </paper-ripple>
        `;

      let str_fbtns = `
    <div class="font-size-right">
    <div class="font-size-btn font-size-plus" tyt-di="8rdLQ">
    <svg width="12" height="12" viewbox="0 0 50 50" preserveAspectRatio="xMidYMid meet" 
    stroke="currentColor" stroke-width="6" stroke-linecap="round" vector-effect="non-scaling-size">
      <path d="M12 25H38M25 12V38"/>
    </svg>
    </div><div class="font-size-btn font-size-minus" tyt-di="8rdLQ">
    <svg width="12" height="12" viewbox="0 0 50 50" preserveAspectRatio="xMidYMid meet"
    stroke="currentColor" stroke-width="6" stroke-linecap="round" vector-effect="non-scaling-size">
      <path d="M12 25h26"/>
    </svg>
    </div>
    </div>
    `.replace(/[\r\n]+/g, '');

      const str_tabs = [
        `<a href="#" id="tab-btn1" tyt-di="q9Kjc" tyt-tab-content="#tab-info" class="tab-btn${(hiddenTabsByUserCSS & 1) === 1 ? ' tab-btn-hidden' : ''}">${sTabBtnInfo}${str1}${str_fbtns}</a>`,
        `<a href="#" id="tab-btn3" tyt-di="q9Kjc" tyt-tab-content="#tab-comments" class="tab-btn${(hiddenTabsByUserCSS & 2) === 2 ? ' tab-btn-hidden' : ''}">${svgElm(16, 16, 120, 120, svgComments)}<span id="tyt-cm-count">Comments</span>${str1}${str_fbtns}</a>`,
        `<a href="#" id="tab-btn4" tyt-di="q9Kjc" tyt-tab-content="#tab-videos" class="tab-btn${(hiddenTabsByUserCSS & 4) === 4 ? ' tab-btn-hidden' : ''}">${sTabBtnVideos}${str1}${str_fbtns}</a>`,
        `<a href="#" id="tab-btn5" tyt-di="q9Kjc" tyt-tab-content="#tab-list" class="tab-btn tab-btn-hidden">${sTabBtnPlayList}${str1}${str_fbtns}</a>`
      ].join('');

      let addHTML = `
        <div id="right-tabs">
            <tabview-view-pos-thead></tabview-view-pos-thead>
            <header>
                <div id="material-tabs">
                    ${str_tabs}
                </div>
            </header>
            <div class="tab-content">
                <div id="tab-info" class="tab-content-cld tab-content-hidden" tyt-hidden userscript-scrollbar-render></div>
                <div id="tab-comments" class="tab-content-cld tab-content-hidden" tyt-hidden userscript-scrollbar-render></div>
                <div id="tab-videos" class="tab-content-cld tab-content-hidden" tyt-hidden userscript-scrollbar-render></div>
                <div id="tab-list" class="tab-content-cld tab-content-hidden" tyt-hidden userscript-scrollbar-render></div>
            </div>
        </div>
        `;

      return addHTML;

    }


    function getLang() {
  return 'en';
}

function getLangForPage() {
  pageLang = 'en';
}

    /** @type {Object.<string, number>} */
    const _locks = {}

    const lockGet = new Proxy(_locks,
      {
        get(target, prop) {
          return (target[prop] || 0);
        },
        set(target, prop, val) {
          return true;
        }
      }
    );

    const lockSet = new Proxy(_locks,
      {
        get(target, prop) {
          if (target[prop] > 1e9) target[prop] = 9;
          return (target[prop] = (target[prop] || 0) + 1);
        },
        set(target, prop, val) {
          return true;
        }
      }
    );

    // note: xxxxxxxxxAsyncLock is not expected for calling multiple time in a short period.
    //       it is just to split the process into microTasks.

    const videosElementProvidedPromise = new PromiseExternal();
    const navigateFinishedPromise = new PromiseExternal();

    let isRightTabsInserted = false;
    const rightTabsProvidedPromise = new PromiseExternal();

    const infoExpanderElementProvidedPromise = new PromiseExternal();

    const pluginsDetected = {}
    const pluginDetectObserver = new MutationObserver((mutations)=>{
      let changeOnRoot = false;
      let newPlugins = [];
      const attributeChangedSet = new Set();
      for (const mutation of mutations) {
        if (mutation.target === document) changeOnRoot = true;
        let detected = "";
        switch (mutation.attributeName) {
          case "data-ytlstm-new-layout":
          case "data-ytlstm-overlay-text-shadow":
          case "data-ytlstm-theater-mode":
            detected = "external.ytlstm"; // YouTube Livestreams Theater Mode
            attributeChangedSet.add(detected);
            break;
        }
        if (detected && !pluginsDetected[detected]) {
          pluginsDetected[detected] = true;
          newPlugins.push(detected);
        }
      }
      if (elements.flexy && attributeChangedSet.has("external.ytlstm")) {
        elements.flexy.setAttribute("tyt-external-ytlstm",
          document.querySelector("[data-ytlstm-theater-mode]") ? "1" : "0"
        );
      }
      if (changeOnRoot) {
        // prevent change of document.body
        pluginDetectObserver.observe(document.body, { attributes: true });
      }
      for (const detected of newPlugins) {
        const pluginItem = plugin[`${detected}`];
        if (pluginItem) {
          pluginItem.activate();
        } else {
          console.warn(`No Plugin Activator for ${detected}`)
        }
      }
    });

    pluginDetectObserver.observe(document.documentElement, { attributes: true });
    if (document.body) pluginDetectObserver.observe(document.body, { attributes: true });
    navigateFinishedPromise.then(()=>{
      pluginDetectObserver.observe(document.documentElement, { attributes: true });
      if (document.body) pluginDetectObserver.observe(document.body, { attributes: true });
    });


    const funcCanCollapse = function (s) {
      // if (!s) return;
      const content = this.content || this.$.content;
      this.canToggle = this.shouldUseNumberOfLines && (this.alwaysCollapsed || this.collapsed || (this.isToggled === false))
        ? this.alwaysToggleable || this.isToggled || (content && content.offsetHeight < content.scrollHeight)
        : this.alwaysToggleable || this.isToggled || (content && content.scrollHeight > this.collapsedHeight)
    };

    const aoChatAttrChangeFn = async (lockId) => {
      if (lockGet['aoChatAttrAsyncLock'] !== lockId) return;

      const chatElm = elements.chat;
      const ytdFlexyElm = elements.flexy;
      // console.log(1882, chatElm, ytdFlexyElm)
      if (chatElm && ytdFlexyElm) {

        if (ytdFlexyElm.hasAttribute('data-mctt-live-watch')) {
          ytdFlexyElm.removeAttribute000('tyt-chat-collapsed');
          ytdFlexyElm.removeAttribute000('tyt-chat');
          return;
        }
        const isChatCollapsed = chatElm.hasAttribute000('collapsed');
        if (isChatCollapsed) {

          ytdFlexyElm.setAttribute111('tyt-chat-collapsed', '')
        } else {

          ytdFlexyElm.removeAttribute000('tyt-chat-collapsed')
        }

        ytdFlexyElm.setAttribute111('tyt-chat', isChatCollapsed ? '-' : '+');

      }
    };

    // const aoInfoAttrChangeFn = async (lockId) => {
    //   if (lockGet['aoInfoAttrAsyncLock'] !== lockId) return;
    // };

    // const zoInfoAttrChangeFn = async (lockId) => {
    //   if (lockGet['zoInfoAttrAsyncLock'] !== lockId) return;
    // };

    const aoPlayListAttrChangeFn = async (lockId) => {
      if (lockGet['aoPlayListAttrAsyncLock'] !== lockId) return;

      const playlistElm = elements.playlist;
      const ytdFlexyElm = elements.flexy;
      // console.log(1882, chatElm, ytdFlexyElm)
      let doAttributeChange = 0;
      if (playlistElm && ytdFlexyElm) {
        if (playlistElm.closest("[hidden]")) {
          doAttributeChange = 2;
        } else if (playlistElm.hasAttribute000('collapsed')) {
          doAttributeChange = 2;
        } else {
          doAttributeChange = 1;
        }
      }else if(ytdFlexyElm){
        doAttributeChange = 2;
      }
      if (doAttributeChange === 1) {
        if (ytdFlexyElm.getAttribute000('tyt-playlist-expanded') !== "") {
          ytdFlexyElm.setAttribute111('tyt-playlist-expanded', '')
        }
      } else if (doAttributeChange === 2) {
        if (ytdFlexyElm.hasAttribute000('tyt-playlist-expanded')) {
          ytdFlexyElm.removeAttribute000('tyt-playlist-expanded');
        }
      }
    };

    const aoChat = new MutationObserver(()=>{
      Promise.resolve(lockSet['aoChatAttrAsyncLock']).then(aoChatAttrChangeFn).catch(console.warn);
    });

    // const aoInfo = new MutationObserver(()=>{
    //   Promise.resolve(lockSet['aoInfoAttrAsyncLock']).then(aoInfoAttrChangeFn).catch(console.warn);
    // });

    // const zoInfo = new MutationObserver(()=>{
    //   Promise.resolve(lockSet['zoInfoAttrAsyncLock']).then(zoInfoAttrChangeFn).catch(console.warn);
    // });

    const aoPlayList = new MutationObserver(()=>{
      Promise.resolve(lockSet['aoPlayListAttrAsyncLock']).then(aoPlayListAttrChangeFn).catch(console.warn);
    });

    const aoComment = new MutationObserver(async (mutations) => {
      const commentsArea = elements.comments;
      const ytdFlexyElm = elements.flexy;

      //tyt-comments-video-id //tyt-comments-data-status // hidden
      if (!commentsArea) return;
      let bfHidden = false;
      let bfCommentsVideoId = false;
      let bfCommentDisabled = false;
      for (const mutation of mutations) {
        if (mutation.attributeName === 'hidden' && mutation.target === commentsArea) {
          bfHidden = true;
        } else if (mutation.attributeName === 'tyt-comments-video-id' && mutation.target === commentsArea) {
          bfCommentsVideoId = true;
        } else if (mutation.attributeName === 'tyt-comments-data-status' && mutation.target === commentsArea) {
          bfCommentDisabled = true;
        }
      }

      if (bfHidden) {

        if (!commentsArea.hasAttribute000('hidden')) {
          Promise.resolve(commentsArea).then(eventMap['settingCommentsVideoId']).catch(console.warn);
        }

        Promise.resolve(lockSet['removeKeepCommentsScrollerLock']).then(removeKeepCommentsScroller).catch(console.warn);
      }

      if ((bfHidden || bfCommentsVideoId || bfCommentDisabled) && ytdFlexyElm) {

        const commentsDataStatus = +commentsArea.getAttribute000('tyt-comments-data-status');
        if (commentsDataStatus === 2) {
          ytdFlexyElm.setAttribute111('tyt-comment-disabled', '')
        } else if (commentsDataStatus === 1) {
          ytdFlexyElm.removeAttribute000('tyt-comment-disabled')
        }

        Promise.resolve(lockSet['checkCommentsShouldBeHiddenLock']).then(eventMap['checkCommentsShouldBeHidden']).catch(console.warn);


        const lockId = lockSet['rightTabReadyLock01'];
        await rightTabsProvidedPromise.then();
        if (lockGet['rightTabReadyLock01'] !== lockId) return;
        
        if (elements.comments !== commentsArea) return;
        if (commentsArea.isConnected === false) return;
        // console.log(7932, 'comments');

        if (commentsArea.closest('#tab-comments')) {
          const shouldTabVisible = !commentsArea.closest('[hidden]');
          document.querySelector('[tyt-tab-content="#tab-comments"]').classList.toggle('tab-btn-hidden', !shouldTabVisible);
        }

      }


    });

    const ioComment = new IntersectionObserver((entries) => {

      for (const entry of entries) {
        const target = entry.target;
        const cnt = insp(target);
        if (entry.isIntersecting && target instanceof HTMLElement_ && typeof cnt.calculateCanCollapse === 'function') {
          lockSet['removeKeepCommentsScrollerLock'];
          cnt.calculateCanCollapse(true);
          target.setAttribute111('io-intersected', '');
          const ytdFlexyElm = elements.flexy;
          if (ytdFlexyElm && !ytdFlexyElm.hasAttribute000('keep-comments-scroller')) {
            ytdFlexyElm.setAttribute111('keep-comments-scroller', '');
          }
        } else if (target.hasAttribute000('io-intersected')) {

          target.removeAttribute000('io-intersected');
        }
      }

    }, {
      threshold: [0],
      rootMargin: "32px" // enlarging viewport for getting intersection earlier
    });


    let bFixForResizedTabLater = false;
    let lastRoRightTabsWidth = 0;
    const roRightTabs = new ResizeObserver((entries) => {
      const entry = entries[entries.length - 1];
      const width = Math.round(entry.borderBoxSize.inlineSize);
      if (lastRoRightTabsWidth !== width) {
        lastRoRightTabsWidth = width;
        if ((tabAStatus & 2) === 2) {
          bFixForResizedTabLater = false;
          Promise.resolve(1).then(eventMap['fixForTabDisplay']);
        } else {
          bFixForResizedTabLater = true;
        }
      }
      // console.log('resize')
    });


  const pillSelector = 'ytd-watch-flexy[tyt-tab][hide-default-text-inline-expander] ytd-watch-metadata #bottom-row #description ytd-watch-info-text:not([hidden])';
  const setPillExpanded = (pill, expanded) => {
    pill.setAttribute('aria-expanded', String(expanded));
    if (typeof pill.detailed === 'boolean') pill.detailed = expanded;
    pill.toggleAttribute('detailed', expanded);
  };
  const pillChecks = new WeakMap();
  const dateTextNodes = pill => {
    const root = pill.querySelector('#date-text');
    const nodes = [];
    if (!root) return nodes;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let node; (node = walker.nextNode());) {
      if (node.data && !node.parentElement.closest('yt-animated-rolling-number, script, style, tp-yt-paper-tooltip')) nodes.push(node);
    }
    return nodes;
  };
  const rememberCompactDate = pill => { pill.__mcttCompactDate = dateTextNodes(pill).map(node => node.data); };
  const restoreCompactDate = pill => {
    const saved = pill.__mcttCompactDate;
    if (!saved || pill.getAttribute('aria-expanded') === 'true') return;
    const nodes = dateTextNodes(pill);
    if (nodes.length !== saved.length) return;
    nodes.forEach((node, index) => { if (node.data !== saved[index]) node.data = saved[index]; });
  };
  const scheduleCompactDate = pill => {
    for (const delay of [0, 60, 220, 600]) setTimeout(() => restoreCompactDate(pill), delay);
  };
  const pillHashtags = 'a[href^="/hashtag/"], a[href*="youtube.com/hashtag/"], [data-mctt-pill-hashtag]';
  const markPillHashtags = pill => {
    for (const link of pill.querySelectorAll('a[href]')) {
      if (/^#[^\s#]+$/u.test(link.textContent.trim())) link.setAttribute('data-mctt-pill-hashtag', '');
      else link.removeAttribute('data-mctt-pill-hashtag');
    }
  };
  const pillSignature = pill => {
    const walker = document.createTreeWalker(pill, NodeFilter.SHOW_TEXT);
    const text = [];
    for (let node; (node = walker.nextNode());) {
      let value = node.data.trim();
      if (!value) continue;
      const owner = node.parentElement;
      if (owner.closest('style, script, yt-animated-rolling-number, tp-yt-paper-tooltip, yt-tooltip, [aria-hidden="true"]')) continue;
      let visible = true;
      for (let el = owner; el && el !== pill; el = el.parentElement) {
        const style = getComputedStyle(el);
        if (el.hidden || style.display === 'none' || style.visibility === 'hidden') { visible = false; break; }
      }
      if (!visible) continue;
      if (owner.closest('#view-count') && /watching\s+now/i.test(value)) value = value.replace(/^[\d.,\s\u00a0]*(?=watching\s+now)/i, '');
      text.push(value);
    }
    const links = [...pill.querySelectorAll('a[href]')].filter(a => a.getClientRects().length).map(a => a.getAttribute('href'));
    return JSON.stringify([text.join(' ').replace(/\s+/g, ' ').toLowerCase(), links]);
  };
  const checkPill = (pill, video) => {
    const data = insp(pill)?.data;
    markPillHashtags(pill);
    const hashtags = [...pill.querySelectorAll(pillHashtags)].map(node => node.textContent.trim()).join(' ');
    const existing = pillChecks.get(pill);
    if (existing?.video === video && existing.data === data && existing.hashtags === hashtags) return;
    const check = { video, data, hashtags };
    pillChecks.set(pill, check);
    pill.removeAttribute('role');
    pill.removeAttribute('data-mctt-pill-expandable');
    setPillExpanded(pill, false);
    pill.removeAttribute('aria-expanded');
    if (!pill.getClientRects().length || !pill.querySelector('#view-count, #date-text, #info')) {
      pillChecks.delete(pill);
      return;
    }
    rememberCompactDate(pill);
    const compact = pillSignature(pill);
    pill.setAttribute('data-mctt-pill-probing', '');
    setPillExpanded(pill, true);
    const immediate = pillSignature(pill);
    requestAnimationFrame(() => {
      if (pillChecks.get(pill) !== check) return;
      const detailed = pillSignature(pill);
      const expandable = Boolean(pill.querySelector(pillHashtags)) || compact !== detailed || compact !== immediate;
      setPillExpanded(pill, false);
      pill.removeAttribute('data-mctt-pill-probing');
      scheduleCompactDate(pill);
      if (expandable) {
        pill.setAttribute('role', 'button');
        pill.setAttribute('data-mctt-pill-expandable', '');
      } else {
        pill.removeAttribute('aria-expanded');
      }
    });
  };
  let pillVideo;
  const preparePills = () => {
    const nextVideo = new URL(location.href).searchParams.get('v');
    const changed = nextVideo !== pillVideo;
    pillVideo = nextVideo;
    for (const pill of document.querySelectorAll(pillSelector)) {
      if (changed || !pill.hasAttribute('data-mctt-pill')) {
        pill.setAttribute('data-mctt-pill', '');
        pill.removeAttribute('tabindex');
      }
      checkPill(pill, nextVideo);
    }
  };
  let pillFrame = 0;
  const schedulePills = () => {
    if (pillFrame) return;
    pillFrame = requestAnimationFrame(() => { pillFrame = 0; preparePills(); });
  };
  new MutationObserver(records => {
    if (records.some(record => record.type === 'attributes' || record.target.parentElement?.closest(pillSelector) ||
        (record.target instanceof Element && record.target.closest(pillSelector)) ||
        [...record.addedNodes].some(node => node.nodeType === 1 &&
          (node.localName === 'ytd-watch-info-text' || node.querySelector('ytd-watch-info-text'))))) schedulePills();
  }).observe(document.documentElement, {subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:['hide-default-text-inline-expander','tyt-tab','video-id']});
  document.addEventListener('yt-navigate-finish', schedulePills);
  document.addEventListener('yt-page-data-updated', schedulePills);
  document.addEventListener('loadedmetadata', schedulePills, true);
  const flashPulses = new WeakMap();
  const flashControl = (element, forceLight = false) => {
    flashPulses.get(element)?.cancel();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ring = (forceLight || document.documentElement.hasAttribute('dark')) ? '255,255,255' : '35,35,35';
    const pulse = element.animate([
      { boxShadow: `inset 0 0 0 1px rgba(${ring},.8), 0 0 6px rgba(${ring},.35)` },
      { boxShadow: `inset 0 0 0 1px rgba(${ring},0), 0 0 8px rgba(${ring},0)` }
    ], { duration: reduced ? 100 : 320, easing: 'ease-out' });
    flashPulses.set(element, pulse);
  };
  const handlePill = event => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const pill = target.closest(pillSelector);
    if (!pill) return;
    if (target.closest('a[href]')) return;
    if (!pill.hasAttribute('data-mctt-pill-expandable')) {
      event.stopImmediatePropagation();
      return;
    }
    if (event.detail === 0) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    setPillExpanded(pill, pill.getAttribute('aria-expanded') !== 'true');
    if (pill.getAttribute('aria-expanded') !== 'true') scheduleCompactDate(pill);
    flashControl(pill);
  };
  window.addEventListener('click', handlePill, true);
  schedulePills();

    let defaultVideo = '';
    let cancelDefault = () => {};
    const applyForkDefault = () => {
      const flexy = elements.flexy;
      const video = new URL(location.href).searchParams.get('v');
      const bar = flexy?.querySelector('#material-tabs');
      if (!video || location.pathname !== '/watch' || !bar || video === defaultVideo) return;
      cancelDefault();
      defaultVideo = video;
      const pref = document.documentElement.getAttribute('data-mctt-default');
      const target = new Map([['description', '#tab-info'], ['videos', '#tab-videos'], ['comments', '#tab-comments']]).get(pref);
      lastTab = '';
      if (lastPanel.startsWith('#tab-')) lastPanel = '';
      switchToTab(null);
      if (!target) return;
      const btn = bar.querySelector('a[tyt-tab-content="' + target + '"]');
      if (!btn) return;
      const tryOpen = () => {
        if (new URL(location.href).searchParams.get('v') !== video || !btn.isConnected) {
          cancelDefault();
          return;
        }
        const liveChat = pref === 'comments' && flexy.hasAttribute('data-mctt-live-watch');
        if (!liveChat && (btn.classList.contains('tab-btn-hidden') ||
            (pref === 'comments' && flexy.hasAttribute('tyt-comment-disabled')))) return;
        cancelDefault();
        switchToTab(btn);
      };
      const observer = new MutationObserver(tryOpen);
      observer.observe(btn, {attributes:true, attributeFilter:['class']});
      observer.observe(flexy, {attributes:true, attributeFilter:['tyt-comment-disabled','data-mctt-live-watch']});
      const timer = setTimeout(() => cancelDefault(), 12000);
      cancelDefault = () => {
        observer.disconnect();
        clearTimeout(timer);
        cancelDefault = () => {};
      };
      tryOpen();
    };


    // Live watch pages reuse the Comments slot, but retain YouTube's real chat iframe.

    // Let YouTube perform its normal Stop action, then pause any media it left playing.
    let liveStopRequest;
    const stopControl = '.ytp-play-button, .ytp-stop-button';
    const isStopControl = control => Boolean(control && (control.matches('.ytp-stop-button') ||
      [control.getAttribute('aria-label'), control.getAttribute('title'), control.getAttribute('data-title-no-tooltip')]
        .some(value => /^stop(?:\b|\s*\()/i.test(value?.trim() || ''))));
    const enforceLiveStop = player => {
      const video = new URLSearchParams(location.search).get('v');
      const request = liveStopRequest = {};
      for (const delay of [0, 100, 350, 800]) setTimeout(() => {
        if (liveStopRequest !== request || !player.isConnected ||
            !player.closest('ytd-watch-flexy[data-mctt-live-watch]') || player.closest('[hidden]') ||
            new URLSearchParams(location.search).get('v') !== video) return;
        for (const media of player.querySelectorAll('video, audio')) {
          if (!media.paused && !media.ended) media.pause();
        }
      }, delay);
    };
    document.addEventListener('click', event => {
      if (!event.isTrusted || !(event.target instanceof Element)) return;
      const player = event.target.closest('ytd-watch-flexy[data-mctt-live-watch] #movie_player');
      if (!player) return;
      const control = event.target.closest(stopControl);
      if (isStopControl(control)) enforceLiveStop(player);
      else if (control || event.target.closest('video, .ytp-large-play-button, .ytp-play-progress')) liveStopRequest = undefined;
    }, true);
    document.addEventListener('keydown', event => {
      if (!event.isTrusted || event.repeat || event.ctrlKey || event.metaKey || event.altKey ||
          !(event.code === 'Space' || event.key?.toLowerCase() === 'k')) return;
      const target = event.target;
      if (target instanceof Element && (target.closest('input, textarea, select, [contenteditable], [role="textbox"]') ||
          (event.code === 'Space' && target.closest('button, a[href], [role="button"]')))) return;
      const player = elements.flexy?.querySelector('#movie_player');
      if (!player?.closest('ytd-watch-flexy[data-mctt-live-watch]')) return;
      if (isStopControl(player.querySelector(stopControl))) enforceLiveStop(player);
      else liveStopRequest = undefined;
    }, true);
    document.addEventListener('yt-navigate-start', () => { liveStopRequest = undefined; });

    const mcttLog = (...args) => { try { if (localStorage.getItem('mcttDebug') === '1') console.log('[MCTT]', ...args); } catch (_) {} };
    const liveChatSelector = 'ytd-live-chat-frame#chat, ytd-live-chat-frame:has(iframe), ytd-live-chat-frame';
    const livePreviewSelector = 'ytd-live-chat-entry-point-renderer, yt-live-chat-entry-point-view-model, ytd-live-chat-preview-renderer, yt-live-chat-preview-view-model, ytd-live-chat-available-renderer, #live-chat-entry-point, #live-chat-preview, #live-chat-teaser';
    const livePanelSelector = 'ytd-engagement-panel-section-list-renderer';
    let liveTabState = null;
    let liveTabFrame = 0;

    const moveLiveChat = (parent, node, before = null) => {
      const rearranging = inPageRearrange;
      inPageRearrange = true;
      try {
        if (typeof parent.moveBefore === 'function' && parent.isConnected && node.isConnected) {
          try { parent.moveBefore(node, before); return; } catch (_) {}
        }
        parent.insertBefore(node, before);
      } finally { inPageRearrange = rearranging; }
    };

    // Add visual gaps around animated numbers without rewriting YouTube's text.
    const spaceWatchMetadata = flexy => {
      for (const root of flexy.querySelectorAll('ytd-watch-info-text :is(#view-count, #date-text)')) {
        const numbers = [...root.querySelectorAll('yt-animated-rolling-number')];
        if (!numbers.length) continue;
        const texts = [];
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        for (let node; (node = walker.nextNode());) {
          if (node.data.trim() && !node.parentElement.closest('yt-animated-rolling-number, script, style, tp-yt-paper-tooltip, [hidden]')) texts.push(node);
        }
        for (const number of numbers) {
          const before = texts.filter(node => number.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_PRECEDING).pop();
          const after = texts.find(node => number.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING);
          // Only add a gap where the source text has none, or where flex layout would swallow an existing space.
          // A single-letter unit such as "19h ago" is intentionally attached to its number.
          const flexParent = /flex|grid/.test(getComputedStyle(number.parentElement).display);
          const gapBefore = before && (/\s$/.test(before.data) ? flexParent : /[A-Za-z]$/.test(before.data));
          const gapAfter = after && (/^\s/.test(after.data) ? flexParent : /^[A-Za-z]{2,}/.test(after.data));
          number.toggleAttribute('data-mctt-gap-before', Boolean(gapBefore));
          number.toggleAttribute('data-mctt-gap-after', Boolean(gapAfter));
        }
      }
    };

    let historyState = null;
    let historyToast = null;
    let historyToastTimer = 0;
    const hideHistoryToast = () => {
      clearTimeout(historyToastTimer);
      const toast = historyToast;
      historyToast = null;
      if (!toast) return;
      toast.removeAttribute('data-visible');
      setTimeout(() => toast.remove(), 300);
    };
    const showHistoryToast = () => {
      hideHistoryToast();
      const toast = document.createElement('div');
      toast.id = 'mctt-history-toast';
      toast.setAttribute('role', 'status');
      toast.textContent = 'Click "Chat" to switch between the historical live chat and the video comments.';
      document.documentElement.append(toast);
      historyToast = toast;
      void toast.offsetWidth;
      requestAnimationFrame(() => requestAnimationFrame(() => toast.setAttribute('data-visible', '')));
      historyToastTimer = setTimeout(hideHistoryToast, 6500);
    };
    const toggleHistoryView = button => {
      const flexy = elements.flexy;
      if (!flexy) return false;
      if (!historyState || !flexy.hasAttribute('data-mctt-history')) syncLiveTab();
      if (!historyState || !flexy.hasAttribute('data-mctt-history')) return false;
      if (button.getAttribute('tyt-tab-content') !== '#tab-comments' || !button.classList.contains('active')) return false;
      const now = performance.now();
      if (now - (historyState.lastToggle ?? -Infinity) < 400) return true;
      historyState.lastToggle = now;
      historyState.view = historyState.view === 'chat' ? 'comments' : 'chat';
      flexy.setAttribute('data-mctt-history', historyState.view);
      hideHistoryToast();
      flashControl(button, true);
      mcttLog('history view', historyState.view);
      scheduleLiveTab();
      if (historyState.view === 'comments') {
        for (const delay of [0, 120, 500]) setTimeout(() => {
          try { eventMap['fixForTabDisplay'](); } catch (_) {}
          window.dispatchEvent(new Event('resize'));
        }, delay);
      }
      return true;
    };
    document.addEventListener('yt-navigate-start', () => { hideHistoryToast(); historyState = null; });

    const releaseLiveTab = () => {
      const state = liveTabState;
      if (!state) return;
      liveTabState = null;
      clearTimeout(state.chatWaitTimer);
      const { flexy, chat, origin, parent, panel, teaser, status } = state;
      if (chat?.hasAttribute('data-mctt-tab-chat') && chat.parentNode?.id === 'mctt-chat-pane') {
        if (origin?.parentNode?.isConnected) moveLiveChat(origin.parentNode, chat, origin);
        else if (parent?.isConnected) moveLiveChat(parent, chat);
        else chat.remove();
      }
      origin?.remove();
      state.ownChat?.remove();
      flexy.querySelector('#mctt-chat-pane')?.remove();
      chat?.removeAttribute('data-mctt-tab-chat');
      chat?.removeAttribute('data-mctt-chat-ready');
      try {
        const doc = chat?.querySelector('iframe')?.contentDocument;
        doc?.documentElement?.removeAttribute('data-mctt-chat-theme');
        doc?.documentElement?.removeAttribute('data-mctt-chat-glass');
      } catch (_) {}
      panel?.removeAttribute('data-mctt-chat-source');
      status?.remove();
      flexy.removeAttribute('data-mctt-live-watch');
      flexy.removeAttribute('data-mctt-history');
      hideHistoryToast();
      aoChatAttrChangeFn(lockSet['aoChatAttrAsyncLock']).catch(console.warn);
      updateEgmPanels(lockSet['updateEgmPanelsLock']).catch(console.warn);
    };

    const findLiveChatTeaser = flexy => {
      const scope = flexy.querySelector('#below') || flexy.querySelector('ytd-watch-metadata');
      if (!scope) return null;
      const headings = scope.querySelectorAll('yt-carousel-title-view-model h2');
      for (const heading of headings) {
        if (!/^live\s+chat(?:\s+replay)?$/i.test(heading.textContent.trim())) continue;
        const title = heading.closest('yt-carousel-title-view-model');
        for (let card = title.parentElement; card && card !== scope; card = card.parentElement) {
          if (card.matches('#bottom-row, ytd-watch-metadata, #description') ||
              card.querySelector('#description, ytd-watch-info-text, ' + liveChatSelector)) break;
          if (card.parentElement?.id === 'bottom-row') return card;
          if (/join the conversation|open panel/i.test(card.textContent) ||
              [...card.querySelectorAll('button, [role="button"]')].some(control => /open panel|open live chat|show chat/i.test(control.getAttribute('aria-label') || ''))) return card;
        }
      }
      const known = scope.querySelector(livePreviewSelector);
      if (known && !known.querySelector(liveChatSelector)) return known;
      const row = scope.querySelector('#bottom-row');
      return [...(row?.children || [])].find(node => !node.matches('#description') &&
        !node.querySelector('#description, ytd-watch-info-text') &&
        /\blive chat\b/i.test(node.textContent) &&
        /\bjoin the conversation\b|\bopen panel\b/i.test(node.textContent)) || null;
    };

    const chatFrameListeners = new WeakSet();
    const isNativeChatUrl = value => {
      try {
        const url = new URL(value, location.href);
        return url.origin === location.origin && /^\/live_chat(?:_replay)?\/?$/.test(url.pathname);
      } catch (_) { return false; }
    };
    const chatFrameHealth = iframe => {
      if (!iframe) return 'pending';
      const src = iframe.getAttribute('src');
      if (iframe.hasAttribute('srcdoc') || (src && src !== 'about:blank' && !isNativeChatUrl(src))) return 'invalid';
      try {
        const doc = iframe.contentDocument;
        if (!doc) return 'invalid';
        if (doc.URL === 'about:blank') return 'pending';
        return isNativeChatUrl(doc.URL) ? 'ready' : 'invalid';
      } catch (_) { return 'invalid'; }
    };
    // A non-chat page in the chat iframe is a second YouTube player; unload it so it cannot play audio.
    const quarantineChatFrame = iframe => {
      if (!iframe || chatFrameHealth(iframe) !== 'invalid') return false;
      try {
        for (const media of iframe.contentDocument?.querySelectorAll('video, audio') || []) {
          media.muted = true;
          media.pause();
          media.removeAttribute('src');
          media.load();
        }
      } catch (_) { /* Inaccessible frames are unloaded below. */ }
      iframe.removeAttribute('srcdoc');
      if (iframe.getAttribute('src') !== 'about:blank') iframe.setAttribute('src', 'about:blank');
      return true;
    };
    const quarantineChatFrames = flexy => {
      for (const iframe of flexy.querySelectorAll('ytd-live-chat-frame iframe')) quarantineChatFrame(iframe);
    };
    const chatDiscoveryMs = 8000;
    const chatStatusFor = (health, expected, expired) => {
      if (health === 'ready') return 'ready';
      return !expected && expired ? 'disabled' : 'loading';
    };
    const showLiveChatStatus = (slot, state, mode) => {
      state.chatUnavailable = mode === 'disabled' || mode === 'history-off';
      if (mode === 'ready') { state.status?.remove(); return; }
      if (!state.status?.isConnected || state.status.dataset.mcttChatStatus !== mode) {
        state.status?.remove();
        const message = document.createElement('div');
        message.dataset.mcttChatStatus = mode;
        message.setAttribute('role', 'status');
        message.textContent = mode === 'history-off' ? 'Live chat was not enabled when this stream was live.'
          : mode === 'disabled' ? 'Comments are disabled for this live.' : 'Loading live chat…';
        state.status = message;
        slot.append(message);
      }
    };
    const applyChatTheme = iframe => {
      if (!iframe.closest('[data-mctt-tab-chat]')) return;
      try {
        const doc = iframe.contentDocument;
        if (!doc?.documentElement || !/^\/live_chat(?:_replay)?(?:\/|$)/.test(doc.location.pathname)) return;
        doc.documentElement.setAttribute('data-mctt-chat-theme', '');
        doc.documentElement.toggleAttribute('data-mctt-chat-glass', document.documentElement.hasAttribute('data-mctt-glass'));
        if (doc.getElementById('mctt-embedded-chat')) return;
        const style = doc.createElement('style');
        style.id = 'mctt-embedded-chat';
        style.textContent = `
          html[data-mctt-chat-theme], html[data-mctt-chat-theme] body { margin: 0; height: 100%; background: transparent !important; }
          html[data-mctt-chat-theme] yt-live-chat-renderer {
            height: 100%; min-height: 0; box-sizing: border-box; background: transparent !important;
            --yt-live-chat-background-color: transparent;
            --yt-live-chat-secondary-background-color: transparent;
            --yt-live-chat-header-background-color: transparent;
            --yt-live-chat-action-panel-background-color: transparent;
          }
          html[data-mctt-chat-theme] :is(yt-live-chat-header-renderer, yt-live-chat-item-list-renderer,
            yt-live-chat-renderer #contents, yt-live-chat-renderer #item-scroller, yt-live-chat-renderer #chat-messages,
            yt-live-chat-renderer #input-panel, yt-live-chat-message-input-renderer) { background: transparent !important; }
          html[data-mctt-chat-theme] :is(yt-live-chat-header-renderer, yt-live-chat-renderer #input-panel) { padding-inline: 8px; }
          html[data-mctt-chat-theme] yt-live-chat-header-renderer :is(#close-button, #dismiss-button,
            button[aria-label="Close" i], button[aria-label="Close chat" i], button[aria-label="Close live chat" i],
            [role="button"][aria-label="Close chat" i], [title="Close chat" i]) { display: none !important; }
          html[data-mctt-chat-glass] :is(yt-live-chat-header-renderer, yt-live-chat-renderer #input-panel) {
            background: color-mix(in srgb, currentColor 5%, transparent) !important;
          }
        `;
        (doc.head || doc.documentElement).append(style);
      } catch (_) { /* A sandboxed or cross-origin chat still uses the rounded outer panel. */ }
    };
    function bindChatTheme(chat) {
      const iframe = chat.querySelector('iframe#chatframe, iframe');
      if (!iframe) return;
      if (!chatFrameListeners.has(iframe)) {
        chatFrameListeners.add(iframe);
        iframe.addEventListener('load', () => {
          quarantineChatFrame(iframe);
          if (chatFrameHealth(iframe) !== 'ready') chat.removeAttribute('data-mctt-chat-ready');
          scheduleLiveTab();
          applyChatTheme(iframe);
        });
      }
      applyChatTheme(iframe);
    }

    // Several independent ways of obtaining YouTube's own live-chat feed.
    const pressControl = element => {
      for (const type of ['pointerdown', 'mousedown', 'pointerup', 'mouseup']) {
        element.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true, composed: true, view: window }));
      }
      element.click();
    };
    const findCardButton = card => {
      const controls = [...card.querySelectorAll('button, [role="button"], a')];
      return controls.find(node => /open panel|open live chat|show chat|chat replay/i.test(`${node.textContent} ${node.getAttribute('aria-label') || ''}`)) ||
        (controls.length === 1 ? controls[0] : null);
    };
    const chatContinuation = (flexy, frames) => {
      const sources = [window.ytInitialData, flexy.data, insp(flexy)?.data, insp(flexy)?.watchNextData, insp(flexy)?.playerData,
        ...frames.flatMap(frame => [frame.data, insp(frame)?.data])];
      for (const source of sources) {
        const renderer = source?.contents?.twoColumnWatchNextResults?.conversationBar?.liveChatRenderer ||
          source?.conversationBar?.liveChatRenderer || source?.liveChatRenderer ||
          (source?.continuations && source.isReplay !== undefined ? source : null);
        const token = renderer?.continuations?.[0]?.reloadContinuationData?.continuation ||
          renderer?.continuations?.[0]?.liveChatReplayContinuationData?.continuation;
        if (token) return { token, replay: renderer.isReplay === true };
      }
      return null;
    };
    const foreignChatSource = flexy => {
      for (const iframe of document.querySelectorAll('iframe')) {
        if (iframe.closest('[data-mctt-own-chat], [data-mctt-tab-chat]')) continue;
        const src = iframe.getAttribute('src') || '';
        if (isNativeChatUrl(src)) return new URL(src, location.href).href;
      }
      return '';
    };
    const buildOwnChat = (flexy, slot, state, frames) => {
      let src = foreignChatSource(flexy);
      if (!src) {
        const info = chatContinuation(flexy, frames);
        if (!info) return false;
        const url = new URL(info.replay || historyState ? '/live_chat_replay' : '/live_chat', location.origin);
        url.searchParams.set('continuation', info.token);
        if (document.documentElement.hasAttribute('dark') || document.querySelector('ytd-app[dark]')) url.searchParams.set('dark_theme', '1');
        src = url.href;
      }
      const wrapper = document.createElement('div');
      wrapper.setAttribute('data-mctt-own-chat', '');
      wrapper.setAttribute('data-mctt-tab-chat', '');
      const iframe = document.createElement('iframe');
      iframe.id = 'mctt-chatframe';
      iframe.setAttribute('title', 'Live chat');
      iframe.setAttribute('src', src);
      wrapper.append(iframe);
      slot.append(wrapper);
      state.ownChat = wrapper;
      mcttLog('own chat frame', src);
      return true;
    };
    const runChatRecovery = (flexy, slot, state, card, frames) => {
      const now = performance.now();
      if (now - (state.lastRecovery ?? -Infinity) < 2000) return;
      state.lastRecovery = now;
      const step = state.recoveryStep = (state.recoveryStep || 0) + 1;
      mcttLog('chat recovery step', step);
      const actions = [
        () => { const open = card && findCardButton(card); if (open) pressControl(open); },
        () => { for (const frame of frames) { ytBtnExpandChat(frame); frame.querySelector('#show-hide-button button, #show-hide-button')?.click(); } },
        () => { const open = card && findCardButton(card); if (open) pressControl(open); },
        () => { for (const frame of document.querySelectorAll('ytd-live-chat-frame[collapsed]')) ytBtnExpandChat(frame); },
        () => buildOwnChat(flexy, slot, state, frames),
        () => { const open = card && findCardButton(card); if (open) pressControl(open); }
      ];
      try { actions[Math.min(step - 1, actions.length - 1)](); } catch (error) { mcttLog('recovery failed', error); }
      if (step < 14) setTimeout(scheduleLiveTab, 2100);
    };

    const syncLiveTab = () => {
      const flexy = elements.flexy;
      const video = new URLSearchParams(location.search).get('v');
      if (liveTabState && (liveTabState.flexy !== flexy || liveTabState.video !== video || location.pathname !== '/watch')) releaseLiveTab();
      if (!flexy?.isConnected || !video || location.pathname !== '/watch' || !flexy.matches('[tyt-tab]')) return;
      const pageVideo = flexy.getAttribute('video-id');
      if (pageVideo && pageVideo !== video) return;
      spaceWatchMetadata(flexy);
      const chatCard = findLiveChatTeaser(flexy);
      for (const old of flexy.querySelectorAll('[data-mctt-chat-teaser]')) if (old !== chatCard) old.removeAttribute('data-mctt-chat-teaser');
      chatCard?.setAttribute('data-mctt-chat-teaser', '');
      const commentsSlot = flexy.querySelector('#right-tabs #tab-comments');
      let slot = flexy.querySelector('#right-tabs #mctt-chat-pane');
      if (!slot && commentsSlot?.parentNode) {
        slot = document.createElement('div');
        slot.id = 'mctt-chat-pane';
        commentsSlot.after(slot);
      }
      const button = flexy.querySelector('#right-tabs #tab-btn3');
      if (!slot || !button) return;
      const player = flexy.querySelector('#movie_player');
      let details;
      try { details = player?.getPlayerResponse?.()?.videoDetails; } catch (_) {}
      const currentDetails = details?.videoId === video ? details : null;
      const nativeLive = flexy.hasAttribute('is-live') || flexy.hasAttribute('is-live-now') ||
        [...flexy.querySelectorAll('ytd-watch-info-text #view-count')].some(node => !node.closest('[hidden]') && /watching\s+now/i.test(node.textContent));
      const live = currentDetails?.isLive === true || (currentDetails?.isLive !== false && nativeLive) ||
          flexy.hasAttribute('is-live-now');
      const replayFrame = flexy.querySelector('ytd-live-chat-frame iframe[src*="/live_chat_replay"]');
      // Ended streams often omit isLive, so isLiveContent plus a replay chat is the reliable signal.
      const replayCard = Boolean(chatCard && /replay/i.test(chatCard.textContent));
      const historical = !live && currentDetails?.isUpcoming !== true &&
        (historyState?.video === video || currentDetails?.isLiveContent === true || Boolean(replayFrame) || replayCard);
      if (!live && !historical) { historyState = null; releaseLiveTab(); return; }
      if (historical && historyState?.video !== video) historyState = { video, view: 'chat', opened: false, startedAt: performance.now(), lastToggle: -Infinity };
      if (!historical) historyState = null;
      const state = liveTabState ||= { flexy, video };
      if (historical) flexy.setAttribute('data-mctt-history', historyState.view);
      else flexy.removeAttribute('data-mctt-history');
      const newLive = !flexy.hasAttribute('data-mctt-live-watch');
      if (newLive) flexy.setAttribute('data-mctt-live-watch', '');
      if (!button.querySelector('[data-mctt-chat-label]')) {
        const label = document.createElement('span');
        label.setAttribute('data-mctt-chat-label', '');
        label.textContent = 'Chat';
        button.querySelector('#tyt-cm-count')?.after(label);
      }
      const teaser = findLiveChatTeaser(flexy);
      if (teaser !== state.teaser) {
        state.teaser?.removeAttribute('data-mctt-chat-teaser');
        state.teaser = teaser;
        teaser?.setAttribute('data-mctt-chat-teaser', '');
      }
      if (newLive) {
        aoChatAttrChangeFn(lockSet['aoChatAttrAsyncLock']).catch(console.warn);
        schedulePills();
      }
      quarantineChatFrames(flexy);
      if (historical && !historyState.opened) {
        if (defaultVideo === video || performance.now() - historyState.startedAt > 1800) {
          historyState.opened = true;
          cancelDefault();
          if (!button.classList.contains('active')) switchToTab(button);
          showHistoryToast();
        } else {
          setTimeout(scheduleLiveTab, 250);
          return;
        }
      }
      const selected = button.classList.contains('active');
      if (!selected) {
        clearTimeout(state.chatWaitTimer);
        state.chatWaitTimer = undefined;
        state.chatWaitStarted = undefined;
        return;
      }
      if (state.chatWaitStarted === undefined && !state.chatUnavailable) {
        state.chatWaitStarted = performance.now();
        state.chatWaitTimer = setTimeout(scheduleLiveTab, historical ? 20000 : chatDiscoveryMs);
      }
      const expired = state.chatUnavailable || performance.now() - state.chatWaitStarted >= (historical ? 20000 : chatDiscoveryMs);
      const candidates = [...document.querySelectorAll(liveChatSelector), ...(state.ownChat?.isConnected ? [state.ownChat] : [])]
        .filter(node => !node.closest('noscript') && (node === state.ownChat || flexy.contains(node)));
      const healthOf = node => chatFrameHealth(node.querySelector('iframe#chatframe, iframe'));
      const chat = candidates.find(node => healthOf(node) === 'ready') || candidates.find(node => healthOf(node) === 'pending');
      if (historical && historyState.view === 'comments') { state.status?.remove(); return; }
      const chatReady = candidates.some(node => healthOf(node) === 'ready');
      if (state.ownChat && candidates.some(node => node !== state.ownChat && healthOf(node) === 'ready')) {
        if (state.chat === state.ownChat) state.chat = null;
        state.ownChat.remove();
        state.ownChat = null;
        scheduleLiveTab();
        return;
      }
      if (!chatReady && !state.ownChat) runChatRecovery(flexy, slot, state, chatCard, candidates);
      mcttLog('chat sync', { historical, candidates: candidates.length, found: Boolean(chat), chatReady, expired, attempts: state.recoveryStep || 0 });
      if (!chat) {
        state.chat?.removeAttribute('data-mctt-chat-ready');
        const missing = chatStatusFor('missing', false, expired);
        showLiveChatStatus(slot, state, historical && missing === 'disabled' ? 'history-off' : missing);
        return;
      }
      const iframe = chat.querySelector('iframe#chatframe, iframe');
      const health = chatFrameHealth(iframe);
      chat.toggleAttribute('data-mctt-chat-ready', health === 'ready');
      const expected = historical ? !expired : isNativeChatUrl(iframe?.getAttribute('src'));
      const chatMode = chatStatusFor(health, expected, expired);
      showLiveChatStatus(slot, state, historical && chatMode === 'disabled' ? 'history-off' : chatMode);
      if (chat !== state.chat) {
        state.origin?.remove();
        state.panel?.removeAttribute('data-mctt-chat-source');
        state.chat = chat;
        state.parent = chat.parentNode;
        state.origin = document.createComment('mctt live chat origin');
        if (chat !== state.ownChat) state.parent.insertBefore(state.origin, chat);
        state.panel = chat === state.ownChat ? null : chat.closest(livePanelSelector);
        state.panel?.setAttribute('data-mctt-chat-source', '');
        chat.setAttribute('data-mctt-tab-chat', '');
        if (chat !== state.ownChat) moveLiveChat(slot, chat);
        if (state.panel) updateEgmPanels(lockSet['updateEgmPanelsLock']).catch(console.warn);
      }
      bindChatTheme(chat);
      if (chat.hasAttribute('collapsed')) {
        const controller = insp(chat);
        if (controller?.isHiddenByUser === true) controller.isHiddenByUser = false;
        ytBtnExpandChat(chat);
      }
    };

    const scheduleLiveTab = () => {
      if (!liveTabFrame) liveTabFrame = requestAnimationFrame(() => { liveTabFrame = 0; syncLiveTab(); });
    };
    const watchLiveChanges = new MutationObserver(records => {
      if (records.some(({ target, type, addedNodes }) => {
        const node = target.nodeType === 1 ? target : target.parentElement;
        if (!node) return false;
        if (node.matches('ytd-watch-flexy') || node.closest('ytd-watch-metadata, #material-tabs, ytd-watch-info-text, ytd-live-chat-frame, #below yt-carousel-title-view-model')) return true;
        if (type === 'childList' && node.closest('ytd-watch-flexy #below') &&
            [...addedNodes].some(el => el.nodeType === 1 && (el.matches('yt-carousel-title-view-model, button, [role=button]') || el.querySelector('yt-carousel-title-view-model')))) return true;
        return type === 'childList' && (node.closest('ytd-watch-flexy #panels') ||
          [...addedNodes].some(el => el.nodeType === 1 && (el.matches('ytd-watch-flexy, #right-tabs, ytd-live-chat-frame') || el.querySelector('ytd-watch-flexy, #right-tabs, ytd-live-chat-frame'))));
      })) scheduleLiveTab();
    });
    watchLiveChanges.observe(document.documentElement, { subtree: true, childList: true, characterData: true,
      attributes: true, attributeFilter: ['class', 'aria-label', 'video-id', 'tyt-tab', 'is-live', 'is-live-now', 'hidden', 'collapsed', 'visibility', 'src', 'srcdoc'] });
    document.addEventListener('yt-navigate-finish', scheduleLiveTab);
    document.addEventListener('yt-page-data-updated', scheduleLiveTab);
    new MutationObserver(() => { if (liveTabState?.chat) bindChatTheme(liveTabState.chat); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ['data-mctt-glass'] });
    document.addEventListener('loadedmetadata', scheduleLiveTab, true);
    scheduleLiveTab();

    const switchToTab = (activeLink) => {
      scheduleLiveTab();

      if (typeof activeLink === 'string') {
        activeLink = document.querySelector(`a[tyt-tab-content="${activeLink}"]`) || null;
      }

      const ytdFlexyElm = elements.flexy;


      const links = document.querySelectorAll('#material-tabs a[tyt-tab-content]');

      //console.log(701, activeLink)

      for (const link of links) {
        const content = document.querySelector(link.getAttribute000('tyt-tab-content'));
        if (link && content) {
          if (link !== activeLink) {
            link.classList.remove("active");
            content.classList.add("tab-content-hidden");
            if (!content.hasAttribute000("tyt-hidden")) {
              content.setAttribute111("tyt-hidden", ""); // for https://greasyfork.org/en/scripts/456108
            }
          } else {
            link.classList.add("active");
            if (content.hasAttribute000("tyt-hidden")) {
              content.removeAttribute000("tyt-hidden"); // for https://greasyfork.org/en/scripts/456108
            }
            content.classList.remove("tab-content-hidden");
          }
        }
      }

      const switchingTo = activeLink ? activeLink.getAttribute000('tyt-tab-content') : '';
      if (switchingTo) {
        lastTab = lastPanel = switchingTo
      }

      if (ytdFlexyElm.getAttribute000('tyt-chat') === '') ytdFlexyElm.removeAttribute000('tyt-chat');
      ytdFlexyElm.setAttribute111('tyt-tab', switchingTo);

      if (switchingTo) {
        bFixForResizedTabLater = false;
        Promise.resolve(0).then(eventMap['fixForTabDisplay']);
      }

    }

    let tabAStatus = 0;
    const calculationFn = (r = 0, flag) => {
      const ytdFlexyElm = elements.flexy;
      if (!ytdFlexyElm) return r;
      if (flag & 1) {
        r |= 1;
        if (!ytdFlexyElm.hasAttribute000('theater')) r -= 1;
      }
      if (flag & 2) {
        r |= 2;
        if (!ytdFlexyElm.getAttribute000('tyt-tab')) r -= 2;
      }
      if (flag & 4) {
        r |= 4;
        if (ytdFlexyElm.getAttribute000('tyt-chat') !== '-') r -= 4;
      }
      if (flag & 8) {
        r |= 8;
        if (ytdFlexyElm.getAttribute000('tyt-chat') !== '+') r -= 8;
      }
      if (flag & 16) {
        r |= 16;
        if (!ytdFlexyElm.hasAttribute000('is-two-columns_')) r -= 16;
      }
      if (flag & 32) {
        r |= 32;
        if (!ytdFlexyElm.hasAttribute000('tyt-egm-panel_')) r -= 32;
      }
      if (flag & 64) {
        r |= 64;
        if (!document.fullscreenElement) r -= 64;
      }
      if (flag & 128) {
        r |= 128;
        if (!ytdFlexyElm.hasAttribute000('tyt-playlist-expanded')) r -= 128;
      }
      if (flag & 4096) {
        r |= 4096;
        if (ytdFlexyElm.getAttribute('tyt-external-ytlstm') !== "1") r -= 4096;
      }
      return r;

    }

    function isTheater() {
      const ytdFlexyElm = elements.flexy;
      return (ytdFlexyElm && ytdFlexyElm.hasAttribute000('theater'))
    }

    function ytBtnSetTheater() {
      if (!isTheater()) {
        const sizeBtn = document.querySelector('ytd-watch-flexy #ytd-player button.ytp-size-button')
        if (sizeBtn) sizeBtn.click();
      }
    }

    function ytBtnCancelTheater() {
      if (isTheater()) {
        const sizeBtn = document.querySelector('ytd-watch-flexy #ytd-player button.ytp-size-button')
        if (sizeBtn) sizeBtn.click();
      }
    }

    function getSuitableElement(selector) {
      const elements = document.querySelectorAll(selector);
      let j = -1, h = -1;
      for (let i = 0, l = elements.length; i < l; i++) {
        let d = elements[i].getElementsByTagName("*").length;
        if (d > h) {
          h = d;
          j = i;
        }
      }
      return j >= 0 ? elements[j] : null;
    }

    function ytBtnExpandChat(tabChat) {
      if (!tabChat && elements.flexy?.hasAttribute('data-mctt-live-watch')) return;
      const dom = tabChat || getSuitableElement('ytd-live-chat-frame#chat');
      const cnt = insp(dom);
      if (cnt && typeof cnt.collapsed === "boolean") {
        if (typeof cnt.setCollapsedState === "function") {
          cnt.setCollapsedState({
            setLiveChatCollapsedStateAction: {
              collapsed: false
            }
          });
          if (cnt.collapsed === false) return;
        }
        cnt.collapsed = false;
        if (cnt.collapsed === false) return;
        if (cnt.isHiddenByUser === true && cnt.collapsed === true) {
          cnt.isHiddenByUser = false;
          cnt.collapsed = false;
        }
      }
      let button = tabChat ? tabChat.querySelector('#show-hide-button') : document.querySelector('ytd-live-chat-frame#chat[collapsed] > .ytd-live-chat-frame#show-hide-button');
      if (button) {
        button =
          button.querySelector000('div.yt-spec-touch-feedback-shape') ||
          button.querySelector000('ytd-toggle-button-renderer');
        if (button) button.click();
      }
    }

    function ytBtnCollapseChat() {
      if (elements.flexy?.hasAttribute('data-mctt-live-watch')) return;
      const dom = getSuitableElement('ytd-live-chat-frame#chat');
      const cnt = insp(dom);
      if (cnt && typeof cnt.collapsed === "boolean") {
        if (typeof cnt.setCollapsedState === "function") {
          cnt.setCollapsedState({
            setLiveChatCollapsedStateAction: {
              collapsed: true
            }
          });
          if (cnt.collapsed === true) return;
        }
        cnt.collapsed = true;
        if (cnt.collapsed === true) return;
        if (cnt.isHiddenByUser === false && cnt.collapsed === false) {
          cnt.isHiddenByUser = true;
          cnt.collapsed = true;
        }
      }
      let button = document.querySelector('ytd-live-chat-frame#chat:not([collapsed]) > .ytd-live-chat-frame#show-hide-button')
      if (button) {
        button =
          button.querySelector000('div.yt-spec-touch-feedback-shape') ||
          button.querySelector000('ytd-toggle-button-renderer');
        if (button) button.click();
      }
    }

    function ytBtnEgmPanelCore(arr) {

      if (!arr) return;
      if (!('length' in arr)) arr = [arr];

      const ytdFlexyElm = elements.flexy;
      if (!ytdFlexyElm) return;

      let actions = [];

      for (const entry of arr) {

        if (!entry) continue;

        let panelId = entry.panelId;

        let toHide = entry.toHide;
        let toShow = entry.toShow;

        if (toHide === true && !toShow) {

          /*
          actions.push({
            "changeEngagementPanelVisibilityAction": {
              "targetId": panelId,
              "visibility": "ENGAGEMENT_PANEL_VISIBILITY_HIDDEN"
            }
          });

          actions.push({
            "hideEngagementPanelEndpoint": {
              "identifier": panelId,
            }
          });
          */

          actions.push({
            "hideEngagementPanelEndpoint": {
              "panelIdentifier": panelId,
            }
          });

        } else if (toShow === true && !toHide) {

          actions.push({
            "showEngagementPanelEndpoint": {
              "panelIdentifier": panelId
            }
          })

        }
      }

      if (actions.length > 0) {
        const cnt = insp(ytdFlexyElm);
        cnt.resolveCommand(
          {
            "signalServiceEndpoint": {
              "signal": "CLIENT_SIGNAL",
              "actions": actions
            }
          },

          {},
          false);
      }
      actions = null;

    }

    /*
    function ytBtnCloseEngagementPanel( s) {
      //ePanel.setAttribute('visibility',"ENGAGEMENT_PANEL_VISIBILITY_HIDDEN");
   
      let panelId = s.getAttribute('target-id')
      scriptletDeferred.debounce(() => {
        document.dispatchEvent(new CustomEvent('tyt-engagement-panel-visibility-change', {
          detail: {
            panelId,
            toHide: true
          }
        }))
      })
   
    }
    
    function ytBtnCloseEngagementPanels() {
      if (isEngagementPanelExpanded()) {
        for (const s of document.querySelectorAll(
          `ytd-watch-flexy[tyt-tab] #panels.ytd-watch-flexy ytd-engagement-panel-section-list-renderer[target-id][visibility]:not([hidden])`
        )) {
          if (s.getAttribute('visibility') == "ENGAGEMENT_PANEL_VISIBILITY_EXPANDED") ytBtnCloseEngagementPanel(s);
        }
      }
    }
    */

    function getPanelIdentifier(panelElm) {
      const cnt = insp(panelElm);
      const panelIdentifier = (cnt.data || 0).panelIdentifier;
      if (panelIdentifier && typeof panelIdentifier === "string") {
        return panelIdentifier;
      }
      const tag = ((cnt.data || 0).identifier || 0).tag;
      if (tag && typeof tag === "string") {
        return tag;
      }
      const targetId = (cnt.data || 0).targetId;
      if (targetId && typeof targetId === "string") {
        return targetId;
      }
      const id = panelElm.getAttribute000('target-id') || "";
      return id;
    }

    function ytBtnCloseEngagementPanels() {

      const actions = [];
      for (const panelElm of document.querySelectorAll(
        `ytd-watch-flexy[tyt-tab] #panels.ytd-watch-flexy ytd-engagement-panel-section-list-renderer[target-id][visibility]:not([hidden])`
      )) {
        if (panelElm.hasAttribute('data-mctt-chat-source') ||
            (panelElm.closest('ytd-watch-flexy[data-mctt-live-watch]') && panelElm.querySelector(liveChatSelector))) continue;
        if (panelElm.getAttribute('visibility') == "ENGAGEMENT_PANEL_VISIBILITY_EXPANDED" && !panelElm.closest('[hidden]')) {
          const pid = getPanelIdentifier(panelElm);
          actions.push({
            panelId: pid,
            toHide: true
          });
        }
      }
      ytBtnEgmPanelCore(actions);
    }


    function ytBtnOpenPlaylist() {

      const cnt = insp(elements.playlist);
      if (cnt && typeof cnt.collapsed === 'boolean') {
        cnt.collapsed = false;
      }
    }
    function ytBtnClosePlaylist() {

      const cnt = insp(elements.playlist);
      if (cnt && typeof cnt.collapsed === 'boolean') {
        cnt.collapsed = true;
      }
    }

    const updateChatLocation498 = function () {
      if (this.is !== "ytd-watch-grid") {
        secondaryInnerFn(() => {
          this.updatePageMediaQueries();
          this.schedulePlayerSizeUpdate_();
        });
      }

    }

    const mirrorNodeWS = new WeakMap();

    const dummyNode = document.createElement('noscript');

    const __j4836__ = Symbol();
    const __j5744__ = Symbol(); // original element
    const __j5733__ = Symbol(); // __lastChanged__

    const monitorDataChangedByDOMMutation = async function (mutations) {

      const nodeWR = this;
      const node = kRef(nodeWR);
      if (!node) return;

      const cnt = insp(node);
      const __lastChanged__ = cnt[__j5733__];


      const val = cnt.data ? (cnt.data[__j4836__] || 1) : 0;

      if (__lastChanged__ !== val) {
        cnt[__j5733__] = val > 0 ? (cnt.data[__j4836__] = Date.now()) : 0;

        await Promise.resolve(); // required for making sufficient delay for data rendering
        attributeInc(node, 'tyt-data-change-counter'); // next macro task

      }

    }

    const moChangeReflection = function (mutations) {

      const nodeWR = this;
      const node = kRef(nodeWR);
      if (!node) return;
      const originElement = kRef(node[__j5744__] || null) || null;
      if (!originElement) return;

      const cnt = insp(node);
      const oriCnt = insp(originElement);

      if (mutations) {

        let bfDataChangeCounter = false;
        for (const mutation of mutations) {

          if (mutation.attributeName === 'tyt-clone-refresh-count' && mutation.target === originElement) {
            bfDataChangeCounter = true;
          } else if (mutation.attributeName === 'tyt-data-change-counter' && mutation.target === originElement) {
            bfDataChangeCounter = true;
          }
        }
        if (bfDataChangeCounter && oriCnt.data) {
          node.replaceWith(dummyNode);
          cnt.data = Object.assign({}, oriCnt.data);
          dummyNode.replaceWith(node);
        }

      }
    }

    const attributeInc = (elm, prop) => {
      let v = (+elm.getAttribute000(prop) || 0) + 1;
      if (v > 1e9) v = 9;
      elm.setAttribute000(prop, v);
      return v;
    }


    /**
        * UC[-_a-zA-Z0-9+=.]{22}
        * https://support.google.com/youtube/answer/6070344?hl=en
        * The channel ID is the 24 character alphanumeric string that starts with 'UC' in the channel URL.
    */

    const isChannelId = (x) => {
      if (typeof x === 'string' && x.length === 24) {
        return /UC[-_a-zA-Z0-9+=.]{22}/.test(x);
      }
      return false;
    }


    const infoFix = (lockId) => {
      if (lockId !== null && lockGet['infoFixLock'] !== lockId) return;
      // console.log('((infoFix))')
      const infoExpander = elements.infoExpander;
      const infoContainer = (infoExpander ? infoExpander.parentNode : null) || document.querySelector('#tab-info');
      const ytdFlexyElm = elements.flexy;
      if (!infoContainer || !ytdFlexyElm) return;
      // console.log(386, infoExpander, infoExpander.matches('#tab-info > [class]'))
      if (infoExpander) {
        const match = infoExpander.matches('#tab-info > [class]') || infoExpander.matches('#tab-info > [tyt-main-info]');
        if (!match) return;
      }
      // const elms = [...document.querySelectorAll('ytd-watch-metadata.ytd-watch-flexy div[slot="extra-content"], ytd-watch-metadata.ytd-watch-flexy ytd-metadata-row-container-renderer')].filter(elm=>{
      //   if(elm.parentNode.closest('div[slot="extra-content"], ytd-metadata-row-container-renderer')) return false;
      //    return true;
      // });

      const requireElements = [...document.querySelectorAll('ytd-watch-metadata.ytd-watch-flexy div[slot="extra-content"] > *, ytd-watch-metadata.ytd-watch-flexy #extra-content > *')].filter(elm => {
        return typeof elm.is == 'string'
      }).map(elm => {
        const is = elm.is;
        while (elm instanceof HTMLElement_) {
          const q = [...elm.querySelectorAll(is)].filter(e => insp(e).data);
          if (q.length >= 1) return q[0];
          elm = elm.parentNode;
        }
      }).filter(elm => !!elm && typeof elm.is === 'string');
      // console.log(9162, requireElements)

      // if (!infoExpander && !requireElements.length) return;

      const source = requireElements.map(entry => {
        const inst = insp(entry);
        return {
          data: inst.data,
          tag: inst.is,
          elm: entry
        };
      });

      let noscript_ = document.querySelector('noscript#aythl');
      if (!noscript_) {
        noscript_ = document.createElement('noscript')
        noscript_.id = 'aythl';

        inPageRearrange = true;
        ytdFlexyElm.insertBefore000(noscript_, ytdFlexyElm.firstChild);
        inPageRearrange = false;
      }
      const noscript = noscript_;


      let requiredUpdate = false;
      const mirrorElmSet = new Set();
      const targetParent = infoContainer;
      for (const { data, tag: tag, elm: s } of source) {

        let mirrorNode = mirrorNodeWS.get(s)
        mirrorNode = mirrorNode ? kRef(mirrorNode) : mirrorNode;
        if (!mirrorNode) {
          const cnt = insp(s);
          const cProto = cnt.constructor.prototype;

          const element = document.createElement(tag);
          noscript.appendChild(element); // appendChild to trigger .attached()
          mirrorNode = element
          mirrorNode[__j5744__] = mWeakRef(s);

          const nodeWR = mWeakRef(mirrorNode);
          // if(!(insp(s)._dataChanged438)){
          //   insp(s)._dataChanged438 = async function(){

          //     await Promise.resolve(); // required for making sufficient delay for data rendering
          //     attributeInc(originElement, 'tyt-data-change-counter'); // next macro task
          //     moChangeReflection.call(nodeWR);
          //   }
          // }




          new MutationObserver(moChangeReflection.bind(nodeWR)).observe(s, { attributes: true, attributeFilter: ['tyt-clone-refresh-count', 'tyt-data-change-counter'] });


          s.jy8432 = 1;
          if (!(cProto instanceof Node) && !cProto._dataChanged496 && typeof cProto._createPropertyObserver === 'function') {


            cProto._dataChanged496 = function () {
              const cnt = this;
              const node = cnt.hostElement || cnt;
              if (node.jy8432) {

                // console.log('hello _dataChanged496', this.is);
                // await Promise.resolve(); // required for making sufficient delay for data rendering
                attributeInc(node, 'tyt-data-change-counter'); // next macro task
              }


            }

            cProto._createPropertyObserver('data', '_dataChanged496', undefined)

          } else if (!(cProto instanceof Node) && !cProto._dataChanged496 && cProto.useSignals === true && insp(s).signalProxy) {

            const dataSignal = cnt?.signalProxy?.signalCache?.data;
            if (dataSignal && typeof dataSignal.setWithPath === 'function' && !dataSignal.setWithPath573 && !dataSignal.controller573) {
              dataSignal.controller573 = mWeakRef(cnt);
              dataSignal.setWithPath573 = dataSignal.setWithPath;
              dataSignal.setWithPath = function () {
                const cnt = (kRef(this.controller573 || null) || null);
                cnt && typeof cnt._dataChanged496k === 'function' && Promise.resolve(cnt).then(cnt._dataChanged496k).catch(console.warn);
                return this.setWithPath573(...arguments)
              }
              cProto._dataChanged496 = function () {
                const cnt = this;
                const node = cnt.hostElement || cnt;
                if (node.jy8432) {
                  // console.log('hello _dataChanged496', this.is);
                  // await Promise.resolve(); // required for making sufficient delay for data rendering
                  attributeInc(node, 'tyt-data-change-counter'); // next macro task
                }
              }
              cProto._dataChanged496k = ((cnt) => cnt._dataChanged496());

            }

          }


          if (!cProto._dataChanged496) {

            new MutationObserver(monitorDataChangedByDOMMutation.bind(mirrorNode[__j5744__])).observe(s, { attributes: true, childList: true, subtree: true });

          }


          // new MutationObserver(moChangeReflection.bind(nodeWR)).observe(s, {attributes: true, childList: true, subtree: true});

          mirrorNodeWS.set(s, nodeWR);
          requiredUpdate = true;
        } else {

          if (mirrorNode.parentNode !== targetParent) {
            requiredUpdate = true;
          }
        }
        if (!requiredUpdate) {
          const cloneNodeCnt = insp(mirrorNode);
          if (cloneNodeCnt.data !== data) {
            // if(mirrorNode.parentNode !== noscript){
            //   noscript.appendChild(mirrorNode);
            // }
            // mirrorNode.replaceWith(dummyNode);
            // cloneNodeCnt.data = data;
            // dummyNode.replaceWith(mirrorNode);
            requiredUpdate = true;
          }
        }


        mirrorElmSet.add(mirrorNode);
        source.mirrored = mirrorNode;

      }

      const mirroElmArr = [...mirrorElmSet];
      mirrorElmSet.clear();

      if (!requiredUpdate) {
        let e = infoExpander ? -1 : 0;
        // DOM Tree Check
        for (let n = targetParent.firstChild; n instanceof Node; n = n.nextSibling) {
          let target = e < 0 ? infoExpander : mirroElmArr[e];
          e++;
          if (n !== target) {
            // target can be undefined if index overflow
            requiredUpdate = true;
            break;
          }
        }
        if (!requiredUpdate && e !== mirroElmArr.length + 1) requiredUpdate = true;
      }

      if (requiredUpdate) {
        if (infoExpander) {
          targetParent.assignChildren111(null, infoExpander, mirroElmArr);
        } else {
          targetParent.replaceChildren000(...mirroElmArr);
        }
        for (const mirrorElm of mirroElmArr) {
          // trigger data assignment and record refresh count by manual update
          const j = attributeInc(mirrorElm, 'tyt-clone-refresh-count');
          const oriElm = kRef(mirrorElm[__j5744__] || null) || null;
          if (oriElm) {
            oriElm.setAttribute111('tyt-clone-refresh-count', j)
          }
        }
      }

      mirroElmArr.length = 0;
      source.length = 0;

    }

    const layoutFix = (lockId) => {
      if (lockGet['layoutFixLock'] !== lockId) return;
      // console.log('((layoutFix))')

      const secondaryWrapper = document.querySelector('#secondary-inner.style-scope.ytd-watch-flexy > secondary-wrapper');
      // console.log(3838, !!chatContainer, !!(secondaryWrapper && secondaryInner), secondaryInner?.firstChild, secondaryInner?.lastChild , secondaryWrapper?.parentNode === secondaryInner)
      if (secondaryWrapper) {
        const secondaryInner = secondaryWrapper.parentNode;

        const chatContainer = document.querySelector('#columns.style-scope.ytd-watch-flexy:not([data-mctt-live-watch]) [tyt-chat-container]');
        if (secondaryInner.firstChild !== secondaryInner.lastChild || (chatContainer && !chatContainer.closest('secondary-wrapper'))) {
          // console.log(38381)
          let w = [];
          let w2 = [];
          for (let node = secondaryInner.firstChild; node instanceof Node; node = node.nextSibling) {
            if (node === chatContainer && chatContainer) {

            } else if (node === secondaryWrapper) {

              for (let node2 = secondaryWrapper.firstChild; node2 instanceof Node; node2 = node2.nextSibling) {
                if (node2 === chatContainer && chatContainer) {
                } else {
                  if (node2.id === 'right-tabs' && chatContainer) {
                    w2.push(chatContainer);
                  }
                  w2.push(node2);
                }
              }
            } else {
              w.push(node);
            }
          }
          // console.log('qww', w, w2)

          inPageRearrange = true;
          secondaryWrapper.replaceChildren000(...w, ...w2);
          inPageRearrange = false;
          const chatElm = elements.chat;
          const chatCnt = insp(chatElm);
          if (chatCnt && typeof chatCnt.urlChanged === 'function' && secondaryWrapper.contains(chatElm)) {

            // setTimeout(() => chatCnt.urlChanged, 136);
            if (typeof chatCnt.urlChangedAsync12 === 'function') {
              DEBUG_5085 && console.log('elements.chat urlChangedAsync12', 61);
              chatCnt.urlChanged();
            } else {
              DEBUG_5085 && console.log('elements.chat urlChangedAsync12', 62);
              setTimeout(() => chatCnt.urlChanged(), 136);
            }
          }
        }
      }

    }

    let lastPanel = '';
    let lastTab = '';
    // let fixInitialTabState = 0;

    const aoEgmPanels = new MutationObserver(() => {
      // console.log(5094,3);
      Promise.resolve(lockSet['updateEgmPanelsLock']).then(updateEgmPanels).catch(console.warn);
    });

    const removeKeepCommentsScroller = async (lockId) => {
      if (lockGet['removeKeepCommentsScrollerLock'] !== lockId) return;
      await Promise.resolve();
      if (lockGet['removeKeepCommentsScrollerLock'] !== lockId) return;
      const ytdFlexyFlm = elements.flexy;
      if (ytdFlexyFlm) {
        ytdFlexyFlm.removeAttribute000('keep-comments-scroller');
      }
    }

    const updateEgmPanels = async (lockId) => {
      if (lockId !== lockGet['updateEgmPanelsLock']) return;
      await navigateFinishedPromise.then().catch(console.warn);
      if (lockId !== lockGet['updateEgmPanelsLock']) return;
      // console.log('updateEgmPanels::called');
      const ytdFlexyElm = elements.flexy;
      if (!ytdFlexyElm) return;
      let newVisiblePanels = [];
      let newHiddenPanels = [];
      let allVisiblePanels = [];
      for (const panelElm of document.querySelectorAll('[tyt-egm-panel][target-id][visibility]:not([data-mctt-chat-source])')) {
        if (ytdFlexyElm.hasAttribute('data-mctt-live-watch') && panelElm.querySelector(liveChatSelector)) continue;
        const visibility = panelElm.getAttribute000('visibility');

        if (visibility === 'ENGAGEMENT_PANEL_VISIBILITY_HIDDEN' || panelElm.closest('[hidden]')) {
          if (panelElm.hasAttribute000('tyt-visible-at')) {
            panelElm.removeAttribute000('tyt-visible-at');
            newHiddenPanels.push(panelElm);
          }

        } else if (visibility === 'ENGAGEMENT_PANEL_VISIBILITY_EXPANDED' && !panelElm.closest('[hidden]')) {
          let visibleAt = panelElm.getAttribute000('tyt-visible-at');
          if (!visibleAt) {
            panelElm.setAttribute111('tyt-visible-at', Date.now());
            newVisiblePanels.push(panelElm);
          }
          allVisiblePanels.push(panelElm);
        }
      }
      if (newVisiblePanels.length >= 1 && allVisiblePanels.length >= 2) {
        const targetVisible = newVisiblePanels[newVisiblePanels.length - 1];

        const actions = [];
        for (const panelElm of allVisiblePanels) {
          if (panelElm === targetVisible) continue;
          const pid = getPanelIdentifier(panelElm);
          actions.push({
            panelId: pid,
            toHide: true
          });
        }

        if (actions.length >= 1) {
          ytBtnEgmPanelCore(actions);
        }

      }
      if (allVisiblePanels.length >= 1) {
        ytdFlexyElm.setAttribute111('tyt-egm-panel_', '');
      } else {
        ytdFlexyElm.removeAttribute000('tyt-egm-panel_');
      }
      newVisiblePanels.length = 0;
      newVisiblePanels = null;
      newHiddenPanels.length = 0;
      newHiddenPanels = null;
      allVisiblePanels.length = 0;
      allVisiblePanels = null;
    }

    const checkElementExist = (css, exclude) => {
      for (const p of document.querySelectorAll(css)) {
        if (!p.closest(exclude)) return p;
      }
      return null;
    }

    let fixInitialTabStateK = 0;

    const { handleNavigateFactory } = (() => {


      let isLoadStartListened = false;

      function findLcComment(lc) {
        if (arguments.length === 1) {

          let element = document.querySelector(`#tab-comments ytd-comments ytd-comment-renderer #header-author a[href*="lc=${lc}"]`);
          if (element) {
            let commentRendererElm = closestFromAnchor.call(element, 'ytd-comment-renderer');
            if (commentRendererElm && lc) {
              return {
                lc,
                commentRendererElm
              }
            }
          }
        } else if (arguments.length === 0) {

          let element = document.querySelector(`#tab-comments ytd-comments ytd-comment-renderer > #linked-comment-badge span:not(:empty)`);
          if (element) {
            let commentRendererElm = closestFromAnchor.call(element, 'ytd-comment-renderer');
            if (commentRendererElm) {

              let header = _querySelector.call(commentRendererElm, '#header-author');
              if (header) {

                let anchor = _querySelector.call(header, 'a[href*="lc="]');
                if (anchor) {
                  let href = (anchor.getAttribute('href') || '');
                  let m = /[&?]lc=([\w_.-]+)/.exec(href); // dot = sub-comment
                  if (m) {
                    lc = m[1];
                  }
                }
              }

            }
            if (commentRendererElm && lc) {
              return {
                lc,
                commentRendererElm
              }
            }
          }
        }

        return null;

      }


      function findContentsRenderer(ytNode) {

        let pNode = ytNode;
        const ytNodeData = insp(ytNode).data;
        if (!ytNodeData || typeof ytNodeData !== 'object') return;
        while ((pNode = nodeParent(pNode)) instanceof HTMLElement) {
          const contents = (insp(pNode).data || 0).contents; // data
          if (typeof contents === 'object' && typeof contents.length === 'number') {
            let index = -1;
            let j = 0;
            for (const content of contents) {
              let mz = ((content.commentThreadRenderer || 0).comment || 0).commentRenderer || content.commentRenderer; // data
              if (mz && mz.commentId === ytNodeData.commentId) { // top comment or sub comment
                index = j;
                break;
              }
              j++;
            }
            return {
              parent: pNode,
              index
            }
          }
          if (pNode.nodeName === 'YTD-COMMENTS') break;
        }
        return null;

      }


      function lcSwapFuncA(targetLcId, currentLcId) {


        let done = 0;
        try {
          // console.log(currentLcId, targetLcId)

          let r1 = findLcComment(currentLcId).commentRendererElm;
          let r2 = findLcComment(targetLcId).commentRendererElm;


          if (typeof insp(r1).data.linkedCommentBadge === 'object' && typeof insp(r2).data.linkedCommentBadge === 'undefined') {

            let p = Object.assign({}, insp(r1).data.linkedCommentBadge)

            if (((p || 0).metadataBadgeRenderer || 0).trackingParams) {
              delete p.metadataBadgeRenderer.trackingParams;
            }

            const v1 = findContentsRenderer(r1)
            const v2 = findContentsRenderer(r2)


            if (v1.parent === v2.parent && (v2.parent.nodeName === 'YTD-COMMENTS' || v2.parent.nodeName === 'YTD-ITEM-SECTION-RENDERER')) {

            } else {
              // currently not supported
              return false;
            }



            if (v2.index >= 0) {
              if (v2.parent.nodeName === 'YTD-COMMENT-REPLIES-RENDERER') {


                if (lcSwapFuncB(targetLcId, currentLcId, p)) {
                  done = 1;
                }

                done = 1;
              } else {
                const v2pCnt = insp(v2.parent);
                const v2Conents = (v2pCnt.data || 0).contents || 0;
                if (!v2Conents) console.warn('v2Conents is not found');

                v2pCnt.data = Object.assign({}, v2pCnt.data, { contents: [].concat([v2Conents[v2.index]], v2Conents.slice(0, v2.index), v2Conents.slice(v2.index + 1)) });

                if (lcSwapFuncB(targetLcId, currentLcId, p)) {
                  done = 1;
                }
              }


            }



          }



        } catch (e) {
          console.warn(e)
        }
        return done === 1;
      }


      function lcSwapFuncB(targetLcId, currentLcId, _p) {

        let done = 0;
        try {

          let r1 = findLcComment(currentLcId).commentRendererElm;
          let r1cnt = insp(r1);
          let r2 = findLcComment(targetLcId).commentRendererElm;
          let r2cnt = insp(r2);

          const r1d = r1cnt.data;
          let p = Object.assign({}, _p)
          r1d.linkedCommentBadge = null;
          delete r1d.linkedCommentBadge;

          let q = Object.assign({}, r1d);
          q.linkedCommentBadge = null;
          delete q.linkedCommentBadge;

          r1cnt.data = Object.assign({}, q);
          r2cnt.data = Object.assign({}, r2cnt.data, { linkedCommentBadge: p });

          done = 1;

        } catch (e) {
          console.warn(e)
        }
        return done === 1;
      }

      function isVideoPlaying(video) {
        return video.currentTime > 0 && !video.paused && !video.ended && video.readyState > video.HAVE_CURRENT_DATA;
      }

      const loadStartFx = async (evt) => {

        let media = (evt || 0).target || 0;
        if (media.nodeName === 'VIDEO' || media.nodeName === 'AUDIO') { }
        else return;

        const newMedia = media;

        const media1 = common.getMediaElement(0); // document.querySelector('#movie_player video[src]');
        const media2 = common.getMediaElements(2); // document.querySelectorAll('ytd-browse[role="main"] video[src]');

        if (media1 !== null && media2.length > 0) {
          if (newMedia !== media1 && media1.paused === false) {
            if (isVideoPlaying(media1)) {
              Promise.resolve(newMedia).then(video => video.paused === false && video.pause()).catch(console.warn);
            }
          } else if (newMedia === media1) {
            for (const s of media2) {
              if (s.paused === false) {
                Promise.resolve(s).then(s => s.paused === false && s.pause()).catch(console.warn);
                break;
              }
            }
          } else {
            Promise.resolve(media1).then(video1 => video1.paused === false && video1.pause()).catch(console.warn);
          }
        }

      }

      const getBrowsableEndPoint = (req) => {

        let valid = false;
        let endpoint = req ? req.command : null;
        if (endpoint && (endpoint.commandMetadata || 0).webCommandMetadata && endpoint.watchEndpoint) {
          let videoId = endpoint.watchEndpoint.videoId;
          let url = endpoint.commandMetadata.webCommandMetadata.url;

          if (typeof videoId === 'string' && typeof url === 'string' && url.indexOf('lc=') > 0) {

            let m = /^\/watch\?v=([\w_-]+)&lc=([\w_.-]+)$/.exec(url); // dot = sub-comment
            if (m && m[1] === videoId) {


              /*
              {
                "style": "BADGE_STYLE_TYPE_SIMPLE",
                "label": "注目のコメント",
                "trackingParams": "XXXXXX"
            }
              */

              let targetLc = findLcComment(m[2])
              let currentLc = targetLc ? findLcComment() : null;

              if (targetLc && currentLc) {


                let done = targetLc.lc === currentLc.lc ? 1 : lcSwapFuncA(targetLc.lc, currentLc.lc) ? 1 : 0

                if (done === 1) {

                  common.xReplaceState(history.state, url);
                  return;
                }
              }
            }

          }

        }



        /*
            
            {
              "type": 0,
              "command": endpoint,
              "form": {
                "tempData": {},
                "reload": false
              }
            }
  
        */

        if (endpoint && (endpoint.commandMetadata || 0).webCommandMetadata && endpoint.browseEndpoint && isChannelId(endpoint.browseEndpoint.browseId)) {
          valid = true;

        } else if (endpoint && (endpoint.browseEndpoint || endpoint.searchEndpoint) && !endpoint.urlEndpoint && !endpoint.watchEndpoint) {

          if (endpoint.browseEndpoint && endpoint.browseEndpoint.browseId === "FEwhat_to_watch") {
            // valid = false;
            const playerMedia = common.getMediaElement(1);
            if (playerMedia && playerMedia.paused === false) valid = true; // home page
          } else if (endpoint.commandMetadata && endpoint.commandMetadata.webCommandMetadata) {

            let meta = endpoint.commandMetadata.webCommandMetadata
            if (meta && /*meta.apiUrl &&*/ meta.url && meta.webPageType) {
              valid = true;
            }

          }
        }

        if (!valid) endpoint = null;

        return endpoint;
      }

      const shouldUseMiniPlayer = ()=>{

        const isSubTypeExist = document.querySelector('ytd-page-manager#page-manager > ytd-browse[page-subtype]');

        if(isSubTypeExist) return true;

        const movie_player = [...document.querySelectorAll('#movie_player')].filter(e => !e.closest('[hidden]'))[0];
        if (movie_player) {
          const media = qsOne(movie_player, 'video[class], audio[class]');
          if (media && media.currentTime > 3 && media.duration - media.currentTime > 3 && media.paused === false) {
            return true;
          }
        }
        return false;
        // return true;
        // return !!document.querySelector('ytd-page-manager#page-manager > ytd-browse[page-subtype]');
      }

      const conditionFulfillment = (req) => {
        const command = req ? req.command : null;
        DEBUG_handleNavigateFactory && console.log("handleNavigateFactory - 0801", command);
        if (!command) return;

        if (command && (command.commandMetadata || 0).webCommandMetadata && command.watchEndpoint) {
        } else if (command && (command.commandMetadata || 0).webCommandMetadata && command.browseEndpoint && isChannelId(command.browseEndpoint.browseId)) {
        } else if (command && (command.browseEndpoint || command.searchEndpoint) && !command.urlEndpoint && !command.watchEndpoint) {
        } else {
          return false;
        }

        DEBUG_handleNavigateFactory && console.log("handleNavigateFactory - 0802");
        if (!shouldUseMiniPlayer()) return false;
        DEBUG_handleNavigateFactory && console.log("handleNavigateFactory - 0803");

        /*
          // user would like to switch page immediately without playing the video;
          // attribute appear after playing video for more than 2s
          if (!document.head.dataset.viTime) return false;
          else {
            let currentVideo = common.getMediaElement(0);
            if (currentVideo && currentVideo.readyState > currentVideo.HAVE_CURRENT_DATA && currentVideo.currentTime > 2.2 && currentVideo.duration - 2.2 < currentVideo.currentTime) {
              // disable miniview browsing if the media is near to the end
              return false;
            }
          }
        */


        if (pageType !== "watch") return false;

        DEBUG_handleNavigateFactory && console.log("handleNavigateFactory - 0804");

        // 2025.10.16 - ignore ytp-miniplayer-button existance
        // if (!checkElementExist('ytd-watch-flexy #player button.ytp-miniplayer-button.ytp-button', '[hidden]')) {
        //   return false;
        // }

        // DEBUG_handleNavigateFactory && console.log("handleNavigateFactory - 0805");

        return true;
      }

      let u38 = 0;
      const fixChannelAboutPopup = async (t38)=>{

        let promise = new PromiseExternal();
        const f = () => {
          promise && promise.resolve();
          promise = null;
        }
        document.addEventListener('yt-navigate-finish', f, false);
        await promise.then();
        promise = null;
        document.removeEventListener('yt-navigate-finish', f, false);
        if (t38 !== u38) return;
        setTimeout(() => {
          const currentAbout = [...document.querySelectorAll('ytd-about-channel-renderer')].filter(e => !e.closest('[hidden]'))[0];
          let okay = false;
          if (!currentAbout) okay = true;
          else {
            const popupContainer = currentAbout.closest('ytd-popup-container');
            if (popupContainer) {
              const cnt = insp(popupContainer);
              let arr = null;
              try {
                arr = cnt.handleGetOpenedPopupsAction_()
              } catch (e) {

              }
              if (arr && arr.length === 0) okay = true;
            } else {
              okay = false;
            }
          }
          if (okay) {
            const descriptionModel = [...document.querySelectorAll('yt-description-preview-view-model')].filter(e => !e.closest('[hidden]'))[0];
            if (descriptionModel) {
              const button = [...descriptionModel.querySelectorAll('button')].filter(e => !e.closest('[hidden]') && `${e.textContent}`.trim().length > 0)[0];
              if (button) {
                button.click();
              }
            }
          }
        }, 80); 

      }
      const handleNavigateFactory = (handleNavigate) => {

        return function (req) {

          if (u38 > 1e9) u38 = 9;
          const t38 = ++u38;

          const $this = this;
          const $arguments = arguments;

          let endpoint = null;


          if (conditionFulfillment(req)) {

            endpoint = getBrowsableEndPoint(req);

            DEBUG_handleNavigateFactory && console.log("handleNavigateFactory - 1000", req, endpoint)

          }

          DEBUG_handleNavigateFactory && console.log("handleNavigateFactory - 1001", req, endpoint)

          if (!endpoint || !shouldUseMiniPlayer()) return handleNavigate.apply($this, $arguments);

          // console.log('tabview-script-handleNavigate')

          const ytdAppElm = document.querySelector('ytd-app');
          const ytdAppCnt = insp(ytdAppElm);

          let object = null;
          try {
            object = ytdAppCnt.data.response.currentVideoEndpoint.watchEndpoint || null;
          } catch (e) {
            object = null;
          }

          DEBUG_handleNavigateFactory && console.log("handleNavigateFactory - 1002", object)

          if (typeof object !== 'object') object = null;

          const once = { once: true }; // browsers supporting async function can also use once option.

          if (object !== null && !('playlistId' in object)) {
            DEBUG_handleNavigateFactory && console.log("handleNavigateFactory - 1003", object)

            let wObject = mWeakRef(object)

            const N = 3;

            let count = 0;

            /*
              
              rcb(b) => a = playlistId = undefinded
              
              var scb = function(a, b, c, d) {
                      a.isInitialized() && (B("kevlar_miniplayer_navigate_to_shorts_killswitch") ? c || d ? ("watch" !== Xu(b) && "shorts" !== Xu(b) && os(a.miniplayerEl, "yt-cache-miniplayer-page-action", [b]),
                      qs(a.miniplayerEl, "yt-deactivate-miniplayer-action")) : "watch" === Xu(b) && rcb(b) && (qt.getInstance().playlistWatchPageActivation = !0,
                      a.activateMiniplayer(b)) : c ? ("watch" !== Xu(b) && os(a.miniplayerEl, "yt-cache-miniplayer-page-action", [b]),
                      qs(a.miniplayerEl, "yt-deactivate-miniplayer-action")) : d ? qs(a.miniplayerEl, "yt-pause-miniplayer-action") : "watch" === Xu(b) && rcb(b) && (qt.getInstance().playlistWatchPageActivation = !0,
                      a.activateMiniplayer(b)))
                  };
    
            */

            Object.defineProperty((kRef(wObject) || {}), 'playlistId', {
              get() {
                DEBUG_handleNavigateFactory && console.log("handleNavigateFactory - get", count);
                count++;
                if (count === N) {
                  delete this.playlistId;
                }
                return '*';
              },
              set(value) {

                DEBUG_handleNavigateFactory && console.log("handleNavigateFactory - set", count, value)
                delete this.playlistId; // remove property definition
                this.playlistId = value; // assign as normal property
              },
              enumerable: false,
              configurable: true
            });

            let playlistClearout = null;

            let timeoutid = 0;
            Promise.race([
              new Promise(r => {
                timeoutid = setTimeout(r, 4000)
              }),
              new Promise(r => {
                playlistClearout = () => {
                  if (timeoutid > 0) {
                    clearTimeout(timeoutid);
                    timeoutid = 0;
                  }
                  r();
                }
                document.addEventListener('yt-page-type-changed', playlistClearout, once);
              })
            ]).then(() => {

              if (timeoutid !== 0) {
                playlistClearout && document.removeEventListener('yt-page-type-changed', playlistClearout, once);
                timeoutid = 0;
              }
              playlistClearout = null;
              count = N - 1;
              let object = kRef(wObject)
              wObject = null;
              return object ? object.playlistId : null;
            }).catch(console.warn);

          }

          if (!isLoadStartListened) {
            isLoadStartListened = true;
            document.addEventListener('loadstart', loadStartFx, true)
          }

          const endpointURL = `${(endpoint?.commandMetadata?.webCommandMetadata?.url || '' )}`;

          if (endpointURL && endpointURL.endsWith('/about') && /\/channel\/UC[-_a-zA-Z0-9+=.]{22}\/about/.test(endpointURL)) {
            fixChannelAboutPopup(t38);
          }

          handleNavigate.apply($this, $arguments);


        }

      };

      return { handleNavigateFactory };


    })();

    const common = (() => {


      let mediaModeLock = 0;
      const _getMediaElement = (i) => {
        if (mediaModeLock === 0) {
          let e = document.querySelector('.video-stream.html5-main-video') || document.querySelector('#movie_player video, #movie_player audio') || document.querySelector('body video[src], body audio[src]');
          if (e) {
            if (e.nodeName === 'VIDEO') mediaModeLock = 1;
            else if (e.nodeName === 'AUDIO') mediaModeLock = 2;
          }
        }
        if (!mediaModeLock) return null;
        if (mediaModeLock === 1) {
          switch (i) {
            case 1:
              return ('ytd-player#ytd-player video[src]');
            case 2:
              return ('ytd-browse[role="main"] video[src]');
            case 0:
            default:
              return ('#movie_player video[src]');
          }
        } else if (mediaModeLock === 2) {
          switch (i) {
            case 1:
              return ('ytd-player#ytd-player audio.video-stream.html5-main-video[src]');
            case 2:
              return ('ytd-browse[role="main"] audio.video-stream.html5-main-video[src]');
            case 0:
            default:
              return ('#movie_player audio.video-stream.html5-main-video[src]');
          }
        }
        return null;
      }

      return {


        xReplaceState(s, u) {
          try {
            history.replaceState(s, '', u);
          } catch (e) {
            // in case error occurs if replaceState is replaced by any external script / extension
          }
          if (s.endpoint) {
            try {
              const ytdAppElm = document.querySelector('ytd-app');
              const ytdAppCnt = insp(ytdAppElm);
              ytdAppCnt.replaceState(s.endpoint, '', u)
            } catch (e) {
            }
          }
        },
        getMediaElement(i) {
          let s = _getMediaElement(i) || '';
          if (s) return document.querySelector(s);
          return null;
        },
        getMediaElements(i) {
          let s = _getMediaElement(i) || '';
          if (s) return document.querySelectorAll(s);
          return [];
        }
      };
    })();

    let inPageRearrange = false;
    let tmpLastVideoId = '';
    // const nsMap = new Map();

    const getCurrentVideoId = ()=>{
      const ytdFlexyElm = elements.flexy;
      const ytdFlexyCnt = insp(ytdFlexyElm);
      if(ytdFlexyCnt && typeof ytdFlexyCnt.videoId === 'string') return ytdFlexyCnt.videoId;
      if(ytdFlexyElm && typeof ytdFlexyElm.videoId === 'string') return ytdFlexyElm.videoId;
      console.log('video id not found');
      return '';
    };

    const holdInlineExpanderAlwaysExpanded = (inlineExpanderCnt) => {
      console.log('holdInlineExpanderAlwaysExpanded')
      if (inlineExpanderCnt.alwaysShowExpandButton === true) inlineExpanderCnt.alwaysShowExpandButton = false;
      if (typeof (inlineExpanderCnt.collapseLabel || 0) === 'string') inlineExpanderCnt.collapseLabel = '';
      if (typeof (inlineExpanderCnt.expandLabel || 0) === 'string') inlineExpanderCnt.expandLabel = '';
      if (inlineExpanderCnt.showCollapseButton === true) inlineExpanderCnt.showCollapseButton = false;
      if (inlineExpanderCnt.showExpandButton === true) inlineExpanderCnt.showExpandButton = false;
      if (inlineExpanderCnt.expandButton instanceof HTMLElement_) {
        inlineExpanderCnt.expandButton = null;
        inlineExpanderCnt.expandButton.remove();
      }
    };

    const fixInlineExpanderDisplay = (inlineExpanderCnt) => {
      try {
        inlineExpanderCnt.updateIsAttributedExpanded();
      } catch (e) { }
      try {
        inlineExpanderCnt.updateIsFormattedExpanded();
      } catch (e) { }
      try {
        inlineExpanderCnt.updateTextOnSnippetTypeChange();
      } catch (e) { }
      try {
        inlineExpanderCnt.updateStyles();
      } catch (e) { }
    };

    const setExpand = (cnt) => {
      if (typeof cnt.set === "function") {
        cnt.set("isExpanded", true);
        if (typeof cnt.isExpandedChanged === "function") cnt.isExpandedChanged();
      } else if (cnt.isExpanded === false) {
        cnt.isExpanded = true;
        if (typeof cnt.isExpandedChanged === "function") cnt.isExpandedChanged();
      }
    };

    const cloneMethods = {
      updateTextOnSnippetTypeChange() {
        if (this.isResetMutation === false) this.isResetMutation = true;
        if (this.isExpanded === true) this.isExpanded = false;
        setExpand(this, true);
        if (this.isResetMutation === false) this.isResetMutation = true;
        try {
          true || this.isResetMutation && this.mutationCallback();
        } catch (e) {
          console.error(e);
        }
      },
      collapse(){
      },
      computeExpandButtonOffset(){
        return 0;
      },
      dataChanged(){

      }
    }
    const fixInlineExpanderMethods = (inlineExpanderCnt) => {
      if (inlineExpanderCnt && !inlineExpanderCnt.__$$idncjk8487$$__) {
        inlineExpanderCnt.__$$idncjk8487$$__ = true;
        inlineExpanderCnt.dataChanged = cloneMethods.dataChanged;
        inlineExpanderCnt.updateTextOnSnippetTypeChange = cloneMethods.updateTextOnSnippetTypeChange;
        if (typeof inlineExpanderCnt.collapse === "function") {
          inlineExpanderCnt.collapse = cloneMethods.collapse;
        }
        if (typeof inlineExpanderCnt.computeExpandButtonOffset === "function") {
          inlineExpanderCnt.computeExpandButtonOffset = cloneMethods.computeExpandButtonOffset;
        }
        // inlineExpanderCnt.hasAttributedStringText = true;
        if (typeof inlineExpanderCnt.isResetMutation === "boolean") {
          inlineExpanderCnt.isResetMutation = true;
        }
        if (typeof inlineExpanderCnt.collapseLabel === "string") {
          inlineExpanderCnt.collapseLabel = "";
        }
        fixInlineExpanderDisplay(inlineExpanderCnt); // do the initial fix
      }
    };

    const fixInlineExpanderContent = () => {
      // console.log(21886,1)
      const mainInfo = getMainInfo();
      if (!mainInfo) return;
      // console.log(21886,2)
      const inlineExpanderElm = mainInfo.querySelector('ytd-text-inline-expander');
      const inlineExpanderCnt = insp(inlineExpanderElm);
      fixInlineExpanderMethods(inlineExpanderCnt);

      // console.log(21886, 3)
      // if (inlineExpanderCnt && inlineExpanderCnt.isExpanded === true && plugin.autoExpandInfoDesc.activated) {
      //   // inlineExpanderCnt.isExpandedChanged();
      //   // holdInlineExpanderAlwaysExpanded(inlineExpanderCnt);
      // }
      // if(inlineExpanderCnt){
      //   // console.log(21886,4, inlineExpanderCnt.isExpanded, inlineExpanderCnt.isTruncated)
      //   if (inlineExpanderCnt.isExpanded === false && inlineExpanderCnt.isTruncated === true) {
      //     // console.log(21881)
      //     inlineExpanderCnt.isTruncated = false;
      //   }
      // }
    }

    const plugin = {
      'minibrowser': {
        activated: false,
        toUse: true, // depends on shouldUseMiniPlayer()
        activate() {

          if (this.activated) return;

          const isPassiveArgSupport = (typeof IntersectionObserver === 'function');
          // https://caniuse.com/?search=observer
          // https://caniuse.com/?search=addEventListener%20passive

          if (!isPassiveArgSupport) return;

          this.activated = true;

          const ytdAppElm = document.querySelector('ytd-app');
          const ytdAppCnt = insp(ytdAppElm);


          if (!ytdAppCnt) return;

          const cProto = ytdAppCnt.constructor.prototype;

          if (!cProto.handleNavigate) return;

          if (cProto.handleNavigate.__ma355__) return;

          cProto.handleNavigate = handleNavigateFactory(cProto.handleNavigate);

          cProto.handleNavigate.__ma355__ = 1;
        }
      },
      'autoExpandInfoDesc': {
        activated: false,
        toUse: false, // false by default; once the expand is clicked, maintain the feature until the browser is closed.
        /** @type { MutationObserver | null } */
        mo: null,
        promiseReady: new PromiseExternal(),
        moFn(lockId) {

          if (lockGet['autoExpandInfoDescAttrAsyncLock'] !== lockId) return;

            const mainInfo = getMainInfo();

          if (!mainInfo) return;
          switch (((mainInfo || 0).nodeName || '').toLowerCase()) {
            case 'ytd-expander':
              if (mainInfo.hasAttribute000('collapsed')) {
                let success = false;
                try {
                  insp(mainInfo).handleMoreTap(new Event("tap"));
                  success = true;
                } catch (e) {
                }
                if (success) mainInfo.setAttribute111('tyt-no-less-btn', '');
              }
              break;
            case 'ytd-expandable-video-description-body-renderer':
              const inlineExpanderElm = mainInfo.querySelector('ytd-text-inline-expander');
              const inlineExpanderCnt = insp(inlineExpanderElm);
              if (inlineExpanderCnt && inlineExpanderCnt.isExpanded === false) {
                setExpand(inlineExpanderCnt, true);
                // holdInlineExpanderAlwaysExpanded(inlineExpanderCnt);
              }
              break;
          }



        },
        activate() {
          if (this.activated) return;

          this.moFn = this.moFn.bind(this);
          this.mo = new MutationObserver(() => {
            Promise.resolve(lockSet['autoExpandInfoDescAttrAsyncLock']).then(this.moFn).catch(console.warn);
          });
          this.activated = true;
          this.promiseReady.resolve();
        },
        async onMainInfoSet(mainInfo){
          await this.promiseReady.then();
          if (mainInfo.nodeName.toLowerCase() === 'ytd-expander') {
            this.mo.observe(mainInfo, { attributes: true, attributeFilter: ['collapsed', 'attr-8ifv7'] });
          } else {
            this.mo.observe(mainInfo, { attributes: true, attributeFilter: ['attr-8ifv7'] });
          }
          mainInfo.incAttribute111('attr-8ifv7');
        }
      },
      'fullChannelNameOnHover': {
        activated: false,
        toUse: true,
        /** @type { MutationObserver | null } */
        mo: null,
        /** @type { ResizeObserver | null} */
        ro: null,
        promiseReady: new PromiseExternal(),
        checkResize: 0,
        mouseEnterFn(evt) {

          const target = evt ? evt.target : null;
          if (!(target instanceof HTMLElement_)) return;
          const metaDataElm = target.closest('ytd-watch-metadata');
          metaDataElm.classList.remove('tyt-metadata-hover-resized');
          this.checkResize = Date.now() + 300;
          metaDataElm.classList.add('tyt-metadata-hover');
          // console.log('mouseEnter')

        },
        mouseLeaveFn(evt) {
          const target = evt ? evt.target : null;
          if (!(target instanceof HTMLElement_)) return;
          const metaDataElm = target.closest('ytd-watch-metadata');
          metaDataElm.classList.remove('tyt-metadata-hover-resized');
          metaDataElm.classList.remove('tyt-metadata-hover');
          // console.log('mouseLeaveFn')

        },
        moFn(lockId) {

          if (lockGet['fullChannelNameOnHoverAttrAsyncLock'] !== lockId) return;

          const uploadInfo = document.querySelector('#primary.ytd-watch-flexy ytd-watch-metadata #upload-info');
          if (!uploadInfo) return;

          const evtOpt = { passive: true, capture: false };
          uploadInfo.removeEventListener('pointerenter', this.mouseEnterFn, evtOpt);
          uploadInfo.removeEventListener('pointerleave', this.mouseLeaveFn, evtOpt);

          uploadInfo.addEventListener('pointerenter', this.mouseEnterFn, evtOpt);
          uploadInfo.addEventListener('pointerleave', this.mouseLeaveFn, evtOpt);



        },
        async onNavigateFinish() {
          await this.promiseReady.then();
          const uploadInfo = document.querySelector('#primary.ytd-watch-flexy ytd-watch-metadata #upload-info');
          if (!uploadInfo) return;
          this.mo.observe(uploadInfo, { attributes: true, attributeFilter: ['hidden', 'attr-3wb0k'] });
          uploadInfo.incAttribute111('attr-3wb0k');
          this.ro.observe(uploadInfo);
        },
        activate() {

          if (this.activated) return;

          const isPassiveArgSupport = (typeof IntersectionObserver === 'function');
          // https://caniuse.com/?search=observer
          // https://caniuse.com/?search=addEventListener%20passive

          if (!isPassiveArgSupport) return;

          this.activated = true;

          this.mouseEnterFn = this.mouseEnterFn.bind(this);
          this.mouseLeaveFn = this.mouseLeaveFn.bind(this);

          this.moFn = this.moFn.bind(this);
          this.mo = new MutationObserver(() => {
            Promise.resolve(lockSet['fullChannelNameOnHoverAttrAsyncLock']).then(this.moFn).catch(console.warn);
          });
          this.ro = new ResizeObserver((mutations) => {

            if (Date.now() > this.checkResize) return;
            for (const mutation of mutations) {
              const uploadInfo = mutation.target;
              if (uploadInfo && mutation.contentRect.width > 0 && mutation.contentRect.height > 0) {

                const metaDataElm = uploadInfo.closest('ytd-watch-metadata');
                if (metaDataElm.classList.contains('tyt-metadata-hover')) {

                  metaDataElm.classList.add('tyt-metadata-hover-resized');
                }

                break;

              }
            }
          });
          this.promiseReady.resolve();
        }
      },
      "external.ytlstm": {
        activated: false,
        toUse: true, // depends on shouldUseMiniPlayer()
        activate() {

          if (this.activated) return;

          this.activated = true;
          document.documentElement.classList.add("external-ytlstm");
        }

      }
    }

    if (sessionStorage.__$$tmp_UseAutoExpandInfoDesc$$__) plugin.autoExpandInfoDesc.toUse = true;

    // let shouldFixInfo = false;
    const __attachedSymbol__ = Symbol();

    const makeInitAttached = (tag)=>{
      const inPageRearrange_ = inPageRearrange;
      inPageRearrange = false;
      for (const elm of document.querySelectorAll(`${tag}`)) {
        const cnt = insp(elm) || 0;
        if (typeof cnt.attached498 === 'function' && !elm[__attachedSymbol__]) Promise.resolve(elm).then(eventMap[`${tag}::attached`]).catch(console.warn);
      }
      inPageRearrange = inPageRearrange_;
    };

    const getGeneralChatElement = async () => {
      for (let i = 2; i-- > 0;) {
        let t = document.querySelector('#columns.style-scope.ytd-watch-flexy ytd-live-chat-frame#chat');
        if (t instanceof Element) return t;
        if (i > 0) {
          // try later
          console.log('ytd-live-chat-frame::attached - delayPn(200)')
          await delayPn(200);
        }
      }
      return null;
    };

    const nsTemplateObtain = () => {
      let nsTemplate = document.querySelector('ytd-watch-flexy noscript[ns-template]');
      if (!nsTemplate) {
        nsTemplate = document.createElement('noscript');
        nsTemplate.setAttribute('ns-template', '');
        document.querySelector('ytd-watch-flexy').appendChild(nsTemplate);
      }
      return nsTemplate;
    };

    const isPageDOM = (elm, selector) => {
      if (!elm || !(elm instanceof Element) || !(elm.nodeName)) return false;
      if (!elm.closest(selector)) return false;
      if (elm.isConnected !== true) return false;
      return true;
    };

    const invalidFlexyParent = (hostElement) => {
      if (hostElement instanceof HTMLElement) {
        const hasFlexyParent = HTMLElement.prototype.closest.call(hostElement, 'ytd-watch-flexy');  // eg short
        if (!hasFlexyParent) return true;
        const currentFlexy = elements.flexy;
        if (currentFlexy && currentFlexy !== hasFlexyParent) return true;
      }
      return false;
    }

    // const mutationComment = document.createComment('1');
    // let mutationPromise = new PromiseExternal();
    // const mutationPromiseObs = new MutationObserver(()=>{
    //   mutationPromise.resolve();
    //   mutationPromise = new PromiseExternal();
    // });
    // mutationPromiseObs.observe(mutationComment, {characterData: true});

    let headerMutationObserver = null;
    let headerMutationTmpNode = null;

    const eventMap = {

      'ceHack': () => {
        mLoaded.flag |= 2;
        document.documentElement.setAttribute111('tabview-loaded', mLoaded.makeString());

        retrieveCE('ytd-watch-flexy').then(eventMap['ytd-watch-flexy::defined']).catch(console.warn);
        retrieveCE('ytd-expander').then(eventMap['ytd-expander::defined']).catch(console.warn);
        retrieveCE('ytd-watch-next-secondary-results-renderer').then(eventMap['ytd-watch-next-secondary-results-renderer::defined']).catch(console.warn);
        retrieveCE('ytd-comments-header-renderer').then(eventMap['ytd-comments-header-renderer::defined']).catch(console.warn);
        retrieveCE('ytd-live-chat-frame').then(eventMap['ytd-live-chat-frame::defined']).catch(console.warn);
        retrieveCE('ytd-comments').then(eventMap['ytd-comments::defined']).catch(console.warn);
        retrieveCE('ytd-engagement-panel-section-list-renderer').then(eventMap['ytd-engagement-panel-section-list-renderer::defined']).catch(console.warn);
        retrieveCE('ytd-watch-metadata').then(eventMap['ytd-watch-metadata::defined']).catch(console.warn);
        retrieveCE('ytd-playlist-panel-renderer').then(eventMap['ytd-playlist-panel-renderer::defined']).catch(console.warn);
        retrieveCE('ytd-expandable-video-description-body-renderer').then(eventMap['ytd-expandable-video-description-body-renderer::defined']).catch(console.warn);

      },

      'fixForTabDisplay': (isResize) => {
        // isResize is true if the layout is resized (not due to tab switching)
        // youtube components shall handle the resize issue. can skip some checkings.

        bFixForResizedTabLater = false;
        for (const element of document.querySelectorAll('[io-intersected]')) {
          const cnt = insp(element);
          if (element instanceof HTMLElement_ && typeof cnt.calculateCanCollapse === 'function') {
            try {
              cnt.calculateCanCollapse(true);
            } catch (e) { }
          }
        }

        if (!isResize && lastTab === '#tab-info') {
          // #tab-info is now shown.
          // to fix the sizing issue (description info cards in tab info)
          for (const element of document.querySelectorAll('#tab-info ytd-video-description-infocards-section-renderer, #tab-info yt-chip-cloud-renderer, #tab-info ytd-horizontal-card-list-renderer, #tab-info yt-horizontal-list-renderer')) {
            const cnt = insp(element);
            if (element instanceof HTMLElement_ && typeof cnt.notifyResize === 'function') {
              try {
                cnt.notifyResize();
              } catch (e) { }
            }
          }
          // to fix expand/collapse sizing issue (inline-expander in tab info)
          // for example, expand button is required but not shown as it was rendered in the hidden state
          for (const element of document.querySelectorAll('#tab-info ytd-text-inline-expander')) {
            const cnt = insp(element);
            if (element instanceof HTMLElement_ && typeof cnt.resize === 'function') {
              cnt.resize(false); // reflow due to offsetWidth calling
            }
            fixInlineExpanderDisplay(cnt); // just in case
          }
        }

        if (!isResize && typeof lastTab === 'string' && lastTab.startsWith('#tab-')) {
          const tabContent = document.querySelector('.tab-content-cld:not(.tab-content-hidden)');
          if (tabContent) {
            const renderers = tabContent.querySelectorAll('yt-chip-cloud-renderer');
            for (const renderer of renderers) {
              const cnt = insp(renderer);
              if (typeof cnt.notifyResize === 'function') {
                try {
                  cnt.notifyResize();
                } catch (e) { }
              }
            }
          }
        }

      },

      'ytd-watch-flexy::defined': (cProto) => {

        if (!cProto.updateChatLocation498 && typeof cProto.updateChatLocation === 'function' && cProto.updateChatLocation.length === 0) {
          cProto.updateChatLocation498 = cProto.updateChatLocation;
          cProto.updateChatLocation = updateChatLocation498;
        }

        if (!cProto.isTwoColumnsChanged498_ && typeof cProto.isTwoColumnsChanged_ === "function" && cProto.isTwoColumnsChanged_.length === 2) {
          cProto.isTwoColumnsChanged498_ = cProto.isTwoColumnsChanged_;
          cProto.isTwoColumnsChanged_ = function (arg1, arg2, ...args) {
            const r = secondaryInnerFn(() => {
              const r = this.isTwoColumnsChanged498_(arg1, arg2, ...args);
              return r;
            });
            return r;
          };
        }

        if (!cProto.defaultTwoColumnLayoutChanged498 && typeof cProto.defaultTwoColumnLayoutChanged === "function" && cProto.defaultTwoColumnLayoutChanged.length === 0) {
          cProto.defaultTwoColumnLayoutChanged498 = cProto.defaultTwoColumnLayoutChanged;
          cProto.defaultTwoColumnLayoutChanged = function (...args) {
            const r = secondaryInnerFn(() => {
              const r = this.defaultTwoColumnLayoutChanged498(...args);
              return r;
            });
            return r;
          };
        }
        
        if (!cProto.updatePlayerLocation498 && typeof cProto.updatePlayerLocation === "function" && cProto.updatePlayerLocation.length === 0) {
          cProto.updatePlayerLocation498 = cProto.updatePlayerLocation;
          cProto.updatePlayerLocation = function (...args) {
            const r = secondaryInnerFn(() => {
              const r = this.updatePlayerLocation498(...args);
              return r;
            });
            return r;
          };
        }

        if (!cProto.updateCinematicsLocation498 && typeof cProto.updateCinematicsLocation === "function" && cProto.updateCinematicsLocation.length === 0) {
          cProto.updateCinematicsLocation498 = cProto.updateCinematicsLocation;
          cProto.updateCinematicsLocation = function (...args) {
            const r = secondaryInnerFn(() => {
              const r = this.updateCinematicsLocation498(...args);
              return r;
            });
            return r;
          };
        }

        if (!cProto.updatePanelsLocation498 && typeof cProto.updatePanelsLocation === "function" && cProto.updatePanelsLocation.length === 0) {
          cProto.updatePanelsLocation498 = cProto.updatePanelsLocation;
          cProto.updatePanelsLocation = function (...args) {
            const r = secondaryInnerFn(() => {
              const r = this.updatePanelsLocation498(...args);
              return r;
            });
            return r;
          };
        }
        if (!cProto.swatcherooUpdatePanelsLocation498 && typeof cProto.swatcherooUpdatePanelsLocation === "function" && cProto.swatcherooUpdatePanelsLocation.length === 6) {
          cProto.swatcherooUpdatePanelsLocation498 = cProto.swatcherooUpdatePanelsLocation;
          cProto.swatcherooUpdatePanelsLocation = function (arg1, arg2, arg3, arg4, arg5, arg6, ...args) {
            const r = secondaryInnerFn(() => {
              const r = this.swatcherooUpdatePanelsLocation498(arg1, arg2, arg3, arg4, arg5, arg6, ...args);
              return r;
            });
            return r;
          };
        }

        if (!cProto.updateErrorScreenLocation498 && typeof cProto.updateErrorScreenLocation === "function" && cProto.updateErrorScreenLocation.length === 0) {
          cProto.updateErrorScreenLocation498 = cProto.updateErrorScreenLocation;
          cProto.updateErrorScreenLocation = function (...args) {
            const r = secondaryInnerFn(() => {
              const r = this.updateErrorScreenLocation498(...args);
              return r;
            });
            return r;
          };
        }

        if (!cProto.updateFullBleedElementLocations498 && typeof cProto.updateFullBleedElementLocations === "function" && cProto.updateFullBleedElementLocations.length === 0) {
          cProto.updateFullBleedElementLocations498 = cProto.updateFullBleedElementLocations;
          cProto.updateFullBleedElementLocations = function (...args) {
            const r = secondaryInnerFn(() => {
              const r = this.updateFullBleedElementLocations498(...args);
              return r;
            });
            return r;
          };
        }

      },



      'ytd-watch-next-secondary-results-renderer::defined': (cProto) => {
        if (!cProto.attached498 && typeof cProto.attached === 'function') {
          cProto.attached498 = cProto.attached;
          cProto.attached = function () {
            if (!inPageRearrange) Promise.resolve(this.hostElement).then(eventMap['ytd-watch-next-secondary-results-renderer::attached']).catch(console.warn);
            return this.attached498();
          }
        }
        if (!cProto.detached498 && typeof cProto.detached === 'function') {
          cProto.detached498 = cProto.detached;
          cProto.detached = function () {
            if (!inPageRearrange) Promise.resolve(this.hostElement).then(eventMap['ytd-watch-next-secondary-results-renderer::detached']).catch(console.warn);
            return this.detached498();
          }
        }

        makeInitAttached('ytd-watch-next-secondary-results-renderer');

      },

      'ytd-watch-next-secondary-results-renderer::attached': (hostElement) => {

        if (invalidFlexyParent(hostElement)) return;

        // if (inPageRearrange) return;
        DEBUG_5084 && console.log(5084, 'ytd-watch-next-secondary-results-renderer::attached');
        if (hostElement instanceof Element) hostElement[__attachedSymbol__] = true;
        if (!(hostElement instanceof HTMLElement_) || !(hostElement.classList.length > 0) || hostElement.closest('noscript')) return;
        if (hostElement.isConnected !== true) return;
        // if (hostElement.__connectedFlg__ !== 4) return;
        // hostElement.__connectedFlg__ = 5;
        if (hostElement instanceof HTMLElement_ && hostElement.matches('#columns #related ytd-watch-next-secondary-results-renderer') && !hostElement.matches('#right-tabs ytd-watch-next-secondary-results-renderer, [hidden] ytd-watch-next-secondary-results-renderer')) {
          elements.related = hostElement.closest('#related');
          hostElement.setAttribute111('tyt-videos-list', '');
        }
        // console.log('ytd-watch-next-secondary-results-renderer::attached', hostElement);
      },

      'ytd-watch-next-secondary-results-renderer::detached': (hostElement) => {
        // if (inPageRearrange) return;
        DEBUG_5084 && console.log(5084, 'ytd-watch-next-secondary-results-renderer::detached');
        if (!(hostElement instanceof HTMLElement_) || hostElement.closest('noscript')) return;
        if (hostElement.isConnected !== false) return;
        // if (hostElement.__connectedFlg__ !== 8) return;
        // hostElement.__connectedFlg__ = 9;
        if (hostElement.hasAttribute000('tyt-videos-list')) {
          elements.related = null;
          hostElement.removeAttribute000('tyt-videos-list');
        }
        console.log('ytd-watch-next-secondary-results-renderer::detached', hostElement);
      },


      'settingCommentsVideoId': (hostElement) => {
        if (!(hostElement instanceof HTMLElement_) || !(hostElement.classList.length > 0) || hostElement.closest('noscript')) return;
        const cnt = insp(hostElement);
        const commentsArea = elements.comments;
        if (commentsArea !== hostElement || hostElement.isConnected !== true || cnt.isAttached !== true || !cnt.data || cnt.hidden !== false) return;
        const ytdFlexyElm = elements.flexy;
        const ytdFlexyCnt = ytdFlexyElm ? insp(ytdFlexyElm) : null;
        if (ytdFlexyCnt && ytdFlexyCnt.videoId) {
          hostElement.setAttribute111('tyt-comments-video-id', ytdFlexyCnt.videoId)
        } else {
          hostElement.removeAttribute000('tyt-comments-video-id')
        }
      },
      'checkCommentsShouldBeHidden': (lockId) => {

        if (lockGet['checkCommentsShouldBeHiddenLock'] !== lockId) return;

        // commentsArea's attribute: tyt-comments-video-id
        // ytdFlexyElm's attribute: video-id


        const commentsArea = elements.comments;
        const ytdFlexyElm = elements.flexy;
        if (commentsArea && ytdFlexyElm && !commentsArea.hasAttribute000('hidden')) {
          const ytdFlexyCnt = insp(ytdFlexyElm);
          if (typeof ytdFlexyCnt.videoId === 'string') {
            const commentsVideoId = commentsArea.getAttribute('tyt-comments-video-id');
            if (commentsVideoId && commentsVideoId !== ytdFlexyCnt.videoId) {
              commentsArea.setAttribute111('hidden', '');
              // removeKeepCommentsScroller();
            }
          }
        }

      },
      'ytd-comments::defined': (cProto) => {

        if (!cProto.attached498 && typeof cProto.attached === 'function') {
          cProto.attached498 = cProto.attached;
          cProto.attached = function () {
            if (!inPageRearrange) Promise.resolve(this.hostElement).then(eventMap['ytd-comments::attached']).catch(console.warn);
            // Promise.resolve(this.hostElement).then(eventMap['ytd-comments::dataChanged_']).catch(console.warn);
            return this.attached498();
          }
        }
        if (!cProto.detached498 && typeof cProto.detached === 'function') {
          cProto.detached498 = cProto.detached;
          cProto.detached = function () {
            if (!inPageRearrange) Promise.resolve(this.hostElement).then(eventMap['ytd-comments::detached']).catch(console.warn);
            // Promise.resolve(this.hostElement).then(eventMap['ytd-comments::dataChanged_']).catch(console.warn);
            return this.detached498();
          }
        }

        cProto._createPropertyObserver('data', '_dataChanged498', undefined)
        cProto._dataChanged498 = function () {
          // console.log('_dataChanged498', this.hostElement)
          Promise.resolve(this.hostElement).then(eventMap['ytd-comments::_dataChanged498']).catch(console.warn);
        }


        // if (!cProto.dataChanged498_ && typeof cProto.dataChanged_ === 'function') {
        //   cProto.dataChanged498_ = cProto.dataChanged_;
        //   cProto.dataChanged_ = function () {
        //     Promise.resolve(this.hostElement).then(eventMap['ytd-comments::dataChanged_']).catch(console.warn);
        //     return this.dataChanged498_();
        //   }
        // }

        makeInitAttached('ytd-comments');

      },

      'ytd-comments::_dataChanged498': (hostElement) => {
        // console.log(18984, hostElement.hasAttribute('tyt-comments-area'))
        if (!hostElement.hasAttribute000('tyt-comments-area')) return;
        let commentsDataStatus = 0;
        const cnt = insp(hostElement);
        const data = cnt ? cnt.data : null
        const contents = data ? data.contents : null;
        if (data) {
          if (contents && contents.length === 1 && contents[0].messageRenderer) {
            commentsDataStatus = 2;
          }
          if (contents && contents.length > 1 && contents[0].commentThreadRenderer) {
            commentsDataStatus = 1;
          }
        }
        if (commentsDataStatus) {
          hostElement.setAttribute111('tyt-comments-data-status', commentsDataStatus);
          // ytdFlexyElm.setAttribute111('tyt-comment-disabled', '')
        } else {
          // ytdFlexyElm.removeAttribute000('tyt-comment-disabled')
          hostElement.removeAttribute000('tyt-comments-data-status')
        }
        Promise.resolve(hostElement).then(eventMap['settingCommentsVideoId']).catch(console.warn);
      },

      'ytd-comments::attached': async (hostElement) => {

        if (invalidFlexyParent(hostElement)) return;

        // if (inPageRearrange) return;
        DEBUG_5084 && console.log(5084, 'ytd-comments::attached');
        if (hostElement instanceof Element) hostElement[__attachedSymbol__] = true;
        if (!(hostElement instanceof HTMLElement_) || !(hostElement.classList.length > 0) || hostElement.closest('noscript')) return;
        if (hostElement.isConnected !== true) return;
        // if (hostElement.__connectedFlg__ !== 4) return;
        // hostElement.__connectedFlg__ = 5;
        if (!hostElement || hostElement.id !== 'comments') return;
        // if (!hostElement || hostElement.closest('[hidden]')) return;
        elements.comments = hostElement;
        console.log('ytd-comments::attached')
        Promise.resolve(hostElement).then(eventMap['settingCommentsVideoId']).catch(console.warn);

        aoComment.observe(hostElement, { attributes: true });
        hostElement.setAttribute111('tyt-comments-area', '');

        const lockId = lockSet['rightTabReadyLock02'];
        await rightTabsProvidedPromise.then();
        if (lockGet['rightTabReadyLock02'] !== lockId) return;

        if (elements.comments !== hostElement) return;
        if (hostElement.isConnected === false) return;
        DEBUG_5085 && console.log(7932, 'comments');

        // if(!elements.comments || elements.comments.isConnected === false) return;
        if (hostElement && !hostElement.closest('#right-tabs')) {
          document.querySelector('#tab-comments').assignChildren111(null, hostElement, null);
        } else {

          const shouldTabVisible = elements.comments && elements.comments.closest('#tab-comments') && !elements.comments.closest('[hidden]');

          document.querySelector('[tyt-tab-content="#tab-comments"]').classList.toggle('tab-btn-hidden', !shouldTabVisible);

          //   document.querySelector('#tab-comments').classList.remove('tab-content-hidden')
          //   document.querySelector('[tyt-tab-content="#tab-comments"]').classList.remove('tab-btn-hidden')

          Promise.resolve(lockSet['removeKeepCommentsScrollerLock']).then(removeKeepCommentsScroller).catch(console.warn);

        }

        TAB_AUTO_SWITCH_TO_COMMENTS && switchToTab('#tab-comments'); 

      },
      'ytd-comments::detached': (hostElement) => {
        // if (inPageRearrange) return;
        DEBUG_5084 && console.log(5084, 'ytd-comments::detached');
        // console.log(858, hostElement)
        if (!(hostElement instanceof HTMLElement_) || hostElement.closest('noscript')) return;
        if (hostElement.isConnected !== false) return;
        // if (hostElement.__connectedFlg__ !== 8) return;
        // hostElement.__connectedFlg__ = 9;

        if (hostElement.hasAttribute000('tyt-comments-area')) {
          // foComments.disconnect();
          // foComments.takeRecords();
          hostElement.removeAttribute000('tyt-comments-area');
          // document.querySelector('#tab-comments').classList.add('tab-content-hidden')
          // document.querySelector('[tyt-tab-content="#tab-comments"]').classList.add('tab-btn-hidden')


          aoComment.disconnect();
          aoComment.takeRecords();
          elements.comments = null;

          document.querySelector('[tyt-tab-content="#tab-comments"]').classList.add('tab-btn-hidden');

          Promise.resolve(lockSet['removeKeepCommentsScrollerLock']).then(removeKeepCommentsScroller).catch(console.warn);
        }


      },


      'ytd-comments-header-renderer::defined': (cProto) => {

        if (!cProto.attached498 && typeof cProto.attached === 'function') {
          cProto.attached498 = cProto.attached;
          cProto.attached = function () {
            if (!inPageRearrange) Promise.resolve(this.hostElement).then(eventMap['ytd-comments-header-renderer::attached']).catch(console.warn);
            Promise.resolve(this.hostElement).then(eventMap['ytd-comments-header-renderer::dataChanged']).catch(console.warn); // force dataChanged on attached
            return this.attached498();
          }
        }
        if (!cProto.detached498 && typeof cProto.detached === 'function') {
          cProto.detached498 = cProto.detached;
          cProto.detached = function () {
            if (!inPageRearrange) Promise.resolve(this.hostElement).then(eventMap['ytd-comments-header-renderer::detached']).catch(console.warn);
            return this.detached498();
          }
        }

        if (!cProto.dataChanged498 && typeof cProto.dataChanged === 'function') {
          cProto.dataChanged498 = cProto.dataChanged;
          cProto.dataChanged = function () {
            Promise.resolve(this.hostElement).then(eventMap['ytd-comments-header-renderer::dataChanged']).catch(console.warn);
            return this.dataChanged498();
          }
        }


        makeInitAttached('ytd-comments-header-renderer');


      },


      'ytd-comments-header-renderer::attached': (hostElement) => {

        if (invalidFlexyParent(hostElement)) return;

        // if (inPageRearrange) return;
        DEBUG_5084 && console.log(5084, 'ytd-comments-header-renderer::attached');
        if (hostElement instanceof Element) hostElement[__attachedSymbol__] = true;
        if (!(hostElement instanceof HTMLElement_) || !(hostElement.classList.length > 0) || hostElement.closest('noscript')) return;
        if (hostElement.isConnected !== true) return;
        // if (hostElement.__connectedFlg__ !== 4) return;
        // hostElement.__connectedFlg__ = 5;
        if (!hostElement || !hostElement.classList.contains('ytd-item-section-renderer')) return;
        // console.log(12991, 'ytd-comments-header-renderer::attached')
        const targetElement = document.querySelector('[tyt-comments-area] ytd-comments-header-renderer');
        if (hostElement === targetElement) {
          hostElement.setAttribute111('tyt-comments-header-field', '');
        } else {
          const parentNode = hostElement.parentNode;
          if (parentNode instanceof HTMLElement_ && parentNode.querySelector('[tyt-comments-header-field]')) {
            hostElement.setAttribute111('tyt-comments-header-field', '')
          }
        }

      },

      'ytd-comments-header-renderer::detached': (hostElement) => {
        // if (inPageRearrange) return;
        DEBUG_5084 && console.log(5084, 'ytd-comments-header-renderer::detached');

        if (!(hostElement instanceof HTMLElement_) || hostElement.closest('noscript')) return;
        if (hostElement.isConnected !== false) return;
        // if (hostElement.__connectedFlg__ !== 8) return;
        // hostElement.__connectedFlg__ = 9;
        // console.log(12992, 'ytd-comments-header-renderer::detached')
        if (hostElement.hasAttribute000('field-of-cm-count')) {
          hostElement.removeAttribute000('field-of-cm-count');

          const cmCount = document.querySelector('#tyt-cm-count');
          if (cmCount && !document.querySelector('#tab-comments ytd-comments-header-renderer[field-of-cm-count]')) {
            cmCount.textContent = 'Comments';
          }
        }
        if (hostElement.hasAttribute000('tyt-comments-header-field')) {
          hostElement.removeAttribute000('tyt-comments-header-field');
        }

      },

      'ytd-comments-header-renderer::dataChanged': (hostElement) => {

        if (!(hostElement instanceof HTMLElement_) || !(hostElement.classList.length > 0) || hostElement.closest('noscript')) return;

        const ytdFlexyElm = elements.flexy;

        let b = false;
        const cnt = insp(hostElement);
        if (cnt && hostElement.closest('#tab-comments') && document.querySelector('#tab-comments ytd-comments-header-renderer') === hostElement) {
          b = true;
        } else if (hostElement instanceof HTMLElement_ && hostElement.parentNode instanceof HTMLElement_ && hostElement.parentNode.querySelector('[tyt-comments-header-field]')) {
          b = true;
        }
        if (b) {
          hostElement.setAttribute111('tyt-comments-header-field', '')
          ytdFlexyElm && ytdFlexyElm.removeAttribute000('tyt-comment-disabled');
        }

        if (hostElement.hasAttribute000('tyt-comments-header-field') && hostElement.isConnected === true) {
          if (!headerMutationObserver) {
            headerMutationObserver = new MutationObserver(eventMap['ytd-comments-header-renderer::deferredCounterUpdate']);
          }
          headerMutationObserver.observe(hostElement.parentNode, { subtree: false, childList: true })
          if (!headerMutationTmpNode) headerMutationTmpNode = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
          const tmpNode = headerMutationTmpNode;
          hostElement.insertAdjacentElement("afterend", tmpNode);
          tmpNode.remove();
        }
      },

      'ytd-comments-header-renderer::deferredCounterUpdate': () => {

        const nodes = document.querySelectorAll('#tab-comments ytd-comments-header-renderer[class]');
        if (nodes.length === 1) {
          const hostElement = nodes[0];
          const cnt = insp(hostElement);
          const data = cnt.data;
          if (!data) return;
          let ez = '';
          if (data.commentsCount && data.commentsCount.runs && data.commentsCount.runs.length >= 1) {
            let max = -1;
            const z = data.commentsCount.runs.map(e => {
              let c = e.text.replace(/\D+/g, '').length;
              if (c > max) max = c;
              return [e.text, c];
            }).filter(a => a[1] === max);
            if (z.length >= 1) {
              ez = z[0][0];
            }
          } else if (data.countText && data.countText.runs && data.countText.runs.length >= 1) {
            let max = -1;
            const z = data.countText.runs.map(e => {
              let c = e.text.replace(/\D+/g, '').length;
              if (c > max) max = c;
              return [e.text, c];
            }).filter(a => a[1] === max);
            if (z.length >= 1) {
              ez = z[0][0];
            }
          }
          const cmCount = document.querySelector('#tyt-cm-count');
          if (ez) {
            hostElement.setAttribute111('field-of-cm-count', '');
          } else {
            hostElement.removeAttribute000('field-of-cm-count');
          }
          // The tab label is intentionally static: always display "Comments".
          if (cmCount && cmCount.textContent !== 'Comments') {
            cmCount.textContent = 'Comments';
          }
        }
      },

      'ytd-expander::defined': (cProto) => {
        if (!cProto.attached498 && typeof cProto.attached === 'function') {
          cProto.attached498 = cProto.attached;
          cProto.attached = function () {
            if (!inPageRearrange) Promise.resolve(this.hostElement).then(eventMap['ytd-expander::attached']).catch(console.warn);
            return this.attached498();
          }
        }
        if (!cProto.detached498 && typeof cProto.detached === 'function') {
          cProto.detached498 = cProto.detached;
          cProto.detached = function () {
            if (!inPageRearrange) Promise.resolve(this.hostElement).then(eventMap['ytd-expander::detached']).catch(console.warn);
            return this.detached498();
          }
        }
        if (!cProto.calculateCanCollapse498 && typeof cProto.calculateCanCollapse === 'function') {
          cProto.calculateCanCollapse498 = cProto.calculateCanCollapse;
          cProto.calculateCanCollapse = funcCanCollapse;


        }

        if (!cProto.childrenChanged498 && typeof cProto.childrenChanged === 'function') {
          cProto.childrenChanged498 = cProto.childrenChanged;
          cProto.childrenChanged = function () {
            Promise.resolve(this.hostElement).then(eventMap['ytd-expander::childrenChanged']).catch(console.warn);
            return this.childrenChanged498();
          }
        }

        /*

        console.log('ytd-expander::defined 01');
        
        CustomElementRegistry.prototype.get.call(customElements, 'ytd-expander').prototype.connectedCallback = connectedCallbackY(CustomElementRegistry.prototype.get.call(customElements, 'ytd-expander').prototype.connectedCallback)
        CustomElementRegistry.prototype.get.call(customElements, 'ytd-expander').prototype.disconnectedCallback = disconnectedCallbackY(CustomElementRegistry.prototype.get.call(customElements, 'ytd-expander').prototype.disconnectedCallback)
        
        console.log('ytd-expander::defined 02');

        */

        makeInitAttached('ytd-expander');

      },


      'ytd-expander::childrenChanged': (hostElement) => {

        if (hostElement instanceof Node && hostElement.hasAttribute000('hidden') && hostElement.hasAttribute000('tyt-main-info') && hostElement.firstElementChild) {
          hostElement.removeAttribute('hidden');
        }
      },

      'ytd-expandable-video-description-body-renderer::defined': (cProto) => {


        if (!cProto.attached498 && typeof cProto.attached === 'function') {
          cProto.attached498 = cProto.attached;
          cProto.attached = function () {
            if (!inPageRearrange) Promise.resolve(this.hostElement).then(eventMap['ytd-expandable-video-description-body-renderer::attached']).catch(console.warn);
            return this.attached498();
          }
        }
        if (!cProto.detached498 && typeof cProto.detached === 'function') {
          cProto.detached498 = cProto.detached;
          cProto.detached = function () {
            if (!inPageRearrange) Promise.resolve(this.hostElement).then(eventMap['ytd-expandable-video-description-body-renderer::detached']).catch(console.warn);
            return this.detached498();
          }
        }

        makeInitAttached('ytd-expandable-video-description-body-renderer')


      },

      'ytd-expandable-video-description-body-renderer::attached': async (hostElement) => {


        if(hostElement instanceof HTMLElement_ && isPageDOM(hostElement,'[tyt-info-renderer]') && !hostElement.matches('[tyt-main-info]')){
  

          elements.infoExpander = hostElement;
          console.log(128384, elements.infoExpander)


          // console.log(1299, hostElement.parentNode, isRightTabsInserted)

          infoExpanderElementProvidedPromise.resolve();
          hostElement.setAttribute111('tyt-main-info', '');
          if (plugin.autoExpandInfoDesc.toUse) {
            plugin.autoExpandInfoDesc.onMainInfoSet(hostElement);
          }

          const lockId = lockSet['rightTabReadyLock03'];
          await rightTabsProvidedPromise.then();
          if (lockGet['rightTabReadyLock03'] !== lockId) return;

          if (elements.infoExpander !== hostElement) return;
          if (hostElement.isConnected === false) return;
          console.log(7932, 'infoExpander');

          elements.infoExpander.classList.add('tyt-main-info'); // add a classname for it

          const infoExpander = elements.infoExpander;
          // const infoExpanderBack = elements.infoExpanderBack;

          
          // console.log(5438,infoExpander, qt);
          
          // const dummy = document.createElement('noscript');
          // dummy.setAttribute000('id', 'info-expander-vid');
          // dummy.setAttribute000('video-id', getCurrentVideoId());
          // infoExpander.insertBefore000(dummy, infoExpander.firstChild);

          // aoInfo.observe(infoExpander, { attributes: true, attributeFilter: ['tyt-display-for', 'tyt-video-id'] });
          // zoInfo.observe(infoExpanderBack, { attributes: true, attributeFilter: ['hidden', 'attr-w20ts'], childList: true, subtree: true});
          // new MutationObserver(()=>{
          //   console.log(591499)
          // }).observe(infoExpanderBack, {childList: true, subtree: true})

          const inlineExpanderElm = infoExpander.querySelector('ytd-text-inline-expander');
          if (inlineExpanderElm) {
            const mo = new MutationObserver(() => {
              const p = document.querySelector('#tab-info ytd-text-inline-expander');
              sessionStorage.__$$tmp_UseAutoExpandInfoDesc$$__ = p && p.hasAttribute('is-expanded') ? '1' : '';
              if (p) fixInlineExpanderContent();
            });
            mo.observe(inlineExpanderElm, { attributes: ['is-expanded', 'attr-6v8qu', 'hidden'], subtree: true }); // hidden + subtree to trigger the fn by delayedUpdate
            inlineExpanderElm.incAttribute111('attr-6v8qu');
            const cnt = insp(inlineExpanderElm);

            if (cnt) fixInlineExpanderDisplay(cnt);

          }


          if (infoExpander && !infoExpander.closest('#right-tabs')) {
            document.querySelector('#tab-info').assignChildren111(null, infoExpander, null);
          } else {

            if (document.querySelector('[tyt-tab-content="#tab-info"]')) {
              const shouldTabVisible = elements.infoExpander && elements.infoExpander.closest('#tab-info');
              document.querySelector('[tyt-tab-content="#tab-info"]').classList.toggle('tab-btn-hidden', !shouldTabVisible);
            }
          }

          
          Promise.resolve(lockSet['infoFixLock']).then(infoFix).catch(console.warn); // required when the page is switched from channel to watch

          // if (infoExpander && infoExpander.closest('#right-tabs')) Promise.resolve(lockSet['infoFixLock']).then(infoFix).catch(console.warn);

          // infoExpanderBack.incAttribute111('attr-w20ts');

          // return;
        }


        DEBUG_5084 && console.log(5084, 'ytd-expandable-video-description-body-renderer::attached');
        if (hostElement instanceof Element) hostElement[__attachedSymbol__] = true;
        if (!(hostElement instanceof HTMLElement_) || !(hostElement.classList.length > 0) || hostElement.closest('noscript')) return;
        if (hostElement.isConnected !== true) return;

        if (isPageDOM(hostElement, '#tab-info [tyt-main-info]')) {

          // const cnt = insp(hostElement);
          // if(cnt.data){
          //   cnt.data = Object.assign({}, cnt.data);
          // }


        } else if (!hostElement.closest('#tab-info')) {


          const bodyRenderer = hostElement;
          let bodyRendererNew = document.querySelector('ytd-expandable-video-description-body-renderer[tyt-info-renderer]');
          if (!bodyRendererNew) {
            bodyRendererNew = document.createElement('ytd-expandable-video-description-body-renderer');
            bodyRendererNew.setAttribute('tyt-info-renderer', '');
            nsTemplateObtain().appendChild(bodyRendererNew);
          }
          // document.querySelector('#tab-info').assignChildren111(null, bodyRendererNew, null);

          
          const cnt = insp(bodyRendererNew);
          cnt.data = Object.assign({}, insp(bodyRenderer).data);

          const inlineExpanderElm = bodyRendererNew.querySelector('ytd-text-inline-expander');
          const inlineExpanderCnt = insp(inlineExpanderElm);
          fixInlineExpanderMethods(inlineExpanderCnt);

          // insp(bodyRendererNew).data = insp(bodyRenderer).data;

          // if((bodyRendererNew.hasAttribute('hidden')?1:0)^(bodyRenderer.hasAttribute('hidden')?1:0)){
          //   if(bodyRenderer.hasAttribute('hidden')) bodyRendererNew.setAttribute('hidden', '');
          //   else bodyRendererNew.removeAttribute('hidden');
          // }

          elements.infoExpanderRendererBack = bodyRenderer;
          elements.infoExpanderRendererFront = bodyRendererNew;
          bodyRenderer.setAttribute('tyt-info-renderer-back', '');
          bodyRendererNew.setAttribute('tyt-info-renderer-front', '');

          // elements.infoExpanderBack = {{ytd-expander}};


        }

      

      },

      'ytd-expandable-video-description-body-renderer::detached': async (hostElement) => {
        if (!(hostElement instanceof HTMLElement_) || hostElement.closest('noscript')) return;
        if (hostElement.isConnected !== false) return;
        // if (hostElement.__connectedFlg__ !== 8) return;
        // hostElement.__connectedFlg__ = 9;
        // console.log(5992, hostElement)
        if (hostElement.hasAttribute000('tyt-main-info')) {
          DEBUG_5084 && console.log(5084, 'ytd-expandable-video-description-body-renderer::detached');
          elements.infoExpander = null;
          hostElement.removeAttribute000('tyt-main-info');
        }
      },

      'ytd-expander::attached': async (hostElement) => {

        if (invalidFlexyParent(hostElement)) return;

        // if (inPageRearrange) return;
        if (hostElement instanceof Element) hostElement[__attachedSymbol__] = true;
        if (!(hostElement instanceof HTMLElement_) || !(hostElement.classList.length > 0) || hostElement.closest('noscript')) return;
        if (hostElement.isConnected !== true) return;
        // if (hostElement.__connectedFlg__ !== 4) return;
        // hostElement.__connectedFlg__ = 5;
        // console.log(4959, hostElement)
        
    
        if (hostElement instanceof HTMLElement_ && hostElement.matches('[tyt-comments-area] #contents ytd-expander#expander') && !hostElement.matches('[hidden] ytd-expander#expander')) {

          hostElement.setAttribute111('tyt-content-comment-entry', '')
          ioComment.observe(hostElement);
        } 
        
        // --------------

        // else if (hostElement instanceof HTMLElement_ && hostElement.matches('ytd-expander#expander.style-scope.ytd-expandable-video-description-body-renderer')) {
        //   //  && !hostElement.matches('#right-tabs ytd-expander#expander, [hidden] ytd-expander#expander')

        //   console.log(5084, 'ytd-expander::attached');
        //   const bodyRenderer = hostElement.closest('ytd-expandable-video-description-body-renderer');
        //   let bodyRendererNew = document.querySelector('ytd-expandable-video-description-body-renderer[tyt-info-renderer]');
        //   if (!bodyRendererNew) {
        //     bodyRendererNew = document.createElement('ytd-expandable-video-description-body-renderer');
        //     bodyRendererNew.setAttribute('tyt-info-renderer', '');
        //     nsTemplateObtain().appendChild(bodyRendererNew);
        //   }
        //   // document.querySelector('#tab-info').assignChildren111(null, bodyRendererNew, null);

        //   insp(bodyRendererNew).data = insp(bodyRenderer).data;
        //   // if((bodyRendererNew.hasAttribute('hidden')?1:0)^(bodyRenderer.hasAttribute('hidden')?1:0)){
        //   //   if(bodyRenderer.hasAttribute('hidden')) bodyRendererNew.setAttribute('hidden', '');
        //   //   else bodyRendererNew.removeAttribute('hidden');
        //   // }

        //   elements.infoExpanderRendererBack = bodyRenderer;
        //   elements.infoExpanderRendererFront = bodyRendererNew;
        //   bodyRenderer.setAttribute('tyt-info-renderer-back','')
        //   bodyRendererNew.setAttribute('tyt-info-renderer-front','')

        //   elements.infoExpanderBack = hostElement;
          
        // }

        // --------------

        // console.log('ytd-expander::attached', hostElement);



      },

      'ytd-expander::detached': (hostElement) => {
        // if (inPageRearrange) return;
        if (!(hostElement instanceof HTMLElement_) || hostElement.closest('noscript')) return;
        if (hostElement.isConnected !== false) return;
        // if (hostElement.__connectedFlg__ !== 8) return;
        // hostElement.__connectedFlg__ = 9;
        // console.log(5992, hostElement)
        if (hostElement.hasAttribute000('tyt-content-comment-entry')) {
          ioComment.unobserve(hostElement);
          hostElement.removeAttribute000('tyt-content-comment-entry')
        } else if (hostElement.hasAttribute000('tyt-main-info')) {
          DEBUG_5084 && console.log(5084, 'ytd-expander::detached');
          elements.infoExpander = null;
          hostElement.removeAttribute000('tyt-main-info');
        }
        // console.log('ytd-expander::detached', hostElement);
      },


      'ytd-live-chat-frame::defined': (cProto) => {

        let lastDomAction = 0;

        if (!cProto.attached498 && typeof cProto.attached === 'function') {
          cProto.attached498 = cProto.attached;
          cProto.attached = function () {
            lastDomAction = Date.now();
            // console.log('chat868-attached', Date.now());
            if (!inPageRearrange) Promise.resolve(this.hostElement).then(eventMap['ytd-live-chat-frame::attached']).catch(console.warn);
            return this.attached498();
          }
        }
        if (!cProto.detached498 && typeof cProto.detached === 'function') {
          cProto.detached498 = cProto.detached;
          cProto.detached = function () {
            lastDomAction = Date.now();
            // console.log('chat868-detached', Date.now());
            if (!inPageRearrange) Promise.resolve(this.hostElement).then(eventMap['ytd-live-chat-frame::detached']).catch(console.warn);
            return this.detached498();
          }
        }

        if (typeof cProto.urlChanged === 'function' && !cProto.urlChanged66 && !cProto.urlChangedAsync12 && cProto.urlChanged.length === 0) {
          cProto.urlChanged66 = cProto.urlChanged;
          let ath = 0;
          cProto.urlChangedAsync12 = async function () {
            await this.__urlChangedAsyncT689__;
            const t = ath = (ath & 1073741823) + 1;
            const chatframe = this.chatframe || (this.$ || 0).chatframe || 0;
            if (chatframe instanceof HTMLIFrameElement) {
              if (chatframe.contentDocument === null) {
                await Promise.resolve('#').catch(console.warn);
                if (t !== ath) return;
              }
              await new Promise(resolve => setTimeout_(resolve, 1)).catch(console.warn); // neccessary for Brave
              if (t !== ath) return;
              const isBlankPage = !this.data || this.collapsed;
              const p1 = new Promise(resolve => setTimeout_(resolve, 706)).catch(console.warn);
              const p2 = new Promise(resolve => {
                (new IntersectionObserver((entries, observer) => {
                  for (const entry of entries) {
                    const rect = entry.boundingClientRect || 0;
                    if (isBlankPage || (rect.width > 0 && rect.height > 0)) {
                      observer.disconnect();
                      resolve('#');
                      break;
                    }
                  }
                })).observe(chatframe);
              }).catch(console.warn);
              await Promise.race([p1, p2]);
              if (t !== ath) return;
            }
            this.urlChanged66();
          }
          cProto.urlChanged = function () {
            const t = this.__urlChangedAsyncT688__ = (this.__urlChangedAsyncT688__ & 1073741823) + 1;
            nextBrowserTick(() => {
              if (t !== this.__urlChangedAsyncT688__) return;
              this.urlChangedAsync12();
            });
          }
        }

        makeInitAttached('ytd-live-chat-frame');

      },

      'ytd-live-chat-frame::attached': async (hostElement) => {

        if (invalidFlexyParent(hostElement)) return;

        // if (inPageRearrange) return;
        DEBUG_5084 && console.log(5084, 'ytd-live-chat-frame::attached');
        if (hostElement instanceof Element) hostElement[__attachedSymbol__] = true;
        if (!(hostElement instanceof HTMLElement_) || !(hostElement.classList.length > 0) || hostElement.closest('noscript')) return;
        if (hostElement.isConnected !== true) return;
        // if (hostElement.__connectedFlg__ !== 4) return;
        // hostElement.__connectedFlg__ = 5;
        if (!hostElement || hostElement.id !== 'chat') return;
        console.log('ytd-live-chat-frame::attached')

        const lockId = lockSet['ytdLiveAttachedLock'];
        const chatElem = await getGeneralChatElement();
        if (lockGet['ytdLiveAttachedLock'] !== lockId) return;

        if (chatElem === hostElement) {
          elements.chat = chatElem;
          aoChat.observe(chatElem, { attributes: true });
          const isFlexyReady = (elements.flexy instanceof Element);
          chatElem.setAttribute111('tyt-active-chat-frame', isFlexyReady ? 'CF': 'C');

          const chatContainer = chatElem ? (chatElem.closest('#chat-container') || chatElem) : null;
          if (chatContainer && !chatContainer.hasAttribute000('tyt-chat-container')) {
            for (const p of document.querySelectorAll('[tyt-chat-container]')) {
              p.removeAttribute000('[tyt-chat-container]');
            }
            chatContainer.setAttribute111('tyt-chat-container', '')
          }
          const cnt = insp(hostElement);
          const q = cnt.__urlChangedAsyncT688__;
          const p = cnt.__urlChangedAsyncT689__ = new PromiseExternal();
          setTimeout_(() => {
            if (p !== cnt.__urlChangedAsyncT689__) return;
            if (cnt.isAttached === true && hostElement.isConnected === true) {
              p.resolve();
              if (q === cnt.__urlChangedAsyncT688__) {
                cnt.urlChanged();
              }
            }
          }, 320);
          Promise.resolve(lockSet['layoutFixLock']).then(layoutFix);
        } else {
          console.log('Issue found in ytd-live-chat-frame::attached', chatElem, hostElement);
        }
      },

      'ytd-live-chat-frame::detached': (hostElement) => {
        // if (inPageRearrange) return;
        DEBUG_5084 && console.log(5084, 'ytd-live-chat-frame::detached');

        if (!(hostElement instanceof HTMLElement_) || hostElement.closest('noscript')) return;
        if (hostElement.isConnected !== false) return;
        // if (hostElement.__connectedFlg__ !== 8) return;
        // hostElement.__connectedFlg__ = 9;
        console.log('ytd-live-chat-frame::detached')
        if (hostElement.hasAttribute000('tyt-active-chat-frame')) {
          aoChat.disconnect();
          aoChat.takeRecords();
          hostElement.removeAttribute000('tyt-active-chat-frame');
          elements.chat = null;

          const ytdFlexyElm = elements.flexy;
          if (ytdFlexyElm) {
            ytdFlexyElm.removeAttribute000('tyt-chat-collapsed')
            ytdFlexyElm.setAttribute111('tyt-chat', '');
          }
        }

      },

      'ytd-engagement-panel-section-list-renderer::defined': (cProto) => {

        if (!cProto.attached498 && typeof cProto.attached === 'function') {
          cProto.attached498 = cProto.attached;
          cProto.attached = function () {
            if (!inPageRearrange) Promise.resolve(this.hostElement).then(eventMap['ytd-engagement-panel-section-list-renderer::attached']).catch(console.warn);
            return this.attached498();
          }
        }
        if (!cProto.detached498 && typeof cProto.detached === 'function') {
          cProto.detached498 = cProto.detached;
          cProto.detached = function () {
            if (!inPageRearrange) Promise.resolve(this.hostElement).then(eventMap['ytd-engagement-panel-section-list-renderer::detached']).catch(console.warn);
            return this.detached498();
          }
        }
        makeInitAttached('ytd-engagement-panel-section-list-renderer');
      },

      'ytd-engagement-panel-section-list-renderer::bindTarget': (hostElement) => {


        if (hostElement.matches('#panels.ytd-watch-flexy > ytd-engagement-panel-section-list-renderer[target-id][visibility]')) {
          hostElement.setAttribute111('tyt-egm-panel', '');
          Promise.resolve(lockSet['updateEgmPanelsLock']).then(updateEgmPanels).catch(console.warn);
          aoEgmPanels.observe(hostElement, { attributes: true, attributeFilter: ['visibility', 'hidden'] });

          // console.log(5094, 2, 'ytd-engagement-panel-section-list-renderer::attached', hostElement);
        }

      },


      'ytd-engagement-panel-section-list-renderer::attached': (hostElement) => {

        if (invalidFlexyParent(hostElement)) return;

        // if (inPageRearrange) return;

        DEBUG_5084 && console.log(5084, 'ytd-engagement-panel-section-list-renderer::attached');
        if (hostElement instanceof Element) hostElement[__attachedSymbol__] = true;
        if (!(hostElement instanceof HTMLElement_) || !(hostElement.classList.length > 0) || hostElement.closest('noscript')) return;
        if (hostElement.isConnected !== true) return;
        // if (hostElement.__connectedFlg__ !== 4) return;
        // hostElement.__connectedFlg__ = 5;
        // console.log('ytd-engagement-panel-section-list-renderer::attached', hostElement)
        // console.log(5094, 1, 'ytd-engagement-panel-section-list-renderer::attached', hostElement);

        if (!hostElement.matches('#panels.ytd-watch-flexy > ytd-engagement-panel-section-list-renderer')) return;

        if (hostElement.getAttribute('target-id') === null && hostElement.hasAttribute("visibility") && hostElement.matches('#panels.ytd-watch-flexy > ytd-engagement-panel-section-list-renderer[visibility*="ENGAGEMENT_PANEL_VISIBILITY_"]')) {
          // add an id for modern transcript panel (engagement-panel-timeline-view-consolidated)
          let tid = "";
          try {
            tid = crypto.randomUUID();
          } catch {
            tid = Date.now().toString(36) + "-" + Math.random().toString(36).substring(2);
          }
          hostElement.setAttribute000('target-id', "tid051-" + tid);
        }

        if (hostElement.hasAttribute000('target-id') && hostElement.hasAttribute000('visibility')) {

          Promise.resolve(hostElement).then(eventMap['ytd-engagement-panel-section-list-renderer::bindTarget']).catch(console.warn);
        } else {

          hostElement.setAttribute000('tyt-egm-panel-jclmd', '');
          moEgmPanelReady.observe(hostElement, { attributes: true, attributeFilter: ['visibility', 'target-id'] });

        }
      },

      'ytd-engagement-panel-section-list-renderer::detached': (hostElement) => {
        // if (inPageRearrange) return;

        DEBUG_5084 && console.log(5084, 'ytd-engagement-panel-section-list-renderer::detached');
        if (!(hostElement instanceof HTMLElement_) || hostElement.closest('noscript')) return;
        if (hostElement.isConnected !== false) return;
        // if (hostElement.__connectedFlg__ !== 8) return;
        // hostElement.__connectedFlg__ = 9;
        if (hostElement.hasAttribute000('tyt-egm-panel')) {
          hostElement.removeAttribute000('tyt-egm-panel');
          Promise.resolve(lockSet['updateEgmPanelsLock']).then(updateEgmPanels).catch(console.warn);
        } else if (hostElement.hasAttribute000('tyt-egm-panel-jclmd')) {
          hostElement.removeAttribute000('tyt-egm-panel-jclmd');
          moEgmPanelReadyClearFn();
        }
      },

      'ytd-watch-metadata::defined': (cProto) => {

        if (!cProto.attached498 && typeof cProto.attached === 'function') {
          cProto.attached498 = cProto.attached;
          cProto.attached = function () {
            if (!inPageRearrange) Promise.resolve(this.hostElement).then(eventMap['ytd-watch-metadata::attached']).catch(console.warn);
            return this.attached498();
          }
        }
        if (!cProto.detached498 && typeof cProto.detached === 'function') {
          cProto.detached498 = cProto.detached;
          cProto.detached = function () {
            if (!inPageRearrange) Promise.resolve(this.hostElement).then(eventMap['ytd-watch-metadata::detached']).catch(console.warn);
            return this.detached498();
          }
        }

        makeInitAttached('ytd-watch-metadata');
      },



      'ytd-watch-metadata::attached': (hostElement) => {

        if (invalidFlexyParent(hostElement)) return;

        // if (inPageRearrange) return;

        DEBUG_5084 && console.log(5084, 'ytd-watch-metadata::attached');
        if (hostElement instanceof Element) hostElement[__attachedSymbol__] = true;
        if (!(hostElement instanceof HTMLElement_) || !(hostElement.classList.length > 0) || hostElement.closest('noscript')) return;
        if (hostElement.isConnected !== true) return;
        // if (hostElement.__connectedFlg__ !== 4) return;
        // hostElement.__connectedFlg__ = 5;

        if (plugin.fullChannelNameOnHover.activated) plugin.fullChannelNameOnHover.onNavigateFinish();
      },

      'ytd-watch-metadata::detached': (hostElement) => {
        // if (inPageRearrange) return;

        DEBUG_5084 && console.log(5084, 'ytd-watch-metadata::detached');
        if (!(hostElement instanceof HTMLElement_) || hostElement.closest('noscript')) return;
        if (hostElement.isConnected !== false) return;
        // if (hostElement.__connectedFlg__ !== 8) return;
        // hostElement.__connectedFlg__ = 9;

      },



      'ytd-playlist-panel-renderer::defined': (cProto) => {

        if (!cProto.attached498 && typeof cProto.attached === 'function') {
          cProto.attached498 = cProto.attached;
          cProto.attached = function () {
            if (!inPageRearrange) Promise.resolve(this.hostElement).then(eventMap['ytd-playlist-panel-renderer::attached']).catch(console.warn);
            return this.attached498();
          }
        }
        if (!cProto.detached498 && typeof cProto.detached === 'function') {
          cProto.detached498 = cProto.detached;
          cProto.detached = function () {
            if (!inPageRearrange) Promise.resolve(this.hostElement).then(eventMap['ytd-playlist-panel-renderer::detached']).catch(console.warn);
            return this.detached498();
          }
        }

        makeInitAttached('ytd-playlist-panel-renderer');
      },



      'ytd-playlist-panel-renderer::attached': (hostElement) => {

        if (invalidFlexyParent(hostElement)) return;

        // if (inPageRearrange) return;

        DEBUG_5084 && console.log(5084, 'ytd-playlist-panel-renderer::attached');
        if (hostElement instanceof Element) hostElement[__attachedSymbol__] = true;
        if (!(hostElement instanceof HTMLElement_) || !(hostElement.classList.length > 0) || hostElement.closest('noscript')) return;
        if (hostElement.isConnected !== true) return;
        // if (hostElement.__connectedFlg__ !== 4) return;
        // hostElement.__connectedFlg__ = 5;

        elements.playlist = hostElement;

        aoPlayList.observe(hostElement,  { attributes: true, attributeFilter: ['hidden', 'collapsed', 'attr-1y6nu'] });
        hostElement.incAttribute111('attr-1y6nu')


      },

      'ytd-playlist-panel-renderer::detached': (hostElement) => {
        // if (inPageRearrange) return;

        DEBUG_5084 && console.log(5084, 'ytd-playlist-panel-renderer::detached');
        if (!(hostElement instanceof HTMLElement_) || hostElement.closest('noscript')) return;
        if (hostElement.isConnected !== false) return;
        // if (hostElement.__connectedFlg__ !== 8) return;
        // hostElement.__connectedFlg__ = 9;

      },





      '_yt_playerProvided': () => {
        mLoaded.flag |= 4;
        document.documentElement.setAttribute111('tabview-loaded', mLoaded.makeString());
      },
      'relatedElementProvided': (target) => {
        if (target.closest('[hidden]')) return;
        elements.related = target;
        console.log('relatedElementProvided')
        videosElementProvidedPromise.resolve();
      },
      'onceInfoExpanderElementProvidedPromised': () => {
        console.log('hide-default-text-inline-expander');
        const ytdFlexyElm = elements.flexy;
        if (ytdFlexyElm) {
          ytdFlexyElm.setAttribute111('hide-default-text-inline-expander', '');
        }
      },

      'refreshSecondaryInner': (lockId) => {


        if (lockGet['refreshSecondaryInnerLock'] !== lockId) return;
        /*
   
        ytd-watch-flexy:not([panels-beside-player]):not([fixed-panels]) #panels-full-bleed-container.ytd-watch-flexy{
            display: none;}
   
  #player-full-bleed-container.ytd-watch-flexy{
      position: relative;
      flex: 1;}
   
        */

        const ytdFlexyElm = elements.flexy;
        // if(ytdFlexyElm && ytdFlexyElm.matches('ytd-watch-flexy[fixed-panels][theater]')){
        //   // ytdFlexyElm.fixedPanels = true;
        //   ytdFlexyElm.removeAttribute000('fixed-panels');
        // }

        if (ytdFlexyElm && ytdFlexyElm.matches('ytd-watch-flexy[theater][full-bleed-player]:not([full-bleed-no-max-width-columns])')) {
          // ytdFlexyElm.fullBleedNoMaxWidthColumns = true;
          ytdFlexyElm.setAttribute111('full-bleed-no-max-width-columns', '');
        }

        const related = elements.related;
        if (related && related.isConnected && !related.closest('#right-tabs #tab-videos')) {
          document.querySelector('#tab-videos').assignChildren111(null, related, null);
        }
        const infoExpander = elements.infoExpander;
        if (infoExpander && infoExpander.isConnected && !infoExpander.closest('#right-tabs #tab-info')) {
          document.querySelector('#tab-info').assignChildren111(null, infoExpander, null);
        } else {
          // if (infoExpander && ytdFlexyElm && shouldFixInfo) {
          //   shouldFixInfo = false;
          //   Promise.resolve(lockSet['infoFixLock']).then(infoFix).catch(console.warn);
          // }
        }

        const commentsArea = elements.comments;
        if (commentsArea) {
          const isConnected = commentsArea.isConnected;
          if (isConnected && !commentsArea.closest('#right-tabs #tab-comments')) {
            const tab = document.querySelector('#tab-comments');
            tab.assignChildren111(null, commentsArea, null);
          } else {
            // if (!isConnected || tab.classList.contains('tab-content-hidden')) removeKeepCommentsScroller();
          }
        }







      },

      'yt-navigate-finish': (evt) => {

        const ytdAppElm = document.querySelector('ytd-page-manager#page-manager.style-scope.ytd-app');
        const ytdAppCnt = insp(ytdAppElm);
        pageType = ytdAppCnt ? (ytdAppCnt.data || 0).page : null;

        if (!document.querySelector('ytd-watch-flexy #player')) return;
        // shouldFixInfo = true;
        // console.log('yt-navigate-finish')
        const flexyArr = [...document.querySelectorAll('ytd-watch-flexy')].filter(e => !e.closest('[hidden]') && e.querySelector('#player'));
        if (flexyArr.length === 1) {
          // const lockId = lockSet['yt-navigate-finish-videos'];
          elements.flexy = flexyArr[0];
          if (isRightTabsInserted) {
            Promise.resolve(lockSet['refreshSecondaryInnerLock']).then(eventMap['refreshSecondaryInner']).catch(console.warn);
            Promise.resolve(lockSet['removeKeepCommentsScrollerLock']).then(removeKeepCommentsScroller).catch(console.warn);
          } else {
            navigateFinishedPromise.resolve();
            if (plugin.minibrowser.toUse) plugin.minibrowser.activate();
            if (plugin.autoExpandInfoDesc.toUse) plugin.autoExpandInfoDesc.activate();
            if (plugin.fullChannelNameOnHover.toUse) plugin.fullChannelNameOnHover.activate();
          }
          const chat = elements.chat;
          if (chat instanceof Element) {
            chat.setAttribute111('tyt-active-chat-frame', 'CF'); // chat and flexy ready
          }
          const infoExpander = elements.infoExpander;
          if (infoExpander && infoExpander.closest('#right-tabs')){
            Promise.resolve(lockSet['infoFixLock']).then(infoFix).catch(console.warn);
          }
          Promise.resolve(lockSet['layoutFixLock']).then(layoutFix);
          if (plugin.fullChannelNameOnHover.activated) plugin.fullChannelNameOnHover.onNavigateFinish();
        }
      },

      'onceInsertRightTabs': () => {


        // if(lockId !== lockGet['yt-navigate-finish-videos']) return;
        const related = elements.related;
        let rightTabs = document.querySelector('#right-tabs');
        if (!document.querySelector('#right-tabs') && related) {
          getLangForPage();
          let docTmp = document.createElement('template');
          docTmp.innerHTML = createHTML(getTabsHTML());
          let newElm = docTmp.content.firstElementChild;
          if (newElm !== null) {
            inPageRearrange = true;
            related.parentNode.insertBefore000(newElm, related);
            inPageRearrange = false;
          }
          rightTabs = newElm;
          rightTabs.querySelector('[tyt-tab-content="#tab-comments"]').classList.add('tab-btn-hidden');

          const secondaryWrapper = document.createElement('secondary-wrapper');
          secondaryWrapper.classList.add("tabview-secondary-wrapper");
          secondaryWrapper.id = "secondary-inner-wrapper";
          const secondaryInner = document.querySelector('#secondary-inner.style-scope.ytd-watch-flexy');
          
          inPageRearrange = true;
          secondaryWrapper.replaceChildren000(...secondaryInner.childNodes);
          secondaryInner.insertBefore000(secondaryWrapper, secondaryInner.firstChild);
          inPageRearrange = false;

          rightTabs.querySelector('#material-tabs').addEventListener('click', eventMap['tabs-btn-click'], true)

          inPageRearrange = true;
          if (!rightTabs.closest('secondary-wrapper')) secondaryWrapper.appendChild000(rightTabs);
          inPageRearrange = false;

        }
        if (rightTabs) {
          isRightTabsInserted = true;
          const ioTabBtns = new IntersectionObserver((entries) => {
            for (const entry of entries) {
              const rect = entry.boundingClientRect;
              entry.target.classList.toggle('tab-btn-visible', rect.width && rect.height)
            }
          }, { rootMargin: '0px' });
          for (const btn of document.querySelectorAll('.tab-btn[tyt-tab-content]')) {
            ioTabBtns.observe(btn);
          }
          if (!related.closest('#right-tabs')) {
            document.querySelector('#tab-videos').assignChildren111(null, related, null);
          }
          const infoExpander = elements.infoExpander;
          if (infoExpander && !infoExpander.closest('#right-tabs')) {
            document.querySelector('#tab-info').assignChildren111(null, infoExpander, null);
          }
          const commentsArea = elements.comments;
          if (commentsArea && !commentsArea.closest('#right-tabs')) {
            document.querySelector('#tab-comments').assignChildren111(null, commentsArea, null);
          }
          rightTabsProvidedPromise.resolve();
          roRightTabs.disconnect();
          roRightTabs.observe(rightTabs);
          const ytdFlexyElm = elements.flexy;
          const aoFlexy = new MutationObserver(eventMap['aoFlexyFn']);
          aoFlexy.observe(ytdFlexyElm, { attributes: true });
          // Promise.resolve(lockSet['tabsStatusCorrectionLock']).then(eventMap['tabsStatusCorrection']).catch(console.warn);

          Promise.resolve(lockSet['fixInitialTabStateLock']).then(eventMap['fixInitialTabStateFn']).catch(console.warn);

          ytdFlexyElm.incAttribute111('attr-7qlsy'); // tabsStatusCorrectionLock and video-id


          
        }

      },

      'aoFlexyFn': () => {

        Promise.resolve(lockSet['checkCommentsShouldBeHiddenLock']).then(eventMap['checkCommentsShouldBeHidden']).catch(console.warn);

        Promise.resolve(lockSet['refreshSecondaryInnerLock']).then(eventMap['refreshSecondaryInner']).catch(console.warn);

        Promise.resolve(lockSet['tabsStatusCorrectionLock']).then(eventMap['tabsStatusCorrection']).catch(console.warn);

        const videoId = getCurrentVideoId();
        if (videoId !== tmpLastVideoId) {
          tmpLastVideoId = videoId;
          Promise.resolve(lockSet['updateOnVideoIdChangedLock']).then(eventMap['updateOnVideoIdChanged']).catch(console.warn);
        }

      },

      'twoColumnChanged10': (lockId) => {

        if (lockId !== lockGet['twoColumnChanged10Lock']) return;
        for (const continuation of document.querySelectorAll('#tab-videos ytd-watch-next-secondary-results-renderer ytd-continuation-item-renderer')) {
          if (continuation.closest('[hidden]')) continue;
          const cnt = insp(continuation);
          if (typeof cnt.showButton === 'boolean') {
            if (cnt.showButton === false) continue;
            cnt.showButton = false;
            const behavior = (cnt.ytRendererBehavior || cnt);
            if (typeof behavior.invalidate === 'function') {
              behavior.invalidate(!1);
            }
          }
        }

      },

      'tabsStatusCorrection': (lockId) => {
        if (lockId !== lockGet['tabsStatusCorrectionLock']) return;
        const ytdFlexyElm = elements.flexy;
        if (!ytdFlexyElm) return;
        const p = tabAStatus;
        const q = calculationFn(p, 1 | 2 | 4 | 8 | 16 | 32 | 64 | 128 | 4096);
        let resetForPanelDisappeared = false;
        if (p !== q) {
          console.log(388, p, q)
          let actioned = false;
          let special = 0;
          if (plugin["external.ytlstm"].activated) {
            if (q & 64) {
              // ignore fullscreen
            } else if ((p & (1 | 2 | 4 | 8 | 16 | 4096)) === (1 | 0 | 0 | 8 | 16 | 4096) && (q & (1 | 2 | 4 | 8 | 16 | 4096)) === (1 | 0 | 4 | 0 | 16 | 4096)) {
              special = 3;
            } else if ((q & (1 | 16)) === (1 | 16) && document.querySelector("[data-ytlstm-theater-mode]")) {
              special = 1;
            } else if ((q & (1 | 8 | 16)) === (1 | 8 | 16) && document.querySelector('[is-two-columns_][theater][tyt-chat="+"]')) {
              special = 2;
            }
          }
          if (special) {
            // special
          } else if ((p & 128) === 0 && (q & 128) === 128) {
            lastPanel = 'playlist'
          } else if ((p & 8) === 0 && (q & 8) === 8) {
            lastPanel = 'chat'
          } else if ((((p & 4) == 4 && (q & (4 | 8)) == (0 | 0)) || ((p & 8) == 8 && (q & (4 | 8)) === (0 | 0))) && lastPanel === 'chat') {
            // 24 -> 16 = -8; 'd'
            lastPanel = (lastTab || '');
            resetForPanelDisappeared = true;
          } else if ((p & (4 | 8)) === 8 && (q & (4 | 8)) === 4 && lastPanel === 'chat') {
            // click close
            lastPanel = (lastTab || '');
            resetForPanelDisappeared = true;
          } else if ((p & 128) === 128 && (q & 128) === 0 && lastPanel === 'playlist') {
            lastPanel = (lastTab || '');
            resetForPanelDisappeared = true;
          }
          tabAStatus = q;

          if (special) {
            if (special === 1) {
              if (ytdFlexyElm.getAttribute("tyt-chat") !== "+") {
                ytBtnExpandChat();
              }
              if (ytdFlexyElm.getAttribute("tyt-tab")) {
                switchToTab(null);
              }
            } else if (special === 2) {
              ytBtnCollapseChat();
            } else if (special === 3) {
              ytBtnCancelTheater();
              if (lastTab) {
                switchToTab(lastTab);
              }
            }
            return;
          }

          let bFixForResizedTab = false;

          if ((q ^ 2) === 2 && bFixForResizedTabLater) {
            bFixForResizedTab = true;
          }

          if ((p & 16) === 16 & (q & 16) === 0) {
            Promise.resolve(lockSet['twoColumnChanged10Lock']).then(eventMap['twoColumnChanged10']).catch(console.warn);
          }

          if ((((p & 2) === 2) ^ ((q & 2) === 2)) && ((q & 2) === 2)) {
            bFixForResizedTab = true;
          }

          // p->q +2
          if ((p & 2) === 0 && (q & 2) === 2 && (p & 128) === 128 && (q & 128) === 128) {
            lastPanel = (lastTab || '');
            ytBtnClosePlaylist();
            actioned = true;
          }

          // p->q +8
          if ((p & (8 | 128)) === (0 | 128) && (q & (8 | 128)) === (8 | 128) && lastPanel === 'chat') {
            lastPanel = (lastTab || '');
            ytBtnClosePlaylist();
            actioned = true;
          }

          if ((p & (1 | 2 | 4 | 8 | 16 | 32 | 64 | 128)) === (1 | 2 | 0 | 8 | 16) && (q & (1 | 2 | 4 | 8 | 16 | 32 | 64 | 128)) === (0 | 2 | 0 | 8 | 16)) {
            // external.ytlstm case
            lastPanel = (lastTab || '');
            ytBtnCollapseChat();
            actioned = true;
          }
          // p->q +128
          if ((p & (2 | 128)) === (2 | 0) && (q & (2 | 128)) === (2 | 128) && lastPanel === 'playlist') {
            switchToTab(null);
            actioned = true;
          }

          // p->q +128
          if ((p & (8 | 128)) === (8 | 0) && (q & (8 | 128)) === (8 | 128) && lastPanel === 'playlist') {
            lastPanel = (lastTab || '');
            ytBtnCollapseChat();
            actioned = true;
          }


          // p->q +128
          if ((p & (1 | 16 | 128)) == (1 | 16) && (q & (1 | 16 | 128)) == (1 | 16 | 128)) {
            ytBtnCancelTheater();
            actioned = true;
          }

          // p->q +1
          if ((p & (1 | 16 | 128)) == (16 | 128) && (q & (1 | 16 | 128)) == (1 | 16 | 128)) {
            lastPanel = (lastTab || '');
            ytBtnClosePlaylist();
            actioned = true;
          }

          if ((q & 64) === 64) {
            actioned = false;
          } else if ((p & 64) == 64 && (q & 64) === 0) {
            // p->q -64

            if ((q & 32) === 32) {
              ytBtnCloseEngagementPanels();
            }

            if ((q & (2 | 8)) === (2 | 8)) {
              if (lastPanel === 'chat') {

                switchToTab(null);
                actioned = true;
              } else if (lastPanel) {
                ytBtnCollapseChat();
                actioned = true;
              }
            }

          } else if ((p & (1 | 2 | 8 | 16 | 32)) === (1 | 0 | 0 | 16 | 0) && (q & (1 | 2 | 8 | 16 | 32)) === (1 | 0 | 8 | 16 | 0)) {
            // p->q +8
            ytBtnCancelTheater();
            actioned = true;
          } else if ((p & (1 | 16 | 32)) === (0 | 16 | 0) && (q & (1 | 16 | 32)) === (0 | 16 | 32) && (q & (2 | 8)) > 0) {
            // p->q +32
            if (q & 2) {
              switchToTab(null);
              actioned = true;
            }
            if (q & 8) {
              ytBtnCollapseChat();
              actioned = true;
            }
          } else if ((p & (1 | 16 | 8 | 2)) === (16 | 8) && (q & (1 | 16 | 8 | 2)) === (16) && (q & 128) === 0) {
            // p->q -8
            if (lastTab) {
              switchToTab(lastTab)
              actioned = true;
            }

          } else if ((p & 1) === 0 && (q & 1) === 1) {
            // p->q +1
            if ((q & 32) === 32) {
              ytBtnCloseEngagementPanels();
            }
            if ((p & 9) === 8 && (q & 9) === 9) {
              ytBtnCollapseChat();
            }
            switchToTab(null)
            actioned = true;

          } else if ((p & 3) === 1 && (q & 3) === 3) {
            // p->q +2
            ytBtnCancelTheater();
            actioned = true;
          } else if ((p & 10) === 2 && (q & 10) === 10) {
            // p->q +8
            switchToTab(null)
            actioned = true;

          } else if ((p & (8 | 32)) === (0 | 32) && (q & (8 | 32)) === (8 | 32)) {
            // p->q +8
            ytBtnCloseEngagementPanels();
            actioned = true;


          } else if ((p & (2 | 32)) === (0 | 32) && (q & (2 | 32)) === (2 | 32)) {
            // p->q +2
            ytBtnCloseEngagementPanels();
            actioned = true;

          } else if ((p & (2 | 8)) === (0 | 8) && (q & (2 | 8)) === (2 | 8)) {
            // p->q +2
            ytBtnCollapseChat();
            actioned = true;
            // if( lastPanel && (p & (1|16) === 16)  && (q & (1 | 16 | 8 | 2)) === (16) ){
            //   switchToTab(lastTab)
            //   actioned = true;
            // }
          } else if ((p & 1) === 1 && (q & (1 | 32)) === (0 | 0)) {
            // p->q -1
            if (lastPanel === 'chat') {
              ytBtnExpandChat()
              actioned = true;
            } else if (lastPanel === lastTab && lastTab) {
              switchToTab(lastTab)
              actioned = true;
            }
          }


          // 24 20
          // 8 16   4 16

          if (!actioned && (q & 128) === 128) {
            lastPanel = 'playlist'
            if ((q & 2) === 2) {
              switchToTab(null)
              actioned = true;
            }
          }

          let shouldDoAutoFix = false;

          if ((p & 2) === 2 && (q & (2 | 128)) === (0 | 128)) {
            // p->q -2

          } else if ((p & 8) === 8 && (q & (8 | 128)) === (0 | 128)) {
            // p->q -8

          } else if (!actioned && (p & (1 | 16)) === 16 && (q & (1 | 16 | 8 | 2 | 32 | 64)) === (16 | 0 | 0)) {
            shouldDoAutoFix = true;
          } else if ((q & (1 | 2 | 4 | 8 | 16 | 32 | 64 | 128)) === (4 | 16)) {
            shouldDoAutoFix = true;
          }

          if (shouldDoAutoFix) {
            console.log(388, 'd')
            if (lastPanel === 'chat') {
              console.log(388, 'd1c')
              ytBtnExpandChat()
              actioned = true;

            } else if (lastPanel === 'playlist') {
              console.log(388, 'd1p')
              ytBtnOpenPlaylist()
              actioned = true;

            } else if (lastTab) {
              console.log(388, 'd2t')
              switchToTab(lastTab)
              actioned = true;
            } else if (resetForPanelDisappeared) {
              // if lastTab is undefined
              console.log(388, 'd2d')
              Promise.resolve(lockSet['fixInitialTabStateLock']).then(eventMap['fixInitialTabStateFn']).catch(console.warn);
              actioned = true;
            }
          }


          if (bFixForResizedTab) {
            bFixForResizedTabLater = false;
            Promise.resolve(0).then(eventMap['fixForTabDisplay']).catch(console.warn);
          }

          if (((p & 16) === 16) ^ ((q & 16) === 16)) {
            Promise.resolve(lockSet['infoFixLock']).then(infoFix).catch(console.warn);
            Promise.resolve(lockSet['removeKeepCommentsScrollerLock']).then(removeKeepCommentsScroller).catch(console.warn);
            Promise.resolve(lockSet['layoutFixLock']).then(layoutFix).catch(console.warn);
          }
        }

      },

      'updateOnVideoIdChanged': (lockId) => {
        if (lockId !== lockGet['updateOnVideoIdChangedLock']) return;
        applyForkDefault();

        // Reset the watch-page columns scroll position when navigating to
        // another video, so the page does not remain scrolled down.
        const columns = document.querySelector('#columns');
        if (columns && columns.scrollTop) {
          columns.scrollTop = 0;
        }

        const videoId = tmpLastVideoId;
        if (!videoId) return;
        
        const bodyRenderer = elements.infoExpanderRendererBack;
        const bodyRendererNew = elements.infoExpanderRendererFront;

        if(bodyRendererNew && bodyRenderer){

          insp(bodyRendererNew).data = insp(bodyRenderer).data;
          // if ((bodyRendererNew.hasAttribute('hidden') ? 1 : 0) ^ (bodyRenderer.hasAttribute('hidden') ? 1 : 0)) {
          //   if (bodyRenderer.hasAttribute('hidden')) bodyRendererNew.setAttribute('hidden', '');
          //   else bodyRendererNew.removeAttribute('hidden');
          // }

        }


        Promise.resolve(lockSet['infoFixLock']).then(infoFix).catch(console.warn);
      },

      'fixInitialTabStateFn': async (lockId) => {
        // console.log('fixInitialTabStateFn 0a');
        if (lockGet['fixInitialTabStateLock'] !== lockId) return;
        // console.log('fixInitialTabStateFn 0b');
        const delayTime = fixInitialTabStateK > 0 ? 200 : 1;
        await delayPn(delayTime);
        if (lockGet['fixInitialTabStateLock'] !== lockId) return;
        // console.log('fixInitialTabStateFn 0c');
        applyForkDefault();
        fixInitialTabStateK++;

      },

      'tabs-btn-click': (evt) => {

        const target = evt.target;
        if (target instanceof HTMLElement_ && target.classList.contains('tab-btn') && target.hasAttribute000('tyt-tab-content')) {

          evt.preventDefault();
          evt.stopPropagation();
          evt.stopImmediatePropagation();


          cancelDefault();
          try {
            if (target.getAttribute('tyt-tab-content') === '#tab-comments' && toggleHistoryView(target)) return;
          } catch (error) { console.warn('[MCTT] history toggle failed', error); }
          const activeLink = target;

          // Release pointer-acquired focus so playback shortcuts do not ring the tab.
          // Keyboard activation keeps focus, and the click flash is independent.
          if (evt.isTrusted && evt.detail > 0 && document.activeElement === activeLink &&
              ['#tab-info', '#tab-comments', '#tab-videos'].includes(activeLink.getAttribute('tyt-tab-content'))) {
            activeLink.blur();
          }

          // If the requested tab is already active, do not re-run its
          // activation logic. This prevents redundant comments loading and
          // bogus "Show more" state changes.
          if (activeLink.classList.contains('active')) {
            // When an AI/engagement panel is open, allow the active tab
            // button to collapse its column. This restores vertical space
            // for the AI panel instead of leaving it squashed.
            const expandedPanel = document.querySelector(
              'ytd-watch-flexy[tyt-tab] ytd-engagement-panel-section-list-renderer[visibility="ENGAGEMENT_PANEL_VISIBILITY_EXPANDED"]:not([data-mctt-chat-source])'
            );
            if (expandedPanel) {
              switchToTab(null);
            }
            return;
          }

          switchToTab(activeLink);
          if (['#tab-info', '#tab-comments', '#tab-videos'].includes(activeLink.getAttribute('tyt-tab-content'))) {
            flashControl(activeLink, true);
          }

        }

      }

    }

    Promise.all([videosElementProvidedPromise, navigateFinishedPromise]).then(eventMap['onceInsertRightTabs']).catch(console.warn);
    Promise.all([navigateFinishedPromise, infoExpanderElementProvidedPromise]).then(eventMap['onceInfoExpanderElementProvidedPromised']).catch(console.warn);

    const isCustomElementsProvided = typeof customElements !== "undefined" && typeof (customElements || 0).whenDefined === "function";

    const promiseForCustomYtElementsReady = isCustomElementsProvided ? Promise.resolve(0) : new Promise((callback) => {
      const EVENT_KEY_ON_REGISTRY_READY = "ytI-ce-registry-created";
      if (typeof customElements === 'undefined') {
        if (!('__CE_registry' in document)) {
          // https://github.com/webcomponents/polyfills/
          Object.defineProperty(document, '__CE_registry', {
            get() {
              // return undefined
            },
            set(nv) {
              if (typeof nv == 'object') {
                delete this.__CE_registry;
                this.__CE_registry = nv;
                this.dispatchEvent(new CustomEvent(EVENT_KEY_ON_REGISTRY_READY));
              }
              return true;
            },
            enumerable: false,
            configurable: true
          })
        }
        let eventHandler = (evt) => {
          document.removeEventListener(EVENT_KEY_ON_REGISTRY_READY, eventHandler, false);
          const f = callback;
          callback = null;
          eventHandler = null;
          f();
        };
        document.addEventListener(EVENT_KEY_ON_REGISTRY_READY, eventHandler, false);
      } else {
        callback();
      }
    });

    const _retrieveCE = async (nodeName) => {
      try {
        isCustomElementsProvided || (await promiseForCustomYtElementsReady);
        await customElements.whenDefined(nodeName);
      } catch (e) {
        console.warn(e);
      }
    }


    const retrieveCE = async (nodeName) => {
      try {
        isCustomElementsProvided || (await promiseForCustomYtElementsReady);
        await customElements.whenDefined(nodeName);
        const dummy = document.querySelector(nodeName) || document.createElement(nodeName);
        const cProto = insp(dummy).constructor.prototype;
        return cProto;
      } catch (e) {
        console.warn(e);
      }
    }


    const moOverallRes = {
      _yt_playerProvided: () => (((window || 0)._yt_player || 0) || 0)
    }

    let promiseWaitNext = null;
    const moOverall = new MutationObserver(() => {
      if (promiseWaitNext) {
        promiseWaitNext.resolve();
        promiseWaitNext = null;
      }

      if (typeof moOverallRes._yt_playerProvided === 'function') {
        const r = moOverallRes._yt_playerProvided();
        if (r) {
          moOverallRes._yt_playerProvided = r;
          eventMap._yt_playerProvided();
        }
      }
    });

    moOverall.observe(document, { subtree: true, childList: true });


    const moEgmPanelReady = new MutationObserver(mutations => {
      for (const mutation of mutations) {
        const target = mutation.target;
        if (!target.hasAttribute000('tyt-egm-panel-jclmd')) continue;
        if (target.hasAttribute000('target-id') && target.hasAttribute000('visibility')) {
          target.removeAttribute000('tyt-egm-panel-jclmd');
          moEgmPanelReadyClearFn();
          Promise.resolve(target).then(eventMap['ytd-engagement-panel-section-list-renderer::bindTarget']).catch(console.warn);
        }
      }
    });

    const moEgmPanelReadyClearFn = () => {

      if (document.querySelector('[tyt-egm-panel-jclmd]') === null) {
        moEgmPanelReady.takeRecords();
        moEgmPanelReady.disconnect();
      }

    };

    document.addEventListener('yt-navigate-finish', eventMap['yt-navigate-finish'], false);

    document.addEventListener('animationstart', evt => {
      const f = eventMap[evt.animationName];
      if (typeof f === 'function') f(evt.target);
    }, capturePassive);

    // console.log('hi122')


    mLoaded.flag |= 1;
    document.documentElement.setAttribute111('tabview-loaded', mLoaded.makeString());

    promiseForCustomYtElementsReady.then(eventMap['ceHack']).catch(console.warn);


    executionFinished = 1;



  } catch (e) {
    console.log('error 0xF491');
    console.error(e);
  }

};
const styles = {
  'main': `


  @keyframes relatedElementProvided {
    0% {
        background-position-x: 3px;
    }
    100% {
        background-position-x: 4px;
    }
  }
    
  html[tabview-loaded="icp"] #related.ytd-watch-flexy {
    animation: relatedElementProvided 1ms linear 0s 1 normal forwards;
  }
    
  html[tabview-loaded="icp"] #right-tabs #related.ytd-watch-flexy,
  html[tabview-loaded="icp"] [hidden] #related.ytd-watch-flexy {
    animation: initial;
  }

  


  
    
  html[tabview-loaded="icp"] #right-tabs ytd-expander#expander,
  html[tabview-loaded="icp"] [hidden] ytd-expander#expander,
  html[tabview-loaded="icp"] ytd-comments ytd-expander#expander{
    animation: initial;
  }





  #secondary.ytd-watch-flexy {
    position: relative;
  }

  #secondary-inner.style-scope.ytd-watch-flexy {
    height: 100%;
  }

  /*
  ytd-watch-flexy[tyt-tab^="#"] #secondary-inner.style-scope.ytd-watch-flexy::after {
    display: block;
    content:'';
    height: 100vh;
  }
    */

  ytd-watch-flexy #secondary {
    --tyt-secondary-mt: var(--ytd-margin-6x);
    --tyt-secondary-mb: var(--ytd-margin-6x);
    --tyt-secondary-mr: var(--ytd-margin-6x);
  }

  ytd-watch-flexy[reduced-top-margin] #secondary {
    --tyt-secondary-mt: var(--ytd-margin-3x);
    --tyt-secondary-mb: var(--ytd-margin-3x);
  }

  secondary-wrapper {
    display: flex;
    flex-direction: column;
    flex-wrap: nowrap;
    box-sizing: border-box;
    padding: 0;
    margin: 0;
    border: 0;
    height: 100%;
    max-height: calc(100vh - var(--ytd-toolbar-height, 56px));
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    /* contain: strict; */
    contain: size style; /* allow overflow popup */
    padding-top: var(--tyt-secondary-mt);
    padding-right: var(--tyt-secondary-mr);
    padding-bottom: var(--tyt-secondary-mb);
  }


  #right-tabs {
      position: relative;
      display: flex;
      padding: 0;
      margin: 0;    
      flex-grow: 1;
      flex-direction: column;
  }

  [tyt-tab=""] #right-tabs{
    flex-grow: 0;
  }

  [tyt-tab=""] #right-tabs .tab-content{
      border: 0;
  }

  #right-tabs .tab-content {
    flex-grow: 1;
  }

  ytd-watch-flexy[hide-default-text-inline-expander] #primary.style-scope.ytd-watch-flexy ytd-text-inline-expander {
    display: none;
  }


  ytd-watch-flexy:not([keep-comments-scroller]) #tab-comments.tab-content-hidden {
    --comment-pre-load-sizing: 90px;
    visibility: collapse;
    z-index: -1;
    position: fixed !important;
    left: 2px;
    top: 2px;
    width: var(--comment-pre-load-sizing) !important;
    height: var(--comment-pre-load-sizing) !important;
    display: block !important;
    pointer-events: none !important;
    overflow:hidden;
    contain:strict;
    border: 0;
    margin: 0;
    padding: 0;
  }

  /*
  ytd-watch-flexy:not([keep-comments-scroller]) #tab-comments.tab-content-hidden ytd-comments#comments > * {
    display: none !important;
  }
    */

  ytd-watch-flexy:not([keep-comments-scroller]) #tab-comments.tab-content-hidden ytd-comments#comments > ytd-item-section-renderer#sections {
    display: block !important;
    overflow:hidden;
    height: var(--comment-pre-load-sizing);
    width: var(--comment-pre-load-sizing);
    contain:strict;
    border: 0;
    margin: 0;
    padding: 0;
  }

  /*
  ytd-watch-flexy:not([keep-comments-scroller]) #tab-comments.tab-content-hidden ytd-comments#comments > ytd-item-section-renderer#sections > * {
    display: none !important;
  }

  */
 
  ytd-watch-flexy:not([keep-comments-scroller]) #tab-comments.tab-content-hidden ytd-comments#comments > ytd-item-section-renderer#sections > #contents {
    display: flex !important;
    flex-direction: row;
    gap: 60px;
    overflow:hidden;
    height: var(--comment-pre-load-sizing);
    width: var(--comment-pre-load-sizing);
    contain:strict;
    border: 0;
    margin: 0;
    padding: 0;
  }
    
  /*
  ytd-watch-flexy:not([keep-comments-scroller]) #tab-comments.tab-content-hidden ytd-comments#comments > ytd-item-section-renderer#sections > #contents > * {
    display: block !important;
    visibility: collapse !important;
    overflow: hidden;
    margin: calc(2 * var(--comment-pre-load-sizing)) !important;
    width: var(--comment-pre-load-sizing);
    height: var(--comment-pre-load-sizing);
    box-sizing: content-box;
    contain:strict;
    border: 0;
    padding: 0;
  }
    */

  
  ytd-watch-flexy:not([keep-comments-scroller]) #tab-comments.tab-content-hidden ytd-comments#comments #contents {
    --comment-pre-load-display: none;
  }

  ytd-watch-flexy:not([keep-comments-scroller]) #tab-comments.tab-content-hidden ytd-comments#comments #contents > *:only-of-type,
  ytd-watch-flexy:not([keep-comments-scroller]) #tab-comments.tab-content-hidden ytd-comments#comments #contents > *:last-child {
    --comment-pre-load-display: block;
  }

  ytd-watch-flexy:not([keep-comments-scroller]) #tab-comments.tab-content-hidden ytd-comments#comments #contents > * {
    display: var(--comment-pre-load-display) !important;
  }

  #right-tabs #material-tabs {
    position: relative;
    display: flex;
    padding: 0;
    /*outline: 1px solid var(--tyt-x-border-color);*/
    /*outline: 1px solid var(--ytd-searchbox-legacy-border-color);*/
    /* 2023/05/05 chaged from outline to border */
    border: 1px solid var(--ytd-searchbox-legacy-border-color);
    /* border-bottom:0; */
    overflow: hidden;
  }

  [tyt-tab] #right-tabs #material-tabs {
    border-radius: var(--tyt-rounded-a1) var(--tyt-rounded-a1) var(--tyt-rounded-a1) var(--tyt-rounded-a1);
  }

  [tyt-tab^="#"] #right-tabs #material-tabs {
    border-radius: var(--tyt-rounded-a1) var(--tyt-rounded-a1) 0 0;
  }

  ytd-watch-flexy:not([is-two-columns_]) #right-tabs #material-tabs {
      outline: 0;
  }

  #right-tabs #material-tabs a.tab-btn[tyt-tab-content] > * {
    pointer-events: none;
  }

  #right-tabs #material-tabs a.tab-btn[tyt-tab-content] > .font-size-right {
    pointer-events: initial;
    display: none; /* not yet supported */
  }

      
  ytd-watch-flexy #right-tabs .tab-content {
      padding: 0;
      box-sizing: border-box;
      display: block;
      /*--yt-spec-brand-background-primary:var(--yt-spec-general-background-a);*/
      /*outline: 1px solid var(--tyt-x-border-color);*/
      /* outline: 1px solid var(--ytd-searchbox-legacy-border-color); */
      /* 2023/05/05 chaged from outline to border */
      border: 1px solid var(--ytd-searchbox-legacy-border-color);
      border-top:0;
      position: relative;
      top: 0;
      display: flex;
      flex-direction: row;
      overflow: hidden;
      border-radius: 0 0 var(--tyt-rounded-a1) var(--tyt-rounded-a1);
  }

  ytd-watch-flexy[is-two-columns_] #right-tabs .tab-content {
  /*
      height: var(--tyt-tabs-content-height);
      contain: size layout paint;
      */
  }

  ytd-watch-flexy:not([is-two-columns_]) #right-tabs .tab-content {
      height: 100%;
  }

  ytd-watch-flexy #right-tabs .tab-content-cld {
      box-sizing: border-box;
      position: relative;
      display: block;
      width: 100%;
      overflow: auto;
      --tab-content-padding: var(--ytd-margin-4x);
      padding: var(--tab-content-padding);
      contain: layout paint;

  }

  .tab-content-cld,
  #right-tabs,
  .tab-content {
      transition: none;
      animation: none;
  }

  /* emojis box size correction */
  #right-tabs #emojis.ytd-commentbox {
      inset: auto 0px auto 0px;
      width: auto;
  }    

  ytd-watch-flexy[is-two-columns_] #right-tabs .tab-content-cld {
      height: 100%;
      width: 100%;
      /* contain: size layout paint style; */
      contain: size style; /* allow overflow popup */
      position: absolute;
  }

  ytd-watch-flexy #right-tabs .tab-content-cld.tab-content-hidden {
      display: none;
      width: 100%;
      /* width fix */
      contain: size layout paint style;
  }






  @supports (color: var(--tabview-tab-btn-define)) {

  /* give background color; otherwise it will be transparent in dark mode, single column*/
  ytd-watch-flexy #right-tabs .tab-btn {
      background: var(--yt-spec-general-background-a);
  }

  html {
      --tyt-tab-btn-flex-grow: 1;
      --tyt-tab-btn-flex-basis: 0%;
      --tyt-tab-bar-color-1-def: #ff4533;
      --tyt-tab-bar-color-2-def: var(--yt-sys-color-baseline--genai-4, var(--yt-sys-color-baseline--static-brand-red, var(--accent-color, var(--yt-brand-light-red))));
      --tyt-tab-bar-color-1: var(--main-color, var(--tyt-tab-bar-color-1-def));
      --tyt-tab-bar-color-2: var(--main-color, var(--tyt-tab-bar-color-2-def));
      --tyt-tab-text-primary: var(--yt-sys-color-baseline--text-primary, var(--yt-spec-text-primary));
      --tyt-tab-text-secondary: var(--yt-sys-color-baseline--text-secondary, var(--yt-spec-text-secondary));
  }

  ytd-watch-flexy #right-tabs .tab-btn[tyt-tab-content] {

      flex-grow: 1;
      flex-shrink: 1;
      flex-basis: 0%;
      
      flex-grow: var(--tyt-tab-btn-flex-grow);
      flex-basis: var(--tyt-tab-btn-flex-basis);
      position: relative;
      display: inline-block;
      text-decoration: none;
      text-transform: uppercase;
      --tyt-tab-btn-color: var(--tyt-tab-text-secondary);
      color: var(--tyt-tab-btn-color);
      text-align: center;
      padding: 14px 8px 10px;
      border: 0;
      border-bottom: 4px solid transparent;
      font-weight: 500;
      font-size: 12px;
      line-height: 18px;
      cursor: pointer;
      transition: border 200ms linear 100ms;
      background-color: var(--ytd-searchbox-legacy-button-color);
      text-transform: var(--yt-button-text-transform, inherit);
      user-select: none !important;

      overflow: hidden;
      white-space: nowrap;
      /*text-overflow: ellipsis;*/
      text-overflow: clip;

  }


  /* .tab-btn[tyt-tab-content] */

  ytd-watch-flexy #right-tabs .tab-btn[tyt-tab-content]>svg {
      height: 18px;
      padding-right: 0px;
      vertical-align: bottom;
      opacity: .5;
      margin-right: 0px;
      color: var(--yt-button-color, inherit);
      fill: var(--iron-icon-fill-color, currentcolor);
      stroke: var(--iron-icon-stroke-color, none);
  }

  ytd-watch-flexy #right-tabs .tab-btn {
      --tabview-btn-txt-ml: 8px;
  }
  ytd-watch-flexy[tyt-comment-disabled]:not([data-mctt-live-watch]) #right-tabs .tab-btn[tyt-tab-content="#tab-comments"] {
      --tabview-btn-txt-ml: 0px;
  }

  ytd-watch-flexy #right-tabs .tab-btn[tyt-tab-content]>svg+span {
      margin-left: var(--tabview-btn-txt-ml);
  }

  ytd-watch-flexy #right-tabs .tab-btn[tyt-tab-content] svg {
      pointer-events: none;
  }

  ytd-watch-flexy #right-tabs .tab-btn[tyt-tab-content].active {
      font-weight: 500;
      outline: 0;
      --tyt-tab-btn-color: var(--tyt-tab-text-primary);
      background-color: var(--ytd-searchbox-legacy-button-focus-color);
      border-bottom: 4px var(--tyt-tab-bar-color-1) solid;
      border-bottom-color: var(--tyt-tab-bar-color-2);
  }

  ytd-watch-flexy #right-tabs .tab-btn[tyt-tab-content].active svg {
      opacity: .9
  }

  ytd-watch-flexy #right-tabs .tab-btn[tyt-tab-content]:not(.active):hover {
      background-color: var(--ytd-searchbox-legacy-button-hover-color);
      --tyt-tab-btn-color: var(--tyt-tab-text-primary);
  }

  ytd-watch-flexy #right-tabs .tab-btn[tyt-tab-content]:not(.active):hover svg {
      opacity: .9
  }

  ytd-watch-flexy #right-tabs .tab-btn[tyt-tab-content] {
      user-select: none !important;
  }

  ytd-watch-flexy #right-tabs .tab-btn[tyt-tab-content].tab-btn-hidden {
      display: none;
  }

  ytd-watch-flexy[tyt-comment-disabled]:not([data-mctt-live-watch]) #right-tabs .tab-btn[tyt-tab-content="#tab-comments"],
  ytd-watch-flexy[tyt-comment-disabled]:not([data-mctt-live-watch]) #right-tabs .tab-btn[tyt-tab-content="#tab-comments"]:hover {
      --tyt-tab-btn-color: var(--yt-sys-color-baseline--text-disabled, var(--yt-spec-text-disabled));
  }

  ytd-watch-flexy[tyt-comment-disabled]:not([data-mctt-live-watch]) #right-tabs .tab-btn[tyt-tab-content="#tab-comments"] span#tyt-cm-count:empty{
    display:none;
  }


  ytd-watch-flexy #right-tabs .tab-btn span#tyt-cm-count:empty::after {
      display: inline-block;
      width: 4em;
      text-align: left;
      font-size: inherit;
      color: currentColor;
      transform: scaleX(0.8);
  }

  }

  @supports (color: var(--tyt-cm-count-define)) {

  ytd-watch-flexy {
      --tyt-x-loading-content-letter-spacing: 2px;
  }

  html {
      --tabview-text-loading: "Loading";
      --tabview-text-fetching: "Fetching";
      --tabview-panel-loading: var(--tabview-text-loading);
  }

  html:lang(ja) {
      --tabview-text-loading: "読み込み中";
      --tabview-text-fetching: "フェッチ..";
  }

  html:lang(ko) {
      --tabview-text-loading: "로딩..";
      --tabview-text-fetching: "가져오기..";
  }

  html:lang(zh-Hant) {
      /* 資訊科技名詞 @ https://terms.naer.edu.tw/ */
      --tabview-text-loading: "載入中";
      --tabview-text-fetching: "擷取中";
  }

  html:lang(zh-Hans) {
      --tabview-text-loading: "加载中";
      --tabview-text-fetching: "抓取中";
  }

  html:lang(ru) {
      --tabview-text-loading: "Загрузка";
      --tabview-text-fetching: "Получение";
  }

  /* The Comments tab label is static; no loading fallback is required. */
  ytd-watch-flexy #right-tabs .tab-btn span#tyt-cm-count:empty::after {
      content: none;
  }

  }


  @supports (color: var(--tabview-font-size-btn-define)) {

  .font-size-right {
      display: inline-flex;
      flex-direction: column;
      position: absolute;
      right: 0;
      top: 0;
      bottom: 0;
      width: 16px;
      padding: 4px 0;
      justify-content: space-evenly;
      align-content: space-evenly;
      pointer-events: none;
  }

  html body ytd-watch-flexy.style-scope .font-size-btn {
      user-select: none !important;
  }

  .font-size-btn {
      --tyt-font-size-btn-display: none;
      display: var(--tyt-font-size-btn-display, none);
      /* hide zoom btn for FireFox */
      width: 12px;
      height: 12px;
      color: var(--tyt-tab-text-secondary);
      background-color: var(--yt-spec-badge-chip-background);
      box-sizing: border-box;
      cursor: pointer;
      transform-origin: left top;
      margin: 0;
      padding: 0;
      position: relative;
      font-family: 'Menlo', 'Lucida Console', 'Monaco', 'Consolas', monospace;
      line-height: 100%;
      font-weight: 900;
      transition: background-color 90ms linear, color 90ms linear;
      pointer-events: all;
  }

  .font-size-btn:hover {
      background-color: var(--tyt-tab-text-primary);
      color: var(--yt-spec-general-background-a);
  }

  @supports (zoom: 0.5) {

      .tab-btn .font-size-btn {
          --tyt-font-size-btn-display: none;
      }

      .tab-btn.active:hover .font-size-btn {
          --tyt-font-size-btn-display: inline-block;
      }

  }

  }


  body ytd-watch-flexy:not([is-two-columns_]) #columns.ytd-watch-flexy{
    flex-direction: column;
  }

  body ytd-watch-flexy:not([is-two-columns_]) #secondary.ytd-watch-flexy {
    display: block;
    width: 100%;
    box-sizing: border-box;
  }

  body ytd-watch-flexy:not([is-two-columns_]) #secondary.ytd-watch-flexy secondary-wrapper {

      padding-left: var(--ytd-margin-6x);
      contain: content;
      height: initial;


  }

  body ytd-watch-flexy:not([is-two-columns_]) #secondary.ytd-watch-flexy secondary-wrapper #right-tabs {
    overflow: auto;

  }

  [tyt-chat="+"] {
        --tyt-chat-grow: 1;
  }

  [tyt-chat="+"] secondary-wrapper > [tyt-chat-container]{
      flex-grow: var(--tyt-chat-grow);
      flex-shrink: 0;
      display: flex;
      flex-direction: column;
  }

  [tyt-chat="+"] secondary-wrapper > [tyt-chat-container] > #chat{
      flex-grow: var(--tyt-chat-grow);
  }

  ytd-watch-flexy[is-two-columns_]:not([theater]) #columns.style-scope.ytd-watch-flexy {
      min-height: calc(100vh - var(--ytd-toolbar-height, 56px));
  }

  ytd-watch-flexy[is-two-columns_]:not([full-bleed-player]) ytd-live-chat-frame#chat {
      min-height: initial !important;
      height: initial !important;
  }

  ytd-watch-flexy[tyt-tab^="#"]:not([is-two-columns_]):not([tyt-chat="+"]) #right-tabs {
      min-height: var(--ytd-watch-flexy-chat-max-height)
  }

  body ytd-watch-flexy:not([is-two-columns_]) #chat.ytd-watch-flexy {
    margin-top: 0;

  }

  body ytd-watch-flexy:not([is-two-columns_]) ytd-watch-metadata.ytd-watch-flexy {
    margin-bottom: 0;
  }

  ytd-watch-metadata.ytd-watch-flexy ytd-metadata-row-container-renderer {
    display: none;
  }

  /*
  #tab-info #items.style-scope.ytd-video-description-infocards-section-renderer {

    display: inline-flex;
    flex-wrap: wrap;
    row-gap: 8px;
  }

  #tab-info #left-arrow-container.style-scope.ytd-video-description-infocards-section-renderer,
  #tab-info #left-arrow.style-scope.ytd-video-description-infocards-section-renderer,
  #tab-info #right-arrow-container.style-scope.ytd-video-description-infocards-section-renderer,
  #tab-info #right-arrow.style-scope.ytd-video-description-infocards-section-renderer {
    visibility: collapse;
  }
    */

  /*
  #tab-info #social-links.style-scope.ytd-video-description-infocards-section-renderer > #left-arrow-container.ytd-video-description-infocards-section-renderer{
  left:0;
  }
  #tab-info #social-links.style-scope.ytd-video-description-infocards-section-renderer > #right-arrow-container.ytd-video-description-infocards-section-renderer{
  right:0;
  }

  #tab-info #social-links.style-scope.ytd-video-description-infocards-section-renderer > #scroll-container.ytd-video-description-infocards-section-renderer{
  margin: 0 32px;
  }
  */

  #tab-info [show-expand-button] #expand-sizer.ytd-text-inline-expander{
    visibility: initial;
  }

  #tab-info #collapse.button.ytd-text-inline-expander {
    display: none;
  }


  #tab-info #social-links.style-scope.ytd-video-description-infocards-section-renderer > #left-arrow-container.ytd-video-description-infocards-section-renderer > #left-arrow{
    border: 6px solid transparent;
    opacity: 0.65;
    }
    #tab-info #social-links.style-scope.ytd-video-description-infocards-section-renderer > #right-arrow-container.ytd-video-description-infocards-section-renderer >#right-arrow{
    border: 6px solid transparent;
    opacity: 0.65;
    }



  #tab-info #social-links.style-scope.ytd-video-description-infocards-section-renderer > #left-arrow-container.ytd-video-description-infocards-section-renderer > #left-arrow:hover{
    opacity: 1;
    }
    #tab-info #social-links.style-scope.ytd-video-description-infocards-section-renderer > #right-arrow-container.ytd-video-description-infocards-section-renderer >#right-arrow:hover{

      opacity: 1;
      }


    #tab-info #social-links.style-scope.ytd-video-description-infocards-section-renderer >  div#left-arrow-container::before {
      content: '';
      background: transparent;
      width: 40px;
      display: block;
      height: 40px;
      position: absolute;
      left: -20px;
      top: 0;
      z-index: -1;
  }
    #tab-info #social-links.style-scope.ytd-video-description-infocards-section-renderer >  div#right-arrow-container::before {
      content: '';
      background: transparent;
      width: 40px;
      display: block;
      height: 40px;
      position: absolute;
      right: -20px;
      top: 0;
      z-index: -1;
  }



  body ytd-watch-flexy[is-two-columns_][tyt-egm-panel_] #columns.style-scope.ytd-watch-flexy #panels.style-scope.ytd-watch-flexy{
      flex-grow: 1;
      flex-shrink: 0;
      display: flex;
      flex-direction: column;
  }


  body ytd-watch-flexy[is-two-columns_][tyt-egm-panel_] #columns.style-scope.ytd-watch-flexy #panels.style-scope.ytd-watch-flexy ytd-engagement-panel-section-list-renderer[target-id][visibility="ENGAGEMENT_PANEL_VISIBILITY_EXPANDED"]{

      height: 0; /* height: initial; */
      max-height: initial;
      min-height: initial;
      flex-grow: 1;
      flex-shrink: 0;
      display: flex;
      flex-direction: column;

      
  }


  body ytd-watch-flexy[is-two-columns_][tyt-egm-panel_] #columns.style-scope.ytd-watch-flexy #panels.style-scope.ytd-watch-flexy ytd-engagement-panel-section-list-renderer[target-id][visibility="ENGAGEMENT_PANEL_VISIBILITY_EXPANDED"] #content.style-scope.ytd-engagement-panel-section-list-renderer{

  /*
  height: initial;
  max-height: initial;
  min-height: initial;
      flex-grow: 1;
      flex-shrink: 0;
      margin: 0;
      padding: 0;
      border: 0;
      display: flex;
      flex-direction: column;
      */
  }


  body ytd-watch-flexy[is-two-columns_][tyt-egm-panel_] #columns.style-scope.ytd-watch-flexy #panels.style-scope.ytd-watch-flexy ytd-engagement-panel-section-list-renderer[target-id][visibility="ENGAGEMENT_PANEL_VISIBILITY_EXPANDED"] #content.style-scope.ytd-engagement-panel-section-list-renderer > [panel-target-id]{

  /*
  height: initial;
  max-height: initial;
  min-height: initial;
      flex-grow: 1;
      flex-shrink: 0;
      margin: 0;
      padding: 0;
      border: 0;
      */
  }


  secondary-wrapper [visibility="ENGAGEMENT_PANEL_VISIBILITY_EXPANDED"] ytd-transcript-renderer:not(:empty),
  secondary-wrapper [visibility="ENGAGEMENT_PANEL_VISIBILITY_EXPANDED"] #body.ytd-transcript-renderer:not(:empty),
    secondary-wrapper [visibility="ENGAGEMENT_PANEL_VISIBILITY_EXPANDED"]  #content.ytd-transcript-renderer:not(:empty){

    flex-grow: 1;
  height: initial;
  max-height: initial;
  min-height: initial;
  }

  secondary-wrapper #content.ytd-engagement-panel-section-list-renderer{

      position: relative;
  }

  /*
  @supports (contain: strict) {

  secondary-wrapper #content.ytd-engagement-panel-section-list-renderer > [panel-target-id]:only-child{

      contain: strict;
      max-height: 100%;
  }

  }


  @supports not (contain: strict) {

  secondary-wrapper #content.ytd-engagement-panel-section-list-renderer > [panel-target-id]:only-child{

      position: absolute;
      max-height: 100%;
  }

  }
  */


  secondary-wrapper #content.ytd-engagement-panel-section-list-renderer > [panel-target-id]:only-child{
    /* https://www.youtube.com/watch?v=zLak0dxBKpM Transcript Panel Language Toggle */
    contain: style size;
  }

  secondary-wrapper #content.ytd-engagement-panel-section-list-renderer ytd-transcript-segment-list-renderer.ytd-transcript-search-panel-renderer {
    flex-grow: 1;
    contain: strict;
  }

  secondary-wrapper #content.ytd-engagement-panel-section-list-renderer ytd-transcript-segment-renderer.style-scope.ytd-transcript-segment-list-renderer {
    contain: layout paint style;
  }

  secondary-wrapper #content.ytd-engagement-panel-section-list-renderer ytd-transcript-segment-renderer.style-scope.ytd-transcript-segment-list-renderer > .segment {
    contain: layout paint style;
  }



  



  body ytd-watch-flexy[theater] #secondary.ytd-watch-flexy {
      margin-top: var(--ytd-margin-3x);
      padding-top: 0;
  }

  body ytd-watch-flexy[theater] secondary-wrapper {
      margin-top: 0;
      padding-top: 0;
  }

  body ytd-watch-flexy[theater] #chat.ytd-watch-flexy{
      margin-bottom:  var(--ytd-margin-2x);
  }

  #tab-comments ytd-comments#comments [field-of-cm-count]{
      margin-top:0;
  }
    /*

  #tab-info #social-links.ytd-video-description-infocards-section-renderer {
    margin-bottom:0;
  }
  #tab-info #social-links.ytd-video-description-infocards-section-renderer ~ #infocards-section {
      margin-top: 16px;
  }

  #tab-info ytd-structured-description-content-renderer ytd-video-description-infocards-section-renderer.ytd-structured-description-content-renderer{
  padding-bottom:0;
  }
  */

  #tab-info > ytd-expandable-video-description-body-renderer {
      margin-bottom: var(--ytd-margin-3x);
  }

  #tab-info [class]:last-child {
      margin-bottom: 0;
      padding-bottom: 0;
  }


  #tab-info ytd-rich-metadata-row-renderer ytd-rich-metadata-renderer {
      max-width: initial;
  }

  ytd-watch-flexy[is-two-columns_] secondary-wrapper #chat.ytd-watch-flexy {
      margin-bottom: var(--ytd-margin-3x);
  }

  ytd-watch-flexy[tyt-tab] tp-yt-paper-tooltip {
      white-space: nowrap;
      contain: content;
  }


  ytd-watch-info-text tp-yt-paper-tooltip.style-scope.ytd-watch-info-text {
      margin-bottom: -300px;
      margin-top: -96px;
  }


  [hide-default-text-inline-expander] #bottom-row #description.ytd-watch-metadata {
      font-size: 1.2rem;
      line-height: 1.8rem;
  }

  [hide-default-text-inline-expander] #bottom-row #description.ytd-watch-metadata yt-animated-rolling-number{
      font-size: inherit;
  }


  [hide-default-text-inline-expander] #bottom-row #description.ytd-watch-metadata #info-container.style-scope.ytd-watch-info-text{
      align-items: center;
  }


  ytd-watch-flexy[hide-default-text-inline-expander]{
    --tyt-bottom-watch-metadata-margin: 6px;
  }

  [hide-default-text-inline-expander] #bottom-row #description.ytd-watch-metadata > #description-inner.ytd-watch-metadata{

    margin: 6px 12px; 

  }

  [hide-default-text-inline-expander] ytd-watch-metadata[title-headline-xs] h1.ytd-watch-metadata {

    font-size: 1.8rem;
  }


  

  ytd-watch-flexy[is-two-columns_][hide-default-text-inline-expander] #below.style-scope.ytd-watch-flexy ytd-merch-shelf-renderer{
      padding: 0;
      border: 0;
      margin:0;
  }


  ytd-watch-flexy[is-two-columns_][hide-default-text-inline-expander] #below.style-scope.ytd-watch-flexy ytd-watch-metadata.ytd-watch-flexy {
    margin-bottom: 6px;
  }

  #tab-info yt-video-attribute-view-model .yt-video-attribute-view-model--horizontal .yt-video-attribute-view-model__link-container .yt-video-attribute-view-model__hero-section {
    flex-shrink:0;
  }


  #tab-info yt-video-attribute-view-model .yt-video-attribute-view-model__overflow-menu{
    background: var(--yt-emoji-picker-category-background-color);
    border-radius: 99px;
  }

  #tab-info yt-video-attribute-view-model .yt-video-attribute-view-model--image-square.yt-video-attribute-view-model--image-large .yt-video-attribute-view-model__hero-section{

    max-height: 128px;
  }

  #tab-info yt-video-attribute-view-model .yt-video-attribute-view-model--image-large .yt-video-attribute-view-model__hero-section{

    max-width: 128px;
  }

  #tab-info ytd-reel-shelf-renderer #items.yt-horizontal-list-renderer ytd-reel-item-renderer.yt-horizontal-list-renderer {
    max-width: 142px;
  }

  ytd-watch-info-text#ytd-watch-info-text.style-scope.ytd-watch-metadata #view-count.style-scope.ytd-watch-info-text{
    align-items: center;
    
    }


  ytd-watch-info-text#ytd-watch-info-text.style-scope.ytd-watch-metadata #date-text.style-scope.ytd-watch-info-text{
    align-items: center;
    
    }


  ytd-watch-info-text:not([detailed]) #info.ytd-watch-info-text a.yt-simple-endpoint.yt-formatted-string {

  pointer-events: none;
  }


  body ytd-app > ytd-popup-container > tp-yt-iron-dropdown > #contentWrapper >  [slot="dropdown-content"] {

      backdrop-filter: none ;
  }

  #tab-info [tyt-clone-refresh-count] {
    overflow: visible !important;
  }

  /* css unknown sizing bug */
  #tab-info #items.ytd-horizontal-card-list-renderer yt-video-attribute-view-model.ytd-horizontal-card-list-renderer {
      contain: layout;
    }


  /* https://www.youtube.com/watch?v=2h3pbdTPu6Q */

  #tab-info #thumbnail-container.ytd-structured-description-channel-lockup-renderer {
    
      flex-shrink: 0;
  }
  #tab-info ytd-media-lockup-renderer[is-compact] #thumbnail-container.ytd-media-lockup-renderer {
    
      flex-shrink: 0;
  }

  /* https://www.youtube.com/watch?v=cV2gBU6hKfY */
  secondary-wrapper ytd-donation-unavailable-renderer{
    --ytd-margin-6x:var(--ytd-margin-2x);
    --ytd-margin-5x:var(--ytd-margin-2x);
    --ytd-margin-4x:var(--ytd-margin-2x);
    --ytd-margin-3x:var(--ytd-margin-2x);
  }


  [tyt-no-less-btn] #less{
    display: none;
  }

  .tyt-metadata-hover-resized #purchase-button,
  .tyt-metadata-hover-resized #sponsor-button,
  .tyt-metadata-hover-resized #analytics-button,
  .tyt-metadata-hover-resized #subscribe-button
  {
    display: none !important;
  }

  .tyt-metadata-hover #upload-info {
    max-width: max-content;
    min-width: max-content;
    flex-basis: 100vw;
    flex-shrink: 0;
  }

  #tab-info ytd-structured-description-playlist-lockup-renderer[collections] #playlist-thumbnail.style-scope.ytd-structured-description-playlist-lockup-renderer {
      max-width: 100%;
  }

  #tab-info ytd-structured-description-playlist-lockup-renderer[collections] #lockup-container.ytd-structured-description-playlist-lockup-renderer{
      padding: 1px;
  }

  #tab-info ytd-structured-description-playlist-lockup-renderer[collections] #thumbnail.ytd-structured-description-playlist-lockup-renderer {
      outline: 1px solid rgba(127, 127, 127, 0.5);
  }

  /* minor spacing fix */

  /* https://www.youtube.com/watch?v=wAcY2fx0UWQ */
  ytd-live-chat-frame#chat[collapsed] ytd-message-renderer ~ #show-hide-button.ytd-live-chat-frame>ytd-toggle-button-renderer.ytd-live-chat-frame
  {
    padding:0;
  }

  .tyt-info-invisible {
  display: none;
  }

  [tyt-playlist-expanded] secondary-wrapper > ytd-playlist-panel-renderer#playlist {
      overflow: auto;
      flex-shrink: 1;
      flex-grow: 1;
      max-height: unset !important;
  }

  [tyt-playlist-expanded] secondary-wrapper > ytd-playlist-panel-renderer#playlist > #container {
    max-height: unset !important;
  }

  secondary-wrapper ytd-playlist-panel-renderer{
    --ytd-margin-6x: var(--ytd-margin-3x);
  }

  ytd-watch-flexy[theater] ytd-playlist-panel-renderer[collapsible][collapsed] .header.ytd-playlist-panel-renderer {
    padding: 6px 8px;
  }
  ytd-watch-flexy[theater] #playlist.ytd-watch-flexy {
    margin-bottom: var(--ytd-margin-2x);
  }

  ytd-watch-flexy[theater] #right-tabs .tab-btn[tyt-tab-content] {
    padding: 8px 4px 6px;
    border-bottom: 0px solid transparent;
  }

  ytd-watch-flexy {
    --tyt-bottom-watch-metadata-margin: 12px;  
  }
  ytd-watch-flexy[rounded-info-panel], 
  ytd-watch-flexy[rounded-player-large] {
    --tyt-rounded-a1: ${VAL_ROUNDED_A1}px;
  }

  #bottom-row.style-scope.ytd-watch-metadata .item.ytd-watch-metadata {
    margin-right: var(--tyt-bottom-watch-metadata-margin, 12px);
    margin-top: var(--tyt-bottom-watch-metadata-margin, 12px);
  }

  /* fix cinematics lighting issue */
  #cinematics {
    contain: layout style size;
  }

  /* plugin: external.ytlstm */


  body[data-ytlstm-theater-mode] #secondary-inner[class] > secondary-wrapper[class]:not(#chat-container):not(#chat) {
    display: flex !important;
  }
  
  body[data-ytlstm-theater-mode] secondary-wrapper {
    all: unset;
    height: 100vh;
  }

  body[data-ytlstm-theater-mode] #right-tabs {
    display: none;
  }

  body[data-ytlstm-theater-mode] [data-ytlstm-chat-over-video] [tyt-chat="+"] {
    --tyt-chat-grow: unset;
  }

  body[data-ytlstm-theater-mode] [data-ytlstm-chat-over-video] #columns.style-scope.ytd-watch-flexy,
  body[data-ytlstm-theater-mode] [data-ytlstm-chat-over-video] #secondary.style-scope.ytd-watch-flexy,
  body[data-ytlstm-theater-mode] [data-ytlstm-chat-over-video] #secondary-inner.style-scope.ytd-watch-flexy,
  body[data-ytlstm-theater-mode] [data-ytlstm-chat-over-video] secondary-wrapper,
  body[data-ytlstm-theater-mode] [data-ytlstm-chat-over-video] #chat-container.style-scope,
  body[data-ytlstm-theater-mode] [data-ytlstm-chat-over-video] [tyt-chat-container].style-scope {
    pointer-events: none;
  }

  body[data-ytlstm-theater-mode] [data-ytlstm-chat-over-video] #chat[class] {
    pointer-events: auto;
  }

  @supports (color: var(--tyt-fix-20251124)) {
    /* #below ytd-watch-metadata fix */
    /* 20251124 */
    #below ytd-watch-metadata .ytTextCarouselItemViewModelImageType {
        height: 16px;
        width: 16px;
    }
    #below ytd-watch-metadata yt-text-carousel-item-view-model {
        column-gap: 6px;
    }
    #below ytd-watch-metadata ytd-watch-info-text#ytd-watch-info-text {
        font-size: inherit;
        line-height: inherit;
    }
  }


  /* Modern Clean Tabbed Tube */
  ytd-watch-flexy[tyt-tab] {
    --mctt-text: #0f0f0f;
    --mctt-muted: #606060;
    --mctt-selected-text: #fff;
    --mctt-link: #065fd4;
    --mctt-bar: #f5f5f5;
    --mctt-panel: #fff;
    --mctt-pill: #eaeaea;
    --mctt-hover: #dedede;
    --mctt-selected: #222;
    --mctt-pressed: #444;
    --mctt-edge: rgba(0,0,0,.12);
  }
  html[dark] ytd-watch-flexy[tyt-tab],
  html:has(ytd-app[dark]) ytd-watch-flexy[tyt-tab] {
    --mctt-text: #f1f1f1;
    --mctt-muted: #aaa;
    --mctt-selected-text: #fff;
    --mctt-link: #3ea6ff;
    --mctt-bar: #181818;
    --mctt-panel: #181818;
    --mctt-pill: #272727;
    --mctt-hover: #383838;
    --mctt-selected: #484848;
    --mctt-pressed: #585858;
    --mctt-edge: rgba(255,255,255,.13);
  }
  ytd-watch-flexy[tyt-tab] #right-tabs #material-tabs {
    gap: 6px; padding: 6px; margin-bottom: 12px;
    border: 1px solid var(--mctt-edge); border-radius: 22px;
    background: var(--mctt-bar);
  }
  ytd-watch-flexy[tyt-tab] #right-tabs .tab-content {
    border: 1px solid var(--mctt-edge); border-radius: 20px;
    background: var(--mctt-panel);
  }
  ytd-watch-flexy[tyt-tab] #right-tabs a.tab-btn[tyt-tab-content] {
    min-width: 0; min-height: 36px; box-sizing: border-box;
    padding: 8px 6px; border: 1px solid transparent; border-radius: 999px;
    background: var(--mctt-pill); font-size: 13px; font-weight: 600;
    text-transform: none; text-overflow: ellipsis;
    --tabview-btn-txt-ml: 4px;
  }
  ytd-watch-flexy[tyt-tab] #right-tabs a.tab-btn[tyt-tab-content] > svg {
    height: 15px; vertical-align: -2px; color: inherit; opacity: .8;
  }
  ytd-watch-flexy[tyt-tab] #right-tabs a.tab-btn[tyt-tab-content]:not(.active):hover { background: var(--mctt-hover); }
  ytd-watch-flexy[tyt-tab] #right-tabs a.tab-btn[tyt-tab-content].active {
    background: var(--mctt-selected); color: var(--mctt-selected-text); border-color: var(--mctt-edge);
  }
  ytd-watch-flexy[tyt-tab] #right-tabs a.tab-btn[tyt-tab-content]:active { background: var(--mctt-pressed); color: var(--mctt-selected-text); }
  ytd-watch-flexy[tyt-tab] #right-tabs a.tab-btn[tyt-tab-content]:focus-visible { outline: 2px solid currentColor; outline-offset: -4px; }
  ytd-watch-flexy[tyt-tab][tyt-comment-disabled]:not([data-mctt-live-watch]) #right-tabs a.tab-btn[tyt-tab-content="#tab-comments"] { opacity: .65; }
  ytd-watch-flexy[tyt-tab] #tab-info #collapse.button.ytd-text-inline-expander { border-radius: 999px; }

  ytd-watch-flexy[tyt-tab][hide-default-text-inline-expander] ytd-watch-metadata #bottom-row #description.ytd-watch-metadata {
    background: transparent !important; box-shadow: none;
    border: 0; border-radius: 0; min-height: 0; padding: 0;
  }
  ytd-watch-flexy[tyt-tab][hide-default-text-inline-expander] #bottom-row #description > #description-inner.ytd-watch-metadata {
    margin: 0; padding: 0;
  }
  ytd-watch-flexy[tyt-tab][hide-default-text-inline-expander] #bottom-row #description ytd-watch-info-text:not([hidden]) {
    display: inline-flex; width: fit-content; max-width: 100%;
    box-sizing: border-box; align-items: center; padding: 5px 11px;
    background: var(--mctt-pill); border: 1px solid var(--mctt-edge);
    border-radius: 999px; vertical-align: middle;
  }
  ytd-watch-flexy[tyt-tab] :is(#bottom-row #description, #tab-info) ytd-watch-info-text :is(#info, #view-count, #view-count yt-formatted-string, #view-count yt-animated-rolling-number) {
    font-size: 15px; line-height: 1.4;
  }
  ytd-watch-flexy[tyt-tab] :is(#bottom-row #description, #tab-info) ytd-watch-info-text :is(#date-text, #date-text *) {
    font-size: 14px;
  }
  ytd-watch-flexy[tyt-tab] ytd-watch-info-text #info-container:has(#view-count):has(#date-text) { column-gap: 6px; flex-wrap: wrap; }




  /* The chat lives in its own pane; the real comments stay laid out (so they keep loading) but unseen. */
  #right-tabs [data-mctt-chat-label] { display: none; }
  ytd-watch-flexy[data-mctt-live-watch] #right-tabs #tab-btn3 {
    display: inline-flex !important; align-items: center; justify-content: center;
    gap: 6px; opacity: 1; pointer-events: auto; font-weight: 400;
  }
  ytd-watch-flexy[data-mctt-live-watch]:not([data-mctt-history="comments"]) #right-tabs #tab-btn3 [data-mctt-chat-label] { display: inline; font-weight: 400; }
  ytd-watch-flexy[data-mctt-live-watch]:not([data-mctt-history="comments"]) #right-tabs #tab-btn3 #tyt-cm-count,
  ytd-watch-flexy[data-mctt-live-watch] [data-mctt-chat-teaser],
  ytd-watch-flexy[data-mctt-live-watch] [data-mctt-chat-source],
  ytd-watch-flexy[data-mctt-live-watch] ytd-live-chat-frame:not([data-mctt-tab-chat]),
  #right-tabs #mctt-chat-pane [data-mctt-tab-chat] > #show-hide-button {
    display: none !important;
  }
  ytd-watch-flexy[data-mctt-live-watch]:not([data-mctt-history="comments"]) #right-tabs #tab-comments {
    visibility: hidden !important; pointer-events: none !important;
  }
  #right-tabs #mctt-chat-pane {
    display: none; position: absolute; inset: 0; z-index: 1; box-sizing: border-box;
    flex-direction: column; overflow: hidden; border-radius: inherit; background: transparent;
  }
  ytd-watch-flexy[data-mctt-live-watch]:not([data-mctt-history="comments"])[tyt-tab="#tab-comments"] #right-tabs #mctt-chat-pane { display: flex; }
  ytd-watch-flexy[data-mctt-live-watch]:not([data-mctt-history="comments"])[tyt-tab="#tab-comments"] #right-tabs .tab-content {
    min-height: 0; min-width: 0; overflow: hidden; border-radius: 20px;
  }
  #right-tabs #mctt-chat-pane > :is(ytd-live-chat-frame, [data-mctt-own-chat])[data-mctt-tab-chat] {
    display: flex !important; flex-direction: column; flex: 1 1 auto; box-sizing: border-box;
    width: 100% !important; min-inline-size: 0; margin: 0 !important;
    height: auto !important; min-height: 0 !important; max-height: none !important;
    border: 0 !important; border-radius: inherit !important; overflow: hidden;
    background: transparent !important; --yt-live-chat-background-color: transparent;
  }
  #right-tabs [data-mctt-own-chat] > iframe { display: block; flex: 1 1 auto; width: 100%; height: 100%; min-height: 0; border: 0; background: transparent; }
  #right-tabs [data-mctt-tab-chat] #chatframe {
    display: block; flex: 1 1 auto; width: 100% !important; min-height: 0;
    height: 100% !important; border: 0; background: transparent;
  }
  #right-tabs [data-mctt-tab-chat] #chatframe-container {
    display: flex; flex: 1 1 auto; min-height: 0;
  }
  ytd-watch-flexy[tyt-tab][hide-default-text-inline-expander] #bottom-row #description
    ytd-watch-info-text[data-mctt-pill]:not([data-mctt-pill-expandable]) { cursor: default; }
  #mctt-history-toast {
    position: fixed; z-index: 3000; inset-block-start: calc(var(--ytd-toolbar-height, 56px) + 14px); inset-inline-end: 16px;
    max-width: 300px; box-sizing: border-box; padding: 12px 16px; border: 1px solid rgba(255,255,255,.16); border-radius: 18px;
    background: rgba(18,19,22,.62); color: #f1f1f1; font: 500 13px/18px Roboto, Arial, sans-serif;
    -webkit-backdrop-filter: blur(16px) saturate(130%); backdrop-filter: blur(16px) saturate(130%);
    box-shadow: inset 0 1px 0 rgba(255,255,255,.06), 0 12px 36px rgba(0,0,0,.38);
    opacity: 0; transform: translate(28px, -6px) scale(.98); pointer-events: none;
    transition: opacity .38s cubic-bezier(.2,.8,.2,1), transform .38s cubic-bezier(.2,.8,.2,1);
  }
  #mctt-history-toast[data-visible] { opacity: 1; transform: none; }
  html:not([dark]):not(:has(ytd-app[dark])) #mctt-history-toast {
    background: rgba(250,250,250,.7); color: #0f0f0f; border-color: rgba(0,0,0,.14);
    box-shadow: inset 0 1px 0 rgba(255,255,255,.7), 0 12px 36px rgba(0,0,0,.18);
  }
  @media (prefers-reduced-motion: reduce) { #mctt-history-toast { transition: opacity .12s linear; transform: none; } }
  #right-tabs [data-mctt-chat-status] { display: block; padding: 18px; color: var(--mctt-muted); font-size: 1.4rem; line-height: 2rem; font-style: italic; }
  #right-tabs [data-mctt-chat-status="disabled"] { font-size: 1.4rem; line-height: 2rem; font-style: italic; }
  #right-tabs #mctt-chat-pane > :is(ytd-live-chat-frame, [data-mctt-own-chat])[data-mctt-tab-chat]:not([data-mctt-chat-ready]) {
    display: none !important;
  }
  #right-tabs #mctt-chat-pane [data-mctt-tab-chat] > :is(#close-button, #dismiss-button, #show-hide-button) {
    display: none !important;
  }
  ytd-watch-flexy[tyt-tab] ytd-watch-metadata #bottom-row:has(ytd-watch-info-text[data-mctt-pill]) {
    margin-block-start: max(14px, var(--ytd-margin-3x, 12px)) !important;
  }
  #bottom-row #description ytd-watch-info-text[data-mctt-pill]:is(:not([aria-expanded="true"]), [data-mctt-pill-probing]) :is(
    a[href^="/hashtag/"], a[href*="youtube.com/hashtag/"], [data-mctt-pill-hashtag]
  ) { display: none !important; }
  ytd-watch-flexy[data-mctt-live-watch][tyt-tab] ytd-watch-metadata #bottom-row
    :is(#description, #description-inner):has(ytd-watch-info-text[data-mctt-pill]) {
    flex: 1 1 100% !important; width: 100% !important; inline-size: 100% !important;
    min-inline-size: 0 !important; max-inline-size: 100% !important; box-sizing: border-box;
  }
  ytd-watch-flexy[data-mctt-live-watch][tyt-tab][hide-default-text-inline-expander] #bottom-row #description
    ytd-watch-info-text[data-mctt-pill] { border-radius: 18px !important; }
  ytd-watch-flexy[data-mctt-live-watch][tyt-tab][hide-default-text-inline-expander] #bottom-row #description
    ytd-watch-info-text[data-mctt-pill][aria-expanded="true"]:not([data-mctt-pill-probing]) { width: 100% !important; inline-size: 100% !important; }
  yt-animated-rolling-number[data-mctt-gap-before] { margin-inline-start: .3em; }
  yt-animated-rolling-number[data-mctt-gap-after] { margin-inline-end: .3em; }
  [data-mctt-chat-teaser] { display: none !important; }

  /* Keep the old description preview fade out of the metadata pill. */
  ytd-watch-flexy[tyt-tab][hide-default-text-inline-expander] #bottom-row #description.ytd-watch-metadata :is(#description-inner, #info-container, #info, ytd-watch-info-text)::before,
  ytd-watch-flexy[tyt-tab][hide-default-text-inline-expander] #bottom-row #description.ytd-watch-metadata :is(#description-inner, #info-container, #info, ytd-watch-info-text)::after,
  ytd-watch-flexy[tyt-tab][hide-default-text-inline-expander] #bottom-row #description.ytd-watch-metadata::before,
  ytd-watch-flexy[tyt-tab][hide-default-text-inline-expander] #bottom-row #description.ytd-watch-metadata::after {
    content: none !important;
  }
  ytd-watch-flexy[tyt-tab][hide-default-text-inline-expander] #bottom-row #description.ytd-watch-metadata :is(#description-inner, #info-container, #info) {
    background: transparent !important;
    mask-image: none !important;
    -webkit-mask-image: none !important;
    text-overflow: clip;
    white-space: normal;
  }
  ytd-watch-flexy[tyt-tab][hide-default-text-inline-expander] #bottom-row #description.ytd-watch-metadata :is(#ellipsis, #ellipsis-container) {
    display: none !important;
  }
  ytd-watch-flexy[tyt-tab][hide-default-text-inline-expander] #bottom-row #description ytd-watch-info-text:not([hidden]) {
    position: relative;
    z-index: 1;
    cursor: pointer;
    background-image: none !important;
  }
  ytd-watch-flexy[tyt-tab][hide-default-text-inline-expander] #bottom-row #description ytd-watch-info-text[data-mctt-pill][aria-expanded="true"] {
    padding: 9px 15px;
    border-radius: 18px;
  }
  ytd-watch-flexy[tyt-tab][hide-default-text-inline-expander] #bottom-row #description ytd-watch-info-text[data-mctt-pill]:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 2px;
  }
  @media (min-width: 1280px) {
    ytd-watch-flexy[tyt-tab][is-two-columns_]:not([theater]):not([fullscreen]) #secondary #right-tabs {
      margin-inline-end: calc(-1 * clamp(0px, var(--tyt-secondary-mr, 24px) - 8px, 16px));
    }
  }
  ytd-watch-flexy[tyt-tab] #right-tabs a.tab-btn:is([tyt-tab-content="#tab-info"], [tyt-tab-content="#tab-comments"], [tyt-tab-content="#tab-videos"]) > svg {
    flex: 0 0 auto;
    translate: 0 1px;
  }


  ytd-watch-flexy[tyt-tab][hide-default-text-inline-expander] ytd-watch-metadata :is(#bottom-row, #description.ytd-watch-metadata, #description-inner.ytd-watch-metadata):has(ytd-watch-info-text[data-mctt-pill]) {
    outline: none !important;
    box-shadow: none !important;
    border-color: transparent !important;
    animation: none !important;
  }
  ytd-watch-flexy[tyt-tab][hide-default-text-inline-expander] #description.ytd-watch-metadata:has(ytd-watch-info-text[data-mctt-pill]) :is(tp-yt-paper-ripple, paper-ripple, yt-interaction) {
    display: none !important;
  }
  ytd-watch-flexy[tyt-tab][hide-default-text-inline-expander] #description.ytd-watch-metadata ytd-watch-info-text[data-mctt-pill] {
    align-self: start;
    inline-size: fit-content !important;
    isolation: isolate;
  }
  ytd-watch-flexy[tyt-tab] #right-tabs a.tab-btn[tyt-tab-content]:is([tyt-tab-content="#tab-info"], [tyt-tab-content="#tab-comments"], [tyt-tab-content="#tab-videos"]):not(.tab-btn-hidden) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding-inline: 6px;
    font-weight: 400;
    --tabview-btn-txt-ml: 0px;
  }
  ytd-watch-flexy[tyt-tab] #right-tabs a.tab-btn[tyt-tab-content]:is([tyt-tab-content="#tab-info"], [tyt-tab-content="#tab-comments"], [tyt-tab-content="#tab-videos"]) > svg {
    flex: 0 0 auto;
    width: 15px;
  }
  ytd-watch-flexy[tyt-tab] #right-tabs a.tab-btn[tyt-tab-content]:is([tyt-tab-content="#tab-info"], [tyt-tab-content="#tab-comments"], [tyt-tab-content="#tab-videos"]) > svg + span {
    margin: 0;
    min-inline-size: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    font-weight: 400;
  }
  ytd-watch-flexy[tyt-tab] #right-tabs a.tab-btn[tyt-tab-content]:is([tyt-tab-content="#tab-info"], [tyt-tab-content="#tab-comments"], [tyt-tab-content="#tab-videos"]) > paper-ripple { position: absolute; inset: 0; }


  /* Move the clickable views/info pill down slightly and reserve matching
     space below the description so the offset is actually visible. */
  ytd-watch-flexy[tyt-tab][hide-default-text-inline-expander] #bottom-row #description {
    padding-block-end: 0.55mm;
  }
  ytd-watch-flexy[tyt-tab][hide-default-text-inline-expander] #bottom-row #description ytd-watch-info-text[data-mctt-pill] {
    margin-block-start: 0.55mm;
  }

  /* In detailed mode YouTube can render the playlist link inline in the date run. */
  #bottom-row #description ytd-watch-info-text[data-mctt-pill][aria-expanded="true"] :is(a[href], [role="link"]):not(#view-count *):not(tp-yt-paper-tooltip *) {
    padding-inline-start: 16px !important;
    box-decoration-break: slice;
  }

  /* Description cards: space the transcript action and let the podcast art fit. */
  #tab-info ytd-video-description-transcript-section-renderer :is(#button-container, #primary-button, #action-button, #transcript-button, ytd-button-renderer, yt-button-view-model):not(:has(ytd-button-renderer, yt-button-view-model)) {
    margin-block-start: 8px;
  }
  #tab-info :is(ytd-video-description-podcast-section-renderer, ytd-podcast-section-renderer) :is(a, button):has(:is(img, yt-image, yt-img-shadow)),
  #tab-info :is(a, button):is([href*="/podcasts"], [aria-label*="podcast" i]):has(:is(img, yt-image, yt-img-shadow)),
  #tab-info yt-video-attribute-view-model .yt-video-attribute-view-model--horizontal:has(:is(a[href*="/podcasts"], [aria-label*="podcast" i])) {
    box-sizing: border-box;
    min-block-size: 56px;
    block-size: auto;
    max-block-size: none;
    padding-block: 4px;
    align-items: center;
  }

  `
};

const mcttChoices = new Map([
  ['none', 'None'], ['description', 'Description'], ['videos', 'Videos'], ['comments', 'Comments']
]);
const mcttStorageKey = 'defaultTab';
const mcttTweaks = [
  ['glassEffect', 'data-mctt-glass', 'Glass Effect'],
  ['hideCreate', 'data-mctt-hide-create', "Hide 'Create' Button"],
  ['hidePlayerInfo', 'data-mctt-hide-player-info', "Hide 'I' Info Button in Video Player"],
  ['hidePlayerProducts', 'data-mctt-hide-player-products', 'Disable Product Advertisements in Video Player'],
  ['hideMembership', 'data-mctt-hide-membership', 'Remove Members Only Promotional Page Elements']
];
const mcttResources = [
  {
    title: 'Return YouTube Dislikes',
    links: [
      ['Chrome', 'https://chromewebstore.google.com/detail/return-youtube-dislike/gebbhagfogifgggkldgodflihgfeippi'],
      ['Firefox', 'https://addons.mozilla.org/en-US/firefox/addon/return-youtube-dislikes/']
    ]
  },
  {
    title: 'Block Ads',
    links: [
      ['Chrome', 'https://chromewebstore.google.com/detail/adguard-adblocker/bgnkhhnnamicmpeenaelnjfhikgbkllg'],
      ['Firefox', 'https://addons.mozilla.org/en-US/firefox/addon/ublock-origin/']
    ]
  }
];
const mcttRepositoryUrl = 'https://github.com/xXSalamanderXx/Salamander-Userscripts';
const mcttPublish = () => {
  const value = GM_getValue(mcttStorageKey, 'description');
  document.documentElement.setAttribute('data-mctt-default', mcttChoices.has(value) ? value : 'description');
  for (const [key, attr] of mcttTweaks) {
    document.documentElement.toggleAttribute(attr, GM_getValue(key, false) === true);
  }
};
let mcttDialog;
GM_registerMenuCommand('Modern Clean Tabbed Tube: Settings', () => {
  if (mcttDialog?.open) return;
  const host = document.createElement('div');
  host.className = 'mctt-settings-host';
  const syncDialogTheme = () => {
    host.dataset.theme = document.documentElement.hasAttribute('dark') ||
      document.querySelector('ytd-app[dark]') ? 'dark' : 'light';
  };
  syncDialogTheme();
  const dialogThemeObserver = new MutationObserver(syncDialogTheme);
  dialogThemeObserver.observe(document.documentElement, {
    attributes: true, subtree: true, attributeFilter: ['dark']
  });
  const shadow = host.attachShadow({mode:'closed'});
  shadow.innerHTML = `
    <style>
      :host { color-scheme: light; --surface:#fafafa; --text:#0f0f0f; --muted:#555; --control:#eee; --edge:#ddd; }
      :host([data-theme="dark"]) { color-scheme:dark; --surface:#212121; --text:#f5f5f5; --muted:#b8b8b8; --control:#343434; --edge:#484848; }
      dialog { width:min(620px,calc(100vw - 24px)); box-sizing:border-box; padding:18px; max-height:calc(100dvh - 24px); overflow:auto; border-radius:24px; border:1px solid var(--edge); background:var(--surface); color:var(--text); box-shadow:0 20px 65px #0005; font:14px/1.5 Roboto,Arial,sans-serif; }
      dialog::backdrop { background:#0009; }
      h2 { margin:0; font-size:21px; line-height:1.25; display:flex; align-items:center; flex-wrap:wrap; gap:8px; }
      .version { font-size:11px; font-weight:600; line-height:1; color:var(--muted); padding:3px 7px; border-radius:999px; border:1px solid var(--edge); font-variant-numeric:tabular-nums; }
      p { color:var(--muted); margin:6px 0 18px; }
      label { display:block; font-weight:600; margin-bottom:6px; }
      select,button { font:inherit; color:inherit; border:1px solid var(--edge); background:var(--control); border-radius:999px; padding:7px 12px; }
      select { appearance:none; -webkit-appearance:none; width:100%; padding-inline-end:34px; background-image:url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23606060' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E"); background-repeat:no-repeat; background-position:right 18px center; }
      select::-ms-expand { display:none; }
      fieldset { margin:0 0 12px; padding:5px 12px; min-inline-size:0; border:1px solid var(--edge); border-radius:16px; }
      legend { padding-inline:5px; font-weight:700; }
      .tweak { display:flex; align-items:center; justify-content:space-between; gap:12px; min-height:34px; margin:0; cursor:pointer; }
      .tweak + .tweak { border-top:1px solid var(--edge); }
      .tweak input { appearance:none; position:relative; flex:0 0 40px; width:40px; height:24px; margin:0; border:1px solid var(--muted); border-radius:999px; background:var(--control); cursor:pointer; }
      .tweak input::before { content:''; position:absolute; inset-block-start:3px; inset-inline-start:3px; width:16px; height:16px; border-radius:50%; background:var(--muted); }
      .tweak input:checked { background:#065fd4; border-color:#065fd4; }
      .tweak input:checked::before { inset-inline-start:19px; background:white; }
      .resource { margin:0 0 12px; padding:9px 12px; border:1px solid var(--edge); border-radius:16px; background:color-mix(in srgb, var(--control) 55%, transparent); }
      .resource-title { font-weight:700; margin-bottom:5px; }
      .resource-links { display:flex; flex-wrap:wrap; gap:8px; }
      .resource-link { display:inline-flex; align-items:center; padding:5px 10px; border:1px solid var(--edge); border-radius:999px; background:var(--control); color:inherit; font-weight:600; text-decoration:none; }
      .resource-link:hover { border-color:#3ea6ff; background:color-mix(in srgb, #3ea6ff 12%, var(--control)); }
      .footer { margin:14px 0 0; padding-top:10px; border-top:1px solid var(--edge); color:var(--muted); font-size:11px; line-height:1.35; text-align:center; }
      .footer a { color:inherit; font-weight:600; text-decoration:underline; text-underline-offset:2px; }
      .footer a:hover { color:#3ea6ff; }
      @media (forced-colors:active) { .tweak input { appearance:auto; } .tweak input::before { content:none; } }
      .support { margin: 18px 0 16px; padding: 14px; border: 1px solid var(--edge); border-radius: 16px; background: color-mix(in srgb, var(--control) 55%, transparent); }
      .support-title { display:flex; align-items:center; gap:8px; font-weight:700; margin-bottom:10px; }
      .heart { width:16px; height:16px; fill:#ff4d6d; flex:0 0 auto; }
      .support-links { display:flex; flex-direction:column; gap:8px; }
      .support-link { display:flex; align-items:center; gap:9px; color:inherit; text-decoration:none; font-weight:600; padding:9px 12px; border:1px solid var(--edge); border-radius:999px; background:var(--control); transition: background-color .15s ease, border-color .15s ease; }
      .support-link:hover { border-color: #3ea6ff; background: color-mix(in srgb, #3ea6ff 12%, var(--control)); }
      .support-link svg { width:17px; height:17px; flex:0 0 auto; }
      .bmc { fill:#ffdd00; }
      .github { fill:currentColor; }
      footer { display:flex; justify-content:flex-end; gap:8px; }
      button { cursor:pointer; }
      button[type="submit"] { background:var(--text); color:var(--surface); font-weight:700; }
      :focus-visible { outline:2px solid #3ea6ff; outline-offset:2px; }
    </style>
    <dialog aria-labelledby="mctt-title">
      <form>
        <h2 id="mctt-title">Modern Clean Tabbed Tube <span class="version">v${typeof GM_info !== 'undefined' && GM_info?.script?.version || '3.2.10'}</span></h2>
        <p>By xXSalamanderXx</p>
        <label for="mctt-choice">Default tab on new videos</label>
        <select id="mctt-choice" aria-describedby="mctt-help"></select>
        <p id="mctt-help">Choose 'None' to start with all tabs closed. Changes take effect on next page load.</p>
        <fieldset id="mctt-tweaks">
          <legend>Other Page Tweaks</legend>
          ${mcttTweaks.map(([key, , label]) => `<label class="tweak"><span>${label}</span><input type="checkbox" role="switch" name="${key}"></label>`).join('')}
        </fieldset>
        ${mcttResources.map(resource => `
          <section class="resource">
            <div class="resource-title">${resource.title}</div>
            <div class="resource-links">
              ${resource.links.map(([label, href]) => `<a class="resource-link" href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`).join('')}
            </div>
          </section>
        `).join('')}
        <section class="support">
          <div class="support-title">
            <svg class="heart" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.7-9.7-9A5.6 5.6 0 0 1 12 5.6 5.6 5.6 0 0 1 21.7 12c-2.2 4.3-9.7 9-9.7 9z"/></svg>
            <span>Support Continued Development</span>
          </div>
          <div class="support-links">
            <a class="support-link" href="https://buymeacoffee.com/SinZZzz" target="_blank" rel="noopener noreferrer">
              <svg class="bmc" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h13v2.2c1.7.3 3 1.7 3 3.4 0 2-1.6 3.6-3.6 3.6h-.5A5.5 5.5 0 0 1 10.5 20H7a3 3 0 0 1-3-3V7zm13 4.3v3.8h.4c1.1 0 2-.9 2-1.9s-.9-1.9-2-1.9h-.4zM6 9v8a1 1 0 0 0 1 1h3.5c1.7 0 3.1-1.2 3.4-2.8.1-.4.1-.8.1-1.2V9H6z"/></svg>
              <span>Support xXSalamanderXx</span>
            </a>
            <a class="support-link" href="https://github.com/xXSalamanderXx/Salamander-Userscripts" target="_blank" rel="noopener noreferrer">
              <svg class="github" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.5 7.5 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A7.995 7.995 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>
              <span>Checkout My Whole Userscript Collection</span>
            </a>
          </div>
        </section>
        <p class="footer">This is an Open Source project. Inspect the code here: <a href="${mcttRepositoryUrl}" target="_blank" rel="noopener noreferrer">GitHub</a>.</p>
        <footer><button type="button">Cancel</button><button type="submit">Save</button></footer>
      </form>
    </dialog>`;
  const select = shadow.querySelector('select');
  for (const [value, label] of mcttChoices) select.add(new Option(label, value));
  const stored = GM_getValue(mcttStorageKey, 'description');
  select.value = mcttChoices.has(stored) ? stored : 'description';
  const switches = [...shadow.querySelectorAll('#mctt-tweaks input')];
  for (const input of switches) input.checked = GM_getValue(input.name, false) === true;
  const dialog = mcttDialog = shadow.querySelector('dialog');
  dialog.addEventListener('close', () => { dialogThemeObserver.disconnect(); host.remove(); mcttDialog = null; }, {once:true});
  shadow.querySelector('button[type="button"]').addEventListener('click', () => dialog.close());
  shadow.querySelector('form').addEventListener('submit', event => {
    event.preventDefault();
    GM_setValue(mcttStorageKey, select.value);
    for (const input of switches) GM_setValue(input.name, input.checked);
    mcttPublish();
    dialog.close();
  });
  (document.body || document.documentElement).append(host);
  dialog.showModal();
});

(async () => {
  const communicationKey = `ck-${Date.now()}-${Math.floor(Math.random() * 314159265359 + 314159265359).toString(36)}`;

  /** @type {globalThis.PromiseConstructor} */
  const Promise = (async () => { })().constructor; // YouTube hacks Promise in WaterFox Classic and "Promise.resolve(0)" nevers resolve.

  if (!document.documentElement) {
    await Promise.resolve(0);
    while (!document.documentElement) {
      await new Promise(resolve => nextBrowserTick(resolve)).then().catch(console.warn);
    }
  }
  mcttPublish();
  const fitSelector = '#material-tabs a.tab-btn:is([tyt-tab-content="#tab-info"], [tyt-tab-content="#tab-comments"], [tyt-tab-content="#tab-videos"])';
  const fitting = new Map();
  const fitLabel = button => {
    const label = button.querySelector('svg + span');
    if (!label || !button.clientWidth) return;
    for (let size = 13; size >= 9; size -= .5) {
      label.style.fontSize = size + 'px';
      if (label.scrollWidth <= label.clientWidth + 1) break;
    }
  };
  const fitResize = new ResizeObserver(entries => entries.forEach(entry => fitLabel(entry.target)));
  let fitFrame = 0;
  const queueFit = () => {
    if (fitFrame) return;
    fitFrame = requestAnimationFrame(() => {
      fitFrame = 0;
      for (const [button, observer] of fitting) {
        if (button.isConnected) continue;
        observer.disconnect();
        fitResize.unobserve(button);
        fitting.delete(button);
      }
      for (const button of document.querySelectorAll(fitSelector)) {
        if (!fitting.has(button)) {
          const observer = new MutationObserver(() => fitLabel(button));
          observer.observe(button, {childList:true, characterData:true, subtree:true});
          fitting.set(button, observer);
          fitResize.observe(button);
        }
        fitLabel(button);
      }
    });
  };
  new MutationObserver(records => {
    if (records.some(record => [...record.addedNodes, ...record.removedNodes].some(node =>
      node.nodeType === 1 && (node.matches(fitSelector + ', #right-tabs, #material-tabs') || node.querySelector('#material-tabs'))))) queueFit();
  }).observe(document.documentElement, {childList:true, subtree:true});
  document.fonts?.ready.then(queueFit);
  queueFit();
  const sourceURL = 'debug://tabview-youtube/tabview.execution.js'
  const textContent = `(${executionScript})("${communicationKey}");${"\n\n"}//# sourceURL=${sourceURL}${'\n'}`

  // const isMyScriptInChromeRuntime = () => typeof GM === 'undefined' && typeof ((((window || 0).chrome || 0).runtime || 0).getURL) === 'function';
  // const isGMAvailable = () => typeof GM !== 'undefined' && !isMyScriptInChromeRuntime();

  // if(isMyScriptInChromeRuntime()){
  //   let button = document.createElement('button');
  //   button.setAttribute('onclick', textContent);
  //   button.click();
  //   button = null;
  // }else{
  //   GM_addElement('script', {
  //     textContent: textContent
  //   });
  // }

  // let button = document.createElement('button');
  // button.setAttribute('onclick', createHTML(textContent)); // max size 10 million bytes
  // button.click();
  // button = null;

  GM_addElement(document.head || document.documentElement, "script", { textContent: textContent });

  let style = document.createElement('style');
  const sourceURLMainCSS = 'debug://tabview-youtube/tabview.main.css';
  style.textContent = `${styles['main'].trim()}${'\n\n'}/*# sourceURL=${sourceURLMainCSS} */${'\n'}`;
  document.documentElement.appendChild(style);


})();


// Content-sized metadata: exclude empty native placeholders from flex spacing.
(() => {
  const selector = '#bottom-row #description ytd-watch-info-text[data-mctt-pill]';
  const style = document.createElement('style');
  style.id = 'mctt-responsive-pill-spacing';
  style.textContent = "/* One content-sized layout, one gap, and equal outer padding. */\nytd-watch-flexy[tyt-tab] #bottom-row #description ytd-watch-info-text[data-mctt-pill], ytd-watch-flexy[tyt-tab] #bottom-row #description ytd-watch-info-text[data-mctt-pill][aria-expanded=\"true\"] {\n display: inline-flex !important;\n flex-direction: row !important;\n flex-wrap: wrap !important;\n align-items: center !important;\n justify-content: flex-start !important;\n gap: 8px 20px !important;\n box-sizing: border-box !important;\n width: max-content !important;\n inline-size: max-content !important;\n min-width: 0 !important;\n min-inline-size: 0 !important;\n max-width: 100% !important;\n max-inline-size: 100% !important;\n padding: 12px 24px !important;\n text-align: start !important;\n text-indent: 0 !important;\n}\n/* Align the pill's direct content groups without altering the animated\n   rolling-number renderer's internal layout. */\nytd-watch-flexy[tyt-tab] #bottom-row #description ytd-watch-info-text[data-mctt-pill]\n :is(#view-count, #date-text, #info-container, #info) {\n align-self: center !important;\n}\n/* Flatten only structural wrappers so their padding and widths cannot add\n   an invisible leading column or duplicate the spacing between items. */\nytd-watch-flexy[tyt-tab] #bottom-row #description ytd-watch-info-text[data-mctt-pill] :is(#info-container, #info):not([hidden]) {\n display: contents !important;\n margin: 0 !important;\n padding: 0 !important;\n text-indent: 0 !important;\n}\nytd-watch-flexy[tyt-tab] #bottom-row #description ytd-watch-info-text[data-mctt-pill] :is(#info-container, #info) > :not([hidden]):not(style):not(tp-yt-paper-tooltip),\nytd-watch-flexy[tyt-tab] #bottom-row #description ytd-watch-info-text[data-mctt-pill] #view-count {\n flex: 0 1 auto !important;\n width: auto !important;\n inline-size: auto !important;\n min-width: 0 !important;\n min-inline-size: 0 !important;\n max-inline-size: 100% !important;\n margin: 0 !important;\n padding: 0 !important;\n text-align: start !important;\n text-indent: 0 !important;\n height: auto !important;\n white-space: normal !important;\n overflow-wrap: anywhere !important;\n}\nytd-watch-flexy[tyt-tab] #bottom-row #description ytd-watch-info-text[data-mctt-pill] [hidden] { display: none !important; }\n@media (max-width: 600px) {\n ytd-watch-flexy[tyt-tab] #bottom-row #description ytd-watch-info-text[data-mctt-pill], ytd-watch-flexy[tyt-tab] #bottom-row #description ytd-watch-info-text[data-mctt-pill][aria-expanded=\"true\"] { padding: 10px 18px !important; column-gap: 16px !important; }\n}\n\n/* Empty native placeholders must not become gap-consuming flex items. */\nytd-watch-flexy[tyt-tab] #bottom-row #description ytd-watch-info-text[data-mctt-pill] [data-mctt-empty-placeholder] { display: none !important; }\n";
  (document.head || document.documentElement).appendChild(style);

  let frame = 0;
  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  function update() {
    frame = 0;
    for (const pill of document.querySelectorAll(selector)) {
      // Preserve one visible space even where number/label use separate flex children.
      const walker = document.createTreeWalker(pill, NodeFilter.SHOW_TEXT);
      let node;
      let previous = '';
      while ((node = walker.nextNode())) {
        if (node.parentElement.closest('tp-yt-paper-tooltip, style, script')) continue;
        let value = node.nodeValue;
        value = value.replace(/([0-9kmb])\s*views\b/gi, '$1\u00a0views');
        if (/^[\s\u00a0]*views\b/i.test(value) && /[0-9kmb]$/i.test(previous.trim())) {
          value = value.replace(/^[\s\u00a0]*views\b/i, '\u00a0views');
        }
        if (value !== node.nodeValue) node.nodeValue = value;
        if (value.trim()) previous = value;
      }
      const candidates = new Set(pill.children);
      for (const wrapper of pill.querySelectorAll('#info-container, #info')) {
        for (const child of wrapper.children) candidates.add(child);
      }
      for (const element of candidates) {
        if (element.matches('#info-container, #info, style, script, tp-yt-paper-tooltip') ||
            element.closest('tp-yt-paper-tooltip')) continue;
        const text = (element.textContent || '').replace(/[\s\u200B-\u200D\uFEFF]/g, '');
        const visual = element.matches('img, svg, canvas, video') ||
          element.querySelector('img, svg, canvas, video');
        const empty = !text && !visual;
        if (element.hasAttribute('data-mctt-empty-placeholder') !== empty) {
          element.toggleAttribute('data-mctt-empty-placeholder', empty);
        }
      }
    }
  }
  // Includes late pill initialization, replacement children and removed markers.
  new MutationObserver(schedule).observe(document.documentElement, {
    subtree: true, childList: true, characterData: true,
    attributes: true,
    attributeFilter: ['data-mctt-pill', 'data-mctt-empty-placeholder',
      'hidden', 'detailed', 'aria-expanded']
  });
  document.addEventListener('yt-navigate-finish', schedule);
  document.addEventListener('yt-page-data-updated', schedule);
  window.addEventListener('pageshow', schedule);
  schedule();
})();

// Display YouTube's empty-description notice in the Info panel only.
(() => {
  const style = document.createElement('style');
  style.textContent = `
    ytd-watch-flexy[tyt-tab] #bottom-row #description-placeholder[data-mctt-relocated] {
      display: none !important;
    }
    html[dark][dark] #tab-info > [data-mctt-description-placeholder],
    html:has(ytd-app[dark]) #tab-info > [data-mctt-description-placeholder] {
      color: #fff !important;
    }
    #tab-info > [data-mctt-description-placeholder] {
      display: block;
      margin: 12px 0;
      color: #000 !important;
      font-family: inherit;
      font-size: 14px !important;
      font-style: italic;
      line-height: 1.5;
      white-space: normal;
    }
  `;
  (document.head || document.documentElement).appendChild(style);
  let frame = 0;
  function sync() {
    frame = 0;
    const flexy = [...document.querySelectorAll('ytd-watch-flexy[tyt-tab]')]
      .find(el => !el.closest('[hidden]'));
    const panel = flexy?.querySelector('#tab-info');
    const source = flexy?.querySelector('#bottom-row #description-placeholder');
    const text = source?.textContent.trim() || '';
    const show = Boolean(panel && source && text && !source.closest('[hidden]'));
    for (const old of document.querySelectorAll('[data-mctt-description-placeholder]')) {
      if (!show || old.parentElement !== panel) old.remove();
    }
    for (const old of document.querySelectorAll('#description-placeholder[data-mctt-relocated]')) {
      if (!show || old !== source) old.removeAttribute('data-mctt-relocated');
    }
    if (!show) return;
    let notice = panel.querySelector(':scope > [data-mctt-description-placeholder]');
    if (!notice) {
      notice = document.createElement('div');
      notice.setAttribute('data-mctt-description-placeholder', '');
      panel.prepend(notice);
    }
    if (notice.textContent !== text) notice.textContent = text;
    const description = panel.querySelector(
      '#description-inline-expander, ytd-text-inline-expander, #attributed-description'
    );
    const size = description ? getComputedStyle(description).fontSize : '14px';
    if (notice.style.fontSize !== size) notice.style.setProperty('font-size', size, 'important');
    if (!source.hasAttribute('data-mctt-relocated')) {
      source.setAttribute('data-mctt-relocated', '');
    }
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(sync);
  }
  new MutationObserver(schedule).observe(document.documentElement, {
    subtree: true, childList: true, characterData: true,
    attributes: true, attributeFilter: ['hidden', 'tyt-tab', 'video-id']
  });
  document.addEventListener('yt-navigate-finish', schedule);
  schedule();
})();

// Stronger than native ID-based display rules: no empty flex slots.
(() => {
  const style = document.createElement('style');
  style.textContent = `
    ytd-watch-flexy[tyt-tab] #bottom-row #description
    ytd-watch-info-text[data-mctt-pill]
    :is(#view-count, #date-text, [data-mctt-empty-placeholder])[data-mctt-empty-placeholder] {
      display: none !important;
      margin: 0 !important;
      padding: 0 !important;
    }
  `;
  (document.head || document.documentElement).appendChild(style);
})();

// Theme coverage and offscreen comments preloading; no panel opacity overrides.
(() => {
 const style = document.createElement("style");
 style.textContent = "\n/* Theme script-owned surfaces; retain YouTube's native link/button semantics. */\nytd-watch-flexy[tyt-tab] #right-tabs,\nytd-watch-flexy[tyt-tab] #right-tabs .tab-content,\nytd-watch-flexy[tyt-tab] #right-tabs .tab-content-cld {\n color: var(--mctt-text);\n --tyt-tab-text-primary: var(--mctt-text);\n --tyt-tab-text-secondary: var(--mctt-muted);\n}\nytd-watch-flexy[tyt-tab] #right-tabs a.tab-btn[tyt-tab-content]:not(.active):not(:active) {\n color: var(--mctt-text) !important;\n}\nytd-watch-flexy[tyt-tab] #right-tabs a.tab-btn[tyt-tab-content] > svg {\n color: inherit;\n}\nytd-watch-flexy[tyt-tab] #bottom-row #description ytd-watch-info-text[data-mctt-pill] {\n color: var(--mctt-text) !important;\n background-color: var(--mctt-pill) !important;\n border-color: var(--mctt-edge) !important;\n}\nytd-watch-flexy[tyt-tab] #bottom-row #description ytd-watch-info-text[data-mctt-pill]\n :is(#info, #view-count, #date-text, yt-animated-rolling-number) {\n color: inherit;\n}\nytd-watch-flexy[tyt-tab] #tab-info > [data-mctt-description-placeholder] {\n color: var(--mctt-text) !important;\n}\nytd-watch-flexy[tyt-tab] #right-tabs .font-size-btn {\n color: var(--mctt-text);\n background-color: var(--mctt-pill);\n border-color: var(--mctt-edge);\n}\nytd-watch-flexy[tyt-tab] #right-tabs .font-size-btn:hover {\n color: var(--mctt-selected-text);\n background-color: var(--mctt-selected);\n}\n/* Keep preloading comments laid out but physically outside the viewport.\n   Unlike opacity overrides, these rules stop matching as soon as it is shown. */\nytd-watch-flexy[tyt-tab]:not([keep-comments-scroller])\n #right-tabs #tab-comments.tab-content-hidden {\n left: -10000px !important;\n top: 0 !important;\n visibility: hidden !important;\n clip-path: inset(100%) !important;\n pointer-events: none !important;\n}\n";
 (document.head || document.documentElement).appendChild(style);
})();

// Keep the normal-layout video backdrop below the sibling sidebar.
(() => {
 const style = document.createElement("style");
 style.id = "mctt-watch-column-stacking";
 style.textContent = "\n/* Separate sibling paint layers in the normal two-column watch layout.\n   Player descendants (including the ambient backdrop) stay below the sidebar.\n   Do not clip #primary: its player controls and menus must remain functional. */\nytd-watch-flexy[tyt-tab][is-two-columns_]:not([theater]):not([fullscreen])\n #columns > #primary {\n position: relative;\n isolation: isolate;\n z-index: 0;\n}\nytd-watch-flexy[tyt-tab][is-two-columns_]:not([theater]):not([fullscreen])\n #columns > #secondary {\n position: relative;\n isolation: isolate;\n z-index: 1;\n}\n";
 (document.head || document.documentElement).appendChild(style);
})();


// Opt-in page tweaks. Root flags keep these rules active across YouTube navigation.
(() => {
  const style = document.createElement('style');
  style.id = 'mctt-page-tweaks';
  style.textContent = `
    html[data-mctt-hide-create] ytd-masthead :is(#create-button, #create-icon),
    html[data-mctt-hide-create] ytd-masthead #end :is(button, [role="button"])[aria-label="Create" i],
    html[data-mctt-hide-create] ytd-masthead #end a[aria-label="Create" i],
    html[data-mctt-hide-player-info] .html5-video-player :is(.ytp-cards-button, button:has(.ytp-cards-button-icon), [role="button"]:has(.ytp-cards-button-icon), .ytp-cards-button-icon) {
      display: none !important;
    }

    /* Hide shoppable player surfaces; leave regular info cards and playback ads alone. */
    html[data-mctt-hide-player-products] .html5-video-player :is(
      .ytp-product-overlay, .ytp-shopping-overlay, .ytp-shopping-button,
      .ytp-product-button, .ytp-product-card, .ytp-product-shelf, .ytp-merch-button, .ytp-merch-shelf,
      .ytp-featured-products, .ytp-shoppable-ad-overlay,
      [class*="ytp-shopping-"], [class*="ytp-product-"], [class*="ytp-shoppable-"],
      a[href*="/shopping/"], a[href*="/shopping?"], a[href*="shopping.youtube.com/"],
      :is(button, [role="button"], .ytp-cards-teaser, .ytp-suggested-action):is(
        [aria-label^="Shop product" i], [aria-label^="View product" i],
        [aria-label^="Featured product" i], [aria-label^="Shop this video" i]
      ),
      :is(.ytp-cards-teaser, .ytp-suggested-action):has(:is(a, button, [role="button"]):is(
        [href*="/shopping/"], [href*="shopping.youtube.com/"],
        [aria-label^="View product" i], [aria-label^="Shop product" i], [aria-label^="Shop this video" i]
      ))
    ) { display: none !important; }

    html[data-mctt-hide-membership] :is(
      ytd-video-owner-renderer > #sponsor-button,
      ytd-video-owner-renderer #sponsor-button,
      #sponsor-button:has(a[href*="/join"]),
      ytd-channel-header-renderer :is(a[href*="/join"], [href*="/join"]),
      yt-flexible-actions-view-model :is(a[href*="/join"], [href*="/join"]),
      ytd-rich-item-renderer:has(.yt-badge-shape--membership),
      ytd-rich-grid-renderer ytd-rich-item-renderer:has([aria-label*="Members only" i]),
      ytd-item-section-renderer ytd-video-renderer:has(.yt-badge-shape--membership),
      ytd-video-renderer:has(.yt-badge-shape--membership),
      ytd-grid-video-renderer:has(.yt-badge-shape--membership)
    ) {
      display: none !important;
    }

    html[data-mctt-glass] ytd-watch-flexy[tyt-tab] {
      --mctt-glass-tint: rgba(28, 30, 33, .38);
      --mctt-glass-shine: rgba(255, 255, 255, .06);
      --mctt-glass-rim: rgba(180, 188, 200, .20);
      --mctt-glass-hover-rim: rgba(210, 220, 235, .38);
      --mctt-glass-hover-glow: rgba(160, 180, 210, .22);
    }
    html[data-mctt-glass]:is([dark], :has(ytd-app[dark])) ytd-watch-flexy[tyt-tab] {
      --mctt-glass-tint: rgba(18, 19, 22, .38);
      --mctt-glass-shine: rgba(255, 255, 255, .05);
      --mctt-glass-rim: rgba(255, 255, 255, .16);
      --mctt-glass-hover-rim: rgba(255, 255, 255, .32);
      --mctt-glass-hover-glow: rgba(255, 255, 255, .18);
    }
    html[data-mctt-glass] ytd-watch-flexy[tyt-tab] #right-tabs #material-tabs,
    html[data-mctt-glass] ytd-watch-flexy[tyt-tab] #right-tabs .tab-content:not(.tab-content-hidden),
    html[data-mctt-glass] ytd-watch-flexy[tyt-tab] #bottom-row #description ytd-watch-info-text[data-mctt-pill] {
      background-color: var(--mctt-glass-tint) !important;
      background-image: linear-gradient(145deg, var(--mctt-glass-shine), transparent 72%) !important;
      border-color: var(--mctt-glass-rim) !important;
      box-shadow: inset 0 1px 0 var(--mctt-glass-shine) !important;
      -webkit-backdrop-filter: blur(16px) saturate(130%);
      backdrop-filter: blur(16px) saturate(130%);
    }
    html[data-mctt-glass] ytd-watch-flexy[tyt-tab] #right-tabs #material-tabs a.tab-btn[tyt-tab-content]:not(.active) {
      background: color-mix(in srgb, var(--mctt-pill) 34%, transparent);
      border-color: var(--mctt-glass-rim);
      box-shadow: inset 0 1px 0 var(--mctt-glass-shine);
      transition: border-color .16s ease, box-shadow .16s ease, background-color .16s ease;
    }
    html[data-mctt-glass] ytd-watch-flexy[tyt-tab] #right-tabs #material-tabs a.tab-btn[tyt-tab-content]:not(.active):hover {
      border-color: var(--mctt-glass-hover-rim);
      box-shadow: inset 0 1px 0 var(--mctt-glass-shine), 0 0 0 1px var(--mctt-glass-hover-glow);
    }
    html[data-mctt-glass] ytd-watch-flexy[tyt-tab] #right-tabs #material-tabs a.tab-btn[tyt-tab-content]:not(.active):focus-visible {
      border-color: var(--mctt-glass-hover-rim);
      box-shadow: inset 0 1px 0 var(--mctt-glass-shine), 0 0 0 2px var(--mctt-glass-hover-glow);
    }
    html[data-mctt-glass] ytd-watch-flexy[tyt-tab] #right-tabs #material-tabs a.tab-btn[tyt-tab-content].active {
      border-color: var(--mctt-glass-hover-rim);
      box-shadow: inset 0 1px 0 var(--mctt-glass-shine), 0 0 0 1px var(--mctt-glass-hover-glow);
    }

    html[data-mctt-glass] .mctt-settings-host dialog {
      background-color: rgba(18, 19, 22, .38);
      background-image: linear-gradient(145deg, rgba(255, 255, 255, .05), transparent 72%);
      border-color: rgba(255, 255, 255, .16);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, .05), 0 20px 65px rgba(0, 0, 0, .38);
      -webkit-backdrop-filter: blur(16px) saturate(130%);
      backdrop-filter: blur(16px) saturate(130%);
      color: #f1f1f1;
      color-scheme: dark;
      --surface: transparent;
      --text: #f1f1f1;
      --muted: #b6b6b6;
      --control: rgba(255, 255, 255, .10);
      --edge: rgba(255, 255, 255, .18);
    }
    html[data-mctt-glass] .mctt-settings-host dialog::backdrop { background: rgba(0, 0, 0, .48); }
    html[data-mctt-glass] .mctt-settings-host fieldset,
    html[data-mctt-glass] .mctt-settings-host .support,
    html[data-mctt-glass] .mctt-settings-host .resource {
      background-color: rgba(255, 255, 255, .06);
      border-color: rgba(255, 255, 255, .16);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, .05);
      -webkit-backdrop-filter: blur(12px) saturate(130%);
      backdrop-filter: blur(12px) saturate(130%);
    }
    html[data-mctt-glass] .mctt-settings-host select {
      background-color: rgba(255, 255, 255, .10);
      border-color: rgba(255, 255, 255, .18);
      color: #f1f1f1;
      background-image:url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23b6b6b6' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
    }
    html[data-mctt-glass] .mctt-settings-host button,
    html[data-mctt-glass] .mctt-settings-host .support-link,
    html[data-mctt-glass] .mctt-settings-host .resource-link,
    html[data-mctt-glass] .mctt-settings-host .tweak input {
      background-color: rgba(255, 255, 255, .10);
      border-color: rgba(255, 255, 255, .18);
      color: #f1f1f1;
    }
    html[data-mctt-glass] .mctt-settings-host .tweak input:checked {
      background-color: #065fd4;
      border-color: #065fd4;
    }
    html[data-mctt-glass] .mctt-settings-host :is(.support-link, .resource-link):hover {
      border-color: rgba(255, 255, 255, .34);
      box-shadow: 0 0 0 1px rgba(255, 255, 255, .14);
      background-color: rgba(255, 255, 255, .12);
    }
    html[data-mctt-glass] .mctt-settings-host button[type="submit"] {
      background-color: rgba(255, 255, 255, .82);
      border-color: rgba(255, 255, 255, .82);
      color: #101114;
    }
  `;
  (document.head || document.documentElement).appendChild(style);
})();

// Membership CTAs can be rendered as text-only "Sign Up" buttons. Use a DOM
// observer because CSS cannot reliably match rendered button text.
(() => {
  const membershipLabels = new Set(['join', 'sign up', 'subscribe+']);
  const isMembershipButton = (element) => {
    if (!element || element.closest('ytd-subscribe-button-renderer')) return false;
    const label = (element.getAttribute('aria-label') || element.getAttribute('title') ||
      element.textContent || '').trim().replace(/\s+/g, ' ').toLowerCase();
    return membershipLabels.has(label) || (/^try (it |\d+ \w+ )?free$/.test(label) && Boolean(element.closest('ytd-watch-metadata, #owner')));
  };
  // Hide the whole button wrapper, not just the inner touch-feedback layer.
  const outerButton = element => {
    let outer = element;
    for (let node = element.parentElement; node && !node.matches('#owner, ytd-watch-metadata, #top-row'); node = node.parentElement) {
      if (node.matches('yt-button-view-model, ytd-button-renderer, button-view-model')) outer = node;
    }
    return outer;
  };
  const unhide = target => {
    target.removeAttribute('data-mctt-membership-hidden');
    target.style.removeProperty('display');
  };
  const hideMembershipButtons = () => {
    frame = 0;
    if (!document.documentElement.hasAttribute('data-mctt-hide-membership')) {
      // Setting turned off: give back anything hidden earlier.
      if (anyHidden) document.querySelectorAll('[data-mctt-membership-hidden]').forEach(unhide);
      anyHidden = false;
      return;
    }
    const hidden = document.querySelectorAll('[data-mctt-membership-hidden]');
    const targets = new Set();
    for (const element of document.querySelectorAll(
      'ytd-button-renderer, yt-button-view-model, button, [role="button"]'
    )) {
      if (isMembershipButton(element)) targets.add(outerButton(element));
    }
    // YouTube recycles elements; unhide ones that are no longer membership buttons.
    for (const target of hidden) if (!targets.has(target)) unhide(target);
    for (const target of targets) {
      if (target.hasAttribute('data-mctt-membership-hidden')) continue;
      target.setAttribute('data-mctt-membership-hidden', '');
      target.style.setProperty('display', 'none', 'important');
      anyHidden = true;
    }
  };
  let frame = 0;
  let anyHidden = false;
  const schedule = () => { if (!frame) frame = requestAnimationFrame(hideMembershipButtons); };
  const observer = new MutationObserver(schedule);
  const start = () => {
    hideMembershipButtons();
    observer.observe(document.documentElement, { childList: true, subtree: true,
      attributes: true, attributeFilter: ['data-mctt-hide-membership'] });
  };
  if (document.documentElement) start();
  else document.addEventListener('DOMContentLoaded', start, { once: true });
})();


// v3.2.8: cinema-mode column alignment and smooth column travel.
(() => {
  const style = document.createElement('style');
  style.id = 'mctt-cinema-layout';
  style.textContent = "\n/* v3.2.8 cinema-mode layout */\nytd-watch-flexy[tyt-tab=\"\"] #right-tabs .tab-content,\nhtml[data-mctt-glass] ytd-watch-flexy[tyt-tab=\"\"] #right-tabs .tab-content {\n  border: 0 !important; background: transparent !important; box-shadow: none !important;\n  -webkit-backdrop-filter: none !important; backdrop-filter: none !important;\n  min-height: 0 !important; height: 0 !important; flex: 0 0 0 !important; padding: 0 !important;\n}\nytd-watch-flexy[tyt-tab=\"\"] #right-tabs #material-tabs { margin-bottom: 0 !important; }\n\n@media (min-width: 1000px) {\n  ytd-watch-flexy[theater]:not([fullscreen]):not([is-two-columns_]) #columns.ytd-watch-flexy {\n    flex-direction: row !important; flex-wrap: nowrap !important; align-items: flex-start !important;\n  }\n  ytd-watch-flexy[theater]:not([fullscreen]):not([is-two-columns_]) #columns > #primary.ytd-watch-flexy {\n    flex: 1 1 0 !important; min-width: 0 !important; width: auto !important;\n  }\n  ytd-watch-flexy[theater]:not([fullscreen]):not([is-two-columns_]) #columns > #secondary.ytd-watch-flexy {\n    display: block !important; flex: 0 0 var(--ytd-watch-flexy-sidebar-width, 402px) !important;\n    width: var(--ytd-watch-flexy-sidebar-width, 402px) !important; min-width: 0 !important;\n    margin-inline-start: auto !important; box-sizing: border-box;\n  }\n  ytd-watch-flexy[theater]:not([fullscreen]):not([is-two-columns_]) #secondary.ytd-watch-flexy secondary-wrapper {\n    position: relative !important; height: auto !important; max-height: none !important;\n    padding: 0 var(--tyt-secondary-mr, 24px) 0 0 !important; contain: none !important;\n  }\n  ytd-watch-flexy[theater]:not([fullscreen]) #secondary.ytd-watch-flexy {\n    margin-top: var(--mctt-theater-tab-offset, 36px) !important;\n  }\n}\n\n/* Only narrow players receive a measured offset; native layout is otherwise untouched. */\nytd-watch-flexy[data-mctt-center] #movie_player { translate: var(--mctt-center-dx, 0px) 0; }\n";
  (document.head || document.documentElement).appendChild(style);

  const root = document.documentElement;
  const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const flexy = () => document.querySelector('ytd-watch-flexy[tyt-tab]');
  const pageRect = element => {
    const rect = element.getBoundingClientRect();
    return { x: rect.left + scrollX, y: rect.top + scrollY };
  };
  let before = null;
  let alignFrame = 0;
  let moveToken = 0;
  let centerFrame = 0;
  let centerTimers = [];

  const snapshot = () => {
    const host = flexy();
    const secondary = host?.querySelector('#secondary');
    const rect = secondary?.getClientRects().length ? secondary.getBoundingClientRect() : null;
    before = rect ? { host, x: rect.left, y: rect.top } : null;
  };

  const align = () => {
    alignFrame = 0;
    const host = flexy();
    if (!host) return;
    if (!host.hasAttribute('theater') || host.hasAttribute('fullscreen')) {
      host.style.removeProperty('--mctt-theater-tab-offset');
      return;
    }
    const bar = host.querySelector('#right-tabs #material-tabs');
    const actions = host.querySelector('ytd-watch-metadata #actions, ytd-watch-metadata #top-level-buttons-computed, ytd-watch-metadata #actions-inner');
    if (!bar?.getClientRects().length || !actions?.getClientRects().length) return;
    const current = parseFloat(host.style.getPropertyValue('--mctt-theater-tab-offset')) || 36;
    const barRect = bar.getBoundingClientRect();
    const actionsRect = actions.getBoundingClientRect();
    const delta = (actionsRect.top + actionsRect.height / 2) - (barRect.top + barRect.height / 2);
    const next = Math.max(0, Math.min(160, Math.round(current + delta)));
    if (Math.abs(next - current) >= 1) host.style.setProperty('--mctt-theater-tab-offset', next + 'px');
  };
  const scheduleAlign = () => { if (!alignFrame) alignFrame = requestAnimationFrame(align); };

  const clearCenter = host => {
    host?.removeAttribute('data-mctt-center');
    host?.style.removeProperty('--mctt-center-dx');
  };
  const center = () => {
    centerFrame = 0;
    const host = flexy();
    const player = host?.querySelector('#movie_player');
    if (!host || !player) return;
    const fullscreen = Boolean(document.fullscreenElement) || host.hasAttribute('fullscreen');
    if (!(host.hasAttribute('theater') || fullscreen) || !player.getClientRects().length) { clearCenter(host); return; }
    const viewport = fullscreen ? innerWidth : root.clientWidth;
    const rect = player.getBoundingClientRect();
    if (rect.width >= viewport - 8 || rect.width <= 0) { clearCenter(host); return; }
    const current = parseFloat(host.style.getPropertyValue('--mctt-center-dx')) || 0;
    const delta = viewport / 2 - (rect.left + rect.width / 2);
    if (Math.abs(delta) < 2) return;
    host.setAttribute('data-mctt-center', '');
    host.style.setProperty('--mctt-center-dx', Math.round(current + delta) + 'px');
  };
  const scheduleCenter = () => {
    if (!centerFrame) centerFrame = requestAnimationFrame(center);
    for (const timer of centerTimers) clearTimeout(timer);
    centerTimers = [180, 600, 1400].map(delay => setTimeout(() => { if (!centerFrame) centerFrame = requestAnimationFrame(center); }, delay));
  };

  // Hold the column at its old screen position until the player layout settles, then glide in once.
  const clearMotion = element => {
    for (const property of ['transform', 'will-change', 'z-index', 'pointer-events']) element.style.removeProperty(property);
  };
  const repaint = element => {
    void element.offsetHeight;
    element.style.opacity = '0.999';
    requestAnimationFrame(() => requestAnimationFrame(() => element.style.removeProperty('opacity')));
  };
  const animateMove = () => {
    const start = before;
    before = null;
    scheduleAlign();
    scheduleCenter();
    const host = flexy();
    const secondary = host?.querySelector('#secondary');
    const token = ++moveToken;
    if (secondary) clearMotion(secondary);
    if (!start || start.host !== host || !secondary || reduceMotion()) return;
    const startedAt = performance.now();
    let settledAt = 0;
    let glideAt = 0;
    let from = null;
    let lastTop = NaN;
    let lastLeft = NaN;
    let still = 0;
    const finish = () => {
      if (token !== moveToken) return;
      clearMotion(secondary);
      repaint(secondary);
    };
    secondary.style.willChange = 'transform';
    secondary.style.zIndex = '10';
    secondary.style.pointerEvents = 'none';
    const step = now => {
      if (token !== moveToken || !secondary.isConnected) return finish();
      secondary.style.removeProperty('transform');
      align();
      const natural = secondary.getBoundingClientRect();
      if (!glideAt) {
        still = Math.abs(natural.top - lastTop) + Math.abs(natural.left - lastLeft) < 0.5 ? still + 1 : 0;
        lastTop = natural.top;
        lastLeft = natural.left;
        if (still >= 6 || now - startedAt > 1000) {
          glideAt = now;
          from = { x: start.x - natural.left, y: start.y - natural.top };
          if (Math.abs(from.x) < 2 && Math.abs(from.y) < 2) return finish();
        } else {
          secondary.style.transform = `translate(${start.x - natural.left}px, ${start.y - natural.top}px)`;
          return requestAnimationFrame(step);
        }
      }
      const progress = Math.min(1, (now - glideAt) / 420);
      const eased = 1 - Math.pow(1 - progress, 3);
      if (progress >= 1) return finish();
      secondary.style.transform = `translate(${from.x * (1 - eased)}px, ${from.y * (1 - eased)}px)`;
      requestAnimationFrame(step);
    };
    secondary.style.transform = `translate(${start.x - secondary.getBoundingClientRect().left}px, ${start.y - secondary.getBoundingClientRect().top}px)`;
    requestAnimationFrame(step);
  };

  addEventListener('pointerdown', event => {
    if (event.target instanceof Element && event.target.closest('.ytp-size-button')) snapshot();
  }, true);
  addEventListener('keydown', event => {
    if (event.key?.toLowerCase() === 't' && !event.ctrlKey && !event.metaKey && !event.altKey &&
        !(event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable]'))) snapshot();
  }, true);

  const observed = new WeakSet();
  const resized = new Set();
  const resize = new ResizeObserver(() => { scheduleAlign(); scheduleCenter(); });
  let watchFrame = 0;
  const watch = () => {
    const host = flexy();
    if (!host) return;
    if (!observed.has(host)) {
      observed.add(host);
      let wasTheater = host.hasAttribute('theater');
      new MutationObserver(() => {
        const isTheater = host.hasAttribute('theater');
        if (isTheater !== wasTheater) {
          wasTheater = isTheater;
          animateMove();
        } else { scheduleAlign(); scheduleCenter(); }
      }).observe(host, { attributes: true, attributeFilter: ['theater', 'fullscreen', 'is-two-columns_', 'tyt-tab', 'video-id'] });
    }
    for (const element of resized) {
      if (!element.isConnected) { resize.unobserve(element); resized.delete(element); }
    }
    // New targets get an initial ResizeObserver callback, which schedules align/center.
    for (const element of host.querySelectorAll('#movie_player, ytd-watch-metadata #title, ytd-watch-metadata #actions, #material-tabs')) {
      if (resized.has(element)) continue;
      resized.add(element);
      resize.observe(element);
    }
  };

  new MutationObserver(() => {
    if (!watchFrame) watchFrame = requestAnimationFrame(() => { watchFrame = 0; watch(); });
  }).observe(root, { childList: true, subtree: true });
  addEventListener('resize', () => { scheduleAlign(); scheduleCenter(); }, { passive: true });
  document.addEventListener('fullscreenchange', scheduleCenter);
  const refresh = () => { watch(); scheduleAlign(); scheduleCenter(); };
  document.addEventListener('yt-navigate-finish', refresh);
  document.addEventListener('yt-page-data-updated', refresh);
  refresh();
})();
