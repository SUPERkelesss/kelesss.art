window.MathJax = {
  loader: {
    load: ['[tex]/physics', '[tex]/mhchem']
  },
  tex: {
    inlineMath: [["\\(", "\\)"]],
    displayMath: [["\\[", "\\]"]],
    processEscapes: true,
    processEnvironments: true,
    packages: {'[+]': ['physics','mhchem']},
    tags: 'ams'
  },
  options: {
    ignoreHtmlClass: ".*|",
    processHtmlClass: "arithmatex"
  }
};

/* MathJax 是 CDN 异步加载的：document$ 在它就绪之前就会推送，
   原来直接读 MathJax.startup.output 会抛异常，而这个异常会打断
   material 的 instant loading（于是每次点链接都变成整页刷新）。
   这里做就绪判断 + 轮询兜底，任何情况下都不向外抛。 */
(function () {
  "use strict";

  function ready() {
    return !!(window.MathJax && MathJax.startup && MathJax.typesetPromise);
  }

  function typeset() {
    if (!ready()) return false;
    try {
      MathJax.startup.output.clearCache();
      MathJax.typesetClear();
      MathJax.texReset();
      MathJax.typesetPromise();
    } catch (e) {
      /* MathJax 内部状态没准备好时静默跳过，别影响页面切换 */
    }
    return true;
  }

  /* 首屏：等 MathJax 加载完再排一次版 */
  var tries = 0;
  (function waitReady() {
    if (typeset()) return;
    if (tries++ < 80) window.setTimeout(waitReady, 250);
  })();

  /* 换页后重新排版 */
  if (window.document$ && typeof window.document$.subscribe === "function") {
    window.document$.subscribe(function () {
      typeset();
    });
  }
})();
