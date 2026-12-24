const $ = selector => document.querySelector(selector);
const body = document.body;
const canvas = $("#scene");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const instructions = $("#instructions");
const fullscreen = $("#fullscreen");
const views = ["庭院全景", "鸟居", "拜殿", "手水舍", "樱树", "社务所"];
const modeButtons = document.querySelectorAll("[data-mode]");
const night = $(".night"), dusk = $(".dusk"), orb = $("#orb");
let viewer, noticeTimer, activeMode, activeView, activeOrbit, lastLevel;
let lastPreset = 0;

function notice(message) {
  clearTimeout(noticeTimer);
  $("#notice").textContent = message;
  noticeTimer = setTimeout(() => { $("#notice").textContent = ""; }, 2200);
}

function setState(state) {
  if (body.dataset.state === state) return;
  body.dataset.state = state;
  $("#loading").hidden = state !== "loading";
  $("#fallback").hidden = state !== "fallback";
  canvas.tabIndex = state === "ready" ? 0 : -1;
  for (const panel of document.querySelectorAll(".dock, .tools, #guide")) {
    panel.hidden = state !== "ready";
  }
}

function fallback(error) {
  if (error) console.error("庭院加载失败", error);
  instructions.close?.();
  body.classList.remove("clean", "closeup", "exploring");
  setSky(1);
  setState("fallback");
}

function setSky(level) {
  const step = Math.round(level * 200) / 200;
  if (step === lastLevel) return;
  lastLevel = step;
  const dark = step < .28;
  body.classList.toggle("dark", dark);
  night.style.opacity = Math.max(0, 1 - 2 * step);
  dusk.style.opacity = Math.min(1, 2 - 2 * step);
  // Fade the sun out before the moon rises.
  orb.style.opacity = dark ? (1 - step / .28) : Math.min(.8, (step - .28) * 3);
  orb.style.top = (dark ? 19 + step * 29 : 21 + 23 * (1 - step)) + "%";
  const warmth = Math.min(1, (1 - step) * 2);
  orb.style.setProperty("--sun", 'hsl(' + (13 + warmth * 28) + ' 83% ' + (67 + warmth * 25) + '%)');
}

function onFrame(rig, level, mode) {
  setState("ready");
  setSky(level);
  if (activeView !== rig.index || activeOrbit !== rig.orbiting) {
    activeView = rig.index;
    activeOrbit = rig.orbiting;
    body.classList.toggle("exploring", activeView !== 0);
    if (activeView >= 0) lastPreset = activeView;
    $("#view-name").textContent = activeOrbit ? "自动环绕" : views[activeView] ?? "自由视角";
    $("#orbit").setAttribute("aria-pressed", String(activeOrbit));
    $("#orbit").setAttribute("aria-label", activeOrbit ? "停止环绕" : "自动环绕");
  }
  const close = rig.camera.zoom > 1.17;
  if (body.classList.contains("closeup") !== close) body.classList.toggle("closeup", close);
  if (mode !== activeMode) {
    activeMode = mode;
    for (const button of modeButtons) {
      button.setAttribute("aria-pressed", String(button.dataset.mode === mode));
    }
  }
}

function cleanView(hide) {
  body.classList.toggle("clean", hide);
  if (hide) {
    canvas.focus({ preventScroll: true });
    notice("轻点画面或按 Esc 恢复界面");
  } else {
    clearTimeout(noticeTimer);
    $("#notice").textContent = "";
  }
}

function setupControls() {
  const { rig } = viewer;
  for (const button of modeButtons) {
    button.addEventListener("click", () => viewer.setMode(button.dataset.mode));
  }
  function selectView(index) {
    lastPreset = (index + views.length) % views.length;
    rig.setView(lastPreset);
  }
  $("#prev").onclick = () => selectView(lastPreset - 1);
  $("#next").onclick = () => selectView(lastPreset + 1);
  $("#reset").onclick = () => selectView(0);
  $("#orbit").onclick = () => rig.toggleOrbit();
  $("#help").onclick = () => instructions.showModal();
  if (!instructions.showModal) $("#help").hidden = true;
  instructions.addEventListener("click", event => {
    if (event.target !== instructions) return;
    const box = instructions.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) instructions.close();
  });
  $("#hide").onclick = () => cleanView(true);
  let tap;
  // The canvas handles gestures via pointer events. Suppress native fling
  // recognition here so a fast swipe cannot consume the next toolbar tap.
  canvas.addEventListener("touchstart", event => {
    if (event.cancelable) event.preventDefault();
  }, { passive: false });
  canvas.addEventListener("pointerdown", event => {
    tap = event.isPrimary && event.button === 0 ? event : null;
  });
  canvas.addEventListener("pointermove", event => {
    if (tap && Math.hypot(event.clientX - tap.clientX, event.clientY - tap.clientY) > 7) tap = null;
  });
  canvas.addEventListener("pointerup", () => {
    if (tap && body.classList.contains("clean")) cleanView(false);
    tap = null;
  });

  document.addEventListener("keydown", event => {
    if (instructions.open || body.dataset.state !== "ready" || event.metaKey || event.ctrlKey ||
        event.altKey || event.repeat) return;
    const hidden = body.classList.contains("clean");
    switch (event.key.toLowerCase()) {
      case "h": cleanView(!hidden); break;
      case "escape": if (hidden) cleanView(false); break;
      case "r": selectView(0); break;
      case "?": instructions.showModal?.(); break;
    }
  });
  if (document.fullscreenEnabled) {
    fullscreen.hidden = false;
    fullscreen.onclick = async () => {
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await document.documentElement.requestFullscreen();
      } catch { notice("当前窗口无法切换全屏"); }
    };
    document.addEventListener("fullscreenchange", () => {
      const full = !!document.fullscreenElement;
      fullscreen.setAttribute("aria-pressed", String(full));
      fullscreen.setAttribute("aria-label", full ? "退出全屏" : "进入全屏");
    });
  }
}

function addPetals() {
  for (let i = 0; i < 16; i++) {
    const petal = document.createElement("span");
    petal.style.setProperty("--x", (i * 37 % 103) + "%");
    petal.style.setProperty("--size", (7 + i * 7 % 9) + "px");
    petal.style.setProperty("--delay", -(i * 2.73 % 18) + "s");
    petal.style.setProperty("--duration", (14 + i * 5 % 9) + "s");
    $("#petals").append(petal);
  }
}

document.querySelectorAll("svg").forEach(icon => icon.setAttribute("aria-hidden", "true"));
try {
  const { startScene } = await import("./scene.js");
  viewer = startScene(canvas, reducedMotion, onFrame, fallback);
  setupControls();
  addPetals();
} catch (error) { fallback(error); }
