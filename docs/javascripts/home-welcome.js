/* =================================================== */
/* 首页问候语：按访问者本地时间（浏览器时区）切换            */
/*   凌晨 0-5 / 上午 5-12 / 下午 12-18 / 夜晚 18-22 / 深夜 22-24 */
/* 兼容 material 的 instant loading：换回首页时重新写入      */
/* =================================================== */
(function () {
  "use strict";

  var SLOTS = [
    [0, 5, "(๑╹ ╹) 已经这个点了，要好好休息呀……"],
    [5, 12, "(*°▽°*)♡ 新的一天开始了！或许吧……"],
    [12, 18, "(๑˃̵ᴗ˂̵) ♡ 慵懒的下午也要努力学习呀！"],
    [18, 22, "(ฅ ̳• · • ̳)ฅ 晚上的你是在休息，还是在加班呢？"],
    [22, 24, '(๑╹◡╹)ﾉ""" 深夜了，要好好休息呀……']
  ];

  function textFor(hour) {
    for (var i = 0; i < SLOTS.length; i++) {
      if (hour >= SLOTS[i][0] && hour < SLOTS[i][1]) return SLOTS[i][2];
    }
    return SLOTS[0][2];
  }

  function apply() {
    if (document.body) {
      document.body.classList.toggle("home-wall", !!document.querySelector(".home"));
    }
    var el = document.querySelector(".home__greeting");
    if (!el) return;
    var text = textFor(new Date().getHours());
    if (el.textContent !== text) el.textContent = text;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", apply);
  } else {
    apply();
  }

  /* 换页（pjax）后重新写入 */
  var hooked = false;
  function hookDocument$() {
    if (hooked) return;
    if (window.document$ && typeof window.document$.subscribe === "function") {
      hooked = true;
      window.document$.subscribe(apply);
    }
  }
  hookDocument$();
  document.addEventListener("DOMContentLoaded", hookDocument$);

  if ("MutationObserver" in window) {
    var pending = false;
    new MutationObserver(function () {
      if (pending) return;
      pending = true;
      window.setTimeout(function () { pending = false; apply(); }, 120);
    }).observe(document.documentElement, { childList: true, subtree: true });
  }

  /* 跨过整点、或从后台切回来时也换一次 */
  window.setInterval(apply, 60000);
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) apply();
  });

  /* ---- 点背景进卡片墙（直接跳转，不做转场） ---- */
  var IGNORE = "a, button, input, textarea, select, label, summary, .md-header, .md-tabs, .md-nav," +
    " .md-footer, .md-search, .md-top, .home__text, .home__art, .home-pages, .home-credit," +
    " .home-wall-entry, .wall-hud, .wall-help, .wall-modal";

  function isWallBackground(target) {
    if (!target || !target.closest) return false;
    return !target.closest(IGNORE);
  }

  document.addEventListener("click", function (e) {
    if (!document.querySelector(".home")) return;          /* 只在首页生效 */
    if (e.defaultPrevented || (e.button !== undefined && e.button !== 0)) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (window.getSelection && String(window.getSelection())) return;
    if (!isWallBackground(e.target)) return;
    /* 目标放在首页 markdown 里（隐藏的 <a>），改地址不用动 JS */
    var link = document.querySelector(".home-wall-entry");
    if (!link) return;
    e.preventDefault();
    link.click();
  });
})();
