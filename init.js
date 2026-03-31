// ==================== SERVICE WORKER REGISTRATION ====================
// ── Service Worker 注册 ──
// 如果页面同目录存在 sw.js，使用它；否则在 localStorage 中记录安装失败供调试用
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').then(reg => {
      // 检测新版本
      reg.onupdatefound = () => {
        const newWorker = reg.installing;
        if (!newWorker) return;
        newWorker.onstatechange = () => {
          if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
            // 有新版本可用
            if (typeof showToast === 'function') {
              showToast('发现新版本，刷新后生效');
            }
          }
        };
      };
    }).catch(err => {
      // sw.js 不存在或注册失败时静默忽略
      console.info('[SW] 注册跳过:', err.message);
    });
  });
}

// ==================== EARLY SCROLL LOCK ====================
(function(){
  // 1) Kill scrollIntoView — this is what Edge/Chrome WebView calls on input focus
  try { Element.prototype.scrollIntoView = function(){}; } catch(e){}
  try { Element.prototype.scrollIntoViewIfNeeded = function(){}; } catch(e){}

  // 2) Intercept scroll on document root in capture phase (fires before bubble)
  function killRootScroll(e) {
    var t = e.target;
    if (t === document || t === document.documentElement || t === document.body) {
      try { document.documentElement.scrollTop = 0; } catch(e2){}
      try { document.body.scrollTop = 0; } catch(e2){}
    }
  }
  document.addEventListener('scroll', killRootScroll, true);
  window.addEventListener('scroll', killRootScroll, true);

  // 3) In PWA standalone mode the browser may change window.scrollY when
  //    the keyboard opens. Force it back to 0 every time.
  window.addEventListener('resize', function() {
    try { window.scrollTo(0, 0); } catch(e){}
    try { document.documentElement.scrollTop = 0; document.body.scrollTop = 0; } catch(e){}
  }, true);
})();

// ==================== NUCLEAR KEYBOARD SCROLL FIX ====================
// ============================================================
// NUCLEAR KEYBOARD SCROLL FIX — runs before anything else
// Edge PWA on Android calls scrollIntoView / focus internally
// when keyboard opens. We override these at the prototype level
// so they ALWAYS use preventScroll:true.
// ============================================================
(function() {
  // 1. Override HTMLElement.prototype.focus
  //    — forces preventScroll:true on every focus call
  var _nativeFocus = HTMLElement.prototype.focus;
  HTMLElement.prototype.focus = function(opts) {
    _nativeFocus.call(this, Object.assign({}, opts, { preventScroll: true }));
  };

  // 2. Override scrollIntoView
  //    — make it a no-op so focused inputs never scroll the page
  var _nativeSIV = HTMLElement.prototype.scrollIntoView;
  HTMLElement.prototype.scrollIntoView = function(arg) {
    // Only allow genuine user-initiated calls from inside scrollable
    // chat/list containers (they pass an options object explicitly).
    // Keyboard-triggered focus calls pass nothing or true/false.
    if (arg && typeof arg === 'object' && (arg.block || arg.behavior)) {
      _nativeSIV.call(this, arg);
    }
    // Otherwise: swallow the call — do NOT scroll
  };

  // 3. Lock window scroll position every animation frame
  //    — belt-and-suspenders against Edge PWA's internal scroll
  var _raf;
  function hardLock() {
    if (window.scrollX !== 0 || window.scrollY !== 0) {
      window.scrollTo(0, 0);
    }
    _raf = requestAnimationFrame(hardLock);
  }
  // Start the lock loop once DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() { hardLock(); });
  } else {
    hardLock();
  }
})();
