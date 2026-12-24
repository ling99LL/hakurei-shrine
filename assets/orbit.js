// Extracted from main-BHDJnHWD.js (87aded5). Import aliases match the bundled Three.js runtime.
import { C as Kt, V as k, M as ue, T as de, Q as it, S as at, a as B, R as Zt, P as Xt, b as ne } from "./three-OBJEQaXR.js";

const nt = { type: "change" },
  Qe = { type: "start" },
  Lt = { type: "end" },
  Me = new Zt(),
  rt = new Xt(),
  Eo = Math.cos(70 * ne.DEG2RAD),
  O = new k(),
  H = 2 * Math.PI,
  T = {
    NONE: -1,
    ROTATE: 0,
    DOLLY: 1,
    PAN: 2,
    TOUCH_ROTATE: 3,
    TOUCH_PAN: 4,
    TOUCH_DOLLY_PAN: 5,
    TOUCH_DOLLY_ROTATE: 6,
  },
  je = 1e-6;
class Po extends Kt {
  constructor(e, t = null) {
    (super(e, t),
      (this.state = T.NONE),
      (this.target = new k()),
      (this.cursor = new k()),
      (this.minDistance = 0),
      (this.maxDistance = 1 / 0),
      (this.minZoom = 0),
      (this.maxZoom = 1 / 0),
      (this.minTargetRadius = 0),
      (this.maxTargetRadius = 1 / 0),
      (this.minPolarAngle = 0),
      (this.maxPolarAngle = Math.PI),
      (this.minAzimuthAngle = -1 / 0),
      (this.maxAzimuthAngle = 1 / 0),
      (this.enableDamping = !1),
      (this.dampingFactor = 0.05),
      (this.enableZoom = !0),
      (this.zoomSpeed = 1),
      (this.enableRotate = !0),
      (this.rotateSpeed = 1),
      (this.keyRotateSpeed = 1),
      (this.enablePan = !0),
      (this.panSpeed = 1),
      (this.screenSpacePanning = !0),
      (this.keyPanSpeed = 7),
      (this.zoomToCursor = !1),
      (this.autoRotate = !1),
      (this.autoRotateSpeed = 2),
      (this.keys = {
        LEFT: "ArrowLeft",
        UP: "ArrowUp",
        RIGHT: "ArrowRight",
        BOTTOM: "ArrowDown",
      }),
      (this.mouseButtons = {
        LEFT: ue.ROTATE,
        MIDDLE: ue.DOLLY,
        RIGHT: ue.PAN,
      }),
      (this.touches = { ONE: de.ROTATE, TWO: de.DOLLY_PAN }),
      (this.target0 = this.target.clone()),
      (this.position0 = this.object.position.clone()),
      (this.zoom0 = this.object.zoom),
      (this._domElementKeyEvents = null),
      (this._lastPosition = new k()),
      (this._lastQuaternion = new it()),
      (this._lastTargetPosition = new k()),
      (this._quat = new it().setFromUnitVectors(e.up, new k(0, 1, 0))),
      (this._quatInverse = this._quat.clone().invert()),
      (this._spherical = new at()),
      (this._sphericalDelta = new at()),
      (this._scale = 1),
      (this._panOffset = new k()),
      (this._rotateStart = new B()),
      (this._rotateEnd = new B()),
      (this._rotateDelta = new B()),
      (this._panStart = new B()),
      (this._panEnd = new B()),
      (this._panDelta = new B()),
      (this._dollyStart = new B()),
      (this._dollyEnd = new B()),
      (this._dollyDelta = new B()),
      (this._dollyDirection = new k()),
      (this._mouse = new B()),
      (this._performCursorZoom = !1),
      (this._pointers = []),
      (this._pointerPositions = {}),
      (this._controlActive = !1),
      (this._onPointerMove = Lo.bind(this)),
      (this._onPointerDown = To.bind(this)),
      (this._onPointerUp = Co.bind(this)),
      (this._onContextMenu = No.bind(this)),
      (this._onMouseWheel = zo.bind(this)),
      (this._onKeyDown = Ro.bind(this)),
      (this._onTouchStart = Oo.bind(this)),
      (this._onTouchMove = Io.bind(this)),
      (this._onMouseDown = Ao.bind(this)),
      (this._onMouseMove = ko.bind(this)),
      (this._interceptControlDown = jo.bind(this)),
      (this._interceptControlUp = Uo.bind(this)),
      this.domElement !== null && this.connect(this.domElement),
      this.update());
  }
  connect(e) {
    (super.connect(e),
      this.domElement.addEventListener("pointerdown", this._onPointerDown),
      this.domElement.addEventListener("pointercancel", this._onPointerUp),
      this.domElement.addEventListener("contextmenu", this._onContextMenu),
      this.domElement.addEventListener("wheel", this._onMouseWheel, {
        passive: !1,
      }),
      this.domElement
        .getRootNode()
        .addEventListener("keydown", this._interceptControlDown, {
          passive: !0,
          capture: !0,
        }),
      (this.domElement.style.touchAction = "none"));
  }
  disconnect() {
    (this.domElement.removeEventListener("pointerdown", this._onPointerDown),
      this.domElement.removeEventListener("pointermove", this._onPointerMove),
      this.domElement.removeEventListener("pointerup", this._onPointerUp),
      this.domElement.removeEventListener("pointercancel", this._onPointerUp),
      this.domElement.removeEventListener("wheel", this._onMouseWheel),
      this.domElement.removeEventListener("contextmenu", this._onContextMenu),
      this.stopListenToKeyEvents(),
      this.domElement
        .getRootNode()
        .removeEventListener("keydown", this._interceptControlDown, {
          capture: !0,
        }),
      (this.domElement.style.touchAction = "auto"));
  }
  dispose() {
    this.disconnect();
  }
  getPolarAngle() {
    return this._spherical.phi;
  }
  getAzimuthalAngle() {
    return this._spherical.theta;
  }
  getDistance() {
    return this.object.position.distanceTo(this.target);
  }
  listenToKeyEvents(e) {
    (e.addEventListener("keydown", this._onKeyDown),
      (this._domElementKeyEvents = e));
  }
  stopListenToKeyEvents() {
    this._domElementKeyEvents !== null &&
      (this._domElementKeyEvents.removeEventListener(
        "keydown",
        this._onKeyDown,
      ),
      (this._domElementKeyEvents = null));
  }
  saveState() {
    (this.target0.copy(this.target),
      this.position0.copy(this.object.position),
      (this.zoom0 = this.object.zoom));
  }
  reset() {
    (this.target.copy(this.target0),
      this.object.position.copy(this.position0),
      (this.object.zoom = this.zoom0),
      this.object.updateProjectionMatrix(),
      this.dispatchEvent(nt),
      this.update(),
      (this.state = T.NONE));
  }
  update(e = null) {
    const t = this.object.position;
    (O.copy(t).sub(this.target),
      O.applyQuaternion(this._quat),
      this._spherical.setFromVector3(O),
      this.autoRotate &&
        this.state === T.NONE &&
        this._rotateLeft(this._getAutoRotationAngle(e)),
      this.enableDamping
        ? ((this._spherical.theta +=
            this._sphericalDelta.theta * this.dampingFactor),
          (this._spherical.phi +=
            this._sphericalDelta.phi * this.dampingFactor))
        : ((this._spherical.theta += this._sphericalDelta.theta),
          (this._spherical.phi += this._sphericalDelta.phi)));
    let i = this.minAzimuthAngle,
      a = this.maxAzimuthAngle;
    (isFinite(i) &&
      isFinite(a) &&
      (i < -Math.PI ? (i += H) : i > Math.PI && (i -= H),
      a < -Math.PI ? (a += H) : a > Math.PI && (a -= H),
      i <= a
        ? (this._spherical.theta = Math.max(
            i,
            Math.min(a, this._spherical.theta),
          ))
        : (this._spherical.theta =
            this._spherical.theta > (i + a) / 2
              ? Math.max(i, this._spherical.theta)
              : Math.min(a, this._spherical.theta))),
      (this._spherical.phi = Math.max(
        this.minPolarAngle,
        Math.min(this.maxPolarAngle, this._spherical.phi),
      )),
      this._spherical.makeSafe(),
      this.enableDamping === !0
        ? this.target.addScaledVector(this._panOffset, this.dampingFactor)
        : this.target.add(this._panOffset),
      this.target.sub(this.cursor),
      this.target.clampLength(this.minTargetRadius, this.maxTargetRadius),
      this.target.add(this.cursor));
    let o = !1;
    if (
      (this.zoomToCursor && this._performCursorZoom) ||
      this.object.isOrthographicCamera
    )
      this._spherical.radius = this._clampDistance(this._spherical.radius);
    else {
      const h = this._spherical.radius;
      ((this._spherical.radius = this._clampDistance(
        this._spherical.radius * this._scale,
      )),
        (o = h != this._spherical.radius));
    }
    if (
      (O.setFromSpherical(this._spherical),
      O.applyQuaternion(this._quatInverse),
      t.copy(this.target).add(O),
      this.object.lookAt(this.target),
      this.enableDamping === !0
        ? ((this._sphericalDelta.theta *= 1 - this.dampingFactor),
          (this._sphericalDelta.phi *= 1 - this.dampingFactor),
          this._panOffset.multiplyScalar(1 - this.dampingFactor))
        : (this._sphericalDelta.set(0, 0, 0), this._panOffset.set(0, 0, 0)),
      this.zoomToCursor && this._performCursorZoom)
    ) {
      let h = null;
      if (this.object.isPerspectiveCamera) {
        const s = O.length();
        h = this._clampDistance(s * this._scale);
        const l = s - h;
        (this.object.position.addScaledVector(this._dollyDirection, l),
          this.object.updateMatrixWorld(),
          (o = !!l));
      } else if (this.object.isOrthographicCamera) {
        const s = new k(this._mouse.x, this._mouse.y, 0);
        s.unproject(this.object);
        const l = this.object.zoom;
        ((this.object.zoom = Math.max(
          this.minZoom,
          Math.min(this.maxZoom, this.object.zoom / this._scale),
        )),
          this.object.updateProjectionMatrix(),
          (o = l !== this.object.zoom));
        const c = new k(this._mouse.x, this._mouse.y, 0);
        (c.unproject(this.object),
          this.object.position.sub(c).add(s),
          this.object.updateMatrixWorld(),
          (h = O.length()));
      } else
        (console.warn(
          "WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.",
        ),
          (this.zoomToCursor = !1));
      h !== null &&
        (this.screenSpacePanning
          ? this.target
              .set(0, 0, -1)
              .transformDirection(this.object.matrix)
              .multiplyScalar(h)
              .add(this.object.position)
          : (Me.origin.copy(this.object.position),
            Me.direction.set(0, 0, -1).transformDirection(this.object.matrix),
            Math.abs(this.object.up.dot(Me.direction)) < Eo
              ? this.object.lookAt(this.target)
              : (rt.setFromNormalAndCoplanarPoint(this.object.up, this.target),
                Me.intersectPlane(rt, this.target))));
    } else if (this.object.isOrthographicCamera) {
      const h = this.object.zoom;
      ((this.object.zoom = Math.max(
        this.minZoom,
        Math.min(this.maxZoom, this.object.zoom / this._scale),
      )),
        h !== this.object.zoom &&
          (this.object.updateProjectionMatrix(), (o = !0)));
    }
    return (
      (this._scale = 1),
      (this._performCursorZoom = !1),
      o ||
      this._lastPosition.distanceToSquared(this.object.position) > je ||
      8 * (1 - this._lastQuaternion.dot(this.object.quaternion)) > je ||
      this._lastTargetPosition.distanceToSquared(this.target) > je
        ? (this.dispatchEvent(nt),
          this._lastPosition.copy(this.object.position),
          this._lastQuaternion.copy(this.object.quaternion),
          this._lastTargetPosition.copy(this.target),
          !0)
        : !1
    );
  }
  _getAutoRotationAngle(e) {
    return e !== null
      ? (H / 60) * this.autoRotateSpeed * e
      : (H / 60 / 60) * this.autoRotateSpeed;
  }
  _getZoomScale(e) {
    const t = Math.abs(e * 0.01);
    return Math.pow(0.95, this.zoomSpeed * t);
  }
  _rotateLeft(e) {
    this._sphericalDelta.theta -= e;
  }
  _rotateUp(e) {
    this._sphericalDelta.phi -= e;
  }
  _panLeft(e, t) {
    (O.setFromMatrixColumn(t, 0), O.multiplyScalar(-e), this._panOffset.add(O));
  }
  _panUp(e, t) {
    (this.screenSpacePanning === !0
      ? O.setFromMatrixColumn(t, 1)
      : (O.setFromMatrixColumn(t, 0), O.crossVectors(this.object.up, O)),
      O.multiplyScalar(e),
      this._panOffset.add(O));
  }
  _pan(e, t) {
    const i = this.domElement;
    if (this.object.isPerspectiveCamera) {
      const a = this.object.position;
      O.copy(a).sub(this.target);
      let o = O.length();
      ((o *= Math.tan(((this.object.fov / 2) * Math.PI) / 180)),
        this._panLeft((2 * e * o) / i.clientHeight, this.object.matrix),
        this._panUp((2 * t * o) / i.clientHeight, this.object.matrix));
    } else
      this.object.isOrthographicCamera
        ? (this._panLeft(
            (e * (this.object.right - this.object.left)) /
              this.object.zoom /
              i.clientWidth,
            this.object.matrix,
          ),
          this._panUp(
            (t * (this.object.top - this.object.bottom)) /
              this.object.zoom /
              i.clientHeight,
            this.object.matrix,
          ))
        : (console.warn(
            "WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.",
          ),
          (this.enablePan = !1));
  }
  _dollyOut(e) {
    this.object.isPerspectiveCamera || this.object.isOrthographicCamera
      ? (this._scale /= e)
      : (console.warn(
          "WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.",
        ),
        (this.enableZoom = !1));
  }
  _dollyIn(e) {
    this.object.isPerspectiveCamera || this.object.isOrthographicCamera
      ? (this._scale *= e)
      : (console.warn(
          "WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.",
        ),
        (this.enableZoom = !1));
  }
  _updateZoomParameters(e, t) {
    if (!this.zoomToCursor) return;
    this._performCursorZoom = !0;
    const i = this.domElement.getBoundingClientRect(),
      a = e - i.left,
      o = t - i.top,
      h = i.width,
      s = i.height;
    ((this._mouse.x = (a / h) * 2 - 1),
      (this._mouse.y = -(o / s) * 2 + 1),
      this._dollyDirection
        .set(this._mouse.x, this._mouse.y, 1)
        .unproject(this.object)
        .sub(this.object.position)
        .normalize());
  }
  _clampDistance(e) {
    return Math.max(this.minDistance, Math.min(this.maxDistance, e));
  }
  _handleMouseDownRotate(e) {
    this._rotateStart.set(e.clientX, e.clientY);
  }
  _handleMouseDownDolly(e) {
    (this._updateZoomParameters(e.clientX, e.clientX),
      this._dollyStart.set(e.clientX, e.clientY));
  }
  _handleMouseDownPan(e) {
    this._panStart.set(e.clientX, e.clientY);
  }
  _handleMouseMoveRotate(e) {
    (this._rotateEnd.set(e.clientX, e.clientY),
      this._rotateDelta
        .subVectors(this._rotateEnd, this._rotateStart)
        .multiplyScalar(this.rotateSpeed));
    const t = this.domElement;
    (this._rotateLeft((H * this._rotateDelta.x) / t.clientHeight),
      this._rotateUp((H * this._rotateDelta.y) / t.clientHeight),
      this._rotateStart.copy(this._rotateEnd),
      this.update());
  }
  _handleMouseMoveDolly(e) {
    (this._dollyEnd.set(e.clientX, e.clientY),
      this._dollyDelta.subVectors(this._dollyEnd, this._dollyStart),
      this._dollyDelta.y > 0
        ? this._dollyOut(this._getZoomScale(this._dollyDelta.y))
        : this._dollyDelta.y < 0 &&
          this._dollyIn(this._getZoomScale(this._dollyDelta.y)),
      this._dollyStart.copy(this._dollyEnd),
      this.update());
  }
  _handleMouseMovePan(e) {
    (this._panEnd.set(e.clientX, e.clientY),
      this._panDelta
        .subVectors(this._panEnd, this._panStart)
        .multiplyScalar(this.panSpeed),
      this._pan(this._panDelta.x, this._panDelta.y),
      this._panStart.copy(this._panEnd),
      this.update());
  }
  _handleMouseWheel(e) {
    (this._updateZoomParameters(e.clientX, e.clientY),
      e.deltaY < 0
        ? this._dollyIn(this._getZoomScale(e.deltaY))
        : e.deltaY > 0 && this._dollyOut(this._getZoomScale(e.deltaY)),
      this.update());
  }
  _handleKeyDown(e) {
    let t = !1;
    switch (e.code) {
      case this.keys.UP:
        (e.ctrlKey || e.metaKey || e.shiftKey
          ? this.enableRotate &&
            this._rotateUp(
              (H * this.keyRotateSpeed) / this.domElement.clientHeight,
            )
          : this.enablePan && this._pan(0, this.keyPanSpeed),
          (t = !0));
        break;
      case this.keys.BOTTOM:
        (e.ctrlKey || e.metaKey || e.shiftKey
          ? this.enableRotate &&
            this._rotateUp(
              (-H * this.keyRotateSpeed) / this.domElement.clientHeight,
            )
          : this.enablePan && this._pan(0, -this.keyPanSpeed),
          (t = !0));
        break;
      case this.keys.LEFT:
        (e.ctrlKey || e.metaKey || e.shiftKey
          ? this.enableRotate &&
            this._rotateLeft(
              (H * this.keyRotateSpeed) / this.domElement.clientHeight,
            )
          : this.enablePan && this._pan(this.keyPanSpeed, 0),
          (t = !0));
        break;
      case this.keys.RIGHT:
        (e.ctrlKey || e.metaKey || e.shiftKey
          ? this.enableRotate &&
            this._rotateLeft(
              (-H * this.keyRotateSpeed) / this.domElement.clientHeight,
            )
          : this.enablePan && this._pan(-this.keyPanSpeed, 0),
          (t = !0));
        break;
    }
    t && (e.preventDefault(), this.update());
  }
  _handleTouchStartRotate(e) {
    if (this._pointers.length === 1) this._rotateStart.set(e.pageX, e.pageY);
    else {
      const t = this._getSecondPointerPosition(e),
        i = 0.5 * (e.pageX + t.x),
        a = 0.5 * (e.pageY + t.y);
      this._rotateStart.set(i, a);
    }
  }
  _handleTouchStartPan(e) {
    if (this._pointers.length === 1) this._panStart.set(e.pageX, e.pageY);
    else {
      const t = this._getSecondPointerPosition(e),
        i = 0.5 * (e.pageX + t.x),
        a = 0.5 * (e.pageY + t.y);
      this._panStart.set(i, a);
    }
  }
  _handleTouchStartDolly(e) {
    const t = this._getSecondPointerPosition(e),
      i = e.pageX - t.x,
      a = e.pageY - t.y,
      o = Math.sqrt(i * i + a * a);
    this._dollyStart.set(0, o);
  }
  _handleTouchStartDollyPan(e) {
    (this.enableZoom && this._handleTouchStartDolly(e),
      this.enablePan && this._handleTouchStartPan(e));
  }
  _handleTouchStartDollyRotate(e) {
    (this.enableZoom && this._handleTouchStartDolly(e),
      this.enableRotate && this._handleTouchStartRotate(e));
  }
  _handleTouchMoveRotate(e) {
    if (this._pointers.length == 1) this._rotateEnd.set(e.pageX, e.pageY);
    else {
      const i = this._getSecondPointerPosition(e),
        a = 0.5 * (e.pageX + i.x),
        o = 0.5 * (e.pageY + i.y);
      this._rotateEnd.set(a, o);
    }
    this._rotateDelta
      .subVectors(this._rotateEnd, this._rotateStart)
      .multiplyScalar(this.rotateSpeed);
    const t = this.domElement;
    (this._rotateLeft((H * this._rotateDelta.x) / t.clientHeight),
      this._rotateUp((H * this._rotateDelta.y) / t.clientHeight),
      this._rotateStart.copy(this._rotateEnd));
  }
  _handleTouchMovePan(e) {
    if (this._pointers.length === 1) this._panEnd.set(e.pageX, e.pageY);
    else {
      const t = this._getSecondPointerPosition(e),
        i = 0.5 * (e.pageX + t.x),
        a = 0.5 * (e.pageY + t.y);
      this._panEnd.set(i, a);
    }
    (this._panDelta
      .subVectors(this._panEnd, this._panStart)
      .multiplyScalar(this.panSpeed),
      this._pan(this._panDelta.x, this._panDelta.y),
      this._panStart.copy(this._panEnd));
  }
  _handleTouchMoveDolly(e) {
    const t = this._getSecondPointerPosition(e),
      i = e.pageX - t.x,
      a = e.pageY - t.y,
      o = Math.sqrt(i * i + a * a);
    (this._dollyEnd.set(0, o),
      this._dollyDelta.set(
        0,
        Math.pow(this._dollyEnd.y / this._dollyStart.y, this.zoomSpeed),
      ),
      this._dollyOut(this._dollyDelta.y),
      this._dollyStart.copy(this._dollyEnd));
    const h = (e.pageX + t.x) * 0.5,
      s = (e.pageY + t.y) * 0.5;
    this._updateZoomParameters(h, s);
  }
  _handleTouchMoveDollyPan(e) {
    (this.enableZoom && this._handleTouchMoveDolly(e),
      this.enablePan && this._handleTouchMovePan(e));
  }
  _handleTouchMoveDollyRotate(e) {
    (this.enableZoom && this._handleTouchMoveDolly(e),
      this.enableRotate && this._handleTouchMoveRotate(e));
  }
  _addPointer(e) {
    this._pointers.push(e.pointerId);
  }
  _removePointer(e) {
    delete this._pointerPositions[e.pointerId];
    for (let t = 0; t < this._pointers.length; t++)
      if (this._pointers[t] == e.pointerId) {
        this._pointers.splice(t, 1);
        return;
      }
  }
  _isTrackingPointer(e) {
    for (let t = 0; t < this._pointers.length; t++)
      if (this._pointers[t] == e.pointerId) return !0;
    return !1;
  }
  _trackPointer(e) {
    let t = this._pointerPositions[e.pointerId];
    (t === void 0 && ((t = new B()), (this._pointerPositions[e.pointerId] = t)),
      t.set(e.pageX, e.pageY));
  }
  _getSecondPointerPosition(e) {
    const t =
      e.pointerId === this._pointers[0] ? this._pointers[1] : this._pointers[0];
    return this._pointerPositions[t];
  }
  _customWheelEvent(e) {
    const t = e.deltaMode,
      i = { clientX: e.clientX, clientY: e.clientY, deltaY: e.deltaY };
    switch (t) {
      case 1:
        i.deltaY *= 16;
        break;
      case 2:
        i.deltaY *= 100;
        break;
    }
    return (e.ctrlKey && !this._controlActive && (i.deltaY *= 10), i);
  }
}
function To(n) {
  this.enabled !== !1 &&
    (this._pointers.length === 0 &&
      (this.domElement.setPointerCapture(n.pointerId),
      this.domElement.addEventListener("pointermove", this._onPointerMove),
      this.domElement.addEventListener("pointerup", this._onPointerUp)),
    !this._isTrackingPointer(n) &&
      (this._addPointer(n),
      n.pointerType === "touch"
        ? this._onTouchStart(n)
        : this._onMouseDown(n)));
}
function Lo(n) {
  this.enabled !== !1 &&
    (n.pointerType === "touch" ? this._onTouchMove(n) : this._onMouseMove(n));
}
function Co(n) {
  switch ((this._removePointer(n), this._pointers.length)) {
    case 0:
      (this.domElement.releasePointerCapture(n.pointerId),
        this.domElement.removeEventListener("pointermove", this._onPointerMove),
        this.domElement.removeEventListener("pointerup", this._onPointerUp),
        this.dispatchEvent(Lt),
        (this.state = T.NONE));
      break;
    case 1:
      const e = this._pointers[0],
        t = this._pointerPositions[e];
      this._onTouchStart({ pointerId: e, pageX: t.x, pageY: t.y });
      break;
  }
}
function Ao(n) {
  let e;
  switch (n.button) {
    case 0:
      e = this.mouseButtons.LEFT;
      break;
    case 1:
      e = this.mouseButtons.MIDDLE;
      break;
    case 2:
      e = this.mouseButtons.RIGHT;
      break;
    default:
      e = -1;
  }
  switch (e) {
    case ue.DOLLY:
      if (this.enableZoom === !1) return;
      (this._handleMouseDownDolly(n), (this.state = T.DOLLY));
      break;
    case ue.ROTATE:
      if (n.ctrlKey || n.metaKey || n.shiftKey) {
        if (this.enablePan === !1) return;
        (this._handleMouseDownPan(n), (this.state = T.PAN));
      } else {
        if (this.enableRotate === !1) return;
        (this._handleMouseDownRotate(n), (this.state = T.ROTATE));
      }
      break;
    case ue.PAN:
      if (n.ctrlKey || n.metaKey || n.shiftKey) {
        if (this.enableRotate === !1) return;
        (this._handleMouseDownRotate(n), (this.state = T.ROTATE));
      } else {
        if (this.enablePan === !1) return;
        (this._handleMouseDownPan(n), (this.state = T.PAN));
      }
      break;
    default:
      this.state = T.NONE;
  }
  this.state !== T.NONE && this.dispatchEvent(Qe);
}
function ko(n) {
  switch (this.state) {
    case T.ROTATE:
      if (this.enableRotate === !1) return;
      this._handleMouseMoveRotate(n);
      break;
    case T.DOLLY:
      if (this.enableZoom === !1) return;
      this._handleMouseMoveDolly(n);
      break;
    case T.PAN:
      if (this.enablePan === !1) return;
      this._handleMouseMovePan(n);
      break;
  }
}
function zo(n) {
  this.enabled === !1 ||
    this.enableZoom === !1 ||
    this.state !== T.NONE ||
    (n.preventDefault(),
    this.dispatchEvent(Qe),
    this._handleMouseWheel(this._customWheelEvent(n)),
    this.dispatchEvent(Lt));
}
function Ro(n) {
  this.enabled !== !1 && this._handleKeyDown(n);
}
function Oo(n) {
  switch ((this._trackPointer(n), this._pointers.length)) {
    case 1:
      switch (this.touches.ONE) {
        case de.ROTATE:
          if (this.enableRotate === !1) return;
          (this._handleTouchStartRotate(n), (this.state = T.TOUCH_ROTATE));
          break;
        case de.PAN:
          if (this.enablePan === !1) return;
          (this._handleTouchStartPan(n), (this.state = T.TOUCH_PAN));
          break;
        default:
          this.state = T.NONE;
      }
      break;
    case 2:
      switch (this.touches.TWO) {
        case de.DOLLY_PAN:
          if (this.enableZoom === !1 && this.enablePan === !1) return;
          (this._handleTouchStartDollyPan(n), (this.state = T.TOUCH_DOLLY_PAN));
          break;
        case de.DOLLY_ROTATE:
          if (this.enableZoom === !1 && this.enableRotate === !1) return;
          (this._handleTouchStartDollyRotate(n),
            (this.state = T.TOUCH_DOLLY_ROTATE));
          break;
        default:
          this.state = T.NONE;
      }
      break;
    default:
      this.state = T.NONE;
  }
  this.state !== T.NONE && this.dispatchEvent(Qe);
}
function Io(n) {
  switch ((this._trackPointer(n), this.state)) {
    case T.TOUCH_ROTATE:
      if (this.enableRotate === !1) return;
      (this._handleTouchMoveRotate(n), this.update());
      break;
    case T.TOUCH_PAN:
      if (this.enablePan === !1) return;
      (this._handleTouchMovePan(n), this.update());
      break;
    case T.TOUCH_DOLLY_PAN:
      if (this.enableZoom === !1 && this.enablePan === !1) return;
      (this._handleTouchMoveDollyPan(n), this.update());
      break;
    case T.TOUCH_DOLLY_ROTATE:
      if (this.enableZoom === !1 && this.enableRotate === !1) return;
      (this._handleTouchMoveDollyRotate(n), this.update());
      break;
    default:
      this.state = T.NONE;
  }
}
function No(n) {
  this.enabled !== !1 && n.preventDefault();
}
function jo(n) {
  n.key === "Control" &&
    ((this._controlActive = !0),
    this.domElement
      .getRootNode()
      .addEventListener("keyup", this._interceptControlUp, {
        passive: !0,
        capture: !0,
      }));
}
function Uo(n) {
  n.key === "Control" &&
    ((this._controlActive = !1),
    this.domElement
      .getRootNode()
      .removeEventListener("keyup", this._interceptControlUp, {
        passive: !0,
        capture: !0,
      }));
}

export { Po as OrbitControls };
