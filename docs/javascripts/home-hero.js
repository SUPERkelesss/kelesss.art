/* =================================================== */
/* 首页动效：幽灵猫插画分层 3D 卡片                          */
/*   桌面 —— 指针位置驱动倾斜 + 逐层深度视差                  */
/*   移动 —— 陀螺仪（需 iOS 授权）或手指拖拽                 */
/* 素材来自 assets/home-hero/（由 PSD 自动拆分）；无依赖       */
/* =================================================== */
(function () {
  "use strict";

  /* file, kind, z, depth, x, y, w, h —— 坐标为 1080 舞台坐标 */
  var LAYERS = [
    ["bg.webp", "bg", 0, 0, 0, 0, 1080, 1080],
    ["cat-1.webp", "cat", 1, 0.34, 572, 360, 405, 486],
    ["cat-2.webp", "cat", 2, 0.34, 163, 516, 401, 393],
    ["cat-3.webp", "cat", 3, 0.34, 295, 148, 495, 411],
    ["line-1.webp", "line", 4, 0.55, 89, 107, 328, 22],
    ["line-2.webp", "line", 4, 0.55, 169, 167, 129, 106],
    ["line-3.webp", "line", 4, 0.55, 495, 149, 203, 209],
    ["line-4.webp", "line", 4, 0.55, 134, 236, 36, 49],
    ["line-5.webp", "line", 4, 0.55, 328, 252, 114, 81],
    ["line-6.webp", "line", 4, 0.55, 61, 323, 178, 427],
    ["line-7.webp", "line", 4, 0.55, 323, 320, 75, 76],
    ["line-8.webp", "line", 4, 0.55, 802, 317, 78, 89],
    ["line-9.webp", "line", 4, 0.55, 964, 351, 85, 567],
    ["line-10.webp", "line", 4, 0.55, 654, 545, 285, 255],
    ["line-11.webp", "line", 4, 0.55, 326, 571, 171, 151],
    ["line-12.webp", "line", 4, 0.55, 85, 738, 182, 290],
    ["line-13.webp", "line", 4, 0.55, 243, 710, 50, 36],
    ["line-14.webp", "line", 4, 0.55, 447, 689, 89, 91],
    ["line-15.webp", "line", 4, 0.55, 678, 716, 198, 132],
    ["line-16.webp", "line", 4, 0.55, 313, 774, 157, 175],
    ["line-17.webp", "line", 4, 0.55, 333, 946, 43, 40],
    ["moon-1.webp", "moon", 5, 0.48, 195, 230, 128, 125],
    ["moon-2.webp", "moon", 5, 0.48, 233, 449, 79, 80],
    ["moon-3.webp", "moon", 5, 0.48, 597, 446, 159, 160],
    ["moon-4.webp", "moon", 5, 0.48, 626, 839, 110, 108],
    ["moon-5.webp", "moon", 5, 0.48, 792, 839, 54, 52],
    ["heart-1.webp", "heart", 6, 0.8, 298, 146, 50, 47],
    ["heart-2.webp", "heart", 6, 0.8, 694, 106, 92, 81],
    ["heart-3.webp", "heart", 6, 0.8, 826, 239, 124, 108],
    ["heart-4.webp", "heart", 6, 0.8, 97, 373, 125, 104],
    ["heart-5.webp", "heart", 6, 0.8, 229, 869, 93, 80],
    ["heart-6.webp", "heart", 6, 0.8, 856, 887, 127, 110],
    ["square-1.webp", "square", 7, 0.92, 267, 70, 75, 50],
    ["square-2.webp", "square", 7, 0.92, 169, 149, 59, 51],
    ["square-3.webp", "square", 7, 0.92, 835, 198, 54, 53],
    ["square-4.webp", "square", 7, 0.92, 600, 353, 56, 54],
    ["square-5.webp", "square", 7, 0.92, 202, 401, 55, 53],
    ["square-6.webp", "square", 7, 0.92, 879, 437, 40, 40],
    ["square-7.webp", "square", 7, 0.92, 172, 561, 40, 55],
    ["square-8.webp", "square", 7, 0.92, 410, 527, 55, 53],
    ["square-9.webp", "square", 7, 0.92, 553, 779, 53, 55],
    ["square-10.webp", "square", 7, 0.92, 214, 836, 52, 52],
    ["fog.webp", "fog", 8, 0.14, 0, 0, 1080, 1080]
  ];

  var STAGE = 1080;
  var KIND_BASE = { bg: 0.02, cat: 0.12, line: 0.45, moon: 0.50, heart: 0.60, square: 0.70, fog: 0.85 };

  var MAX_TILT = 10;     /* 卡片最大倾斜角（度） */
  var STAGE_SHIFT = 8;   /* 卡片整体跟随位移（px） */
  var DEPTH_SHIFT = 30;  /* depth=1 的图层视差位移（px） */

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function resolveBase() {
    var s = document.currentScript || document.querySelector('script[src*="home-hero.js"]');
    if (s && s.src) {
      try { return new URL("../assets/home-hero/", s.src).href; } catch (e) { /* fallthrough */ }
    }
    return new URL("assets/home-hero/", document.baseURI).href;
  }

  /* 稳定伪随机：同一文件名每次刷新得到同一组节奏 */
  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0) / 4294967295;
  }

  function pct(v) { return (v / STAGE * 100).toFixed(3) + "%"; }

  function motionFor(kind, r) {
    switch (kind) {
      case "cat":    return { dur: 6.5 + r * 2.5,  d: -r * 4,  bob: 4 + r * 3 };
      case "moon":   return { dur: 9 + r * 5,      d: -r * 6,  dx: 3 + r * 4, dy: 3 + r * 5 };
      case "heart":  return { dur: 5 + r * 2.5,    d: -r * 5,  dx: 3 + r * 3, dy: 4 + r * 4 };
      case "line":   return { dur: 11 + r * 5,     d: -r * 8,  dx: 2 + r * 2, dy: 2 + r * 2 };
      case "square": return { dur: 2.6 + r * 2,    d: -r * 3 };
      case "fog":    return { dur: 14 + r * 4,     d: -r * 6 };
      default:       return { dur: 8, d: 0 };
    }
  }

  function mount(root) {
    var stage = root.querySelector(".hero-art__stage");
    if (!stage || !LAYERS.length) return null;

    var base = resolveBase();
    var seen = {};
    var nodes = [];

    /* ---- 生命周期：instant loading 换页后旧实例必须拆干净 ---- */
    var cleanups = [];
    var timeouts = [];
    var raf = 0;
    var io = null;
    var hintEl = null;
    var destroyed = false;

    function on(target, type, fn, opts) {
      target.addEventListener(type, fn, opts);
      cleanups.push(function () { target.removeEventListener(type, fn, opts); });
    }

    function later(fn, ms) {
      var id = window.setTimeout(fn, ms);
      timeouts.push(id);
      return id;
    }

    function dispose() {
      destroyed = true;
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      if (io) { io.disconnect(); io = null; }
      timeouts.forEach(function (id) { window.clearTimeout(id); });
      timeouts.length = 0;
      cleanups.forEach(function (fn) { fn(); });
      cleanups.length = 0;
      if (hintEl && hintEl.parentNode) hintEl.remove();
      hintEl = null;
      var old = stage.querySelectorAll(".hero-art__layer");
      for (var i = 0; i < old.length; i++) old[i].remove();
      stage.classList.remove("is-ready");
    }

    var api = { destroy: dispose };

    LAYERS.forEach(function (row) {
      var file = row[0], kind = row[1], z = row[2], depth = row[3];
      var x = row[4], y = row[5], w = row[6];

      var k = seen[kind] = (seen[kind] === undefined ? -1 : seen[kind]) + 1;
      var r = hash(file);
      var m = motionFor(kind, r);

      var layer = document.createElement("div");
      layer.className = "hero-art__layer";
      layer.setAttribute("data-kind", kind);
      layer.style.left = pct(x);
      layer.style.top = pct(y);
      layer.style.width = pct(w);
      layer.style.zIndex = String(z * 100 + k);
      layer.style.setProperty("--in", (KIND_BASE[kind] || 0.4) + k * (kind === "cat" ? 0.07 : 0.035) + "s");

      var img = document.createElement("img");
      img.className = "hero-art__img k-" + kind;
      img.src = base + file;
      img.alt = "";
      img.setAttribute("aria-hidden", "true");
      img.decoding = "async";
      img.loading = "eager";
      img.draggable = false;
      img.style.setProperty("--dur", m.dur.toFixed(2) + "s");
      img.style.setProperty("--d", m.d.toFixed(2) + "s");
      if (m.bob) img.style.setProperty("--bob", m.bob.toFixed(1) + "px");
      if (m.dx) img.style.setProperty("--dx", m.dx.toFixed(1) + "px");
      if (m.dy) img.style.setProperty("--dy", m.dy.toFixed(1) + "px");

      layer.appendChild(img);
      stage.appendChild(layer);
      nodes.push({ el: layer, strength: depth * DEPTH_SHIFT });
    });

    /* ---- 入场：等图解码完再开动画，避免半截图闪入 ---- */
    var imgs = Array.prototype.map.call(stage.querySelectorAll("img"), function (i) {
      return i.decode ? i.decode().catch(function () {}) : Promise.resolve();
    });
    var ready = false;
    var go = function () {
      if (ready) return;
      ready = true;
      stage.classList.add("is-ready");
      if (reduce) return;
      observe();
    };
    Promise.all(imgs).then(go);
    later(go, 1500);

    if (reduce) return api;

    /* ================= 倾斜 / 视差 ================= */
    var tx = 0, ty = 0, cx = 0, cy = 0, visible = true;
    var gyroOn = false, gyroSeen = false, gyroListening = false, dragId = null;

    function apply() {
      stage.style.transform =
        "rotateX(" + (-cy * MAX_TILT).toFixed(2) + "deg)" +
        " rotateY(" + (cx * MAX_TILT).toFixed(2) + "deg)" +
        " translate3d(" + (cx * STAGE_SHIFT).toFixed(2) + "px," + (cy * STAGE_SHIFT).toFixed(2) + "px,0)";
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        if (!n.strength) continue;
        n.el.style.translate = (cx * n.strength).toFixed(2) + "px " + (cy * n.strength).toFixed(2) + "px";
      }
    }

    function tick() {
      raf = 0;
      cx += (tx - cx) * 0.11;
      cy += (ty - cy) * 0.11;
      if (Math.abs(tx - cx) < 0.0012 && Math.abs(ty - cy) < 0.0012) {
        cx = tx; cy = ty;
        apply();
        return;
      }
      apply();
      raf = requestAnimationFrame(tick);
    }

    function kick() {
      if (!raf && visible) raf = requestAnimationFrame(tick);
    }

    function setTarget(x, y) {
      tx = Math.max(-1, Math.min(1, x));
      ty = Math.max(-1, Math.min(1, y));
      kick();
    }

    /* ---- 桌面：指针位置 ---- */
    on(window, "pointermove", function (e) {
      if (gyroOn) return;
      var isMouse = !e.pointerType || e.pointerType === "mouse";
      if (!isMouse && dragId !== e.pointerId) return;   /* 触摸只在按住时响应 */
      /* 用未变形外层取框：stage 自身被旋转后 boundingBox 会随倾斜变化，会形成反馈 */
      var b = root.getBoundingClientRect();
      if (!b.width) return;
      setTarget(
        (e.clientX - (b.left + b.width / 2)) / b.width,
        (e.clientY - (b.top + b.height / 2)) / b.height
      );
    }, { passive: true });

    /* 指针离开页面 → 回正 */
    on(document, "mouseleave", function () {
      if (!gyroOn && dragId === null) setTarget(0, 0);
    });

    /* ---- 触摸：按住拖拽 ---- */
    on(root, "pointerdown", function (e) {
      if (e.pointerType === "mouse" || gyroOn) return;
      dragId = e.pointerId;
    });
    ["pointerup", "pointercancel", "pointerleave"].forEach(function (t) {
      on(root, t, function (e) {
        if (dragId !== null && e.pointerId === dragId) {
          dragId = null;
          if (!gyroOn) setTarget(0, 0);
        }
      });
    });

    /* ---- 移动：陀螺仪 ---- */
    var baseB = 0, baseG = 0, lastB = 0, lastG = 0;
    var coarse = !!(window.matchMedia && window.matchMedia("(hover: none) and (pointer: coarse)").matches);

    function calibrate() {
      baseB = lastB;
      baseG = lastG;
    }

    function onOrientation(e) {
      if (e.beta == null && e.gamma == null) return;
      lastB = e.beta || 0;
      lastG = e.gamma || 0;

      if (!gyroSeen) {
        gyroSeen = true;
        calibrate();                    /* 以当前持机姿态为零点 */
        if (coarse) gyroOn = true;      /* 手机上直接接管 */
        if (hintEl) { hintEl.remove(); hintEl = null; }   /* 传感器已就绪，不需要授权按钮了 */
        return;
      }

      /* 相对初始姿态的偏移，±22° 视为满幅；不做持续漂移，倾斜姿态能保持住 */
      var dx = (lastG - baseG) / 22;
      var dy = (lastB - baseB) / 22;

      /* 横屏时屏幕坐标轴旋转，交换分量 */
      var ang = (screen.orientation && screen.orientation.angle) || 0;
      if (ang === 90) { var t1 = dx; dx = dy; dy = -t1; }
      else if (ang === 270) { var t2 = dx; dx = -dy; dy = t2; }

      /* 桌面/笔电上的传感器若真的在动，也让体感接管 */
      if (!gyroOn && (Math.abs(dx) > 0.12 || Math.abs(dy) > 0.12)) gyroOn = true;
      if (!gyroOn) return;

      setTarget(dx, dy);
    }

    function startGyro() {
      if (gyroListening || destroyed) return;
      gyroListening = true;
      on(window, "deviceorientation", onOrientation, { passive: true });
    }

    function needsPermission() {
      return typeof DeviceOrientationEvent !== "undefined" &&
        typeof DeviceOrientationEvent.requestPermission === "function";
    }

    /* 触屏设备直接挂监听：Android 立刻可用；iOS 无事件时再露授权按钮 */
    startGyro();

    if (coarse && needsPermission()) {
      later(function () {
        if (gyroSeen || destroyed) return;    /* 已经有陀螺仪数据，说明不需要授权 */
        var hint = document.createElement("button");
        hint.type = "button";
        hint.className = "hero-art__hint";
        hint.textContent = "轻触开启体感";
        hint.addEventListener("click", function () {
          hintEl = null;
          hint.remove();
          DeviceOrientationEvent.requestPermission().then(function (res) {
            if (res === "granted") startGyro();
          }).catch(function () { /* 拒绝就只用拖拽 */ });
        }, { once: true });
        hintEl = hint;
        root.appendChild(hint);
      }, 1500);
    }

    /* ---- 离屏 / 切后台时暂停，省电 ---- */
    function observe() {
      if (!("IntersectionObserver" in window)) return;
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          visible = en.isIntersecting;
          root.classList.toggle("is-paused", !visible || document.hidden);
          if (!visible) {
            if (raf) { cancelAnimationFrame(raf); raf = 0; }
          } else {
            kick();
          }
        });
      }, { threshold: 0.05 });
      io.observe(root);
    }

    on(document, "visibilitychange", function () {
      root.classList.toggle("is-paused", document.hidden || !visible);
      if (!document.hidden && gyroSeen) calibrate();
    });

    return api;
  }

  /* ---- 启动 / 换页后重新挂载 ----
     material 开了 navigation.instant，换页是 pjax：脚本不会重跑，
     旧 DOM 被整段替换。所以用 MutationObserver 兜底，document$ 更早一步。 */
  var registry = new Map();
  var scheduled = false;

  function sync() {
    registry.forEach(function (api, root) {
      if (!root.isConnected) {
        if (api) api.destroy();
        registry["delete"](root);
      }
    });
    var roots = document.querySelectorAll("[data-hero-art]");
    for (var i = 0; i < roots.length; i++) {
      var root = roots[i];
      if (registry.has(root)) continue;
      var api = mount(root);
      if (api) registry.set(root, api);
    }
  }

  function schedule() {
    if (scheduled) return;
    scheduled = true;
    window.setTimeout(function () {
      scheduled = false;
      sync();
    }, 120);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", sync);
  } else {
    sync();
  }

  if ("MutationObserver" in window) {
    new MutationObserver(schedule).observe(document.documentElement, {
      childList: true,
      subtree: true
    });
  }

  var hooked = false;
  function hookDocument$() {
    if (hooked) return;
    if (window.document$ && typeof window.document$.subscribe === "function") {
      hooked = true;
      window.document$.subscribe(schedule);
    }
  }
  hookDocument$();
  document.addEventListener("DOMContentLoaded", hookDocument$);
})();
