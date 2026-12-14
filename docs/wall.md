---
title: 卡片墙
hide:
  - navigation
  - toc
  - footer
---

<div id="chem-wall-app" class="chem-wall-app" data-base="assets/chem-cards/wall/">
  <div class="wall-stage" id="wall-stage" aria-label="可拖动的化学卡片墙"></div>

  <header class="wall-hud">
    <div class="wall-brand">
      <a class="wall-back" href="index.html" aria-label="返回首页">←</a>
      <span class="wall-mark">K</span>
      <span class="wall-title">CHEMICAL CARD WALL <b>888</b></span>
    </div>
    <div class="wall-tools">
      <span class="wall-today"><span id="wall-today-label">今日点亮</span> <b id="wall-today">0</b> / 5</span>
      <button class="wall-btn wall-language" type="button" aria-label="English cards">EN</button>
      <button class="wall-btn" id="wall-shuffle" type="button">Shuffle</button>
      <button class="wall-btn wall-btn--motion" id="wall-motion" type="button" hidden>摇一摇</button>
    </div>
  </header>

  <div class="wall-help">
    <span>拖动卡片拨动 · 点击放大</span>
    <span class="wall-help__sub">移动端滑动 / 摇一摇 shuffle</span>
    <span class="wall-help__credit">ACS 1996 · RDKit · Wikimedia Commons · NadirSH CC BY 4.0 / GKFX CC BY-SA 3.0</span>
  </div>

  <div class="wall-modal" id="wall-modal" hidden>
    <div class="wall-modal__backdrop" data-close></div>
    <div class="wall-modal__panel" role="dialog" aria-modal="true" aria-label="化学卡片详情">
      <button class="wall-btn wall-language" type="button" aria-label="English cards">EN</button>
      <button class="wall-modal__close" type="button" data-close aria-label="关闭">×</button>
      <div class="wall-modal__figure" id="wall-figure">
        <div class="wall-fly" id="wall-fly">
          <div class="wall-tilt" id="wall-tilt">
            <img id="wall-modal-img" alt="" draggable="false">
            <span class="wall-lit-chip" id="wall-lit-chip" hidden></span>
          </div>
        </div>
      </div>
      <div class="wall-modal__bar">
        <div class="wall-modal__meta">
          <b id="wall-modal-name"></b>
          <span id="wall-modal-info"></span>
          <small id="wall-credit" hidden><a id="wall-source" target="_blank" rel="noopener noreferrer">维基百科 ↗</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a></small>
        </div>
        <div class="wall-actions">
          <button class="wall-light" id="wall-light" type="button">点亮</button>
          <button class="wall-round" id="wall-save" type="button" title="保存卡片" aria-label="保存卡片">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5M4 20h16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <button class="wall-round" id="wall-copy" type="button" title="复制到剪贴板" aria-label="复制到剪贴板">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="11" height="12" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v10A1.5 1.5 0 0 0 5.5 17H8" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>
          </button>
        </div>
      </div>
    </div>
  </div>

  <div class="wall-toast" id="wall-toast" role="status" aria-live="polite"></div>
</div>



