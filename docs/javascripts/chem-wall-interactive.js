/* =================================================== */
/* /wall.html · 化学卡片：拖动、堆积、点亮、保存    */
/* 无依赖；兼容 Material 的 instant loading                 */
/*                                                         */
/* 流畅度：                                                 */
/*   · 保留全套编号，仅为当前屏幕的一批卡创建节点     */
/*   · 浏览器负责层叠绘制，空间网格只用于命中和补空位          */
/*   · 物理只遍历运动中的卡，每帧只写这些卡的 transform        */
/*   · 命中测试走网格，卡片节点本身不接收指针事件              */
/*   · 缩略图 decoding=async，在合成线程解码                   */
/* 放大：卡片从墙上「抽出」飞到屏幕前，之后像首页插画一样       */
/*   随指针 / 触摸 / 陀螺仪三维倾斜，关闭时再插回原位          */
/* =================================================== */
(function () {
  "use strict";

  var APP = null, STAGE = null, LAYER = null, HIT = null, DATA = null;
  var english = false;
  var CARDS = [];          /* 按编号 */
  var ORDER = [];          /* 按 z 从上到下 */
  var DRAW = [];           /* 当前显示的卡 */
  var MOVING = [];         /* 正在运动 / 被拖住的卡 */
  var W = 0, H = 0, CARD_W = 156, CARD_H = 205;
  var CARD_RATIO = 683 / 512;   /* 高 / 宽；由 cards.json 的 meta 覆盖 */
  var TOP_Z = 0;
  var raf = 0, lastFrame = 0;
  var surfaceDirty = true;
  var GRID = [], GRID_S = 200, GRID_C = 0, GRID_R = 0;
  var drag = null, hover = null, active = null;
  var mountedApp = null, cleanups = [], timers = [];
  var toastTimer = 0, fetchToken = 0;
  var motionEnabled = false, lastShake = 0;
  var STATS = { frames: 0, ms: 0, surfaces: 0 };
  var mq = function (q) { return !!(window.matchMedia && window.matchMedia(q).matches); };
  var isCoarse = mq("(pointer: coarse)");
  var reduceMotion = mq("(prefers-reduced-motion: reduce)");

  var COOKIE = "kelesss_chem_wall_v3";
  var COOKIE_OLD = "kelesss_chem_wall_v2";
  var EPOCH = Date.UTC(2020, 0, 1);
  var DAY = 86400000;
  var litDays = [];

  function $(sel) { return document.querySelector(sel); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function isLit(c) { return c.litDay !== null && c.litDay !== undefined; }

  /* =================================================== */
  /* 点亮记录（cookie，每张 3 字节）                         */
  /* =================================================== */

  function todayDay() {
    var d = new Date();
    return Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - EPOCH) / DAY);
  }

  function formatDay(day) {
    var d = new Date(EPOCH + day * DAY);
    var m = String(d.getUTCMonth() + 1).padStart(2, "0");
    var da = String(d.getUTCDate()).padStart(2, "0");
    return d.getUTCFullYear() + "." + m + "." + da;
  }

  function countToday() {
    var t = todayDay(), n = 0;
    for (var i = 0; i < litDays.length; i++) if (litDays[i] === t) n++;
    return n;
  }

  function b64url(bytes) {
    var s = "";
    for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function unb64url(str) {
    var s = str.replace(/-/g, "+").replace(/_/g, "/");
    while (s.length % 4) s += "=";
    var bin = atob(s);
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function cookieValue(name) {
    var m = document.cookie.match(new RegExp("(?:^|; )" + name + "=([^;]*)"));
    return m ? decodeURIComponent(m[1]) : null;
  }

  // Cookie 槽位沿用首次 888 张卡组的顺序，显示编号可独立调整。
  function collectionIndex(card) {
    return card.collectionIndex == null ? card.i : card.collectionIndex;
  }

  function readCookie(n) {
    var raw = cookieValue(COOKIE);
    var legacy = false;
    if (!raw) {
      raw = cookieValue(COOKIE_OLD);
      legacy = true;
    }
    if (!raw) return null;
    try {
      var bytes = unb64url(raw);
      // 追加卡片时保留已有编号的记录，只接受已发布过的完整长度。
      var priorCount = legacy ? 500 : 777;
      if (bytes.length !== n * 3 && !(n > priorCount && bytes.length === priorCount * 3)) return null;
      var out = new Array(n).fill(null);
      for (var i = 0; i < n; i++) {
        // 旧卡组的脯氨酸和立方烷随分子迁移，不能把旧 088 的记录交给环辛四烯。
        var card = DATA.cards[i];
        var moved = bytes.length < 888 * 3 && card.previousIndex != null;
        var offset = 3 * (moved ? card.previousIndex : collectionIndex(card));
        var revision = moved ? 1 : (card.revision || 1);
        if (bytes[offset] === revision) {
          out[i] = bytes[offset + 1] * 256 + bytes[offset + 2];
        }
      }
      return out;
    } catch (e) {
      return null;
    }
  }

  function writeCookie() {
    if (!CARDS.length) return;
    var bytes = new Uint8Array(CARDS.length * 3);
    for (var i = 0; i < CARDS.length; i++) {
      if (litDays[i] === null || litDays[i] === undefined) continue;
      var offset = collectionIndex(DATA.cards[i]) * 3;
      bytes[offset] = DATA.cards[i].revision || 1;
      bytes[offset + 1] = (litDays[i] >> 8) & 255;
      bytes[offset + 2] = litDays[i] & 255;
    }
    document.cookie = COOKIE + "=" + encodeURIComponent(b64url(bytes)) +
      "; path=/; max-age=31536000; SameSite=Lax";
  }

  function tr(zh, en) { return english ? en : zh; }
  function cardName(c) { return english ? c.data.name_en : c.data.name_zh; }

  function displayLanguage() {
    APP.lang = tr("zh-CN", "en");
    APP.querySelectorAll(".wall-language").forEach(function (btn) {
      btn.textContent = tr("EN", "中文");
      btn.setAttribute("aria-label", tr("English cards", "中文卡片"));
    });
    $("#wall-today-label").textContent = tr("今日点亮", "Today");
    $("#wall-motion").textContent = tr("摇一摇", "Shake");
    $(".wall-help > span").textContent = tr("拖动卡片拨动 · 点击放大", "Drag to move · Tap to enlarge");
    $(".wall-help__sub").textContent = tr("移动端滑动 / 摇一摇 shuffle", "Swipe or shake to shuffle");
    [
      [".wall-back", "返回首页", "Home"],
      [".wall-stage", "可拖动的化学卡片墙", "Draggable chemical card wall"],
      [".wall-modal__panel", "化学卡片详情", "Chemical card details"],
      [".wall-modal__close", "关闭", "Close"],
      ["#wall-save", "保存卡片", "Save card"],
      ["#wall-copy", "复制到剪贴板", "Copy image"]
    ].forEach(function (row) {
      var el = $(row[0]), label = tr(row[1], row[2]);
      el.setAttribute("aria-label", label);
      if (el.hasAttribute("title")) el.title = label;
    });
  }

  function loadDeck(base, en) {
    return fetch(base + (en ? "en/cards.json" : "cards.json"), { cache: "no-cache" })
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      }).then(function (data) {
        data.base = base + (en ? "en/" : "");
        return data;
      });
  }

  function setArtwork(c, d) {
    var rev = d.assetRevision || d.revision;
    var version = rev ? "?v=" + rev : "";
    c.data = d;
    c.full = d.img + version;
    c.thumb = (d.thumb || d.img) + version;
    c.pngPromise = null;
  }

  function switchDeck() {
    var en = !english, token = fetchToken;
    var buttons = APP.querySelectorAll(".wall-language");
    buttons.forEach(function (btn) { btn.disabled = true; });
    loadDeck(deckBase(), en).then(function (data) {
      if (token !== fetchToken) return;
      if (data.cards.length !== CARDS.length || data.cards.some(function (d, i) {
        return d.i !== i || d.id !== CARDS[i].data.id;
      })) throw new Error("Deck IDs differ");
      DATA = data;
      english = en;
      pendingSrc = null;
      fullCache = { i: -1 };
      CARDS.forEach(function (c, i) {
        setArtwork(c, data.cards[i]);
        if (!c.imgEl) return;
        if (c.shown) c.imgEl.src = DATA.base + c.thumb;
        else c.imgEl.removeAttribute("src");
      });
      displayLanguage();
      if (active) displayCard(active);
      var url = new URL(window.location.href);
      url.searchParams.set("cards", tr("zh", "en"));
      history.replaceState(history.state, "", url.href);
    }).catch(function (error) {
      if (token !== fetchToken) return;
      console.error("[chem-wall]", error);
      toast(tr("卡片语言切换失败", "Could not switch card language"));
    }).finally(function () {
      buttons.forEach(function (btn) { btn.disabled = false; });
    });
  }

  function deckBase() {
    return new URL(APP.getAttribute("data-base") || "assets/chem-cards/wall/", window.location.href).href;
  }

  function refreshHUD() {
    var el = $("#wall-today");
    if (el) el.textContent = String(countToday());
  }

  function toast(text) {
    var el = $("#wall-toast");
    if (!el) return;
    el.textContent = text;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.classList.remove("is-visible"); }, 2200);
  }

  function on(target, type, fn, opts) {
    target.addEventListener(type, fn, opts);
    cleanups.push(function () { target.removeEventListener(type, fn, opts); });
  }

  function later(fn, ms) {
    var id = window.setTimeout(fn, ms);
    timers.push(id);
    return id;
  }

  /* =================================================== */
  /* 几何                                                   */
  /* =================================================== */

  /* 卡片高度随舞台宽度变化，范围与原先 600 × 683 卡片一致 */
  function sizeCards() {
    /* 大屏按面积放大，单层约 52 张以内，避免竖屏或 4K 下节点数暴涨。 */
    CARD_H = Math.max(clamp(W * 0.124, 120, 216), Math.sqrt(W * H * CARD_RATIO / 52));
    CARD_W = CARD_H / CARD_RATIO;
    GRID_S = Math.max(64, Math.round(CARD_H * 0.8));
    if (LAYER) {
      LAYER.style.setProperty("--cw", CARD_W.toFixed(2) + "px");
      LAYER.style.setProperty("--ch", CARD_H.toFixed(2) + "px");
    }
  }

  /* c.x / c.y 是卡片中心；缓存旋转后的三角函数与外接框半宽高 */
  function geom(c) {
    var rad = c.rot * Math.PI / 180;
    c.cos = Math.cos(rad);
    c.sin = Math.sin(rad);
    var ac = Math.abs(c.cos), as = Math.abs(c.sin);
    c.hw = (ac * CARD_W + as * CARD_H) / 2;
    c.hh = (as * CARD_W + ac * CARD_H) / 2;
    c.posDirty = true;
  }

  function pointInCard(c, x, y) {
    var dx = x - c.x, dy = y - c.y;
    var lx = dx * c.cos + dy * c.sin;
    var ly = -dx * c.sin + dy * c.cos;
    return Math.abs(lx) <= CARD_W / 2 && Math.abs(ly) <= CARD_H / 2;
  }

  /* =================================================== */
  /* DOM：每张卡一个节点，只改 transform / visibility / class  */
  /* =================================================== */

  function makeEl(c) {
    var el = document.createElement("div");
    el.className = "wall-card";
    var img = document.createElement("img");
    img.alt = "";
    img.decoding = "async";
    img.draggable = false;
    el.appendChild(img);
    c.el = el;
    c.imgEl = img;
    return el;
  }

  function applyTransform(c) {
    c.posDirty = false;
    c.el.style.transform = "translate(" + (c.x - CARD_W / 2).toFixed(1) + "px," +
      (c.y - CARD_H / 2).toFixed(1) + "px) rotate(" + c.rot.toFixed(2) + "deg)";
  }

  function applyZ(c) {
    if (c.zw === c.z) return;
    c.zw = c.z;
    c.el.style.zIndex = String(c.z);
  }

  function stamp(el, c) {
    el.textContent = formatDay(c.litDay);
    el.style.setProperty("--stamp-angle", [-6, 4, -4, 3, -5][c.i % 5] + "deg");
  }

  function applyLit(c) {
    if (!c.el) return;
    var lit = isLit(c);
    c.el.classList.toggle("is-lit", lit);
    if (lit) {
      if (!c.dateEl) {
        c.dateEl = document.createElement("span");
        c.dateEl.className = "wall-lit-date";
        c.el.appendChild(c.dateEl);
      }
      stamp(c.dateEl, c);
    } else if (c.dateEl) {
      c.dateEl.remove();
      c.dateEl = null;
    }
  }

  function showCard(c) {
    if (c.shown) return;
    c.shown = true;
    applyZ(c);
    if (c.posDirty) applyTransform(c);
    var img = c.imgEl;
    if (!img.hasAttribute("src")) {
      img.onload = function () {
        if (c.imgEl === img && c.shown) c.el.style.visibility = "visible";
      };
      img.src = DATA.base + c.thumb;
    } else if (img.complete && img.naturalWidth) {
      c.el.style.visibility = "visible";
    }
  }

  function hideCard(c) {
    if (!c.shown) return;
    c.shown = false;
    c.el.style.visibility = "hidden";
  }

  function setHover(c) {
    if (c === hover) return;
    if (hover && hover.el) hover.el.classList.remove("is-hover");
    hover = c;
    if (c && c.el) c.el.classList.add("is-hover");
    if (HIT) HIT.style.cursor = c ? "pointer" : "";
  }

  /* =================================================== */
  /* 运动集合 / z 顺序                                       */
  /* =================================================== */

  function setMoving(c) {
    if (c.moving) return;
    c.moving = true;
    MOVING.push(c);
  }

  function settle(c) {
    if (!c.moving) return;
    c.moving = false;
    c.vx = c.vy = c.vr = 0;
    c.drifting = false;
    var k = MOVING.indexOf(c);
    if (k >= 0) MOVING.splice(k, 1);
  }

  function raise(c) {
    TOP_Z += 1;
    c.z = TOP_Z;
    var k = ORDER.indexOf(c);
    if (k > 0) {
      ORDER.splice(k, 1);
      ORDER.unshift(c);
    }
    if (c.el) applyZ(c);
    surfaceDirty = true;
  }

  /* =================================================== */
  /* 空间网格：定位指针下最上层的卡            */
  /* =================================================== */

  function buildGrid() {
    GRID_C = Math.ceil(W / GRID_S) + 1;
    GRID_R = Math.ceil(H / GRID_S) + 1;
    var n = GRID_C * GRID_R, i;
    for (i = 0; i < n; i++) {
      if (GRID[i]) GRID[i].length = 0;
      else GRID[i] = [];
    }
    GRID.length = n;
    for (i = 0; i < ORDER.length; i++) {          /* 从上到下插入：每格天然按 z 降序 */
      var c = ORDER[i];
      if (c.out) continue;
      var x0 = Math.max(0, Math.floor((c.x - c.hw) / GRID_S));
      var x1 = Math.min(GRID_C - 1, Math.floor((c.x + c.hw) / GRID_S));
      var y0 = Math.max(0, Math.floor((c.y - c.hh) / GRID_S));
      var y1 = Math.min(GRID_R - 1, Math.floor((c.y + c.hh) / GRID_S));
      for (var gy = y0; gy <= y1; gy++) {
        for (var gx = x0; gx <= x1; gx++) GRID[gy * GRID_C + gx].push(c);
      }
    }
    gridAt = performance.now();
  }

  var gridAt = 0;

  function topAt(x, y, visibleOnly) {
    if (x < 0 || y < 0 || x >= W || y >= H) return null;
    var list = GRID[Math.floor(y / GRID_S) * GRID_C + Math.floor(x / GRID_S)];
    if (!list) return null;
    for (var i = 0; i < list.length; i++) {
      if (visibleOnly && list[i].el.style.visibility !== "visible") continue;
      if (pointInCard(list[i], x, y)) return list[i];
    }
    return null;
  }

  function hitTest(x, y) {
    if (surfaceDirty) computeSurface();
    else if (MOVING.length) buildGrid();
    return topAt(x, y, true);
  }

  /* 只处理当前批次，避免每次移动都逐点扫描整个屏幕。 */
  function computeSurface() {
    surfaceDirty = false;
    STATS.surfaces++;
    buildGrid();
    DRAW.length = 0;
    for (var i = 0; i < ORDER.length; i++) {
      var c = ORDER[i];
      if (c.out) continue;
      showCard(c);
      DRAW.push(c);
    }
  }

  /* =================================================== */
  /* 帧循环：只在有东西动的时候跑                             */
  /* =================================================== */

  function invalidate() {
    if (!raf && LAYER) raf = requestAnimationFrame(frame);
  }

  function frame(now) {
    raf = 0;
    if (!LAYER) return;
    var t0 = performance.now();
    var dt = lastFrame ? clamp((now - lastFrame) / 16.667, 0.25, 3) : 1;
    lastFrame = now;
    var had = MOVING.length > 0;
    var busy = step(dt);
    if (had && !MOVING.length) surfaceDirty = true;   /* 全部停稳后按最终位置再算一次 */
    if (surfaceDirty || (MOVING.length && now - gridAt > 50)) computeSurface();
    for (var i = 0; i < DRAW.length; i++) {
      if (DRAW[i].posDirty) applyTransform(DRAW[i]);
    }
    STATS.frames++;
    STATS.ms += performance.now() - t0;
    if (busy || drag) raf = requestAnimationFrame(frame);
    else lastFrame = 0;
  }

  /* =================================================== */
  /* 物理：只遍历运动中的卡                                  */
  /* =================================================== */

  function step(dt) {
    if (!MOVING.length) return false;
    var edge = CARD_W * 0.35;
    var damp = Math.pow(0.94, dt), dampR = Math.pow(0.90, dt);
    for (var i = MOVING.length - 1; i >= 0; i--) {
      var c = MOVING[i];
      if (c.out || (drag && drag.c === c)) continue;
      if (c.drifting) {
        /* 填补空位：指数缓动滑向目标，慢而稳 */
        var k = 1 - Math.pow(1 - DRIFT_EASE, dt);
        c.x += (c.tx - c.x) * k;
        c.y += (c.ty - c.y) * k;
        c.rot += (c.trot - c.rot) * k;
        if (Math.abs(c.tx - c.x) < 0.35 && Math.abs(c.ty - c.y) < 0.35) {
          c.x = c.tx; c.y = c.ty; c.rot = c.trot;
          geom(c);
          settle(c);
        } else {
          geom(c);
        }
        continue;
      }
      if (Math.abs(c.vx) < 0.05 && Math.abs(c.vy) < 0.05 && Math.abs(c.vr) < 0.02) {
        settle(c);
        continue;
      }
      c.x += c.vx * dt;
      c.y += c.vy * dt;
      c.rot += c.vr * dt;
      c.vx *= damp;
      c.vy *= damp;
      c.vr *= dampR;
      if (c.x < -edge) { c.x = -edge; c.vx = Math.abs(c.vx) * 0.45; }
      if (c.x > W + edge) { c.x = W + edge; c.vx = -Math.abs(c.vx) * 0.45; }
      if (c.y < -edge) { c.y = -edge; c.vy = Math.abs(c.vy) * 0.45; }
      if (c.y > H + edge) { c.y = H + edge; c.vy = -Math.abs(c.vy) * 0.45; }
      if (c.rot < -28) { c.rot = -28; c.vr = Math.abs(c.vr) * 0.5; }
      if (c.rot > 28) { c.rot = 28; c.vr = -Math.abs(c.vr) * 0.5; }
      geom(c);
    }
    return MOVING.length > 0;
  }

  /* 拨动上层时保留底层覆盖，底层卡也可直接抓起。 */
  function pushNear(c, dx, dy) {
    if (Math.abs(dx) + Math.abs(dy) < 0.6) return;
    var radius = CARD_W * 1.25, r2 = radius * radius;
    for (var i = 0; i < DRAW.length; i++) {
      var o = DRAW[i];
      if (o === c || o.out || o.baseLayer) continue;
      var ddx = o.x - c.x, ddy = o.y - c.y;
      var d2 = ddx * ddx + ddy * ddy;
      if (d2 > r2 || d2 < 1) continue;
      var f = (1 - Math.sqrt(d2) / radius) * 0.22;
      o.drifting = false;
      o.vx += dx * f;
      o.vy += dy * f;
      o.vr += (Math.random() - 0.5) * 0.35 * f;
      setMoving(o);
    }
  }

  function aura(x, y, dx, dy) {
    var radius = CARD_W * 1.1, r2 = radius * radius;
    for (var i = 0; i < DRAW.length; i++) {
      var o = DRAW[i];
      if (o.out || o.baseLayer) continue;
      var ddx = o.x - x, ddy = o.y - y;
      var d2 = ddx * ddx + ddy * ddy;
      if (d2 > r2 || d2 < 1) continue;
      var d = Math.sqrt(d2);
      var f = (1 - d / radius) * 0.5;
      o.drifting = false;
      o.vx += (ddx / d) * (dx * f + 0.8);
      o.vy += (ddy / d) * (dy * f + 0.8);
      setMoving(o);
    }
  }

  /* =================================================== */
  /* 填补空白：周围的卡缓慢扩散到露出背景的地方               */
  /* =================================================== */

  var DRIFT_EASE = 0.035;       /* 每帧走剩余距离的 3.5%：约 1.5 s 到位 */
  var DRIFT_MAX = 18;           /* 同时漂移的卡数上限 */
  var gapTimer = 0, gapStall = 0, gapLast = Infinity;

  function scheduleGapFill(ms) {
    if (gapTimer) clearTimeout(gapTimer);
    gapTimer = later(gapRound, ms);
  }

  function gapRound() {
    gapTimer = 0;
    if (!LAYER || !CARDS.length || active || document.hidden) return;
    if (drag) { scheduleGapFill(600); return; }
    computeSurface();
    var s = clamp(CARD_W * 0.3, 22, 48);
    var hx = [], hy = [], x, y, i, j;
    for (y = s * 0.5; y < H; y += s) {
      for (x = s * 0.5; x < W; x += s) {
        if (!topAt(x, y)) { hx.push(x); hy.push(y); }
      }
    }
    if (!hx.length) { gapStall = 0; gapLast = Infinity; return; }
    /* 连续几轮空白没有变少（比如屏幕边缘够不着），就先停下，等下一次交互 */
    if (hx.length >= gapLast) {
      if (++gapStall > 4) { gapStall = 0; gapLast = Infinity; return; }
    } else {
      gapStall = 0;
    }
    gapLast = hx.length;

    /* 每个空白点吸引附近露在表面的卡：越近越强，方向指向空白 */
    var R = CARD_H * 1.7, R2 = R * R;
    var pulled = [];
    for (i = 0; i < DRAW.length; i++) {
      var c = DRAW[i];
      if (c.out || (c.moving && !c.drifting)) continue;
      var px = 0, py = 0;
      for (j = 0; j < hx.length; j++) {
        var dx = hx[j] - c.x, dy = hy[j] - c.y;
        var d2 = dx * dx + dy * dy;
        if (d2 > R2 || d2 < 1) continue;
        var d = Math.sqrt(d2), w = 1 - d / R;
        px += dx / d * w;
        py += dy / d * w;
      }
      var mag = Math.sqrt(px * px + py * py);
      if (mag > 0.15) pulled.push({ c: c, px: px / mag, py: py / mag, mag: mag });
    }
    pulled.sort(function (a, b) { return b.mag - a.mag; });
    var n = 0;
    for (i = 0; i < pulled.length && n < DRIFT_MAX; i++) {
      var p = pulled[i], o = p.c;
      var dist = Math.min(CARD_W * 0.6, CARD_W * (0.18 + 0.12 * p.mag));
      o.tx = clamp(o.x + p.px * dist, CARD_W * 0.2, W - CARD_W * 0.2);
      o.ty = clamp(o.y + p.py * dist, CARD_H * 0.2, H - CARD_H * 0.2);
      o.trot = clamp(o.rot + (Math.random() - 0.5) * 6, -24, 24);
      o.vx = o.vy = o.vr = 0;
      o.drifting = true;
      setMoving(o);
      n++;
    }
    if (n) invalidate();
    scheduleGapFill(1100);
  }

  /* =================================================== */
  /* 布局 / Shuffle                                         */
  /* =================================================== */

  /* 底层小角度错位铺满，上层自由旋转。仅对本轮抽到的卡做布局和碰撞。 */
  var dealtW = 0, dealtH = 0;
  function needsLayout() {
    return !dealtW || !dealtH || Math.abs(W / dealtW - 1) > 0.15 || Math.abs(H / dealtH - 1) > 0.2;
  }

  function deal(reshuffle) {
    if (!W || !H || !CARDS.length) return;
    dealtW = W; dealtH = H;
    var cols = Math.ceil(W / (CARD_W * 0.86));
    var rows = Math.ceil(H / (CARD_H * 0.86));
    var base = cols * rows;
    var count = Math.min(CARDS.length, base + Math.ceil(W * H / (CARD_W * CARD_H)));
    var pool = reshuffle ? CARDS.slice() : ORDER.concat(CARDS.filter(function (c) { return !c.el; }));
    var keep = reshuffle ? 0 : Math.min(count, ORDER.length);
    setHover(null);
    MOVING.slice().forEach(settle);
    ORDER.slice(keep).forEach(function (c) {
      c.el.remove();
      c.el = c.imgEl = c.dateEl = null;
      c.shown = false;
      c.zw = -1;
    });
    DRAW = [];
    var frag = document.createDocumentFragment();
    for (var i = keep; i < count; i++) {
      var j = i + Math.floor(Math.random() * (pool.length - i));
      var c = pool[j];
      pool[j] = pool[i];
      pool[i] = c;
      frag.appendChild(makeEl(c));
      if (isLit(c)) applyLit(c);
    }
    LAYER.appendChild(frag);
    ORDER = pool.slice(0, count);
    TOP_Z = count;
    ORDER.forEach(function (c, i) {
      var k = count - 1 - i;
      c.baseLayer = k < base;
      if (c.baseLayer) {
        c.x = (k % cols + 0.5 + (Math.random() - 0.5) * 0.07) * W / cols;
        c.y = (Math.floor(k / cols) + 0.5 + (Math.random() - 0.5) * 0.07) * H / rows;
        c.rot = (Math.random() - 0.5) * 8;
      } else {
        c.x = CARD_W * 0.3 + Math.random() * Math.max(1, W - CARD_W * 0.6);
        c.y = CARD_H * 0.3 + Math.random() * Math.max(1, H - CARD_H * 0.6);
        c.rot = (Math.random() - 0.5) * 38;
      }
      c.z = k + 1;
      geom(c);
      if (c.shown) applyZ(c);
    });
    surfaceDirty = true;
    invalidate();
  }

  function shuffle() {
    if (!CARDS.length || drag) return;
    if (active) closeModal(true);
    LAYER.style.transition = "opacity .12s ease";
    LAYER.style.opacity = ".3";
    later(function () {
      if (!drag && !active) deal(true);
      LAYER.style.opacity = "1";
      scheduleGapFill(1500);
    }, 110);
  }

  function resize() {
    var oldW = W, oldH = H;
    W = STAGE.clientWidth;
    H = STAGE.clientHeight;
    if (!W || !H) return;
    sizeCards();
    if (!drag && !active && (!oldW || !oldH || needsLayout())) {
      deal(false);
    } else if (oldW && oldH) {
      ORDER.forEach(function (c) {
        c.x *= W / oldW;
        c.y *= H / oldH;
        geom(c);
      });
    }
    surfaceDirty = true;
    invalidate();
    if (active) fitModal();
  }

  /* =================================================== */
  /* 点亮 / 保存 / 复制                                      */
  /* =================================================== */

  function updateModal() {
    if (!active) return;
    var c = active, lit = isLit(c);
    var figure = $("#wall-figure");
    var chip = $("#wall-lit-chip");
    var light = $("#wall-light");
    if (figure) figure.classList.toggle("is-lit", lit);
    if (chip) {
      chip.hidden = !lit;
      chip.classList.remove("is-fresh");
      if (lit) stamp(chip, c);
    }
    if (light) {
      if (lit) {
        light.textContent = tr("已点亮 · ", "Lit · ") + formatDay(c.litDay);
        light.disabled = true;
      } else if (countToday() >= 5) {
        light.textContent = tr("今日 5 张已满", "5 / 5 today");
        light.disabled = true;
      } else {
        light.textContent = tr("点亮这张卡片", "Light up");
        light.disabled = false;
      }
    }
  }

  function lightCard(c) {
    if (!c) return;
    if (isLit(c)) {
      toast(tr("这张卡片已于 " + formatDay(c.litDay) + " 点亮", "Lit on " + formatDay(c.litDay)));
      return;
    }
    if (countToday() >= 5) {
      toast(tr("今天已经点亮 5 张卡片，明天再来", "Daily limit reached. Come back tomorrow."));
      return;
    }
    c.litDay = todayDay();
    litDays[c.i] = c.litDay;
    applyLit(c);
    writeCookie();
    refreshHUD();
    updateModal();
    $("#wall-lit-chip").classList.add("is-fresh");
    invalidate();
    toast(tr("已点亮 · ", "Lit · ") + formatDay(c.litDay));
  }

  function cardPng(c) {
    if (c.pngPromise) return c.pngPromise;
    c.pngPromise = new Promise(function (resolve, reject) {
      var img = new Image();
      img.onload = function () {
        var canvas = document.createElement("canvas");
        canvas.width = img.naturalWidth || 512;
        canvas.height = img.naturalHeight || 683;
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        canvas.toBlob(function (blob) {
          if (blob) resolve(blob);
          else reject(new Error("toBlob failed"));
        }, "image/png");
      };
      img.onerror = reject;
      img.src = DATA.base + c.full;
    });
    c.pngPromise.catch(function () { c.pngPromise = null; });
    return c.pngPromise;
  }

  function downloadBlob(blob, name) {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(function () { URL.revokeObjectURL(a.href); }, 1500);
  }

  function saveCard(c) {
    var filename = "kelesss-chem-" + String(c.i + 1).padStart(3, "0") + tr(".png", "-en.png");
    cardPng(c).then(function (blob) {
      var file = null;
      try { file = new File([blob], filename, { type: "image/png" }); } catch (e) {}
      if (isCoarse && file && navigator.canShare && navigator.canShare({ files: [file] })) {
        return navigator.share({ files: [file], title: cardName(c) }).catch(function () {
          downloadBlob(blob, filename);
          toast(tr("卡片已保存", "Card saved"));
        });
      }
      downloadBlob(blob, filename);
      toast(tr("卡片已保存", "Card saved"));
    }).catch(function () {
      toast(tr("保存失败，请稍后重试", "Could not save. Try again later."));
    });
  }

  function copyCard(c) {
    if (!navigator.clipboard || !window.ClipboardItem) {
      toast(tr("当前浏览器不支持剪贴板，请使用保存", "Clipboard unavailable. Try saving the card."));
      return;
    }
    navigator.clipboard.write([new ClipboardItem({ "image/png": cardPng(c) })]).then(function () {
      toast(tr("已复制到剪贴板", "Copied to clipboard"));
    }).catch(function () {
      toast(tr("复制失败，请使用保存", "Could not copy. Try saving the card."));
    });
  }

  /* =================================================== */
  /* 放大：三维抽出 → 屏幕前倾斜 → 插回                      */
  /* =================================================== */

  var FLY = null;          /* 进行中的 Web Animation */
  var TILT = { tx: 0, ty: 0, cx: 0, cy: 0, raf: 0, on: false, dragId: null, gyro: false };
  var MAX_TILT = 5;
  var TILT_SHIFT = 4;
  var gyroBase = null, gyroLast = null;

  /* 放大后的卡片尺寸：不超过 512 × 683，也不超过视口 */
  function fitModal() {
    var fig = $("#wall-figure");
    if (!fig) return;
    var maxH = Math.min(683, window.innerHeight * (window.innerWidth <= 700 ? 0.66 : 0.72));
    var w = Math.min(512, window.innerWidth * 0.86, maxH / CARD_RATIO);
    fig.style.setProperty("--mw", Math.round(w) + "px");
    fig.style.setProperty("--mh", Math.round(w * CARD_RATIO) + "px");
  }

  /* 墙上那张卡相对放大位置的位移 / 缩放 / 旋转 */
  function slotTransform(c) {
    var fly = $("#wall-fly");
    var r = fly.getBoundingClientRect();
    var sr = STAGE.getBoundingClientRect();
    var dx = sr.left + c.x - (r.left + r.width / 2);
    var dy = sr.top + c.y - (r.top + r.height / 2);
    return { dx: dx, dy: dy, s: CARD_W / r.width, rot: c.rot };
  }

  function flyIn(c) {
    var fly = $("#wall-fly");
    var bar = $(".wall-modal__bar");
    if (!fly || reduceMotion || !fly.animate) {
      finishFlyIn();
      return;
    }
    var t = slotTransform(c);
    var lift = Math.min(window.innerWidth, 900) * 0.16;
    fly.classList.add("is-flying");
    if (bar) bar.classList.add("is-hidden");
    var side = t.dx > 0 ? 1 : -1;      /* 卡片在右边就向右后方翻起，反之亦然 */
    /* 整体线性，每段各自缓动：否则「冲到屏幕前」那一段会被压缩成一两帧 */
    FLY = fly.animate([
      { offset: 0, easing: "cubic-bezier(.25,.6,.35,1)",
        transform: "translate3d(" + t.dx + "px," + t.dy + "px,0) rotateZ(" + t.rot + "deg) rotateX(0deg) rotateY(0deg) scale(" + t.s + ")" },
      /* 1. 从墙上抽起：靠近观者、向后仰、侧翻 */
      { offset: 0.26, easing: "cubic-bezier(.5,0,.3,1)",
        transform: "translate3d(" + (t.dx * 0.8) + "px," + (t.dy * 0.8 - lift * 0.45) + "px," + lift + "px) rotateZ(" +
          (t.rot * 0.6) + "deg) rotateX(38deg) rotateY(" + (-22 * side) + "deg) scale(" + (t.s * 1.3) + ")" },
      /* 2. 飞到屏幕正前方：离观者最近，比最终尺寸大一圈 */
      { offset: 0.64, easing: "cubic-bezier(.4,0,.3,1)",
        transform: "translate3d(0,0," + (lift * 1.4) + "px) rotateZ(0deg) rotateX(-12deg) rotateY(" + (9 * side) + "deg) scale(1)" },
      /* 3. 「插」进屏幕前的位置：略微压过头，再回弹 */
      { offset: 0.84, easing: "cubic-bezier(.3,0,.3,1)",
        transform: "translate3d(0,0,-26px) rotateZ(0deg) rotateX(3deg) rotateY(" + (-2 * side) + "deg) scale(1)" },
      { offset: 1,
        transform: "translate3d(0,0,0) rotateZ(0deg) rotateX(0deg) rotateY(0deg) scale(1)" }
    ], { duration: 1000, easing: "linear", fill: "both" });
    FLY.onfinish = finishFlyIn;
  }

  var pendingSrc = null;
  var fullCache = { i: -1 };

  function preloadFull(c) {
    if (fullCache.i === c.i) return fullCache;
    var img = new Image();
    img.decoding = "async";
    img.src = DATA.base + c.full;
    var entry = { i: c.i, img: img, ready: false };
    entry.promise = (img.decode ? img.decode() : new Promise(function (r, j) { img.onload = r; img.onerror = j; }))
      .then(function () { entry.ready = true; });
    entry.promise.catch(function () {});
    fullCache = entry;
    return entry;
  }

  function finishFlyIn() {
    var fly = $("#wall-fly");
    var bar = $(".wall-modal__bar");
    if (FLY) { FLY.cancel(); FLY = null; }
    if (pendingSrc) {
      var mi = $("#wall-modal-img");
      if (mi) mi.src = pendingSrc;
      pendingSrc = null;
    }
    if (fly) fly.classList.remove("is-flying");
    if (bar) bar.classList.remove("is-hidden");
    startTilt();
  }

  function flyOut(c, done) {
    var fly = $("#wall-fly");
    var bar = $(".wall-modal__bar");
    stopTilt(true);
    if (!fly || reduceMotion || !fly.animate || !c) {
      done();
      return;
    }
    if (FLY) { FLY.cancel(); FLY = null; }
    var t = slotTransform(c);
    var lift = Math.min(window.innerWidth, 900) * 0.12;
    fly.classList.add("is-flying");
    if (bar) bar.classList.add("is-hidden");
    $("#wall-modal").classList.add("is-leaving");
    FLY = fly.animate([
      { offset: 0, easing: "cubic-bezier(.4,0,.6,1)",
        transform: "translate3d(0,0,0) rotateZ(0deg) rotateX(0deg) rotateY(0deg) scale(1)" },
      { offset: 0.38, easing: "cubic-bezier(.35,0,.25,1)", transform: "translate3d(" + (t.dx * 0.35) + "px," + (t.dy * 0.35 - lift * 0.4) + "px," + lift + "px) rotateZ(" +
          (t.rot * 0.4) + "deg) rotateX(28deg) rotateY(" + (t.dx > 0 ? 16 : -16) + "deg) scale(" + Math.max(t.s * 1.5, 0.7) + ")" },
      { offset: 1, transform: "translate3d(" + t.dx + "px," + t.dy + "px,0) rotateZ(" + t.rot + "deg) rotateX(0deg) rotateY(0deg) scale(" + t.s + ")" }
    ], { duration: 620, easing: "linear", fill: "both" });
    FLY.onfinish = function () {
      FLY = null;
      done();
    };
  }

  /* ---- 倾斜：做法与首页 home-hero.js 相同（指针 / 触摸拖拽 / 陀螺仪，缓动 0.11） ---- */
  function applyTilt() {
    var el = $("#wall-tilt");
    if (!el) return;
    var cx = TILT.cx, cy = TILT.cy;
    el.style.transform =
      "rotateX(" + (-cy * MAX_TILT).toFixed(2) + "deg) rotateY(" + (cx * MAX_TILT).toFixed(2) + "deg)" +
      " translate3d(" + (cx * TILT_SHIFT).toFixed(2) + "px," + (cy * TILT_SHIFT).toFixed(2) + "px,0)";
  }

  function tiltTick() {
    TILT.raf = 0;
    TILT.cx += (TILT.tx - TILT.cx) * 0.11;
    TILT.cy += (TILT.ty - TILT.cy) * 0.11;
    var done = Math.abs(TILT.tx - TILT.cx) < 0.0012 && Math.abs(TILT.ty - TILT.cy) < 0.0012;
    if (done) { TILT.cx = TILT.tx; TILT.cy = TILT.ty; }
    applyTilt();
    if (!done) TILT.raf = requestAnimationFrame(tiltTick);
  }

  function tiltTo(x, y) {
    if (!TILT.on) return;
    TILT.tx = clamp(x, -1, 1);
    TILT.ty = clamp(y, -1, 1);
    if (!TILT.raf) TILT.raf = requestAnimationFrame(tiltTick);
  }

  function startTilt() {
    if (reduceMotion) return;
    TILT.on = true;
    TILT.tx = TILT.ty = TILT.cx = TILT.cy = 0;
    gyroBase = null;
    applyTilt();
  }

  function stopTilt(reset) {
    TILT.on = false;
    TILT.dragId = null;
    if (TILT.raf) { cancelAnimationFrame(TILT.raf); TILT.raf = 0; }
    if (reset) {
      TILT.tx = TILT.ty = TILT.cx = TILT.cy = 0;
      var el = $("#wall-tilt");
      if (el) {
        el.style.transform = "";
      }
    }
  }

  function tiltFromPointer(e) {
    var fig = $("#wall-figure");     /* 用未变形的外层取框，避免倾斜后包围盒反馈 */
    if (!fig) return;
    var b = fig.getBoundingClientRect();
    if (!b.width) return;
    tiltTo((e.clientX - (b.left + b.width / 2)) / b.width,
           (e.clientY - (b.top + b.height / 2)) / b.height);
  }

  function onModalPointerMove(e) {
    if (!active || !TILT.on || TILT.gyro) return;
    var isMouse = !e.pointerType || e.pointerType === "mouse";
    if (!isMouse && TILT.dragId !== e.pointerId) return;   /* 触摸只在按住卡片时响应 */
    tiltFromPointer(e);
  }

  function onOrientation(e) {
    if (!active || !TILT.on || e.beta == null) return;
    gyroLast = { b: e.beta || 0, g: e.gamma || 0 };
    if (!gyroBase) {
      gyroBase = gyroLast;     /* 以打开卡片时的持机姿态为零点 */
      return;
    }
    var dx = (gyroLast.g - gyroBase.g) / 22;
    var dy = (gyroLast.b - gyroBase.b) / 22;
    var ang = (screen.orientation && screen.orientation.angle) || 0;
    if (ang === 90) { var t1 = dx; dx = dy; dy = -t1; }
    else if (ang === 270) { var t2 = dx; dx = -dy; dy = t2; }
    if (!TILT.gyro && isCoarse && (Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05)) TILT.gyro = true;
    if (TILT.gyro && TILT.dragId === null) tiltTo(dx, dy);
  }

  function openModal(c) {
    var modal = $("#wall-modal");
    var img = $("#wall-modal-img");
    if (!modal || !img || !c) return;
    if (active) closeModal(true);
    active = c;
    displayCard(c);
    var copy = $("#wall-copy");
    if (copy) copy.style.display = (isCoarse || window.innerWidth <= 700) ? "none" : "grid";
    fitModal();
    modal.classList.remove("is-leaving");
    var bar0 = $(".wall-modal__bar");
    if (bar0 && !reduceMotion) bar0.classList.add("is-hidden");
    modal.hidden = false;
    c.out = true;
    if (gapTimer) { clearTimeout(gapTimer); gapTimer = 0; }
    MOVING.slice().forEach(settle);
    setHover(null);
    hideCard(c);
    surfaceDirty = true;
    invalidate();
    flyIn(c);
  }

  function displayCard(c) {
    var img = $("#wall-modal-img");
    var name = $("#wall-modal-name");
    var info = $("#wall-modal-info");
    /* 确认打开详情后才加载原图；已经解码好就直接用，
       否则先用缩略图飞，落定后再换，避免动画中途重新光栅化 */
    var pre = preloadFull(c);
    img.alt = cardName(c) + tr(" 化学卡片", " chemical card");
    if (pre.ready) {
      img.src = pre.img.src;
    } else {
      img.src = DATA.base + c.thumb;
      pre.promise.then(function () {
        if (active !== c || pre !== fullCache) return;
        if (FLY) pendingSrc = pre.img.src;
        else img.src = pre.img.src;
      }).catch(function () {});
    }
    if (name) name.textContent = cardName(c);
    var credit = $("#wall-credit");
    if (credit) {
      credit.hidden = !c.data.wikiRevision;
      var source = $("#wall-source");
      if (c.data.wikiRevision) {
        var lang = c.data.wikiLang === "en" ? "en" : "zh";
        source.href = "https://" + lang + ".wikipedia.org/w/index.php?oldid=" + c.data.wikiRevision;
        source.textContent = lang === "en" ? "Wikipedia ↗" : "维基百科 ↗";
      } else {
        source.removeAttribute("href");
      }
    }
    if (info) {
      var bits = [english ? c.data.category_en : c.data.category_zh];
      if (c.data.diagram === "topology") bits.push(tr("拓扑示意图", "Topology diagram"));
      else if (c.data.formula) bits.push(c.data.formula);
      if (c.data.cas && c.data.cas !== "—") bits.push("CAS " + c.data.cas);
      info.textContent = bits.join(" · ");
    }
    updateModal();
  }

  function closeModal(instant) {
    var modal = $("#wall-modal");
    if (!active || !modal) return;
    var c = active;
    var finish = function () {
      if (FLY) { FLY.cancel(); FLY = null; }
      modal.hidden = true;
      modal.classList.remove("is-leaving");
      var fly = $("#wall-fly");
      if (fly) fly.classList.remove("is-flying");
      c.out = false;
      surfaceDirty = true;
      scheduleGapFill(1200);
      invalidate();
      if (active === c) active = null;
      if (needsLayout()) deal(false);
    };
    if (instant === true) {
      stopTilt(true);
      finish();
      return;
    }
    if (modal.classList.contains("is-leaving")) return;
    flyOut(c, finish);
  }

  /* =================================================== */
  /* 指针                                                   */
  /* =================================================== */

  function localXY(e) {
    var r = STAGE.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function onPointerDown(e) {
    if (e.button !== undefined && e.button !== 0) return;
    if (active) return;
    var p = localXY(e);
    var c = hitTest(p.x, p.y);
    var now = performance.now();
    APP.classList.add("is-dragging");
    try { HIT.setPointerCapture(e.pointerId); } catch (err) {}
    setHover(null);
    if (c) {
      c.baseLayer = false;
      raise(c);
      setMoving(c);
      c.drifting = false;
      c.vx = c.vy = c.vr = 0;
      c.el.classList.add("is-held");     /* 拖住的卡单独成层：移动它不用重绘下面的卡 */
      drag = {
        type: "card", c: c, id: e.pointerId, startX: p.x, startY: p.y,
        sx: c.x, sy: c.y, srot: c.rot, lastX: p.x, lastY: p.y, moved: 0, t: now
      };
    } else {
      drag = { type: "aura", id: e.pointerId, lastX: p.x, lastY: p.y, moved: 0, t: now };
    }
    invalidate();
    e.preventDefault();
  }

  function onPointerMove(e) {
    var p = localXY(e);
    if (!drag) {
      if (e.pointerType === "mouse" && !active) setHover(hitTest(p.x, p.y));
      return;
    }
    if (e.pointerId !== drag.id) return;
    var dx = p.x - drag.lastX, dy = p.y - drag.lastY;
    drag.moved += Math.abs(dx) + Math.abs(dy);
    if (drag.type === "card") {
      var c = drag.c;
      c.x = drag.sx + (p.x - drag.startX);
      c.y = drag.sy + (p.y - drag.startY);
      c.rot = clamp(drag.srot + (p.x - drag.startX) * 0.035, -28, 28);
      c.vx = dx * 0.9;
      c.vy = dy * 0.9;
      c.vr = dx * 0.006;
      geom(c);
      pushNear(c, dx, dy);
    } else {
      aura(p.x, p.y, dx, dy);
    }
    drag.lastX = p.x;
    drag.lastY = p.y;
    invalidate();
    e.preventDefault();
  }

  function onPointerUp(e) {
    if (!drag || (e.pointerId !== undefined && e.pointerId !== drag.id)) return;
    APP.classList.remove("is-dragging");
    var d = drag;
    drag = null;
    if (d.type === "card") {
      var c = d.c;
      var el = c.el;
      later(function () { if (!(drag && drag.c === c)) el.classList.remove("is-held"); }, 700);
      if (d.moved < 8 && performance.now() - d.t < 420 && e.type === "pointerup") {
        settle(c);
        openModal(c);
      } else if (Math.abs(c.vx) + Math.abs(c.vy) < 0.05) {
        settle(c);
      }
    }
    if (!active && needsLayout()) deal(false);
    if (!active) scheduleGapFill(900);     /* 松手后，周围的卡慢慢补上被拖开的空白 */
    invalidate();
  }

  function onMotion(e) {
    if (!motionEnabled) return;
    var a = e.accelerationIncludingGravity;
    if (!a) return;
    var mag = Math.abs(a.x || 0) + Math.abs(a.y || 0) + Math.abs(a.z || 0);
    var now = Date.now();
    if (mag > 34 && now - lastShake > 1400 && !active) {
      lastShake = now;
      shuffle();
    }
  }

  /* iOS：同一次点击里同时申请运动（摇一摇）与方向（卡片倾斜）权限 */
  function enableMotion() {
    if (motionEnabled) return;
    function start() {
      motionEnabled = true;
      on(window, "devicemotion", onMotion, { passive: true });
      on(window, "deviceorientation", onOrientation, { passive: true });
      var b = $("#wall-motion");
      if (b) b.hidden = true;
      toast(tr("体感已开启：摇一摇 shuffle，放大后倾斜手机", "Shake to shuffle. Tilt to rotate a card."));
    }
    var asks = [];
    if (typeof DeviceMotionEvent !== "undefined" && typeof DeviceMotionEvent.requestPermission === "function") {
      asks.push(DeviceMotionEvent.requestPermission());
    }
    if (typeof DeviceOrientationEvent !== "undefined" && typeof DeviceOrientationEvent.requestPermission === "function") {
      asks.push(DeviceOrientationEvent.requestPermission());
    }
    Promise.all(asks).then(function (states) {
      if (states.every(function (s) { return s === "granted"; })) start();
      else toast(tr("没有获得运动传感器权限", "Motion permission denied"));
    }).catch(function () { toast(tr("无法开启体感", "Motion unavailable")); });
  }

  function bindUI() {
    APP.querySelectorAll(".wall-language").forEach(function (btn) {
      on(btn, "click", switchDeck);
    });
    var shuffleBtn = $("#wall-shuffle");
    if (shuffleBtn) on(shuffleBtn, "click", shuffle);
    var motionBtn = $("#wall-motion");
    if (motionBtn) on(motionBtn, "click", enableMotion);
    var lightBtn = $("#wall-light");
    if (lightBtn) on(lightBtn, "click", function () { if (active) lightCard(active); });
    var saveBtn = $("#wall-save");
    if (saveBtn) on(saveBtn, "click", function () { if (active) saveCard(active); });
    var copyBtn = $("#wall-copy");
    if (copyBtn) on(copyBtn, "click", function () { if (active) copyCard(active); });
    document.querySelectorAll("[data-close]").forEach(function (el) {
      on(el, "click", function () { closeModal(); });
    });
    on(document, "keydown", function (e) {
      if (e.key === "Escape") closeModal();
    });
    on(HIT, "pointerdown", onPointerDown);
    on(HIT, "pointermove", onPointerMove);
    on(HIT, "pointerup", onPointerUp);
    on(HIT, "pointercancel", onPointerUp);
    on(HIT, "pointerleave", function (e) {
      if (!drag && e.pointerType === "mouse") setHover(null);
    });

    /* 放大卡片的倾斜 */
    var fig = $("#wall-figure");
    on(window, "pointermove", onModalPointerMove, { passive: true });
    if (fig) {
      on(fig, "pointerdown", function (e) {
        if (e.pointerType === "mouse" || !TILT.on) return;
        TILT.dragId = e.pointerId;
        try { fig.setPointerCapture(e.pointerId); } catch (err) {}
        tiltFromPointer(e);
      });
      ["pointerup", "pointercancel"].forEach(function (t) {
        on(fig, t, function (e) {
          if (TILT.dragId !== null && e.pointerId === TILT.dragId) {
            TILT.dragId = null;
            if (!TILT.gyro) tiltTo(0, 0);
          }
        });
      });
    }
    on(document, "mouseleave", function () { if (TILT.on && !TILT.gyro) tiltTo(0, 0); });

    /* ResizeObserver 也能接住「标签页从隐藏到显示时舞台才有尺寸」的情况 */
    var resizeTimer = 0;
    var onResize = function () {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        if (STAGE && (STAGE.clientWidth !== W || STAGE.clientHeight !== H)) resize();
        else if (active) fitModal();
      }, 120);
    };
    if ("ResizeObserver" in window) {
      var ro = new ResizeObserver(onResize);
      ro.observe(STAGE);
      cleanups.push(function () { ro.disconnect(); });
    }
    on(window, "resize", onResize);
    on(document, "visibilitychange", function () {
      if (!document.hidden) gyroBase = null;
    });

    if (isCoarse) {
      var needsPermission =
        (typeof DeviceMotionEvent !== "undefined" && typeof DeviceMotionEvent.requestPermission === "function") ||
        (typeof DeviceOrientationEvent !== "undefined" && typeof DeviceOrientationEvent.requestPermission === "function");
      if (needsPermission) {
        if (motionBtn) motionBtn.hidden = false;
      } else {
        motionEnabled = true;
        on(window, "devicemotion", onMotion, { passive: true });
        on(window, "deviceorientation", onOrientation, { passive: true });
      }
    }
  }

  function buildCards() {
    var count = APP.querySelector(".wall-title b");
    if (count) count.textContent = String(DATA.cards.length);
    litDays = readCookie(DATA.cards.length) || new Array(DATA.cards.length).fill(null);
    DATA.cards.forEach(function (d, i) {
      var c = {
        i: i,
        x: 0, y: 0, rot: 0, vx: 0, vy: 0, vr: 0, z: 0, zw: -1,
        cos: 1, sin: 0, hw: 0, hh: 0, posDirty: true,
        el: null, imgEl: null, dateEl: null, baseLayer: false,
        shown: false, moving: false, out: false, litDay: litDays[i]
      };
      setArtwork(c, d);
      CARDS.push(c);
    });
    deal(true);
    refreshHUD();
    invalidate();
    scheduleGapFill(1500);
    if (CARDS.some(isLit)) toast(tr("已恢复点亮记录", "Collection restored"));
  }

  function init(appEl) {
    APP = appEl;
    STAGE = $("#wall-stage");
    if (!STAGE) return;
    LAYER = document.createElement("div");
    LAYER.className = "wall-layer";
    HIT = document.createElement("div");
    HIT.className = "wall-hit";
    STAGE.appendChild(LAYER);
    STAGE.appendChild(HIT);
    W = STAGE.clientWidth;
    H = STAGE.clientHeight;
    sizeCards();
    var requested = new URLSearchParams(window.location.search).get("cards");
    english = requested ? requested === "en" : document.documentElement.dataset.lang === "en";
    displayLanguage();
    var token = ++fetchToken;
    loadDeck(deckBase(), english)
      .then(function (json) {
        if (token !== fetchToken || !document.body.contains(appEl)) return;
        DATA = json;
        var meta = json.meta || {};
        if (meta.card_w && meta.card_h) CARD_RATIO = meta.card_h / meta.card_w;
        /* 页面刚出现时舞台可能还没尺寸（隐藏标签页 / 过渡中），这里再量一次 */
        W = STAGE.clientWidth || W;
        H = STAGE.clientHeight || H;
        sizeCards();
        buildCards();
        bindUI();
      })
      .catch(function (err) {
        console.error("[chem-wall]", err);
        toast(tr("卡片数据加载失败", "Could not load cards"));
      });
  }

  function destroy() {
    fetchToken++;
    fullCache = { i: -1 };
    pendingSrc = null;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    lastFrame = 0;
    stopTilt(true);
    if (FLY) { FLY.cancel(); FLY = null; }
    cleanups.forEach(function (fn) { try { fn(); } catch (e) {} });
    cleanups = [];
    timers.forEach(function (id) { clearTimeout(id); });
    timers = [];
    if (LAYER && LAYER.parentNode) LAYER.remove();
    if (HIT && HIT.parentNode) HIT.remove();
    CARDS = []; ORDER = []; DRAW = []; MOVING = []; GRID = [];
    DATA = null; STAGE = null; APP = null; LAYER = null; HIT = null;
    active = null; drag = null; hover = null; mountedApp = null;
    motionEnabled = false;
    clearTimeout(toastTimer);
    document.documentElement.style.overflow = "";
  }

  function boot() {
    var app = document.querySelector(".chem-wall-app");
    if (!app) {
      if (mountedApp) destroy();
      return;
    }
    if (app === mountedApp) return;
    if (mountedApp) destroy();
    mountedApp = app;
    init(app);
  }

  if (window.document$ && typeof window.document$.subscribe === "function") {
    window.document$.subscribe(boot);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  /* 调试 / 截图测试用的小接口 */
  window.__chemWall = {
    version: "2.0",
    open: function (i) { if (CARDS[i]) openModal(CARDS[i]); },
    close: function () { closeModal(); },
    light: function (i) { if (CARDS[i]) lightCard(CARDS[i]); },
    shuffle: shuffle,
    card: function (i) {
      var c = CARDS[i];
      return c && { x: +c.x.toFixed(1), y: +c.y.toFixed(1), rot: +c.rot.toFixed(1), z: c.z, shown: c.shown, out: c.out, drifting: !!c.drifting };
    },
    active: function () { return active ? active.i : null; },
    surfaceMs: function () { var t = performance.now(); computeSurface(); return +(performance.now() - t).toFixed(2); },
    /* 调试：采样比较「实际显示的最上层卡」与「本轮卡片里真正的最上层卡」 */
    audit: function (step) {
      step = step || 12;
      var all = ORDER.filter(function (c) { return !c.out; }).sort(function (a, b) { return b.z - a.z; });
      var n = 0, wrong = 0, holes = 0, trueHoles = 0;
      for (var y = step / 2; y < H; y += step) {
        for (var x = step / 2; x < W; x += step) {
          var truth = null, shown = null;
          for (var k = 0; k < all.length; k++) {
            if (pointInCard(all[k], x, y)) {
              if (!truth) truth = all[k];
              if (all[k].shown) { shown = all[k]; break; }
            }
          }
          n++;
          if (!truth) trueHoles++;
          if (!shown) holes++;
          else if (shown !== truth) wrong++;
        }
      }
      return { samples: n, wrongTop: wrong, shownHoles: holes, realHoles: trueHoles };
    },
    state: function () {
      return {
        cards: CARDS.length,
        dealt: ORDER.length,
        shown: DRAW.length,
        moving: MOVING.length,
        drifting: MOVING.filter(function (c) { return c.drifting; }).length,
        holes: (function () {
          if (!CARDS.length) return 0;
          var s = clamp(CARD_W * 0.3, 22, 48), n = 0;
          for (var y = s * 0.5; y < H; y += s) for (var x = s * 0.5; x < W; x += s) if (!topAt(x, y)) n++;
          return n;
        })(),
        frames: STATS.frames,
        frameJsMs: STATS.frames ? +(STATS.ms / STATS.frames).toFixed(2) : 0,
        surfaces: STATS.surfaces,
        today: countToday(),
        lit: litDays.filter(function (d) { return d !== null && d !== undefined; }).length,
        cookie: document.cookie.indexOf(COOKIE) >= 0
      };
    }
  };
})();
