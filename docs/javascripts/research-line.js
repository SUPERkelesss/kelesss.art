/* 研究线路：Idea 吸底
 *   时间线已进入视口、而真正的 Idea 卡片还在视口下方时，给 .rl-wrap 加 .docked，
 *   底部显示一条 Idea 胶囊；点击胶囊平滑滚到 Idea。HTML 由 hooks/research.py 生成。
 */
(function () {
  var raf = 0;

  function update() {
    raf = 0;
    var wraps = document.querySelectorAll(".rl-wrap");
    var vh = window.innerHeight;
    for (var i = 0; i < wraps.length; i++) {
      var w = wraps[i];
      var idea = w.querySelector(".rl-idea");
      if (!idea) continue;
      var wr = w.getBoundingClientRect();
      var ir = idea.getBoundingClientRect();
      w.classList.toggle("docked", wr.top < vh - 120 && ir.top + 30 > vh);
    }
  }

  function schedule() {
    if (!raf) raf = window.requestAnimationFrame(update);
  }

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);

  document.addEventListener("click", function (ev) {
    var pill = ev.target.closest && ev.target.closest(".rl-pill");
    if (!pill) return;
    var idea = pill.closest(".rl-wrap").querySelector(".rl-idea");
    if (idea) idea.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  if (window.document$ && typeof window.document$.subscribe === "function") {
    window.document$.subscribe(schedule);
  } else {
    document.addEventListener("DOMContentLoaded", schedule);
  }
  schedule();
})();
