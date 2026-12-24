import {
  ab as WebGLRenderer, ac as ShadowType, ad as Scene, ae as HemisphereLight,
  af as DirectionalLight, $ as PointLight, f as Color, A as ToneMapping, y as SRGB,
  c as Mesh, d as ShaderMaterial, z as PlaneGeometry, b as MathUtils,
} from "./three-OBJEQaXR.js";
import { createGarden } from "./garden.js";
import { createCamera } from "./camera.js";

const { smoothstep, clamp } = MathUtils;
const lightLevels = { day: 1, dusk: .5, night: 0 };
const cycleSeconds = 180;

// A diffuse shadow that follows the base when the camera moves.
function baseShadow() {
  const mesh = new Mesh(new PlaneGeometry(39, 39), new ShaderMaterial({
    transparent: true, depthWrite: false,
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,
    fragmentShader: `
      varying vec2 vUv;
      void main() {
        vec2 p = abs(vUv - .5);
        float d = length(max(p - .20, 0.));
        gl_FragColor = vec4(.15, .095, .12, .32 * (1. - smoothstep(0., .23, d)));
      }`,
  }));
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = -1.65;
  mesh.renderOrder = -1;
  return mesh;
}

function createLighting(scene, renderer) {
  const sky = new HemisphereLight("#d8e5f6", "#a99a7f", 2);
  const sun = new DirectionalLight("#ffe0ac", 3.15);
  const fill = new DirectionalLight("#c2d1ea", .65);
  const warm = new PointLight("#ffc57b", 0, 4.5, 2);
  sun.position.set(-15, 24, 13);
  sun.castShadow = true;
  const mapSize = Math.min(2048, renderer.capabilities.maxTextureSize);
  sun.shadow.mapSize.set(mapSize, mapSize);
  Object.assign(sun.shadow.camera, { left: -19, right: 19, top: 20, bottom: -19, near: .1, far: 70 });
  Object.assign(sun.shadow, { bias: -.00025, normalBias: .035, radius: 3 });
  fill.position.set(12, 8, -13);
  warm.position.set(0, 3.35, -.78);
  scene.add(sky, sun, fill, warm, baseShadow());

  const moon = new Color("#a5c6ff"), noon = new Color("#ffe3bb"), sunset = new Color("#ff9450");
  const blue = new Color("#8ca4e8"), white = new Color("#e1ebfc"), pink = new Color("#ffb0ab");
  return (level, lanterns) => {
    const dusk = 1 - Math.abs(2 * level - 1);
    sun.color.copy(moon).lerp(noon, level).lerp(sunset, dusk);
    sun.intensity = 1.06 + level * 2.08 + dusk * .14;
    sky.color.copy(blue).lerp(white, level).lerp(pink, dusk * .68);
    sky.intensity = .78 + level * 1.2;
    fill.intensity = .38 + level * .27;
    warm.intensity = lanterns * 10;
    renderer.toneMappingExposure = 1.04 + .1 * level;
  };
}

export function startScene(canvas, reducedMotion, onFrame, onError) {
  const renderer = new WebGLRenderer({canvas, alpha: true, antialias: true});
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = ShadowType;
  renderer.shadowMap.autoUpdate = false;
  renderer.outputColorSpace = SRGB;
  renderer.toneMapping = ToneMapping;
  const scene = new Scene();
  const rig = createCamera(canvas, reducedMotion);
  const light = createLighting(scene, renderer);
  const garden = createGarden(scene, rig.camera);

  let dirty = true;
  function resize() {
    const width = Math.max(1, canvas.clientWidth), height = Math.max(1, canvas.clientHeight);
    // Budget in physical pixels, including on high-DPI and 4K displays.
    const ratio = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(3400000 / (width * height)));
    renderer.setPixelRatio(ratio);
    renderer.setSize(width, height, false);
    rig.resize(width, height);
    dirty = true;
  }
  resize();
  window.addEventListener("resize", resize);
  rig.controls.addEventListener("change", () => { dirty = true; });
  reducedMotion.addEventListener("change", () => { dirty = true; });

  let mode = reducedMotion.matches ? "day" : "auto";
  let time = 0, cycle = 0, level = 1, previous = 0, lastShadow = -Infinity;
  let lastReady, stopped = false, lost = false;
  function frame(now) {
    if (stopped || lost || document.hidden) return;
    const elapsed = previous ? Math.max(0, (now - previous) / 1000) : 0;
    // Keep the native refresh rate for camera movement. The idle garden
    // only needs 30 frames/s, even on high-refresh monitors.
    if (!dirty && !rig.moving && elapsed < 1 / 30 - .001) return;
    const dt = Math.min(elapsed, .25);
    previous = now;
    const still = reducedMotion.matches;
    if (!still) time += dt;
    if (mode === "auto") {
      cycle = (cycle + elapsed) % cycleSeconds;
      if (cycle > 24) garden.prepareNight();
    }
    const desired = mode === "auto"
      ? smoothstep(Math.cos(cycle * Math.PI * 2 / cycleSeconds), -.52, .52)
      : lightLevels[mode];
    // Resolve manual switches quickly without changing the 3-minute clock.
    const next = still ? desired : MathUtils.damp(level, desired, 4.4, elapsed);
    const target = Math.abs(next - desired) < .001 ? desired : clamp(next, 0, 1);
    if (rig.update(dt)) dirty = true;
    if (target !== level) dirty = true;
    if (still && !dirty && garden.ready === lastReady) return;
    level = target;
    light(level, garden.update(time, level, still));
    // The shadow camera is fixed. Only the moving details require refreshes.
    if (still || now - lastShadow >= 80 || lastReady !== garden.ready) {
      renderer.shadowMap.needsUpdate = true;
      lastShadow = now;
    }
    lastReady = garden.ready;
    renderer.render(scene, rig.camera);
    dirty = false;
    if (!lost && !renderer.getContext().isContextLost()) onFrame(rig, level, mode);
  }

  function tick(now) {
    try { frame(now); }
    catch (error) {
      stopped = true;
      renderer.setAnimationLoop(null);
      onError(error);
    }
  }
  function resume() {
    previous = 0;
    lastShadow = -Infinity;
    dirty = true;
    if (!stopped && !lost && !document.hidden) renderer.setAnimationLoop(tick);
  }
  function pause() { renderer.setAnimationLoop(null); }
  document.addEventListener("visibilitychange", () => document.hidden ? pause() : resume());
  window.addEventListener("pagehide", pause);
  window.addEventListener("pageshow", resume);
  canvas.addEventListener("webglcontextlost", event => {
    event.preventDefault();
    lost = true;
    pause();
    onError();
  });
  canvas.addEventListener("webglcontextrestored", () => {
    lost = false;
    resume();
  });
  resume();

  return {
    rig,
    setMode(value) {
      mode = value;
      if (mode === "night") garden.prepareNight();
      if (mode === "auto") cycle = level < .25 ? 90 : level < .75 ? 45 : 0;
      dirty = true;
    },
  };
}
