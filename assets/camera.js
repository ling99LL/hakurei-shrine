import { O as OrthographicCamera, V as Vector3, b as MathUtils } from "./three-OBJEQaXR.js";
import { OrbitControls } from "./orbit.js";

const { DEG2RAD, clamp, lerp, smoothstep } = MathUtils;
const home = new Vector3(28, 23, 34);
const focus = new Vector3(0, 1.45, 0);
const radius = home.distanceTo(focus);

// Each view fits both bounds. On tall screens width limits the zoom.
const views = [
  { target: focus, yaw: Math.atan2(home.x, home.z),
    elevation: Math.asin((home.y - focus.y) / radius), halfWidth: 16.6, halfHeight: 12.55 },
  { target: new Vector3(0, 2.45, 6.9), yaw: -12 * DEG2RAD,
    elevation: 15 * DEG2RAD, halfWidth: 4.55, halfHeight: 4.05 },
  { target: new Vector3(0.23, 4.11, -3.3), yaw: 23 * DEG2RAD,
    elevation: 24 * DEG2RAD, halfWidth: 6.55, halfHeight: 6.95 },
  { target: new Vector3(-6.05, 1.84, 2.67), yaw: -59 * DEG2RAD,
    elevation: 18 * DEG2RAD, halfWidth: 3.45, halfHeight: 3.16 },
  { target: new Vector3(-7, 4.35, -5.5), yaw: -43 * DEG2RAD,
    elevation: 12 * DEG2RAD, halfWidth: 5.19, halfHeight: 5.15 },
  { target: new Vector3(6.7, 2.73, -3.69), yaw: 33 * DEG2RAD,
    elevation: 19 * DEG2RAD, halfWidth: 3.95, halfHeight: 3.6 },
];

export function createCamera(canvas, reducedMotion) {
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 160);
  camera.position.copy(home);
  const controls = new OrbitControls(camera, canvas);
  Object.assign(controls, {
    enableDamping: !reducedMotion.matches, dampingFactor: 0.085,
    rotateSpeed: 0.7, panSpeed: 0.8, zoomSpeed: 0.9, autoRotateSpeed: 0.58,
    minZoom: 0.65, maxZoom: 5.2, minPolarAngle: 0.12, maxPolarAngle: Math.PI / 2 - 0.045,
  });
  controls.target.copy(focus);
  controls.update();

  let aspect, index = 0, flight = null, interacting = false;
  const fit = view => Math.max(view.halfHeight, view.halfWidth / aspect);

  function preset() {
    const view = views[index];
    const portrait = 1 - smoothstep(aspect, 0.5, 1.1);
    return {
      target: view.target,
      yaw: view.yaw,
      polar: Math.PI / 2 - view.elevation - portrait * (index === 0 ? 14 : 5) * DEG2RAD,
      zoom: camera.top / fit(view),
    };
  }

  function place(yaw, polar, zoom) {
    camera.position.setFromSphericalCoords(radius, polar, yaw).add(controls.target);
    camera.zoom = zoom;
    camera.updateProjectionMatrix();
    // OrbitControls cannot detect a zoom value set directly on the camera.
    if (!controls.update(0)) controls.dispatchEvent({ type: "change" });
  }

  // Drain residual drag inertia without advancing the visible camera.
  function stopMotion() {
    flight = null;
    controls.autoRotate = false;
    const position = camera.position.clone();
    const target = controls.target.clone();
    controls.enableDamping = false;
    controls.update(0);
    camera.position.copy(position);
    controls.target.copy(target);
    controls.update(0);
    controls.enableDamping = !reducedMotion.matches;
  }

  function resize(width, height) {
    aspect = Math.max(width, 1) / Math.max(height, 1);
    camera.top = fit(views[0]);
    camera.bottom = -camera.top;
    camera.right = camera.top * aspect;
    camera.left = -camera.right;
    camera.updateProjectionMatrix();
    // Resizing a free view must preserve the user's target, rotation and zoom.
    if (index >= 0 && !flight) {
      const view = preset();
      controls.target.copy(view.target);
      place(view.yaw, view.polar, view.zoom);
    } else controls.dispatchEvent({ type: "change" });
  }

  function setView(next) {
    if (!Number.isInteger(next) || !views[next]) return;
    interacting = false;
    stopMotion();
    index = next;
    flight = {
      elapsed: 0, target: controls.target.clone(), zoom: camera.zoom,
      yaw: controls.getAzimuthalAngle(), polar: controls.getPolarAngle(),
    };
    if (reducedMotion.matches) update(0);
  }

  function update(dt) {
    controls.enableDamping = !reducedMotion.matches;
    if (!flight) return controls.update(dt);
    const from = flight, to = preset();
    from.elapsed += dt;
    const t = reducedMotion.matches ? 1 : smoothstep(from.elapsed, 0, 0.9);
    // Wrap at ±π so returning from the back never makes a full revolution.
    const angle = to.yaw - from.yaw;
    const arc = Math.atan2(Math.sin(angle), Math.cos(angle));
    controls.target.lerpVectors(from.target, to.target, t);
    place(from.yaw + arc * t, lerp(from.polar, to.polar, t), from.zoom * (to.zoom / from.zoom) ** t);
    if (t === 1) flight = null;
    return true;
  }

  function toggleOrbit() {
    const start = !controls.autoRotate;
    stopMotion();
    index = -1;
    controls.autoRotate = start;
    controls.dispatchEvent({ type: "change" });
    return start;
  }

  controls.addEventListener("start", () => {
    if (controls.autoRotate || flight) {
      stopMotion();
      index = -1;
      controls.dispatchEvent({ type: "change" });
    }
    interacting = true;
  });
  controls.addEventListener("end", () => { interacting = false; });

  // Keep the pivot in the garden, moving the camera with it to preserve orientation.
  const lower = new Vector3(-10, -1, -10), upper = new Vector3(10, 7, 10);
  const delta = new Vector3();
  controls.addEventListener("change", () => {
    if (interacting) index = -1;
    delta.copy(controls.target).clamp(lower, upper).sub(controls.target);
    controls.target.add(delta);
    camera.position.add(delta);
  });

  canvas.addEventListener("keydown", event => {
    if (event.altKey || event.metaKey || event.ctrlKey || !controls.enabled) return;
    const x = Number(event.key === "ArrowRight") - Number(event.key === "ArrowLeft");
    const y = Number(event.key === "ArrowUp") - Number(event.key === "ArrowDown");
    const zoom = event.key === "+" || event.key === "=" ? 1 : event.key === "-" ? -1 : 0;
    if (!x && !y && !zoom) return;
    event.preventDefault();
    stopMotion();
    index = -1;
    let yaw = controls.getAzimuthalAngle(), polar = controls.getPolarAngle();
    if (event.shiftKey && (x || y)) {
      const step = 0.09 * Math.min(camera.right, camera.top) / camera.zoom;
      delta.set(x, y, 0).applyQuaternion(camera.quaternion);
      controls.target.addScaledVector(delta, step);
    } else {
      yaw += x * 5 * DEG2RAD;
      polar -= y * 5 * DEG2RAD;
    }
    place(yaw, polar, clamp(camera.zoom * 1.12 ** zoom, controls.minZoom, controls.maxZoom));
  });

  resize(canvas.clientWidth, canvas.clientHeight);
  controls.saveState();
  return {
    camera, controls, resize, update, setView, toggleOrbit,
    get index() { return index; },
    get orbiting() { return controls.autoRotate; },
    get moving() { return !!flight || controls.autoRotate || interacting; },
  };
}
