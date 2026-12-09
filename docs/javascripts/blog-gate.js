/* =================================================== */
/* 日记（blog/）阅读警告                                  */
/*   · 中文界面进入 blog/ 下的任何页面：整页虚化，弹出确认框 */
/*     「确认」在本标签页（sessionStorage）内记住，不再打扰   */
/*     「回退至上一页面」优先 history.back()，没有上一页时   */
/*     回站点首页                                          */
/*   · 英文界面不弹：该分类的入口由 stylesheets/blog-gate.css */
/*     隐藏（标记在构建时由 nav-item / tabs-item 打上）       */
/*   · 首屏的虚化标记在 overrides/main.html 的内联脚本里做，  */
/*     这里负责框内交互、以及 instant loading 换页后重新判断 */
/* =================================================== */
(function () {
  "use strict";

  var KEY = "kelesss.blogGate";
  var GATED = "kelesss-gated";
  var GATE_ID = "kelesss-blog-gate";

  var root = document.documentElement;

  function isBlog() {
    return /(^|\/)blog(\/|$)/.test(window.location.pathname);
  }

  function isEnglish() {
    return root.getAttribute("data-lang") === "en";
  }

  function confirmed() {
    try {
      return window.sessionStorage.getItem(KEY) === "1";
    } catch (e) {
      return false;
    }
  }

  function remember() {
    try {
      window.sessionStorage.setItem(KEY, "1");
    } catch (e) {
      /* 隐私模式写不进就算了，本次访问不再弹即可 */
    }
  }

  function gate() {
    return document.getElementById(GATE_ID);
  }

  function lock() {
    var first = !root.classList.contains(GATED);
    root.classList.add(GATED);

    /* 虚化只挡住鼠标，键盘焦点还得拦一下，别让 Tab 跑到背后的正文里。
       首屏标记由内联脚本打，这里每次都补上 inert。 */
    var container = document.querySelector(".md-container");
    if (container) container.setAttribute("inert", "");

    if (!first) return;
    var el = gate();
    if (!el) return;
    var primary = el.querySelector('[data-blog-gate-action="confirm"]');
    if (primary) {
      window.setTimeout(function () {
        try {
          primary.focus();
        } catch (e) {
          /* 忽略 */
        }
      }, 30);
    }
  }

  function unlock() {
    if (!root.classList.contains(GATED)) return;
    root.classList.remove(GATED);
    var container = document.querySelector(".md-container");
    if (container) container.removeAttribute("inert");
  }

  function sync() {
    if (!isEnglish() && isBlog() && !confirmed()) lock();
    else unlock();
  }

  function goBack() {
    if (window.history.length > 1) {
      window.history.back();
      return;
    }
    var home = document.querySelector(".md-header__button.md-logo");
    window.location.href = home ? home.getAttribute("href") : "/";
  }

  function onConfirm() {
    remember();
    unlock();
    var content = document.querySelector(".md-content__inner");
    if (content) {
      content.setAttribute("tabindex", "-1");
      try {
        content.focus({ preventScroll: true });
      } catch (e) {
        /* 忽略 */
      }
    }
  }

  function onClick(event) {
    var el = event.target;
    while (el && el !== document.body && el.nodeType === 1) {
      if (el.getAttribute && el.getAttribute("data-blog-gate-action")) {
        var action = el.getAttribute("data-blog-gate-action");
        if (action === "confirm") onConfirm();
        else if (action === "back") goBack();
        return;
      }
      el = el.parentNode;
    }
  }

  function onKeydown(event) {
    if (event.key !== "Escape" && event.key !== "Esc") return;
    if (!root.classList.contains(GATED)) return;
    event.preventDefault();
    goBack();
  }

  document.addEventListener("click", onClick);
  document.addEventListener("keydown", onKeydown);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", sync);
  } else {
    sync();
  }

  /* instant loading 换页后重新判断：进 blog 要拦，离开 blog 要解 */
  var hooked = false;
  function hookDocument$() {
    if (hooked) return;
    if (window.document$ && typeof window.document$.subscribe === "function") {
      hooked = true;
      window.document$.subscribe(function () {
        window.setTimeout(sync, 0);
      });
    }
  }
  hookDocument$();
  document.addEventListener("DOMContentLoaded", hookDocument$);

  /* 语言切换按钮会刷新页面，刷新后由内联脚本重新判断；
     原地切换（拿不到存储时）直接在这里同步一次 */
  if ("MutationObserver" in window) {
    var pending = false;
    new MutationObserver(function () {
      if (pending) return;
      pending = true;
      window.setTimeout(function () {
        pending = false;
        sync();
      }, 120);
    }).observe(root, { attributes: true, attributeFilter: ["data-lang"] });
  }
})();
