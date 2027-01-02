/* ==========================================================================
   Movement Catalyst — Main Application Engine (v3.0.0 — Kinetic Atelier)
   Fleur de Dance Studio • Strictly <= 3 Focus Elements • Essentials-First
   ========================================================================== */

(() => {
  "use strict";

  const { REEL_META, LIBRARY, EXPLAIN, NON_BESS_IDS, HARD_CONFLICTS } = window.MC_DATA;
  const AudioEngine = window.CatalystAudio;

  const LENS_META = {
    body: { color: "#e47259", rgb: "228, 114, 89" },
    effort: { color: "#e8ae42", rgb: "232, 174, 66" },
    shape: { color: "#45b5a2", rgb: "69, 181, 162" },
    space: { color: "#6193f5", rgb: "97, 147, 245" },
    catalyst: { color: "#b884e8", rgb: "184, 132, 232" }
  };

  const LENS_SVGS = {
    body: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="9" opacity="0.5"/><path d="M12 3v18" opacity="0.35"/></svg>`,
    effort: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    shape: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><polygon points="12 2 22 12 12 22 2 12"/><polygon points="12 7 17 12 12 17 7 12" opacity="0.55"/></svg>`,
    space: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="9" ry="3.8"/><line x1="12" y1="3" x2="12" y2="21" opacity="0.55"/></svg>`,
    catalyst: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"/></svg>`
  };

  // --------------------------------------------------------------------------
  // 1. State & Safe Persistence
  // --------------------------------------------------------------------------
  const urlParams = new URLSearchParams(window.location.search);
  const urlSkipWelcome = urlParams.get("skipWelcome") === "1";

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveVal(key, val) {
    try {
      localStorage.setItem(key, val);
    } catch {
      // Safe inside restricted iframes
    }
  }

  const savedSparks =
    loadJson("movementCatalyst_sparks", null) || loadJson("slotShift_sparks", []);
  const savedHabits =
    loadJson("movementCatalyst_habits", null) || loadJson("slotShift_habits", {});
  const savedPrefs = loadJson("movementCatalyst_prefs_v3", {});

  const state = {
    mode: "solo", // solo | partner | mismatch | arc
    scope: savedPrefs.scope || "bess", // bess (Essentials default!) | all | deep
    focusOne: savedPrefs.focusOne !== undefined ? Boolean(savedPrefs.focusOne) : true,
    focusReelId: "effort",
    welcomed: urlSkipWelcome ? true : Boolean(savedPrefs.welcomed),
    welcomeChoice: "solo",
    theme: savedPrefs.theme === "light" ? "light" : "dark",
    floorMode: false,
    soundOn: savedPrefs.soundOn !== undefined ? Boolean(savedPrefs.soundOn) : true,
    habitMode: Boolean(savedPrefs.habitMode && Object.values(savedHabits).some(Boolean)),
    habits: {
      kinesphere: savedHabits.kinesphere || null,
      time: savedHabits.time || null,
      weight: savedHabits.weight || null,
      spaceAtt: savedHabits.spaceAtt || null,
      flow: savedHabits.flow || null
    },
    recentIds: { body: [], effort: [], shape: [], space: [], catalyst: [] },
    reels: {
      body: { item: null, locked: false, active: true },
      effort: { item: null, locked: false, active: true },
      shape: { item: null, locked: false, active: true },
      space: { item: null, locked: false, active: true },
      catalyst: { item: null, locked: false, active: true }
    },
    history: [],
    arc: [],
    mismatch: {
      a: { effort: null, catalyst: null, revealed: false },
      b: { effort: null, catalyst: null, revealed: false }
    },
    timer: {
      enabled: false,
      running: false,
      bpm: savedPrefs.bpm || 102,
      intervalMode: "counts32",
      remainingMs: 18820,
      totalMs: 18820,
      endAt: null,
      intervalId: null,
      rafId: null,
      taps: []
    },
    session: {
      active: false,
      presetId: null,
      prevScope: null,
      title: "",
      phases: [],
      phaseIdx: 0,
      remainingMs: 0,
      totalMs: 0,
      paused: false,
      endAt: null,
      intervalId: null,
      rafId: null
    },
    sparks: Array.isArray(savedSparks) ? savedSparks : []
  };

  function persistPrefs() {
    saveVal(
      "movementCatalyst_prefs_v3",
      JSON.stringify({
        scope: state.scope,
        focusOne: state.focusOne,
        welcomed: state.welcomed,
        theme: state.theme,
        soundOn: state.soundOn,
        habitMode: state.habitMode,
        bpm: state.timer.bpm
      })
    );
  }

  function persistHabits() {
    saveVal("movementCatalyst_habits", JSON.stringify(state.habits));
  }

  function persistSparks() {
    saveVal("movementCatalyst_sparks", JSON.stringify(state.sparks));
  }

  // --------------------------------------------------------------------------
  // 2. DOM References
  // --------------------------------------------------------------------------
  const dom = {
    appShell: document.getElementById("appShell"),
    metaThemeColor: document.getElementById("metaThemeColor"),
    kineticCanvas: document.getElementById("kineticCanvas"),

    // Top Rail & Popovers
    brandHomeBtn: document.getElementById("brandHomeBtn"),
    modeMenuBtn: document.getElementById("modeMenuBtn"),
    modePillLabel: document.getElementById("modePillLabel"),
    modePopover: document.getElementById("modePopover"),
    popoverViewSection: document.getElementById("popoverViewSection"),
    modeOptBtns: Array.from(document.querySelectorAll("[data-mode-select]")),
    viewSelectBtns: Array.from(document.querySelectorAll("[data-view-select]")),
    scopeSelectBtns: Array.from(document.querySelectorAll("[data-scope-select]")),

    timerPopoverBtn: document.getElementById("timerPopoverBtn"),
    railTimerReadout: document.getElementById("railTimerReadout"),
    timerPopover: document.getElementById("timerPopover"),
    presetBtns: Array.from(document.querySelectorAll("[data-preset]")),
    btnTimerToggle: document.getElementById("btnTimerToggle"),
    timerToggleText: document.getElementById("timerToggleText"),
    durBtns: Array.from(document.querySelectorAll("[data-interval]")),
    bpmRow: document.getElementById("bpmRow"),
    bpmInput: document.getElementById("bpmInput"),
    btnTapTempo: document.getElementById("btnTapTempo"),
    timerLiveRow: document.getElementById("timerLiveRow"),
    timerReadout: document.getElementById("timerReadout"),
    btnTimerPause: document.getElementById("btnTimerPause"),

    btnSound: document.getElementById("btnSound"),
    studioDrawerBtn: document.getElementById("studioDrawerBtn"),
    drawerCountBadge: document.getElementById("drawerCountBadge"),

    // Progress & Session Ribbon
    stageProgressTrack: document.getElementById("stageProgressTrack"),
    stageProgressFill: document.getElementById("stageProgressFill"),
    sessionBanner: document.getElementById("sessionBanner"),
    sessionPhase: document.getElementById("sessionPhase"),
    sessionSub: document.getElementById("sessionSub"),
    sessionReadout: document.getElementById("sessionReadout"),
    btnSessionPause: document.getElementById("btnSessionPause"),
    btnSessionNext: document.getElementById("btnSessionNext"),
    btnSessionStop: document.getElementById("btnSessionStop"),

    // Floor HUD
    floorHud: document.getElementById("floorHud"),
    exitFloorBtn: document.getElementById("exitFloorBtn"),

    // Stage Views
    spotlightView: document.getElementById("spotlightView"),
    lensStrip: document.getElementById("lensStrip"),
    spotlightCard: document.getElementById("spotlightCard"),
    spotlightGlyph: document.getElementById("spotlightGlyph"),
    spotlightTag: document.getElementById("spotlightTag"),
    btnWhyItWorks: document.getElementById("btnWhyItWorks"),
    btnUndo: document.getElementById("btnUndo"),
    btnSpotlightLock: document.getElementById("btnSpotlightLock"),
    spotlightBody: document.getElementById("spotlightBody"),
    spotlightTitle: document.getElementById("spotlightTitle"),
    spotlightCue: document.getElementById("spotlightCue"),
    spotlightActionLabel: document.getElementById("spotlightActionLabel"),
    spotlightActionText: document.getElementById("spotlightActionText"),
    spotlightFootMeta: document.getElementById("spotlightFootMeta"),
    btnExpandFive: document.getElementById("btnExpandFive"),

    matrixView: document.getElementById("matrixView"),
    reelsGrid: document.getElementById("reelsGrid"),
    synthesisPrompt: document.getElementById("synthesisPrompt"),
    btnShiftOne: document.getElementById("btnShiftOne"),
    btnUnlockAll: document.getElementById("btnUnlockAll"),
    btnCopySynthesis: document.getElementById("btnCopySynthesis"),

    mismatchView: document.getElementById("mismatchView"),
    btnToggleA: document.getElementById("btnToggleA"),
    btnToggleB: document.getElementById("btnToggleB"),
    shieldA: document.getElementById("shieldA"),
    shieldB: document.getElementById("shieldB"),
    listA: document.getElementById("listA"),
    listB: document.getElementById("listB"),
    mismatchSharedStrip: document.getElementById("mismatchSharedStrip"),

    arcView: document.getElementById("arcView"),
    arcGrid: document.getElementById("arcGrid"),

    // Action Dock
    btnFlipAll: document.getElementById("btnFlipAll"),
    flipLabel: document.getElementById("flipLabel"),
    btnSpinAll: document.getElementById("btnSpinAll"),
    spinBtnLabel: document.getElementById("spinBtnLabel"),
    btnQuickSpark: document.getElementById("btnQuickSpark"),

    // Why It Works Peek Modal
    whyPeekBackdrop: document.getElementById("whyPeekBackdrop"),
    whyPeekEyebrow: document.getElementById("whyPeekEyebrow"),
    whyPeekTitle: document.getElementById("whyPeekTitle"),
    whyPeekExplain: document.getElementById("whyPeekExplain"),
    whyPeekOppositeRow: document.getElementById("whyPeekOppositeRow"),
    whyPeekFlipBtn: document.getElementById("whyPeekFlipBtn"),
    whyPeekCloseBtn: document.getElementById("whyPeekCloseBtn"),
    whyOpenRefBtn: document.getElementById("whyOpenRefBtn"),

    // Studio Drawer
    studioDrawerBackdrop: document.getElementById("studioDrawerBackdrop"),
    studioDrawer: document.getElementById("studioDrawer"),
    closeDrawerBtn: document.getElementById("closeDrawerBtn"),
    drawerTabs: Array.from(document.querySelectorAll("[data-drawer-tab]")),
    drawerPanels: Array.from(document.querySelectorAll("[data-tab-panel]")),
    habitTabDot: document.getElementById("habitTabDot"),
    sparkCount: document.getElementById("sparkCount"),

    btnTheme: document.getElementById("btnTheme"),
    themeStateText: document.getElementById("themeStateText"),
    btnFloorMode: document.getElementById("btnFloorMode"),
    floorStateText: document.getElementById("floorStateText"),
    btnSurpriseLens: document.getElementById("btnSurpriseLens"),
    btnExportCard: document.getElementById("btnExportCard"),
    btnPrint: document.getElementById("btnPrint"),
    btnRestart: document.getElementById("btnRestart"),

    btnToggleHabitMode: document.getElementById("btnToggleHabitMode"),
    habitToggleText: document.getElementById("habitToggleText"),
    habitOptionGroups: Array.from(document.querySelectorAll(".habit-options")),

    sparkNoteInput: document.getElementById("sparkNoteInput"),
    btnSaveSparkNow: document.getElementById("btnSaveSparkNow"),
    btnExportSparks: document.getElementById("btnExportSparks"),
    btnClearSparks: document.getElementById("btnClearSparks"),
    sparksList: document.getElementById("sparksList"),

    // Welcome & Complete Overlays
    welcomeOverlay: document.getElementById("welcomeOverlay"),
    welcomePathCards: Array.from(document.querySelectorAll("[data-welcome-path]")),
    welcomeEnterBtn: document.getElementById("welcomeEnterBtn"),
    welcomeEnterProBtn: document.getElementById("welcomeEnterProBtn"),
    whyHintNote: document.getElementById("whyHintNote"),

    completeOverlay: document.getElementById("completeOverlay"),
    completeTitle: document.getElementById("completeTitle"),
    completeSummary: document.getElementById("completeSummary"),
    completeNoteInput: document.getElementById("completeNoteInput"),
    completeSaveSparkBtn: document.getElementById("completeSaveSparkBtn"),
    completeAgainBtn: document.getElementById("completeAgainBtn"),
    completeExportBtn: document.getElementById("completeExportBtn"),

    studioToast: document.getElementById("studioToast")
  };

  let toastTimer = null;
  function showToast(msg) {
    dom.studioToast.textContent = msg;
    dom.studioToast.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => dom.studioToast.classList.remove("is-show"), 2400);
  }

  // --------------------------------------------------------------------------
  // 3. Living Laban Kinetic Geometry Canvas
  // --------------------------------------------------------------------------
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const kinetic = {
    ctx: null,
    rafId: null,
    width: 0,
    height: 0,
    t: 0,
    running: false
  };

  function resizeKineticCanvas() {
    if (!dom.kineticCanvas || !kinetic.ctx) return;
    const rect = dom.appShell.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    kinetic.width = Math.max(300, rect.width);
    kinetic.height = Math.max(300, rect.height);
    dom.kineticCanvas.width = Math.round(kinetic.width * dpr);
    dom.kineticCanvas.height = Math.round(kinetic.height * dpr);
    kinetic.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (prefersReducedMotion) drawKineticFrame();
  }

  function drawKineticFrame() {
    if (!kinetic.ctx) return;
    const ctx = kinetic.ctx;
    const w = kinetic.width;
    const h = kinetic.height;
    const t = kinetic.t;

    ctx.clearRect(0, 0, w, h);

    const lens = state.focusReelId || "effort";
    const meta = LENS_META[lens] || LENS_META.effort;
    const isLight = state.theme === "light";
    const baseAlpha = isLight ? 0.2 : 0.24;

    const cx = w > 760 ? w * 0.78 : w * 0.5;
    const cy = w > 760 ? h * 0.5 : h * 0.26;
    const rBase = Math.min(w, h) * (w > 760 ? 0.3 : 0.32);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = `rgba(${meta.rgb}, ${baseAlpha})`;
    ctx.lineWidth = 1.15;

    if (lens === "body") {
      // Breathing concentric somatic waves + undulating vertical axis
      for (let i = 0; i < 5; i++) {
        const pulse = Math.sin(t * 0.9 - i * 0.65) * 14;
        const r = rBase * (0.28 + i * 0.2) + pulse;
        ctx.beginPath();
        ctx.arc(0, 0, Math.max(10, r), 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${meta.rgb}, ${(baseAlpha * (1 - i * 0.14)).toFixed(3)})`;
        ctx.stroke();
      }
      ctx.beginPath();
      for (let y = -rBase * 1.1; y <= rBase * 1.1; y += 8) {
        const x = Math.sin(y * 0.025 + t * 1.2) * 18;
        if (y === -rBase * 1.1) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(${meta.rgb}, ${(baseAlpha * 1.15).toFixed(3)})`;
      ctx.stroke();
    } else if (lens === "effort") {
      // Dynamic intersecting kinetic trajectory arcs & crisp vector rays
      for (let i = 0; i < 6; i++) {
        const a = t * 0.28 + (i * Math.PI) / 3;
        ctx.save();
        ctx.rotate(a);
        ctx.beginPath();
        ctx.moveTo(-rBase * 0.85, 0);
        ctx.quadraticCurveTo(0, Math.sin(t * 1.1 + i) * 65, rBase * 0.85, 0);
        ctx.strokeStyle = `rgba(${meta.rgb}, ${(baseAlpha * 0.85).toFixed(3)})`;
        ctx.stroke();
        ctx.restore();
      }
      ctx.beginPath();
      ctx.arc(0, 0, rBase * 0.12 + Math.sin(t * 1.6) * 4, 0, Math.PI * 2);
      ctx.stroke();
    } else if (lens === "shape") {
      // Rotating Laban 3D sculptural octahedron / diamond wireframe
      const rot = t * 0.32;
      const tilt = 0.55 + Math.sin(t * 0.4) * 0.16;
      const pts = [];
      for (let i = 0; i < 6; i++) {
        const ang = rot + (i * Math.PI) / 3;
        pts.push([Math.cos(ang) * rBase * 0.86, Math.sin(ang) * rBase * 0.86 * tilt]);
      }
      const topY = -rBase * 0.92;
      const botY = rBase * 0.92;

      ctx.beginPath();
      pts.forEach((p, idx) => {
        const next = pts[(idx + 1) % pts.length];
        ctx.moveTo(p[0], p[1]);
        ctx.lineTo(next[0], next[1]);
        ctx.moveTo(0, topY);
        ctx.lineTo(p[0], p[1]);
        ctx.moveTo(0, botY);
        ctx.lineTo(p[0], p[1]);
      });
      ctx.stroke();
    } else if (lens === "space") {
      // Laban Kinesphere: outer sphere + 3 cardinal planes (Door, Table, Wheel) + diagonals
      ctx.beginPath();
      ctx.arc(0, 0, rBase * 0.92, 0, Math.PI * 2);
      ctx.stroke();

      for (let i = 0; i < 3; i++) {
        ctx.save();
        ctx.rotate(t * 0.18 + (i * Math.PI) / 3);
        ctx.beginPath();
        ctx.ellipse(0, 0, rBase * 0.92, rBase * (0.28 + i * 0.14), 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${meta.rgb}, ${(baseAlpha * 0.9).toFixed(3)})`;
        ctx.stroke();
        ctx.restore();
      }
      // Cross of axes
      ctx.beginPath();
      ctx.moveTo(-rBase, 0);
      ctx.lineTo(rBase, 0);
      ctx.moveTo(0, -rBase);
      ctx.lineTo(0, rBase);
      ctx.strokeStyle = `rgba(${meta.rgb}, ${(baseAlpha * 0.55).toFixed(3)})`;
      ctx.stroke();
    } else {
      // Catalyst: Refracting prism triangles + temporal expanding ripples
      for (let i = 0; i < 3; i++) {
        ctx.save();
        ctx.rotate(t * (i % 2 === 0 ? 0.24 : -0.18) + i * 0.6);
        const s = rBase * (0.5 + i * 0.24);
        ctx.beginPath();
        for (let v = 0; v < 3; v++) {
          const a = (v * Math.PI * 2) / 3 - Math.PI / 2;
          const x = Math.cos(a) * s;
          const y = Math.sin(a) * s;
          if (v === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.strokeStyle = `rgba(${meta.rgb}, ${(baseAlpha * (1 - i * 0.2)).toFixed(3)})`;
        ctx.stroke();
        ctx.restore();
      }
    }

    ctx.restore();
  }

  function stepKinetic() {
    if (!kinetic.running) return;
    kinetic.t += 0.012;
    drawKineticFrame();
    kinetic.rafId = requestAnimationFrame(stepKinetic);
  }

  function initKinetic() {
    if (!dom.kineticCanvas) return;
    kinetic.ctx = dom.kineticCanvas.getContext("2d");
    if (!kinetic.ctx) return;
    resizeKineticCanvas();
    if (prefersReducedMotion) {
      drawKineticFrame();
      return;
    }
    startKinetic();
  }

  function startKinetic() {
    if (prefersReducedMotion || !kinetic.ctx || kinetic.running) return;
    kinetic.running = true;
    kinetic.rafId = requestAnimationFrame(stepKinetic);
  }

  function stopKinetic() {
    kinetic.running = false;
    if (kinetic.rafId !== null) {
      cancelAnimationFrame(kinetic.rafId);
      kinetic.rafId = null;
    }
  }

  window.addEventListener("resize", resizeKineticCanvas);

  // --------------------------------------------------------------------------
  // 4. Smart No-Repeat + Habit-Breaker + Laban Cohesive Picker
  // --------------------------------------------------------------------------
  function getActivePeerIds(excludeReelId) {
    const ids = [];
    REEL_META.forEach((m) => {
      if (m.id === excludeReelId) return;
      const r = state.reels[m.id];
      if (r.active && r.item) ids.push(r.item.id);
    });
    return ids;
  }

  function getAllowedReelIds() {
    return state.mode === "mismatch"
      ? ["body", "shape", "space"]
      : REEL_META.map((m) => m.id);
  }

  function getPool(reelId) {
    const items = LIBRARY[reelId];
    if (state.scope === "bess") {
      const coreItems = items.filter((i) => i.level === "core");
      if (coreItems.length) return coreItems;
      const accessible = items.filter((i) => i.level === "extra");
      return accessible.length ? accessible : items;
    }
    if (state.scope === "deep") {
      const filtered = items.filter((i) => i.level === "deep" || i.level === "extra");
      return filtered.length ? filtered : items;
    }
    return items;
  }

  function pickSmart(reelId, avoidIdOrList = null, peerIds = []) {
    const pool = getPool(reelId);
    const recent = state.recentIds[reelId];
    const avoidSet = new Set(
      Array.isArray(avoidIdOrList)
        ? avoidIdOrList.filter(Boolean)
        : avoidIdOrList
          ? [avoidIdOrList]
          : []
    );

    let fresh = pool.filter((x) => !avoidSet.has(x.id) && !recent.includes(x.id));
    if (fresh.length === 0) {
      state.recentIds[reelId] = Array.from(avoidSet);
      fresh = pool.filter((x) => !avoidSet.has(x.id));
      if (fresh.length === 0) fresh = pool;
    }

    if (peerIds.length > 0) {
      const nonConflicting = fresh.filter((item) => {
        const conflicts = HARD_CONFLICTS[item.id];
        return !conflicts || !peerIds.some((pid) => conflicts.has(pid));
      });
      if (nonConflicting.length > 0) fresh = nonConflicting;
    }

    const weights = fresh.map((item) => {
      let w = 10;
      if (state.habitMode && item.traits) {
        for (const [k, defVal] of Object.entries(state.habits)) {
          if (!defVal) continue;
          if (item.traits[k]) w *= item.traits[k] === defVal ? 0.2 : 2.5;
        }
      }
      return Math.max(0.1, w);
    });

    const total = weights.reduce((a, b) => a + b, 0);
    let r = Math.random() * total;
    let chosen = fresh[fresh.length - 1];
    for (let i = 0; i < fresh.length; i++) {
      r -= weights[i];
      if (r <= 0) {
        chosen = fresh[i];
        break;
      }
    }

    const maxHistory = Math.max(2, Math.floor(pool.length * 0.7));
    state.recentIds[reelId].push(chosen.id);
    if (state.recentIds[reelId].length > maxHistory) state.recentIds[reelId].shift();
    return chosen;
  }

  function findItemById(reelId, id) {
    return LIBRARY[reelId].find((item) => item.id === id) || null;
  }

  function findScopeOpposite(reelId, item) {
    if (!item) return null;
    const poolIds = new Set(getPool(reelId).map((x) => x.id));
    if (item.oppositeId && poolIds.has(item.oppositeId)) {
      return findItemById(reelId, item.oppositeId);
    }
    return pickSmart(reelId, item.id, getActivePeerIds(reelId));
  }

  function shortLabel(title) {
    if (!title) return "Flip";
    const clean = title.replace(/\s*\(.*?\)\s*/g, " ").trim();
    const words = clean.split(/\s+/);
    if (words.length <= 2 && clean.length <= 14) return clean;
    return words[0];
  }

  // --------------------------------------------------------------------------
  // 5. Undo History, Spinning, Flipping & 3-Part Arc
  // --------------------------------------------------------------------------
  function pushHistory() {
    const snap = {
      focusReelId: state.focusReelId,
      items: {}
    };
    REEL_META.forEach((m) => {
      snap.items[m.id] = state.reels[m.id].item ? state.reels[m.id].item.id : null;
    });
    state.history.push(snap);
    if (state.history.length > 15) state.history.shift();
  }

  function undoPrompt() {
    if (state.history.length === 0) return;
    const prev = state.history.pop();
    state.focusReelId = prev.focusReelId;
    REEL_META.forEach((m) => {
      const id = prev.items[m.id];
      if (id) state.reels[m.id].item = findItemById(m.id, id);
    });
    if (AudioEngine) AudioEngine.playLock();
    animateSpotlight("is-spinning");
    render();
  }

  function animateSpotlight(cls) {
    if (!dom.spotlightBody) return;
    dom.spotlightBody.classList.remove("is-spinning", "is-flipping");
    void dom.spotlightBody.offsetWidth;
    dom.spotlightBody.classList.add(cls);
  }

  function spinReel(reelId, peerIds = null) {
    const r = state.reels[reelId];
    if (!r.active || r.locked) return false;
    const peers = peerIds !== null ? peerIds : getActivePeerIds(reelId);
    r.item = pickSmart(reelId, r.item ? r.item.id : null, peers);
    return true;
  }

  function spinUnlocked(sound = true, { includeMismatch = true } = {}) {
    if (state.mode === "arc") {
      generatePhraseArc(sound);
      return;
    }

    if (state.focusOne && state.mode !== "mismatch") {
      const allowed = getAllowedReelIds();
      if (!allowed.includes(state.focusReelId)) state.focusReelId = allowed[0];
      const r = state.reels[state.focusReelId];
      r.active = true;
      if (r.locked) {
        showToast("Card is locked — tap the lock icon to spin");
        return;
      }
      pushHistory();
      spinReel(state.focusReelId);
      if (sound && AudioEngine) AudioEngine.playLensTone(state.focusReelId);
      animateSpotlight("is-spinning");
      render();
      return;
    }

    pushHistory();
    const allowed = getAllowedReelIds();
    const chosenPeerIds = allowed
      .filter((id) => state.reels[id].active && state.reels[id].locked && state.reels[id].item)
      .map((id) => state.reels[id].item.id);

    let spunAny = false;
    allowed.forEach((id) => {
      if (spinReel(id, chosenPeerIds)) {
        spunAny = true;
        if (state.reels[id].item) chosenPeerIds.push(state.reels[id].item.id);
      }
    });

    if (state.mode === "mismatch" && includeMismatch) {
      spinMismatch();
      spunAny = true;
    }

    if (!spunAny) {
      showToast("All reels are locked — tap Unlock All to spin");
      return;
    }
    if (sound && AudioEngine) AudioEngine.playLensTone(state.focusReelId);
    render();
  }

  function spinAllFiveInitial() {
    const chosenPeerIds = [];
    REEL_META.forEach((m) => {
      state.reels[m.id].active = true;
      state.reels[m.id].locked = false;
      if (spinReel(m.id, chosenPeerIds) && state.reels[m.id].item) {
        chosenPeerIds.push(state.reels[m.id].item.id);
      }
    });
  }

  function shiftOneReel(silent = false) {
    if (state.mode === "arc") return;
    if (state.focusOne && state.mode !== "mismatch") {
      const r = state.reels[state.focusReelId];
      if (!r || !r.active || r.locked) return;
      pushHistory();
      spinReel(state.focusReelId);
      if (!silent && AudioEngine) AudioEngine.playLensTone(state.focusReelId);
      animateSpotlight("is-spinning");
      render();
      return;
    }
    const candidates = getAllowedReelIds().filter(
      (id) => state.reels[id].active && !state.reels[id].locked
    );
    if (candidates.length === 0) {
      if (!silent) showToast("All reels are locked");
      return;
    }
    pushHistory();
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    spinReel(chosen);
    if (!silent && AudioEngine) AudioEngine.playLensTone(chosen);
    render();
  }

  function flipReel(reelId) {
    const r = state.reels[reelId];
    if (!r || !r.active || !r.item) return;
    const opp = findScopeOpposite(reelId, r.item);
    if (opp) {
      pushHistory();
      r.item = opp;
      if (AudioEngine) AudioEngine.playFlip();
      if (state.focusOne) animateSpotlight("is-flipping");
      render();
    }
  }

  function flipAll(silent = false) {
    if (state.mode === "arc") {
      generatePhraseArc(!silent);
      return;
    }
    if (state.mode === "mismatch") {
      spinMismatch();
      if (!silent && AudioEngine) AudioEngine.playFlip();
      render();
      return;
    }
    const targetIds = state.focusOne ? [state.focusReelId] : getAllowedReelIds();
    let flipped = false;
    pushHistory();
    targetIds.forEach((id) => {
      const r = state.reels[id];
      if (r.active && !r.locked && r.item) {
        const opp = findScopeOpposite(id, r.item);
        if (opp) {
          r.item = opp;
          flipped = true;
        }
      }
    });
    if (flipped) {
      if (!silent && AudioEngine) AudioEngine.playFlip();
      if (state.focusOne) animateSpotlight("is-flipping");
      render();
    } else if (!silent) {
      state.history.pop();
      showToast("Unlock a card to Contrast Flip");
    }
  }

  function spinMismatch() {
    const effA = pickSmart("effort");
    const effB = pickSmart("effort", effA.id);
    const catA = pickSmart("catalyst", null, [effA.id]);
    const catB = pickSmart("catalyst", catA.id, [effB.id]);
    state.mismatch.a = { effort: effA, catalyst: catA, revealed: false };
    state.mismatch.b = { effort: effB, catalyst: catB, revealed: false };
  }

  function generatePhraseArc(sound = true) {
    const e1 = pickSmart("effort");
    const e2 = findScopeOpposite("effort", e1) || pickSmart("effort", e1.id);
    const e3 = pickSmart("effort", [e1.id, e2.id]);
    state.arc = [
      {
        beat: "Part 1 · Seed (Counts 1–8)",
        note: "Establish your physical voice cleanly.",
        body: pickSmart("body", null, [e1.id]),
        effort: e1,
        space: pickSmart("space", null, [e1.id])
      },
      {
        beat: "Part 2 · Shift (Counts 9–16)",
        note: "Pivot through polarity or spatial contrast.",
        shape: pickSmart("shape", null, [e2.id]),
        effort: e2,
        catalyst: pickSmart("catalyst", null, [e2.id])
      },
      {
        beat: "Part 3 · Peak (Counts 17–24)",
        note: "Crystallize the contrast and resolve with intent.",
        body: pickSmart("body", null, [e3.id]),
        effort: e3,
        space: pickSmart("space", null, [e3.id]),
        catalyst: pickSmart("catalyst", null, [e3.id])
      }
    ];
    if (sound && AudioEngine) AudioEngine.playPhaseChord();
    render();
  }

  function surpriseLens() {
    const allowed = getAllowedReelIds();
    const choice = allowed[Math.floor(Math.random() * allowed.length)];
    if (state.mode === "arc") setMode("solo");
    state.focusOne = true;
    state.focusReelId = choice;
    state.reels[choice].active = true;
    state.reels[choice].locked = false;
    pushHistory();
    spinReel(choice);
    persistPrefs();
    if (AudioEngine) AudioEngine.playLensTone(choice);
    animateSpotlight("is-spinning");
    closeStudioDrawer();
    render();
  }

  // --------------------------------------------------------------------------
  // 6. Mode, View, Scope & Sessions
  // --------------------------------------------------------------------------
  function setReelsActive(ids, unlockAll = false) {
    REEL_META.forEach((m) => {
      state.reels[m.id].active = ids.includes(m.id);
      if (unlockAll || !state.reels[m.id].active) state.reels[m.id].locked = false;
    });
  }

  function setMode(mode) {
    state.mode = mode;
    dom.appShell.dataset.mode = mode;
    if (mode === "mismatch") {
      setReelsActive(["body", "shape", "space"], true);
      spinMismatch();
    } else if (mode === "arc") {
      pauseAutoTimer();
      if (state.arc.length === 0) generatePhraseArc(false);
    } else {
      setReelsActive(["body", "effort", "shape", "space", "catalyst"], false);
    }
    render();
  }

  function setView(viewStr) {
    if (state.mode === "arc" || state.mode === "mismatch") setMode("solo");
    state.focusOne = viewStr === "one";
    dom.appShell.dataset.view = state.focusOne ? "one" : "all";
    persistPrefs();
    if (AudioEngine) AudioEngine.playLock();
    render();
  }

  function setScope(scope) {
    state.scope = scope;
    persistPrefs();
    spinUnlocked(true);
  }

  function setTheme(theme) {
    state.theme = theme === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = state.theme;
    dom.metaThemeColor.setAttribute("content", state.theme === "light" ? "#f5f0e6" : "#0b0c10");
    persistPrefs();
    if (prefersReducedMotion) drawKineticFrame();
    render();
  }

  function setFloorMode(on) {
    state.floorMode = Boolean(on);
    dom.appShell.dataset.floor = state.floorMode ? "on" : "off";
    dom.floorHud.hidden = !state.floorMode;
    if (state.floorMode) {
      closeAllPopovers();
      closeStudioDrawer();
      closeWhyPeek();
    }
    render();
  }

  function restartStudio() {
    stopSession();
    pauseAutoTimer();
    state.timer.enabled = false;
    resetTimer();
    REEL_META.forEach((m) => {
      state.recentIds[m.id] = [];
      state.reels[m.id].locked = false;
      state.reels[m.id].active = true;
    });
    state.history = [];
    if (state.mode === "arc" || state.mode === "mismatch") setMode("solo");
    spinAllFiveInitial();
    if (AudioEngine) AudioEngine.playLensTone(state.focusReelId);
    closeStudioDrawer();
    render();
    showToast("Studio refreshed with fresh prompts");
  }

  // --------------------------------------------------------------------------
  // 7. 1-Tap Timed Sessions & Wall-Clock Auto-Shift Timer
  // --------------------------------------------------------------------------
  const PRESETS = {
    warmup5: {
      title: "5-Min Pro Warm-Up",
      mode: "solo",
      phases: [
        {
          name: "1/4 · Somatic Grounding",
          sub: "Body + Space active — wake up connectivity & breath.",
          durationSec: 75,
          run: () => {
            state.focusOne = false;
            setReelsActive(["body", "space"], true);
            spinUnlocked(false);
          }
        },
        {
          name: "2/4 · Dynamic Effort Layer",
          sub: "Effort + Shape join your grounded base.",
          durationSec: 75,
          run: () => {
            state.reels.body.locked = true;
            setReelsActive(["body", "effort", "shape", "space"], false);
            spinReel("effort");
            spinReel("shape");
          }
        },
        {
          name: "3/4 · Polarity Flip",
          sub: "Invert Effort & Space polarities in motion.",
          durationSec: 75,
          run: () => {
            state.reels.body.locked = false;
            flipAll(true);
          }
        },
        {
          name: "4/4 · Full Integration + Catalyst",
          sub: "All 5 lenses live — synthesize your warm-up.",
          durationSec: 75,
          run: () => {
            setReelsActive(["body", "effort", "shape", "space", "catalyst"], false);
            spinReel("catalyst");
          }
        }
      ]
    },
    habit10: {
      title: "10-Min Habit Breaker",
      mode: "solo",
      phases: [
        {
          name: "1/5 · Defamiliarize Seed",
          sub: "Effort + Space in Deep Lab territory.",
          durationSec: 120,
          run: () => {
            state.focusOne = false;
            state.scope = "deep";
            if (Object.values(state.habits).some(Boolean)) state.habitMode = true;
            setReelsActive(["effort", "space"], true);
            spinUnlocked(false);
          }
        },
        {
          name: "2/5 · Layer Body & Shape",
          sub: "Body & Shape enter to challenge alignment.",
          durationSec: 120,
          run: () => {
            setReelsActive(["body", "effort", "shape", "space"], false);
            spinReel("body");
            spinReel("shape");
          }
        },
        {
          name: "3/5 · Single-Variable Shift",
          sub: "Mutate one lens to break habitual fallback.",
          durationSec: 120,
          run: () => shiftOneReel(true)
        },
        {
          name: "4/5 · Catalyst Drop",
          sub: "Time Map or Anatomy of Art disruption enters.",
          durationSec: 120,
          run: () => {
            state.reels.catalyst.active = true;
            state.reels.catalyst.locked = false;
            spinReel("catalyst");
          }
        },
        {
          name: "5/5 · Polarity Flip & Harvest",
          sub: "Invert polarities and capture what unlocked.",
          durationSec: 120,
          run: () => flipAll(true)
        }
      ]
    },
    wcsSong: {
      title: "1-Song Partner Lab",
      mode: "partner",
      useBpmTimer: true
    }
  };

  function formatMmSs(ms) {
    const secs = Math.max(0, Math.ceil(ms / 1000));
    return `${String(Math.floor(secs / 60)).padStart(2, "0")}:${String(secs % 60).padStart(2, "0")}`;
  }

  function clearSessionLoops() {
    const s = state.session;
    if (s.rafId) { cancelAnimationFrame(s.rafId); s.rafId = null; }
    if (s.intervalId) { clearInterval(s.intervalId); s.intervalId = null; }
  }

  function stopSession() {
    const prevScope = state.session.prevScope;
    state.session.active = false;
    state.session.presetId = null;
    state.session.prevScope = null;
    state.session.endAt = null;
    clearSessionLoops();
    if (prevScope) state.scope = prevScope;
    render();
  }

  function startPreset(presetId) {
    if (AudioEngine) AudioEngine.ensureContext();
    closeAllPopovers();
    stopSession();
    pauseAutoTimer();
    const preset = PRESETS[presetId];
    if (!preset) return;

    if (presetId === "wcsSong") {
      setMode("partner");
      state.focusOne = true;
      spinUnlocked(true);
      state.timer.enabled = true;
      state.timer.intervalMode = "counts32";
      resetTimer();
      startAutoTimer();
      render();
      return;
    }

    setMode(preset.mode);
    state.session.active = true;
    state.session.presetId = presetId;
    state.session.prevScope = presetId === "habit10" ? state.scope : null;
    state.session.title = preset.title;
    state.session.phases = preset.phases;
    state.session.phaseIdx = 0;
    state.session.paused = false;
    launchSessionPhase(0);
  }

  function launchSessionPhase(idx) {
    const s = state.session;
    clearSessionLoops();
    if (idx >= s.phases.length) {
      const doneTitle = s.title || "Studio Session";
      const totalPhases = s.phases.length;
      stopSession();
      if (AudioEngine) AudioEngine.playPhaseChord();
      dom.completeTitle.textContent = `${doneTitle} Complete`;
      dom.completeSummary.textContent = `You moved through all ${totalPhases} guided phases with intention.`;
      dom.completeNoteInput.value = "";
      dom.completeOverlay.hidden = false;
      return;
    }
    s.phaseIdx = idx;
    s.paused = false;
    const p = s.phases[idx];
    s.totalMs = p.durationSec * 1000;
    s.remainingMs = s.totalMs;
    s.endAt = Date.now() + s.totalMs;
    p.run();
    if (AudioEngine) AudioEngine.playPhaseChord();
    dom.sessionPhase.textContent = p.name;
    dom.sessionSub.textContent = p.sub;
    dom.sessionReadout.textContent = formatMmSs(s.totalMs);
    dom.btnSessionPause.textContent = "Pause";
    render();
    s.intervalId = setInterval(checkSessionProgress, 250);
    s.rafId = requestAnimationFrame(tickSession);
  }

  function checkSessionProgress() {
    const s = state.session;
    if (!s.active || s.paused || s.endAt === null) return false;
    s.remainingMs = Math.max(0, s.endAt - Date.now());
    if (s.remainingMs <= 0) {
      launchSessionPhase(s.phaseIdx + 1);
      return false;
    }
    const ratio = Math.max(0, Math.min(1, 1 - s.remainingMs / s.totalMs));
    dom.stageProgressFill.style.transform = `scaleX(${ratio})`;
    const formatted = formatMmSs(s.remainingMs);
    dom.sessionReadout.textContent = formatted;
    dom.railTimerReadout.textContent = formatted;
    return true;
  }

  function tickSession() {
    if (!checkSessionProgress()) return;
    state.session.rafId = requestAnimationFrame(tickSession);
  }

  function computeIntervalMs() {
    const m = state.timer.intervalMode;
    if (m === "counts16") return (16 / state.timer.bpm) * 60 * 1000;
    if (m === "counts32") return (32 / state.timer.bpm) * 60 * 1000;
    if (m === "sec15") return 15000;
    if (m === "sec30") return 30000;
    return 60000;
  }

  function clearTimerLoops() {
    if (state.timer.rafId) { cancelAnimationFrame(state.timer.rafId); state.timer.rafId = null; }
    if (state.timer.intervalId) { clearInterval(state.timer.intervalId); state.timer.intervalId = null; }
  }

  function resetTimer() {
    state.timer.totalMs = computeIntervalMs();
    state.timer.remainingMs = state.timer.totalMs;
    state.timer.endAt = state.timer.running ? Date.now() + state.timer.totalMs : null;
    updateTimerUI();
  }

  function startAutoTimer() {
    if (AudioEngine) AudioEngine.ensureContext();
    clearTimerLoops();
    state.timer.enabled = true;
    state.timer.running = true;
    if (state.timer.remainingMs <= 0) state.timer.remainingMs = computeIntervalMs();
    state.timer.endAt = Date.now() + state.timer.remainingMs;
    state.timer.intervalId = setInterval(checkAutoTimerProgress, 200);
    state.timer.rafId = requestAnimationFrame(tickTimer);
    render();
  }

  function pauseAutoTimer() {
    if (state.timer.endAt !== null) {
      state.timer.remainingMs = Math.max(0, state.timer.endAt - Date.now());
    }
    state.timer.running = false;
    state.timer.endAt = null;
    clearTimerLoops();
    updateTimerUI();
    render();
  }

  function checkAutoTimerProgress() {
    if (!state.timer.running || state.timer.endAt === null) return false;
    const raw = state.timer.endAt - Date.now();
    state.timer.remainingMs = Math.max(0, raw);
    if (raw <= 0) {
      shiftOneReel(false);
      state.timer.totalMs = computeIntervalMs();
      state.timer.remainingMs = state.timer.totalMs;
      state.timer.endAt = Date.now() + state.timer.totalMs;
    }
    updateTimerUI();
    return true;
  }

  function tickTimer() {
    if (!checkAutoTimerProgress()) return;
    state.timer.rafId = requestAnimationFrame(tickTimer);
  }

  function updateTimerUI() {
    const ratio = state.timer.totalMs > 0
      ? Math.max(0, Math.min(1, 1 - state.timer.remainingMs / state.timer.totalMs))
      : 0;
    if (!state.session.active) {
      dom.stageProgressFill.style.transform = `scaleX(${ratio})`;
      dom.railTimerReadout.textContent = formatMmSs(state.timer.remainingMs);
    }
    dom.timerReadout.textContent = `${(state.timer.remainingMs / 1000).toFixed(1)}s`;
  }

  // --------------------------------------------------------------------------
  // 8. Sparks Journal & Branded PNG Prompt Card Export
  // --------------------------------------------------------------------------
  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }

  function saveSpark(note = "") {
    const combo = {};
    if (state.mode === "arc" && state.arc.length === 3) {
      combo["Part 1"] = `${state.arc[0].body.title} · ${state.arc[0].effort.title}`;
      combo["Part 2"] = `${state.arc[1].shape.title} · ${state.arc[1].effort.title}`;
      combo["Part 3"] = `${state.arc[2].effort.title} · ${state.arc[2].catalyst.title}`;
    } else if (state.focusOne && state.mode !== "mismatch") {
      const m = REEL_META.find((x) => x.id === state.focusReelId);
      const it = state.reels[state.focusReelId].item;
      if (m && it) combo[m.label] = it.title;
    } else {
      getAllowedReelIds().forEach((id) => {
        const m = REEL_META.find((x) => x.id === id);
        if (state.reels[id].active && state.reels[id].item) combo[m.label] = state.reels[id].item.title;
      });
      if (state.mode === "mismatch") {
        if (state.mismatch.a.effort) combo["Partner A"] = `${state.mismatch.a.effort.title} · ${state.mismatch.a.catalyst.title}`;
        if (state.mismatch.b.effort) combo["Partner B"] = `${state.mismatch.b.effort.title} · ${state.mismatch.b.catalyst.title}`;
      }
    }

    state.sparks.unshift({
      id: Date.now(),
      timestamp: new Date().toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }),
      mode: state.mode,
      scope: state.scope,
      combo,
      note: note.trim()
    });
    persistSparks();
    if (AudioEngine) AudioEngine.playLock();
    renderSparks();
    showToast("Saved to Sparks Journal");
  }

  function exportSparksMarkdown() {
    if (state.sparks.length === 0) return;
    const lines = ["# Movement Catalyst — Fleur de Dance Sparks Log", ""];
    state.sparks.forEach((s, idx) => {
      lines.push(`## Spark ${state.sparks.length - idx} (${s.timestamp} · ${s.mode})`);
      Object.entries(s.combo).forEach(([k, v]) => lines.push(`- **${k}:** ${v}`));
      if (s.note) lines.push(`- **Note:** ${s.note}`);
      lines.push("");
    });
    const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `FleurDeDance-Movement-Catalyst-Sparks-${new Date().toISOString().slice(0, 10)}.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function wrapCanvasText(ctx, text, x, y, maxW, lineH) {
    const words = text.split(/\s+/);
    let line = "";
    let curY = y;
    for (let i = 0; i < words.length; i++) {
      const test = line ? `${line} ${words[i]}` : words[i];
      if (ctx.measureText(test).width > maxW && line) {
        ctx.fillText(line, x, curY);
        line = words[i];
        curY += lineH;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, x, curY);
    return curY;
  }

  function exportPromptCardPng() {
    const width = 1080;
    const height = 1350;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const lens = state.focusReelId || "effort";
    const meta = LENS_META[lens] || LENS_META.effort;
    const item = state.reels[lens].item || LIBRARY.effort[0];

    ctx.fillStyle = "#0b0c10";
    ctx.fillRect(0, 0, width, height);

    // Ambient radial glow
    const rad = ctx.createRadialGradient(width * 0.72, height * 0.34, 40, width * 0.72, height * 0.34, 620);
    rad.addColorStop(0, `rgba(${meta.rgb}, 0.28)`);
    rad.addColorStop(1, "rgba(11, 12, 16, 0)");
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, width, height);

    // Sacred geometry ring motif
    ctx.save();
    ctx.translate(width * 0.5, height * 0.35);
    ctx.strokeStyle = `rgba(${meta.rgb}, 0.32)`;
    ctx.lineWidth = 2;
    [130, 210, 290].forEach((r) => {
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.restore();

    // Gallery frame
    ctx.strokeStyle = "rgba(226, 192, 120, 0.42)";
    ctx.lineWidth = 2;
    ctx.strokeRect(44, 44, width - 88, height - 88);

    // Brand header
    ctx.fillStyle = "#e2c078";
    ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = "center";
    ctx.fillText("MOVEMENT CATALYST  ·  FLEUR DE DANCE", width / 2, 108);

    // Prompt content
    ctx.textAlign = "left";
    const leftX = 92;
    const maxW = width - 184;

    ctx.fillStyle = meta.color;
    ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(item.tag.toUpperCase(), leftX, 740);

    ctx.fillStyle = "#f6f2ea";
    ctx.font = '700 84px "Cinzel", Georgia, serif';
    let nextY = wrapCanvasText(ctx, item.title, leftX, 835, maxW, 92);

    ctx.fillStyle = "rgba(236, 229, 217, 0.85)";
    ctx.font = 'italic 500 38px "Cormorant Garamond", Georgia, serif';
    nextY = wrapCanvasText(ctx, item.cue, leftX, nextY + 64, maxW, 48);

    ctx.strokeStyle = `rgba(${meta.rgb}, 0.55)`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(leftX, nextY + 42);
    ctx.lineTo(width - leftX, nextY + 42);
    ctx.stroke();

    ctx.fillStyle = "#e2c078";
    ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
    const isPartner = state.mode === "partner" || state.mode === "mismatch";
    ctx.fillText(isPartner ? "PARTNER / WCS CUE" : "SOLO STUDIO CUE", leftX, nextY + 86);

    ctx.fillStyle = "#f6f2ea";
    ctx.font = '500 28px "Plus Jakarta Sans", sans-serif';
    wrapCanvasText(ctx, isPartner ? item.partner : item.solo, leftX, nextY + 132, maxW, 40);

    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(226, 192, 120, 0.72)";
    ctx.font = '500 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText("fleurdedance.com/movement-games", width / 2, height - 74);

    try {
      const link = document.createElement("a");
      link.download = `movement-catalyst-${item.id}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch {
      // Ignore restricted canvas downloads
    }
  }

  function renderSparks() {
    dom.sparkCount.textContent = String(state.sparks.length);
    if (state.sparks.length === 0) {
      dom.sparksList.innerHTML =
        '<div class="spark-empty">No sparks saved yet. Tap Spark beside NEW PROMPT whenever something clicks.</div>';
      return;
    }
    dom.sparksList.innerHTML = "";
    state.sparks.forEach((s) => {
      const item = document.createElement("div");
      item.className = "spark-item";
      const main = document.createElement("div");
      main.innerHTML = `
        <div class="spark-meta">${escapeHtml(s.timestamp)} · ${escapeHtml(s.mode)}</div>
        <div class="spark-tags">
          ${Object.entries(s.combo)
            .map(([k, v]) => `<span class="spark-tag"><strong>${escapeHtml(k)}:</strong> ${escapeHtml(v)}</span>`)
            .join("")}
        </div>
        ${s.note ? `<div class="spark-note">“${escapeHtml(s.note)}”</div>` : ""}
      `;
      const del = document.createElement("button");
      del.type = "button";
      del.className = "card-icon-btn";
      del.setAttribute("aria-label", "Delete spark");
      del.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;
      del.addEventListener("click", () => {
        state.sparks = state.sparks.filter((x) => x.id !== s.id);
        persistSparks();
        renderSparks();
      });
      item.append(main, del);
      dom.sparksList.appendChild(item);
    });
  }

  // --------------------------------------------------------------------------
  // 9. Popovers, Drawer & Why-It-Works Peek
  // --------------------------------------------------------------------------
  function closeAllPopovers() {
    [
      { btn: dom.modeMenuBtn, pop: dom.modePopover },
      { btn: dom.timerPopoverBtn, pop: dom.timerPopover }
    ].forEach(({ btn, pop }) => {
      if (pop) pop.hidden = true;
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  }

  function togglePopover(btn, pop) {
    const wasHidden = pop.hidden;
    closeAllPopovers();
    if (wasHidden) {
      pop.hidden = false;
      btn.setAttribute("aria-expanded", "true");
    }
  }

  function openStudioDrawer(tabName = "controls") {
    closeAllPopovers();
    closeWhyPeek();
    dom.studioDrawerBackdrop.hidden = false;
    dom.studioDrawer.hidden = false;
    dom.studioDrawerBtn.setAttribute("aria-expanded", "true");
    switchDrawerTab(tabName);
  }

  function closeStudioDrawer() {
    dom.studioDrawerBackdrop.hidden = true;
    dom.studioDrawer.hidden = true;
    dom.studioDrawerBtn.setAttribute("aria-expanded", "false");
  }

  function switchDrawerTab(tabName) {
    dom.drawerTabs.forEach((tab) => {
      const active = tab.dataset.drawerTab === tabName;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    dom.drawerPanels.forEach((panel) => {
      panel.hidden = panel.dataset.tabPanel !== tabName;
    });
  }

  function openWhyPeek() {
    const lens = state.focusReelId;
    const item = state.reels[lens].item;
    if (!item) return;
    closeAllPopovers();
    const meta = REEL_META.find((m) => m.id === lens);
    dom.whyPeekEyebrow.textContent = `${meta ? meta.label : lens} · ${item.tag}`;
    dom.whyPeekTitle.textContent = item.title;
    dom.whyPeekExplain.textContent = EXPLAIN[item.id] || item.cue;

    const opp = item.oppositeId ? findItemById(lens, item.oppositeId) : null;
    const poolIds = new Set(getPool(lens).map((x) => x.id));
    if (opp && poolIds.has(opp.id)) {
      dom.whyPeekOppositeRow.hidden = false;
      dom.whyPeekFlipBtn.textContent = `⇄ Flip to ${opp.title}`;
    } else {
      dom.whyPeekOppositeRow.hidden = true;
    }
    dom.whyPeekBackdrop.hidden = false;
  }

  function closeWhyPeek() {
    dom.whyPeekBackdrop.hidden = true;
  }

  // --------------------------------------------------------------------------
  // 10. Main Render Engine
  // --------------------------------------------------------------------------
  function buildSynthesisText() {
    const active = REEL_META.filter((m) => state.reels[m.id].active && state.reels[m.id].item);
    if (active.length === 0) return "Activate a movement lens to build a studio combination.";
    const parts = active.map((m) => {
      const it = state.reels[m.id].item;
      if (m.id === "body") return `initiate via <strong>${escapeHtml(it.title)}</strong>`;
      if (m.id === "effort") return `charge with <strong>${escapeHtml(it.title)}</strong>`;
      if (m.id === "shape") return `sculpt <strong>${escapeHtml(it.title)}</strong>`;
      if (m.id === "space") return `inhabit <strong>${escapeHtml(it.title)}</strong>`;
      return `shift through <strong>${escapeHtml(it.title)}</strong>`;
    });
    const prefix = state.mode === "partner" ? "Partner phrase: " : "Studio phrase: ";
    return prefix + parts.join(", ") + ".";
  }

  function render() {
    const isArc = state.mode === "arc";
    const isMismatch = state.mode === "mismatch";
    const isPartner = state.mode === "partner" || isMismatch;
    const isSpotlight = !isArc && !isMismatch && state.focusOne;

    dom.appShell.dataset.mode = state.mode;
    dom.appShell.dataset.view = state.focusOne ? "one" : "all";
    dom.appShell.dataset.lens = state.focusReelId;

    // Top Rail Mode Pill
    const modeLabels = {
      solo: state.focusOne ? "Solo Flow" : "Solo · 5 Reels",
      partner: state.focusOne ? "Partner / WCS" : "Partner · 5 Reels",
      mismatch: "Secret Mismatch",
      arc: "3-Part Phrase"
    };
    dom.modePillLabel.textContent = modeLabels[state.mode] || "Solo Flow";

    dom.modeOptBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.modeSelect === state.mode));
    dom.popoverViewSection.hidden = isArc || isMismatch;
    dom.viewSelectBtns.forEach((b) => {
      const act = b.dataset.viewSelect === (state.focusOne ? "one" : "all");
      b.classList.toggle("is-active", act);
      b.setAttribute("aria-pressed", String(act));
    });
    dom.scopeSelectBtns.forEach((b) => {
      const act = b.dataset.scopeSelect === state.scope;
      b.classList.toggle("is-active", act);
      b.setAttribute("aria-pressed", String(act));
    });

    // Timer & Session Indicators
    const timingActive = state.session.active || (state.timer.enabled && state.timer.running);
    dom.stageProgressTrack.hidden = !timingActive;
    dom.railTimerReadout.hidden = !timingActive;
    dom.timerPopoverBtn.classList.toggle("is-active", timingActive || state.timer.enabled);
    dom.sessionBanner.hidden = !state.session.active;

    dom.btnTimerToggle.classList.toggle("is-active", state.timer.enabled);
    dom.btnTimerToggle.setAttribute("aria-pressed", String(state.timer.enabled));
    dom.timerToggleText.textContent = state.timer.enabled ? "On" : "Off";
    dom.timerLiveRow.hidden = !state.timer.enabled;
    dom.btnTimerPause.textContent = state.timer.running ? "Pause" : "Resume";
    dom.bpmRow.hidden = !state.timer.intervalMode.startsWith("counts");
    dom.bpmInput.value = String(state.timer.bpm);
    dom.durBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.interval === state.timer.intervalMode));
    dom.presetBtns.forEach((b) => b.classList.toggle("is-running", state.session.active && state.session.presetId === b.dataset.preset));

    // Sound & Drawer Indicators
    dom.btnSound.setAttribute("aria-pressed", String(state.soundOn));
    dom.btnSound.classList.toggle("is-active", state.soundOn);
    if (AudioEngine) AudioEngine.setEnabled(state.soundOn);

    dom.btnTheme.setAttribute("aria-pressed", String(state.theme === "light"));
    dom.btnTheme.classList.toggle("is-active", state.theme === "light");
    dom.themeStateText.textContent = state.theme === "light" ? "Light" : "Dark";

    dom.btnFloorMode.setAttribute("aria-pressed", String(state.floorMode));
    dom.btnFloorMode.classList.toggle("is-active", state.floorMode);
    dom.floorStateText.textContent = state.floorMode ? "On" : "Off";

    dom.btnToggleHabitMode.setAttribute("aria-pressed", String(state.habitMode));
    dom.btnToggleHabitMode.classList.toggle("is-active", state.habitMode);
    dom.habitToggleText.textContent = state.habitMode ? "On" : "Off";
    dom.habitTabDot.hidden = !state.habitMode;

    let badgeCount = 0;
    if (state.habitMode) badgeCount++;
    if (state.scope !== "bess") badgeCount++;
    dom.drawerCountBadge.hidden = badgeCount === 0;
    dom.drawerCountBadge.textContent = String(badgeCount);

    // Stage Visibility
    dom.spotlightView.hidden = !isSpotlight;
    dom.matrixView.hidden = !(!isArc && !isMismatch && !state.focusOne);
    dom.mismatchView.hidden = !isMismatch;
    dom.arcView.hidden = !isArc;

    // Action Dock Labels
    dom.spinBtnLabel.textContent = isArc
      ? "NEW 3-PART ARC"
      : isMismatch
        ? "DEAL NEW SECRET"
        : isSpotlight
          ? "NEW PROMPT"
          : "SPIN UNLOCKED";

    if (isSpotlight) {
      const lens = state.focusReelId;
      const r = state.reels[lens];
      const item = r.item;

      // Render integrated 5-lens selector pills
      dom.lensStrip.innerHTML = REEL_META.map((m) => {
        const meta = LENS_META[m.id];
        const active = m.id === lens;
        return `<button type="button" class="lens-pill ${active ? "is-active" : ""}" data-lens-pick="${m.id}" role="tab" aria-selected="${active}" style="--pill-c:${meta.color};--pill-rgb:${meta.rgb};"><span class="lens-pill-dot"></span><span>${m.label}</span></button>`;
      }).join("");

      dom.spotlightCard.classList.toggle("is-locked", r.locked);
      dom.btnSpotlightLock.setAttribute("aria-pressed", String(r.locked));
      dom.btnUndo.disabled = state.history.length === 0;

      if (item) {
        dom.spotlightGlyph.innerHTML = LENS_SVGS[lens] || "";
        dom.spotlightTag.textContent = item.tag;
        dom.spotlightTitle.textContent = item.title;
        dom.spotlightCue.textContent = item.cue;
        dom.spotlightActionLabel.textContent = isPartner ? "Partner / WCS Cue" : "Solo Studio Cue";
        dom.spotlightActionText.textContent = isPartner ? item.partner : item.solo;

        const scopeLabel =
          state.scope === "bess" ? "Laban Essentials" : state.scope === "deep" ? "Deep Lab" : "All 91 Prompts";
        dom.spotlightFootMeta.textContent = `${scopeLabel} · ${state.habitMode ? "Habit-Breaker On" : "Free Flow"}`;

        const opp = item.oppositeId ? findItemById(lens, item.oppositeId) : null;
        const poolIds = new Set(getPool(lens).map((x) => x.id));
        dom.flipLabel.textContent = opp && poolIds.has(opp.id) ? shortLabel(opp.title) : "Flip";
      }
    } else {
      dom.flipLabel.textContent = isArc ? "Reroll" : "Flip All";
    }

    // All 5 Reels Matrix View
    if (!isArc && !isMismatch && !state.focusOne) {
      dom.reelsGrid.innerHTML = REEL_META.map((m) => {
        const r = state.reels[m.id];
        const meta = LENS_META[m.id];
        const item = r.item;
        const cueText = item ? (isPartner ? item.partner : item.solo) : "";
        const opp = item && item.oppositeId ? findItemById(m.id, item.oppositeId) : null;
        const poolIds = new Set(getPool(m.id).map((x) => x.id));
        const oppShort = opp && poolIds.has(opp.id) ? shortLabel(opp.title) : "Contrast";

        return `
          <article class="mini-reel-card ${r.locked ? "is-locked" : ""} ${r.active ? "" : "is-muted"}" style="--rc-color:${meta.color};--rc-rgb:${meta.rgb};" data-reel="${m.id}">
            <div>
              <div class="mini-reel-head">
                <span class="mini-reel-badge">${m.label}</span>
                <div class="mini-reel-btns">
                  <button type="button" class="mini-icon-btn" data-action="focus" data-reel="${m.id}" title="Spotlight ${m.label}">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2" fill="currentColor"/></svg>
                  </button>
                  <button type="button" class="mini-icon-btn ${r.locked ? "is-locked" : ""}" data-action="lock" data-reel="${m.id}" title="Lock ${m.label}">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="${r.locked ? "M8 11V7a4 4 0 0 1 8 0v4" : "M8 11V7a4 4 0 0 1 7.6-1.6"}"/></svg>
                  </button>
                  <button type="button" class="mini-icon-btn" data-action="spin" data-reel="${m.id}" title="Re-spin ${m.label}">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a9 9 0 1 1-2.6-6.3L21 8"/><polyline points="21 3 21 8 16 8"/></svg>
                  </button>
                </div>
              </div>
              <h3 class="mini-reel-title">${item ? escapeHtml(item.title) : "—"}</h3>
              <p class="mini-reel-cue">${escapeHtml(cueText)}</p>
            </div>
            <div class="mini-reel-foot">
              <span>${r.locked ? "Locked" : m.subtitle}</span>
              ${item && r.active ? `<button type="button" class="mini-flip-btn" data-action="flip" data-reel="${m.id}">⇄ ${escapeHtml(oppShort)}</button>` : ""}
            </div>
          </article>
        `;
      }).join("");
      dom.synthesisPrompt.innerHTML = buildSynthesisText();
    }

    // Secret Mismatch View
    if (isMismatch) {
      ["a", "b"].forEach((p) => {
        const key = p.toUpperCase();
        const data = state.mismatch[p];
        const shield = dom[`shield${key}`];
        const list = dom[`list${key}`];
        const btn = dom[`btnToggle${key}`];
        shield.hidden = data.revealed;
        list.hidden = !data.revealed;
        btn.textContent = data.revealed ? "Hide" : "Peek";
        if (data.effort && data.catalyst) {
          list.innerHTML = `
            <div class="secret-slot" style="--slot-c:var(--effort-c);">
              <small>Secret Effort</small>
              <strong>${escapeHtml(data.effort.title)}</strong>
              <p>${escapeHtml(data.effort.partner)}</p>
            </div>
            <div class="secret-slot" style="--slot-c:var(--catalyst-c);">
              <small>Secret Catalyst</small>
              <strong>${escapeHtml(data.catalyst.title)}</strong>
              <p>${escapeHtml(data.catalyst.partner)}</p>
            </div>
          `;
        }
      });
      const sharedParts = ["body", "shape", "space"]
        .filter((id) => state.reels[id].item)
        .map((id) => `<span>${id.toUpperCase()}: <strong>${escapeHtml(state.reels[id].item.title)}</strong></span>`);
      dom.mismatchSharedStrip.innerHTML = `<span>Shared Floor:</span> ${sharedParts.join(" · ")}`;
    }

    // 3-Part Choreographic Phrase View
    if (isArc) {
      dom.arcGrid.innerHTML = state.arc
        .map((part) => {
          const rows = [];
          if (part.body) rows.push({ lbl: "Body", c: "var(--body-c)", item: part.body });
          if (part.shape) rows.push({ lbl: "Shape", c: "var(--shape-c)", item: part.shape });
          if (part.effort) rows.push({ lbl: "Effort", c: "var(--effort-c)", item: part.effort });
          if (part.space) rows.push({ lbl: "Space", c: "var(--space-c)", item: part.space });
          if (part.catalyst) rows.push({ lbl: "Catalyst", c: "var(--catalyst-c)", item: part.catalyst });
          return `
            <article class="arc-card">
              <span class="arc-beat-tag">${escapeHtml(part.beat)}</span>
              <p class="arc-note">${escapeHtml(part.note)}</p>
              <div class="arc-rows">
                ${rows
                  .map(
                    (r) => `
                  <div class="arc-row" style="--row-c:${r.c};">
                    <small>${r.lbl}</small>
                    <strong>${escapeHtml(r.item.title)}</strong>
                    <span>${escapeHtml(r.item.solo)}</span>
                  </div>`
                  )
                  .join("")}
              </div>
            </article>
          `;
        })
        .join("");
    }

    renderSparks();
    if (prefersReducedMotion) drawKineticFrame();
  }

  // --------------------------------------------------------------------------
  // 11. Event Listeners
  // --------------------------------------------------------------------------
  const returnToStart = (e) => {
    stopAllMediaAndTimers();
    closeAllPopovers();
    closeStudioDrawer();
    dom.appShell.dataset.welcome = "open";
    if (e && e.currentTarget) e.currentTarget.blur();
  };
  dom.brandHomeBtn.addEventListener("click", returnToStart);
  const backStartBtn = document.getElementById("backStartBtn");
  if (backStartBtn) backStartBtn.addEventListener("click", returnToStart);

  dom.modeMenuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    togglePopover(dom.modeMenuBtn, dom.modePopover);
  });

  dom.timerPopoverBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    togglePopover(dom.timerPopoverBtn, dom.timerPopover);
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".popover-anchor")) closeAllPopovers();
  });

  dom.modeOptBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      stopSession();
      setMode(btn.dataset.modeSelect);
      if (state.mode === "arc") generatePhraseArc(true);
      else spinUnlocked(true, { includeMismatch: false });
      closeAllPopovers();
    });
  });

  dom.viewSelectBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      setView(btn.dataset.viewSelect);
      closeAllPopovers();
    });
  });

  dom.scopeSelectBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      setScope(btn.dataset.scopeSelect);
    });
  });

  dom.presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => startPreset(btn.dataset.preset));
  });

  dom.btnTimerToggle.addEventListener("click", () => {
    if (state.timer.enabled) {
      state.timer.enabled = false;
      pauseAutoTimer();
    } else {
      resetTimer();
      startAutoTimer();
    }
  });

  dom.durBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.timer.intervalMode = btn.dataset.interval;
      resetTimer();
      if (!state.timer.enabled) startAutoTimer();
      else render();
    });
  });

  dom.bpmInput.addEventListener("input", (e) => {
    state.timer.bpm = Math.max(50, Math.min(200, Number(e.target.value) || 102));
    persistPrefs();
    resetTimer();
  });

  dom.btnTapTempo.addEventListener("click", () => {
    const now = performance.now();
    state.timer.taps = state.timer.taps.filter((t) => now - t < 1800);
    const last = state.timer.taps[state.timer.taps.length - 1];
    if (!last || now - last >= 220) state.timer.taps.push(now);
    if (state.timer.taps.length >= 2) {
      const diffs = [];
      for (let i = 1; i < state.timer.taps.length; i++) diffs.push(state.timer.taps[i] - state.timer.taps[i - 1]);
      diffs.sort((a, b) => a - b);
      const mid = Math.floor(diffs.length / 2);
      const med = diffs.length % 2 === 1 ? diffs[mid] : (diffs[mid - 1] + diffs[mid]) / 2;
      state.timer.bpm = Math.max(50, Math.min(200, Math.round(60000 / med)));
      persistPrefs();
      resetTimer();
      render();
    }
    if (AudioEngine) AudioEngine.playLock();
  });

  dom.btnTimerPause.addEventListener("click", () => {
    if (state.timer.running) pauseAutoTimer();
    else startAutoTimer();
  });

  dom.btnSessionPause.addEventListener("click", () => {
    const s = state.session;
    if (!s.active) return;
    clearSessionLoops();
    if (!s.paused && s.endAt !== null) {
      s.remainingMs = Math.max(0, s.endAt - Date.now());
      s.endAt = null;
    }
    s.paused = !s.paused;
    dom.btnSessionPause.textContent = s.paused ? "Resume" : "Pause";
    if (!s.paused) {
      s.endAt = Date.now() + Math.max(100, s.remainingMs);
      s.intervalId = setInterval(checkSessionProgress, 250);
      s.rafId = requestAnimationFrame(tickSession);
    }
  });
  dom.btnSessionNext.addEventListener("click", () => {
    if (state.session.active) launchSessionPhase(state.session.phaseIdx + 1);
  });
  dom.btnSessionStop.addEventListener("click", stopSession);

  dom.btnSound.addEventListener("click", (e) => {
    state.soundOn = !state.soundOn;
    persistPrefs();
    render();
    if (state.soundOn && AudioEngine) AudioEngine.playLock();
    e.currentTarget.blur();
  });

  // Lens Strip & Card Controls
  dom.lensStrip.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-lens-pick]");
    if (!btn) return;
    state.focusReelId = btn.dataset.lensPick;
    state.reels[state.focusReelId].active = true;
    if (!state.reels[state.focusReelId].item) spinReel(state.focusReelId);
    if (AudioEngine) AudioEngine.playLensTone(state.focusReelId, 0.72);
    animateSpotlight("is-spinning");
    render();
  });

  dom.btnWhyItWorks.addEventListener("click", () => openWhyPeek());
  dom.whyPeekCloseBtn.addEventListener("click", closeWhyPeek);
  dom.whyPeekBackdrop.addEventListener("click", (e) => {
    if (e.target === dom.whyPeekBackdrop) closeWhyPeek();
  });
  dom.whyPeekFlipBtn.addEventListener("click", () => {
    closeWhyPeek();
    flipReel(state.focusReelId);
  });
  dom.whyOpenRefBtn.addEventListener("click", () => {
    closeWhyPeek();
    openStudioDrawer("reference");
  });

  dom.btnUndo.addEventListener("click", () => undoPrompt());
  dom.btnSpotlightLock.addEventListener("click", () => {
    const r = state.reels[state.focusReelId];
    r.locked = !r.locked;
    if (AudioEngine) AudioEngine.playLock();
    render();
  });
  dom.btnExpandFive.addEventListener("click", () => setView("all"));

  // Matrix Actions
  dom.reelsGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const reelId = btn.dataset.reel;
    const act = btn.dataset.action;
    if (act === "focus") {
      state.focusReelId = reelId;
      setView("one");
    } else if (act === "lock") {
      state.reels[reelId].locked = !state.reels[reelId].locked;
      if (AudioEngine) AudioEngine.playLock();
      render();
    } else if (act === "spin") {
      state.reels[reelId].locked = false;
      state.reels[reelId].active = true;
      pushHistory();
      spinReel(reelId);
      if (AudioEngine) AudioEngine.playLensTone(reelId);
      render();
    } else if (act === "flip") {
      flipReel(reelId);
    }
  });

  dom.btnShiftOne.addEventListener("click", () => shiftOneReel(false));
  dom.btnUnlockAll.addEventListener("click", () => {
    REEL_META.forEach((m) => {
      state.reels[m.id].locked = false;
      state.reels[m.id].active = true;
    });
    if (AudioEngine) AudioEngine.playLock();
    render();
  });
  dom.btnCopySynthesis.addEventListener("click", async () => {
    const text = dom.synthesisPrompt.textContent;
    try {
      await navigator.clipboard.writeText(text);
      showToast("Studio combination copied");
    } catch {
      showToast("Copy unavailable in this browser");
    }
  });

  // Secret Mismatch Reveals
  ["A", "B"].forEach((k) => {
    const key = k.toLowerCase();
    const other = key === "a" ? "b" : "a";
    const toggle = () => {
      const next = !state.mismatch[key].revealed;
      state.mismatch[key].revealed = next;
      if (next) state.mismatch[other].revealed = false;
      if (AudioEngine) AudioEngine.playLock();
      render();
    };
    dom[`btnToggle${k}`].addEventListener("click", toggle);
    dom[`shield${k}`].addEventListener("click", toggle);
  });

  // Primary Action Dock
  dom.btnFlipAll.addEventListener("click", (e) => {
    if (AudioEngine) AudioEngine.ensureContext();
    flipAll(false);
    e.currentTarget.blur();
  });
  dom.btnSpinAll.addEventListener("click", (e) => {
    if (AudioEngine) AudioEngine.ensureContext();
    spinUnlocked(true);
    e.currentTarget.blur();
  });
  dom.btnQuickSpark.addEventListener("click", (e) => {
    saveSpark("");
    e.currentTarget.blur();
  });

  // Drawer Controls
  dom.studioDrawerBtn.addEventListener("click", () => openStudioDrawer("controls"));
  dom.closeDrawerBtn.addEventListener("click", closeStudioDrawer);
  dom.studioDrawerBackdrop.addEventListener("click", closeStudioDrawer);
  dom.drawerTabs.forEach((tab) => {
    tab.addEventListener("click", () => switchDrawerTab(tab.dataset.drawerTab));
  });

  dom.btnTheme.addEventListener("click", () => setTheme(state.theme === "dark" ? "light" : "dark"));
  dom.btnFloorMode.addEventListener("click", () => setFloorMode(!state.floorMode));
  dom.exitFloorBtn.addEventListener("click", () => setFloorMode(false));
  dom.btnSurpriseLens.addEventListener("click", surpriseLens);
  dom.btnExportCard.addEventListener("click", exportPromptCardPng);
  dom.btnPrint.addEventListener("click", () => window.print());
  dom.btnRestart.addEventListener("click", restartStudio);

  // Habit-Breaker
  dom.habitOptionGroups.forEach((group) => {
    const key = group.dataset.habitGroup;
    group.querySelectorAll(".habit-chip").forEach((chip) => {
      if (state.habits[key] === chip.dataset.val) chip.classList.add("selected");
    });
    group.addEventListener("click", (e) => {
      const chip = e.target.closest(".habit-chip");
      if (!chip) return;
      const val = chip.dataset.val;
      state.habits[key] = state.habits[key] === val ? null : val;
      group.querySelectorAll(".habit-chip").forEach((c) => {
        c.classList.toggle("selected", c.dataset.val === state.habits[key]);
      });
      persistHabits();
      state.habitMode = Object.values(state.habits).some(Boolean);
      persistPrefs();
      render();
    });
  });

  dom.btnToggleHabitMode.addEventListener("click", () => {
    if (!state.habitMode && !Object.values(state.habits).some(Boolean)) {
      showToast("Select at least one comfort default below first");
      return;
    }
    state.habitMode = !state.habitMode;
    persistPrefs();
    render();
  });

  // Sparks Drawer Listeners
  dom.btnSaveSparkNow.addEventListener("click", () => {
    saveSpark(dom.sparkNoteInput.value);
    dom.sparkNoteInput.value = "";
  });
  dom.sparkNoteInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      saveSpark(dom.sparkNoteInput.value);
      dom.sparkNoteInput.value = "";
    }
  });
  dom.btnExportSparks.addEventListener("click", exportSparksMarkdown);

  let clearConfirmTimer = null;
  dom.btnClearSparks.addEventListener("click", () => {
    if (!state.sparks.length) return;
    if (dom.btnClearSparks.dataset.confirm !== "1") {
      dom.btnClearSparks.dataset.confirm = "1";
      dom.btnClearSparks.textContent = "Tap Again";
      clearTimeout(clearConfirmTimer);
      clearConfirmTimer = setTimeout(() => {
        dom.btnClearSparks.dataset.confirm = "0";
        dom.btnClearSparks.textContent = "Clear All";
      }, 2800);
      return;
    }
    clearTimeout(clearConfirmTimer);
    dom.btnClearSparks.dataset.confirm = "0";
    dom.btnClearSparks.textContent = "Clear All";
    state.sparks = [];
    persistSparks();
    renderSparks();
    showToast("Cleared all saved sparks");
  });

  // Welcome Gate Listeners
  dom.welcomePathCards.forEach((card) => {
    card.addEventListener("click", () => {
      state.welcomeChoice = card.dataset.welcomePath;
      dom.welcomePathCards.forEach((c) => {
        const selected = c === card;
        c.classList.toggle("is-selected", selected);
        c.setAttribute("aria-checked", String(selected));
      });
    });
  });

  dom.welcomeEnterBtn.addEventListener("click", () => {
    if (AudioEngine) AudioEngine.ensureContext();
    state.welcomed = true;
    dom.appShell.dataset.welcome = "closed";
    if (state.welcomeChoice === "partner") {
      setMode("partner");
      state.focusOne = true;
    } else if (state.welcomeChoice === "arc") {
      setMode("arc");
      generatePhraseArc(false);
    } else {
      setMode("solo");
      state.focusOne = true;
    }
    persistPrefs();
    if (AudioEngine) AudioEngine.playLensTone(state.focusReelId, 0.85);
    render();
  });

  if (dom.welcomeEnterProBtn) {
    dom.welcomeEnterProBtn.addEventListener("click", () => {
      if (AudioEngine) AudioEngine.ensureContext();
      state.welcomed = true;
      dom.appShell.dataset.welcome = "closed";
      setMode("solo");
      state.focusOne = false;
      setScope("deep");
      persistPrefs();
      if (AudioEngine) AudioEngine.playLensTone(state.focusReelId, 0.85);
      render();
    });
  }

  if (dom.btnWhyItWorks && dom.whyHintNote) {
    dom.btnWhyItWorks.addEventListener("click", () => {
      dom.whyHintNote.hidden = true;
    });
  }

  // Session Complete Overlay Listeners
  dom.completeSaveSparkBtn.addEventListener("click", () => {
    saveSpark(dom.completeNoteInput.value || "Completed Studio Session");
    dom.completeNoteInput.value = "";
  });
  dom.completeAgainBtn.addEventListener("click", () => {
    dom.completeOverlay.hidden = true;
  });
  dom.completeExportBtn.addEventListener("click", exportPromptCardPng);

  // Safe Keyboard Shortcuts
  window.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "Escape") {
      if (!dom.whyPeekBackdrop.hidden) { closeWhyPeek(); return; }
      if (!dom.studioDrawer.hidden) { closeStudioDrawer(); return; }
      if (!dom.completeOverlay.hidden) { dom.completeOverlay.hidden = true; return; }
      closeAllPopovers();
      if (state.floorMode) setFloorMode(false);
      return;
    }
    if (dom.appShell.dataset.welcome === "open") return;
    if (!dom.studioDrawer.hidden || !dom.whyPeekBackdrop.hidden || !dom.completeOverlay.hidden) return;
    const tag = e.target && e.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (e.target && e.target.isContentEditable)) return;

    if (e.code === "Space" && !e.repeat) {
      if ((tag === "BUTTON" || tag === "A") && e.target !== dom.btnSpinAll) return;
      e.preventDefault();
      dom.btnSpinAll.classList.add("is-pressed");
      if (AudioEngine) AudioEngine.ensureContext();
      spinUnlocked(true);
    } else if (e.key.toLowerCase() === "f" && !e.repeat) {
      flipAll(false);
    } else if (e.key.toLowerCase() === "s" && !e.repeat) {
      saveSpark("");
    } else if (e.key.toLowerCase() === "z" && !e.repeat) {
      undoPrompt();
    } else if (e.key.toLowerCase() === "o" && !e.repeat) {
      setView(state.focusOne ? "all" : "one");
    } else if (e.key.toLowerCase() === "v" && !e.repeat) {
      setFloorMode(!state.floorMode);
    } else if (e.key.toLowerCase() === "m" && !e.repeat) {
      shiftOneReel(false);
    } else if (state.focusOne && e.key === "ArrowRight") {
      const idx = REEL_META.findIndex((m) => m.id === state.focusReelId);
      state.focusReelId = REEL_META[(idx + 1) % REEL_META.length].id;
      if (AudioEngine) AudioEngine.playLensTone(state.focusReelId, 0.7);
      animateSpotlight("is-spinning");
      render();
    } else if (state.focusOne && e.key === "ArrowLeft") {
      const idx = REEL_META.findIndex((m) => m.id === state.focusReelId);
      state.focusReelId = REEL_META[(idx - 1 + REEL_META.length) % REEL_META.length].id;
      if (AudioEngine) AudioEngine.playLensTone(state.focusReelId, 0.7);
      animateSpotlight("is-spinning");
      render();
    } else if (["1", "2", "3", "4", "5"].includes(e.key)) {
      const id = REEL_META[Number(e.key) - 1].id;
      state.reels[id].locked = !state.reels[id].locked;
      if (AudioEngine) AudioEngine.playLock();
      render();
    }
  });

  window.addEventListener("keyup", (e) => {
    if (e.code === "Space") dom.btnSpinAll.classList.remove("is-pressed");
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      startKinetic();
      if (state.session.active && !state.session.paused) checkSessionProgress();
      if (state.timer.running) checkAutoTimerProgress();
    } else {
      stopKinetic();
    }
  });

  // --------------------------------------------------------------------------
  // 12. Mandatory Exit Cutoff (Fleur de Dance Standard)
  // --------------------------------------------------------------------------
  function stopAllMediaAndTimers() {
    clearSessionLoops();
    state.session.paused = true;
    pauseAutoTimer();
    stopKinetic();
    if (AudioEngine && typeof AudioEngine.stopAllAudio === "function") {
      AudioEngine.stopAllAudio();
    }
    if (window.speechSynthesis && typeof window.speechSynthesis.cancel === "function") {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
  }

  window.addEventListener("pagehide", stopAllMediaAndTimers);
  window.addEventListener("beforeunload", stopAllMediaAndTimers);
  window.addEventListener("message", (e) => {
    if (e.data && e.data.type === "fddStopAudio") stopAllMediaAndTimers();
  });

  // --------------------------------------------------------------------------
  // 13. Initialization & Service Worker
  // --------------------------------------------------------------------------
  function init() {
    document.documentElement.dataset.theme = state.theme;
    dom.metaThemeColor.setAttribute("content", state.theme === "light" ? "#f5f0e6" : "#0b0c10");
    dom.appShell.dataset.welcome = state.welcomed ? "closed" : "open";

    spinAllFiveInitial();
    resetTimer();
    render();
    initKinetic();
  }

  init();

  if (
    "serviceWorker" in navigator &&
    (location.protocol === "https:" ||
      location.hostname === "localhost" ||
      location.hostname === "127.0.0.1")
  ) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
})();
