/* =================================================== */
/* 站点语言切换（中文 / English）                          */
/*   · 只切换页眉、页脚、导航等站点外壳文案，正文不翻译       */
/*   · 首屏默认语言由 overrides/main.html 的内联脚本决定     */
/*     （本地已选 > 浏览器首选语言）                        */
/*   · 切换时写入 localStorage 并刷新，让 material 的运行时 */
/*     文案（搜索、代码块…）一起换；拿不到存储时退化为原地切换 */
/*   · 兼容 material 的 instant loading（换页后重新套用）    */
/* =================================================== */
(function () {
  "use strict";

  var KEY = "kelesss.lang";
  var ZH = "zh";
  var EN = "en";

  /* 属性类文案（placeholder / aria-label / title）不是文本节点，CSS 切不了，
     只能按 i18n/en.yml 的 ui 表在运行时替换。
     构建语言是中文，所以中文原值直接从 DOM 上取，切回中文时复原。 */
  var ATTRS = [
    [".md-search__input", "placeholder", "search.placeholder"],
    [".md-search__input", "aria-label", "search.placeholder"],
    [".md-search__options", "aria-label", "search"],
    [".md-search__options [data-md-component=\"search-share\"]", "title", "search.share"],
    [".md-search__options [data-md-component=\"search-share\"]", "aria-label", "search.share"],
    [".md-search__options button[type=\"reset\"]", "title", "search.reset"],
    [".md-search__options button[type=\"reset\"]", "aria-label", "search.reset"],
    [".md-header__inner", "aria-label", "header"],
    [".md-nav--primary", "aria-label", "nav"],
    [".md-path", "aria-label", "nav"],
    [".md-tabs", "aria-label", "tabs"],
    [".md-footer__inner", "aria-label", "footer"],
    [".md-source", "title", "source"]
  ];

  function data() {
    return window.__kelesssI18n || { ui: {}, config: {} };
  }

  function current() {
    return document.documentElement.getAttribute("data-lang") === EN ? EN : ZH;
  }

  function remember(lang) {
    try {
      window.localStorage.setItem(KEY, lang);
      return true;
    } catch (e) {
      return false;
    }
  }

  /* ---- 属性文案 ---- */
  function applyAttrs(lang) {
    var ui = data().ui || {};
    for (var i = 0; i < ATTRS.length; i++) {
      var rule = ATTRS[i];
      var text = ui[rule[2]];
      if (text === undefined) continue;

      var nodes = document.querySelectorAll(rule[0]);
      for (var j = 0; j < nodes.length; j++) {
        var el = nodes[j];
        var attr = rule[1];
        var slot = "__i18nZh_" + attr.replace(/-/g, "_");
        if (el[slot] === undefined) el[slot] = el.getAttribute(attr);
        if (el[slot] === null) continue;
        el.setAttribute(attr, lang === EN ? text : el[slot]);
      }
    }
  }

  /* ---- 切换按钮的按下状态（高亮由 CSS 按 data-lang 直接决定） ---- */
  function applyButtons(lang) {
    var buttons = document.querySelectorAll("[data-i18n-lang]");
    for (var i = 0; i < buttons.length; i++) {
      var button = buttons[i];
      var active = button.getAttribute("data-i18n-lang") === lang;
      button.setAttribute("aria-pressed", active ? "true" : "false");
    }
  }

  /* ---- 正文始终是中文 ----
     <html lang> 跟着界面语言走，正文单独标注，读屏和翻译提示才不会被带偏 */
  function tagContent(lang) {
    var nodes = document.querySelectorAll(".md-content__inner");
    for (var i = 0; i < nodes.length; i++) {
      if (lang === EN) nodes[i].setAttribute("lang", "zh");
      else nodes[i].removeAttribute("lang");
    }
  }

  function apply(lang) {
    applyAttrs(lang);
    applyButtons(lang);
    tagContent(lang);
  }

  /* ---- 切换 ---- */
  function setLang(lang) {
    if (lang !== ZH && lang !== EN) return;
    if (lang === current()) return;

    var root = document.documentElement;
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang === EN ? EN : ZH);
    apply(lang);

    /* 能记住选择就刷新：material 的运行时文案只在初始化时读取一次 */
    if (remember(lang)) window.location.reload();
  }

  function onClick(event) {
    var el = event.target;
    while (el && el !== document.body && el !== document) {
      if (el.getAttribute && el.getAttribute("data-i18n-lang")) {
        event.preventDefault();
        setLang(el.getAttribute("data-i18n-lang"));
        return;
      }
      el = el.parentNode;
    }
  }

  function boot() {
    apply(current());
  }

  document.addEventListener("click", onClick);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  /* instant loading 换页后，页签 / 侧栏 / 面包屑是新的 DOM，需要重新套一遍 */
  var hooked = false;
  function hookDocument$() {
    if (hooked) return;
    if (window.document$ && typeof window.document$.subscribe === "function") {
      hooked = true;
      window.document$.subscribe(function () {
        window.setTimeout(boot, 0);
      });
    }
  }
  hookDocument$();
  document.addEventListener("DOMContentLoaded", hookDocument$);

  if ("MutationObserver" in window) {
    var pending = false;
    new MutationObserver(function () {
      if (pending) return;
      pending = true;
      window.setTimeout(function () {
        pending = false;
        boot();
      }, 120);
    }).observe(document.documentElement, { childList: true, subtree: true });
  }
})();
