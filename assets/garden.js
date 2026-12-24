// Extracted from main-BHDJnHWD.js (87aded5). Import aliases match the bundled Three.js runtime.
import { V as k, b as ne, c as $, B as Re, F as Ce, d as Ae, D as ro, o as lo, p as qe, q as ho, r as bt, I as _t, s as co, E as fo, t as uo, u as wt, v as K, w as yt, G as le, x as xt, y as xe, z as he, J as po, K as mo, X as ye, Y as St, Z as Ye, _ as Oe, $ as Mt, a0 as Ke, a1 as go, a2 as Ne, a3 as bo, a4 as _o, a5 as wo, a6 as vt, a7 as Dt, a8 as Et, a9 as Pt, aa as yo } from "./three-OBJEQaXR.js";

let Ue = 24317;
function _(n = 0, e = 1) {
  return (
    (Ue = (Math.imul(Ue, 1664525) + 1013904223) >>> 0),
    n + (Ue / 4294967296) * (e - n)
  );
}
const ke = new ro(new Uint8Array([116, 167, 208, 242]), 4, 1, lo);
ke.minFilter = ke.magFilter = qe;
ke.needsUpdate = !0;
function S(n, e = {}) {
  return new uo({ color: n, gradientMap: ke, ...e });
}
const r = {
    red: S("#b34536"),
    redLight: S("#ca5642"),
    redDark: S("#79372f"),
    plaster: S("#dcc9a8"),
    paper: S("#e7d5b1"),
    white: S("#f4ead8", { side: K }),
    wood: S("#72513d"),
    woodLight: S("#976b46"),
    woodDark: S("#45332d"),
    roof: S("#37454b"),
    tile: S("#4c5b5e"),
    roofEdge: S("#2b373e"),
    brass: S("#b49552"),
    rope: S("#b99c6c"),
    stone: S("#8f9790"),
    stoneLight: S("#a5aa9f"),
    stoneDark: S("#68736c"),
    soil: S("#685744"),
    earth: S("#9e9075"),
    grass: S("#788b59"),
    moss: S("#5e784c"),
    leaf: S("#65834c"),
    leafLight: S("#8caa68"),
    leafDark: S("#435f45"),
    pink: S("#d89796"),
    pinkLight: S("#e7b8ac"),
    pinkDark: S("#b77680"),
    amber: S("#bf8b49"),
    amberLight: S("#d9ad65"),
    glow: S("#ffdc9e", { emissive: "#ffb85b", emissiveIntensity: 0.55 }),
    water: new ho({ color: "#659597", roughness: 0.2, metalness: 0.25 }),
  },
  W = [],
  At = [],
  kt = S("#e7d5b1", { emissive: "#ffad52", emissiveIntensity: 0 });
function zt(n, e, t, i) {
  const a = new Mt("#ffbc70", 0, i, 2);
  ((a.position.y = e), n.add(a), At.push({ light: a, power: t }));
}
const Rt = new bt(1, 1, 1),
  Vo = new _t(1, 1),
  qo = new co({ color: "#403a39", transparent: !0, opacity: 0.22 }),
  Qo = new fo(Rt);
function I(n, e, t, i = 0, a = 0, o = 0) {
  const h = new $(e, t);
  return (
    h.position.set(i, a, o),
    (h.castShadow = !0),
    (h.receiveShadow = !0),
    n.add(h),
    h
  );
}
function z(n, e = 0, t = 0, i = 0) {
  const a = new le();
  return (a.position.set(e, t, i), n.add(a), a);
}
function p(n, e, t, i, a, o, h, s = r.wood, l = !0) {
  const c = I(n, Rt, s, a, o, h);
  return (c.scale.set(e, t, i), l && c.add(new wt(Qo, qo)), c);
}
function A(n, e, t, i, a, o, h, s = r.wood, l = 10) {
  return I(n, new yt(e, t, i, l), s, a, o, h);
}
function Q(n, e, t, i, a, o, h, s) {
  const l = I(n, Vo, s, e, t, i);
  return (
    l.scale.set(a, o, h),
    l.rotation.set(_(-0.2, 0.2), _(0, 6), _(-0.2, 0.2)),
    l
  );
}
function j(n, e, t, i, a = r.wood, o = i) {
  const h = new k(...e),
    s = new k(...t),
    l = A(n, o, i, h.distanceTo(s), 0, 0, 0, a, 8);
  return (
    l.position.copy(h).add(s).multiplyScalar(0.5),
    l.quaternion.setFromUnitVectors(new k(0, 1, 0), s.sub(h).normalize()),
    l
  );
}
function ce(n, e, t, i, a = 48) {
  const o = new po(e.map((h) => new k(...h)));
  return I(n, new mo(o, a, t, 5, !1), i);
}
function fe(n, e, t, i, a, o, h, s = {}) {
  const l = document.createElement("canvas");
  ((l.width = 512), (l.height = 256));
  const c = l.getContext("2d");
  ((c.fillStyle = s.bg || "#e8d5ae"),
    c.fillRect(0, 0, 512, 256),
    (c.strokeStyle = s.border || "#a48258"),
    (c.lineWidth = 10),
    c.strokeRect(12, 12, 488, 232),
    (c.fillStyle = s.color || "#534435"),
    (c.textAlign = "center"),
    (c.textBaseline = "middle"),
    (c.font = `${s.fontSize || 76}px "Yu Mincho", "Noto Serif CJK JP", "SimSun", serif`),
    c.fillText(e, 256, 136));
  const f = new xt(l);
  f.colorSpace = xe;
  const m = S("#ffffff", { map: f });
  return I(n, new he(t, i), m, a, o, h);
}
function me(n, e, t, i, a, o, h, s = !1) {
  const l = z(n, a, o, h),
    c = e / 2,
    f = (m) => i * Math.pow(1 - m, 1.5) + 0.2 * Math.pow(m, 8);
  for (const m of [-1, 1]) {
    const u = [],
      d = [];
    for (let g = 0; g <= 1; g++)
      for (let w = 0; w <= 24; w++) {
        const x = w / 24;
        u.push(m * c * x, f(x), (g - 0.5) * t);
      }
    for (let g = 0; g < 24; g++) {
      const w = g,
        x = g + 1,
        P = g + 25,
        R = g + 26;
      m === 1 ? d.push(w, P, x, x, P, R) : d.push(w, x, P, x, R, P);
    }
    const y = new Re();
    (y.setAttribute("position", new Ce(u, 3)),
      y.setIndex(d),
      y.computeVertexNormals(),
      I(l, y, r.roof));
    const b = Math.ceil(t / (s ? 0.3 : 0.24));
    for (let g = 0; g <= b; g++) {
      const w = -t / 2 + (g * t) / b,
        x = Array.from({ length: 13 }, (P, R) => [
          (m * c * R) / 12,
          f(R / 12) + 0.024,
          w,
        ]);
      ce(l, x, s ? 0.024 : 0.033, g % 4 === 0 ? r.roofEdge : r.tile, 20);
    }
    for (let g = 1; g < 9; g++) {
      const w = g / 9;
      p(l, 0.034, 0.018, t, m * c * w, f(w) + 0.013, 0, r.roofEdge, !1);
    }
    for (const g of [-t / 2 - 0.018, t / 2 + 0.018]) {
      const w = Array.from({ length: 20 }, (x, P) => [
        (m * c * P) / 19,
        f(P / 19) - 0.045,
        g,
      ]);
      (ce(l, w, 0.105, r.roofEdge, 28),
        ce(
          l,
          w.map((x) => [x[0], x[1] - 0.05, x[2] + Math.sign(g) * 0.068]),
          0.032,
          r.woodLight,
          28,
        ));
    }
    p(l, 0.14, 0.17, t + 0.1, m * c, 0.12, 0, r.roofEdge);
    for (let g = 0; g < b; g++) {
      const w = A(
        l,
        0.052,
        0.052,
        0.055,
        m * c,
        0.19,
        -t / 2 + ((g + 0.5) * t) / b,
        r.tile,
        8,
      );
      w.rotation.z = Math.PI / 2;
    }
  }
  (p(l, 0.25, 0.17, t + 0.35, 0, i + 0.055, 0, r.roofEdge),
    p(l, 0.17, 0.09, t + 0.48, 0, i + 0.17, 0, r.tile));
  for (const m of [-1, 1]) {
    const u = A(
      l,
      0.13,
      0.13,
      0.11,
      0,
      i + 0.18,
      m * (t / 2 + 0.16),
      r.brass,
      10,
    );
    u.rotation.x = Math.PI / 2;
  }
  return l;
}
function Ot(n, e, t, i, a = 1) {
  const o = z(n, e, t, i);
  o.scale.setScalar(a);
  const h = new ye();
  return (
    [
      [0, 0],
      [0.16, -0.03],
      [0.16, -0.23],
      [0.29, -0.23],
      [0.27, -0.48],
      [0.13, -0.48],
      [0.13, -0.69],
      [-0.04, -0.64],
      [-0.04, -0.39],
      [0.09, -0.39],
      [0.09, -0.18],
      [-0.02, -0.18],
    ].forEach(([s, l], c) => (c ? h.lineTo(s, l) : h.moveTo(s, l))),
    h.closePath(),
    I(o, new St(h), r.white),
    W.push({ obj: o, type: "sway", phase: _(0, 6), amount: 0.22, depth: 0.1 }),
    o
  );
}
function It(n, e, t, i, a = 1) {
  const o = z(n, e, t, i);
  (o.scale.setScalar(a),
    zt(o, 0, 8, 5),
    j(o, [0, 0.32, 0], [0, 0.65, 0], 0.024, r.woodDark));
  const h = I(o, new Ye(0.26, 12, 10), r.glow);
  h.scale.y = 1.35;
  for (let s = 0; s < 9; s++) {
    const l = -0.27 + s * 0.068,
      c = Math.sqrt(Math.max(0, 1 - (l / 0.36) ** 2)) * 0.261,
      f = I(o, new Oe(c, 0.008, 4, 24), r.woodLight, 0, l, 0);
    f.rotation.x = Math.PI / 2;
  }
  return (
    A(o, 0.12, 0.12, 0.08, 0, 0.34, 0, r.woodDark),
    A(o, 0.12, 0.12, 0.07, 0, -0.34, 0, r.woodDark),
    fe(o, "奉 納", 0.26, 0.22, 0, 0, 0.255, {
      bg: "#ffdaa0",
      fontSize: 85,
      border: "#ffdaa0",
    }),
    W.push({ obj: o, type: "sway", phase: _(0, 6), amount: 0.04, depth: 0.02 }),
    o
  );
}
function ht(n, e, t, i, a = 1) {
  const o = z(n, e, t, i);
  (o.scale.setScalar(a),
    zt(o, 1.58, 5, 4),
    p(o, 0.87, 0.15, 0.87, 0, 0.075, 0, r.stoneDark),
    p(o, 0.68, 0.18, 0.68, 0, 0.24, 0, r.stone),
    A(o, 0.16, 0.24, 0.86, 0, 0.72, 0, r.stone, 6),
    (A(o, 0.43, 0.23, 0.18, 0, 1.22, 0, r.stone, 4).rotation.y = Math.PI / 4),
    p(o, 0.62, 0.09, 0.62, 0, 1.36, 0, r.stoneLight),
    p(o, 0.39, 0.39, 0.39, 0, 1.58, 0, r.glow, !1));
  for (const h of [-0.25, 0.25])
    for (const s of [-0.25, 0.25]) p(o, 0.1, 0.48, 0.1, h, 1.6, s, r.stone);
  return (
    (A(o, 0.15, 0.61, 0.31, 0, 1.98, 0, r.stoneDark, 4).rotation.y =
      Math.PI / 4),
    p(o, 0.89, 0.09, 0.89, 0, 1.83, 0, r.stone),
    A(o, 0.1, 0.16, 0.13, 0, 2.18, 0, r.stone),
    Q(o, 0, 2.29, 0, 0.13, 0.17, 0.13, r.stoneLight),
    Q(o, -0.28, 0.34, 0.15, 0.17, 0.04, 0.17, r.moss),
    o
  );
}
function pe(n, e, t, i, a, o) {
  const h = z(n, i, a, o);
  p(h, e, t, 0.09, 0, 0, 0, kt);
  for (let s = 0; s <= 5; s++)
    p(h, 0.045, t, 0.04, -e / 2 + (s * e) / 5, 0, 0.069, r.woodDark, !1);
  for (let s = 0; s <= 6; s++)
    p(h, e, 0.035, 0.04, 0, -t / 2 + (s * t) / 6, 0.069, r.woodDark, !1);
  return (
    p(h, e, 0.1, 0.13, 0, t / 2 + 0.02, 0, r.wood),
    p(h, e, 0.1, 0.13, 0, -t / 2 - 0.02, 0, r.wood),
    h
  );
}
function $o(n) {
  const e = z(n, 0, 0.68, -3.55);
  p(e, 7.75, 0.33, 6.25, 0, 0.17, 0, r.stoneDark);
  for (const s of [-3.3, -1.7, 0, 1.7, 3.3])
    for (const l of [-2.5, 0, 2.5])
      (p(e, 0.46, 0.38, 0.48, s, 0.51, l, r.stone),
        p(e, 0.23, 0.6, 0.23, s, 0.75, l, r.woodDark));
  p(e, 7.7, 0.25, 6.5, 0, 0.91, 0.18, r.woodDark);
  for (let s = 0; s < 35; s++)
    p(
      e,
      0.212,
      0.09,
      6.38,
      -3.72 + s * 0.219,
      1.085,
      0.18,
      s % 4 === 0 ? r.wood : r.woodLight,
      !1,
    );
  p(e, 6.25, 2.85, 4.35, 0, 2.59, -0.46, r.plaster);
  for (const s of [-1, 1]) {
    for (let c = 0; c < 21; c++)
      p(
        e,
        0.1,
        0.87,
        0.19,
        s * 3.16,
        1.59,
        -2.5 + c * 0.204,
        c % 3 ? r.wood : r.woodLight,
        !1,
      );
    for (const c of [-2.61, -0.5, 1.69])
      p(e, 0.22, 3.13, 0.22, s * 3.16, 2.64, c, r.red);
    const l = pe(e, 1.42, 1.2, s * 3.23, 2.85, -0.55);
    ((l.rotation.y = (s * Math.PI) / 2),
      p(e, 0.14, 0.14, 4.6, s * 3.17, 2.12, -0.48, r.redDark),
      p(e, 0.23, 0.2, 4.7, s * 3.18, 4.03, -0.45, r.red));
  }
  for (let s = 0; s < 30; s++)
    p(
      e,
      0.2,
      1.03,
      0.08,
      -3 + s * 0.207,
      1.69,
      -2.68,
      s % 3 ? r.wood : r.woodLight,
      !1,
    );
  for (const s of [-3.15, -1.57, 0, 1.57, 3.15])
    p(e, 0.2, 3, 0.2, s, 2.66, -2.65, r.red);
  pe(e, 2.1, 1.07, 0, 2.85, -2.72).rotation.y = Math.PI;
  for (const s of [-3.16, -1.12, 1.12, 3.16])
    p(e, 0.22, 3.14, 0.24, s, 2.64, 1.75, r.red);
  for (const s of [-2.17, 2.17]) pe(e, 1.61, 2.22, s, 2.49, 1.77);
  p(e, 2.03, 2.34, 0.17, 0, 2.39, 1.8, r.woodDark);
  for (const s of [-0.53, 0.53]) {
    p(e, 0.98, 2.24, 0.1, s, 2.42, 1.91, r.wood);
    for (let l = 0; l < 6; l++)
      p(e, 0.044, 1.95, 0.06, s - 0.4 + l * 0.16, 2.48, 1.99, r.woodLight, !1);
    for (const l of [1.52, 2.04, 3.28])
      p(e, 0.92, 0.085, 0.08, s, l, 2.02, r.woodDark);
    A(e, 0.065, 0.065, 0.04, s * 0.32, 2.27, 2.075, r.brass).rotation.x =
      Math.PI / 2;
  }
  (p(e, 6.57, 0.26, 0.32, 0, 3.83, 1.79, r.red),
    p(e, 6.95, 0.24, 4.98, 0, 4.13, -0.45, r.woodDark));
  const t = new ye();
  (t.moveTo(-3.45, 0), t.lineTo(0, 2.17), t.lineTo(3.45, 0), t.closePath());
  for (const s of [-2.9, 2.05]) {
    const l = I(e, new St(t), r.plaster, 0, 4.19, s);
    (s < 0 && (l.rotation.y = Math.PI),
      p(e, 0.18, 2.02, 0.19, 0, 5.17, s + 0.05, r.red),
      p(e, 5.7, 0.16, 0.19, 0, 4.61, s + 0.06, r.red),
      j(e, [-3.3, 4.21, s + 0.08], [0, 6.28, s + 0.08], 0.09, r.red),
      j(e, [3.3, 4.21, s + 0.08], [0, 6.28, s + 0.08], 0.09, r.red));
    for (const c of [-1.5, 1.5])
      p(e, 0.13, 0.95, 0.18, c, 4.69, s + 0.08, r.red);
  }
  for (const s of [-1, 1])
    for (let l = 0; l < 15; l++) {
      const c = -3.15 + l * 0.42;
      (p(e, 0.72, 0.12, 0.12, s * 3.48, 4.1, c, r.woodLight),
        p(e, 0.36, 0.15, 0.16, s * 3.25, 3.98, c, r.red));
    }
  me(e, 8.85, 6.9, 2.5, 0, 4.18, -0.43);
  for (const s of [-1.7, 1.7])
    (p(e, 0.28, 3.04, 0.28, s, 2.61, 3.08, r.red),
      p(e, 0.39, 0.2, 0.38, s, 1.26, 3.08, r.woodDark),
      p(e, 0.56, 0.17, 0.4, s, 3.86, 3.08, r.redDark),
      p(e, 0.78, 0.15, 0.45, s, 4, 3.08, r.red),
      j(e, [s, 3.32, 3.07], [s * 0.65, 3.95, 3.07], 0.075, r.redLight));
  (p(e, 4.04, 0.21, 0.3, 0, 3.97, 3.08, r.red),
    me(e, 4.7, 2.33, 1.12, 0, 4.09, 2.73, !0),
    fe(e, "博 麗 神 社", 1.42, 0.48, 0, 4.59, 3.925, {
      bg: "#344343",
      color: "#e7c784",
      border: "#bc9e62",
    }));
  for (const s of [-1, 1]) {
    for (let l = 0; l < 6; l++) {
      const c = -2.75 + l * 1.16;
      (p(e, 0.14, 0.89, 0.14, s * 3.68, 1.55, c, r.red),
        A(e, 0.07, 0.13, 0.16, s * 3.68, 2.05, c, r.brass));
    }
    for (const l of [1.46, 1.94])
      p(e, 0.12, 0.13, 5.93, s * 3.68, l, 0.13, r.red);
    for (const l of [1.46, 1.94])
      p(e, 1.65, 0.13, 0.14, s * 2.92, l, 3.07, r.red);
    (p(e, 0.14, 0.93, 0.14, s * 2.14, 1.57, 3.07, r.red),
      A(e, 0.07, 0.12, 0.15, s * 2.14, 2.08, 3.07, r.brass));
  }
  for (let s = 0; s < 5; s++) {
    const l = (5 - s) * 0.198,
      c = 3.3 + s * 0.31;
    (p(e, 3.7, l, 0.37, 0, l / 2, c, r.wood),
      p(e, 3.83, 0.06, 0.38, 0, l + 0.016, c, r.woodLight));
  }
  const i = Array.from({ length: 25 }, (s, l) => {
    const c = -1.82 + (l * 3.64) / 24;
    return [c, 3.83 - 0.25 * (1 - (c / 1.82) ** 2), 3.28];
  });
  ce(e, i, 0.075, r.rope);
  for (let s = 0; s < 66; s++) {
    const l = -1.8 + (s * 3.6) / 65,
      c = 3.83 - 0.25 * (1 - (l / 1.82) ** 2),
      f = I(e, new Oe(0.077, 0.013, 4, 7), r.woodLight, l, c, 3.28);
    f.rotation.y = Math.PI / 2 + 0.3;
  }
  for (const s of [-1.36, -0.66, 0.62, 1.28]) Ot(e, s, 3.64, 3.32, 0.64);
  const a = z(e, 0, 3.34, 3.34);
  (A(a, 0.14, 0.25, 0.28, 0, 0, 0, r.brass, 16),
    Q(a, 0, 0.16, 0, 0.14, 0.13, 0.14, r.brass),
    A(a, 0.265, 0.265, 0.05, 0, -0.15, 0, r.woodDark, 16));
  const o = z(e, 0, 3.15, 3.36);
  for (let s = 0; s < 3; s++) {
    const l = Array.from({ length: 90 }, (c, f) => {
      const m = f / 89,
        u = m * Math.PI * 16 + (s * Math.PI * 2) / 3;
      return [Math.cos(u) * 0.035, -m * 1.61, Math.sin(u) * 0.035];
    });
    ce(o, l, 0.027, s === 0 ? r.redLight : r.rope, 90);
  }
  (p(o, 0.29, 0.11, 0.12, 0, -1.53, 0, r.woodLight),
    A(o, 0.07, 0.12, 0.2, 0, -1.72, 0, r.rope),
    W.push({ obj: o, type: "sway", phase: 1.2, amount: 0.08, depth: 0.025 }));
  const h = z(e, 0, 1.12, 2.69);
  p(h, 1.61, 0.69, 0.8, 0, 0.37, 0, r.wood);
  for (const s of [0.12, 0.66]) p(h, 1.73, 0.1, 0.88, 0, s, 0, r.woodDark);
  for (let s = 0; s < 9; s++)
    p(h, 0.115, 0.055, 0.89, -0.73 + s * 0.183, 0.77, 0, r.woodLight);
  fe(h, "奉 納", 0.7, 0.37, 0, 0.4, 0.406, {
    bg: "#9d7853",
    color: "#ead4a3",
    border: "#9d7853",
  });
  for (const s of [-2.61, 2.61]) It(e, s, 3.28, 2.56, 1.1);
  (p(e, 0.72, 0.54, 0.61, 3.01, 1.4, -1.82, r.wood),
    p(e, 0.8, 0.09, 0.68, 3.01, 1.71, -1.82, r.woodLight));
  for (const s of [-1.95, -1.68])
    p(e, 0.05, 0.53, 0.66, 3.1, 1.4, s, r.woodDark);
  return e;
}
function Jo(n) {
  const e = z(n, 0, 0.04, 7.1);
  for (const o of [-1, 1]) {
    const h = o * 2.35;
    (p(e, 0.85, 0.16, 0.83, h, 0.12, 0, r.stoneDark),
      A(e, 0.37, 0.4, 0.38, h, 0.36, 0, r.roofEdge, 12));
    const s = A(e, 0.22, 0.3, 4.35, h - o * 0.1, 2.64, 0, r.red, 14);
    ((s.rotation.z = o * 0.043),
      A(e, 0.29, 0.32, 0.15, h, 0.6, 0, r.redDark, 12),
      p(e, 0.52, 0.13, 0.6, o * 2.16, 4.63, 0, r.redDark));
  }
  (p(e, 5.75, 0.28, 0.33, 0, 3.74, 0, r.red),
    p(e, 0.19, 0.71, 0.27, 0, 4.21, 0, r.red));
  for (const o of [-1, 1]) p(e, 0.1, 0.39, 0.49, o * 2.47, 3.74, 0, r.woodDark);
  const t = Array.from({ length: 25 }, (o, h) => {
      const s = -3.24 + (h * 6.48) / 24;
      return [s, 4.65 + 0.21 * (Math.abs(s) / 3.24) ** 4, 0];
    }),
    i = new ye();
  (t.forEach(([o, h], s) => (s ? i.lineTo(o, h) : i.moveTo(o, h))),
    [...t].reverse().forEach(([o, h]) => i.lineTo(o, h - 0.25)),
    i.closePath(),
    I(e, new Ke(i, { depth: 0.57, bevelEnabled: !1 }), r.red, 0, 0, -0.285));
  const a = new ye();
  (t.forEach(([o, h], s) =>
    s ? a.lineTo(o * 1.035, h + 0.14) : a.moveTo(o * 1.035, h + 0.14),
  ),
    [...t].reverse().forEach(([o, h]) => a.lineTo(o * 1.035, h + 0.005)),
    a.closePath(),
    I(e, new Ke(a, { depth: 0.7, bevelEnabled: !1 }), r.roofEdge, 0, 0, -0.35),
    fe(e, "博麗神社", 0.73, 0.44, 0, 4.2, 0.17, {
      bg: "#394444",
      color: "#e8c87e",
      border: "#ae925b",
    }),
    ce(
      e,
      [
        [-2.16, 3.53, 0.13],
        [-1.1, 3.25, 0.13],
        [0, 3.18, 0.13],
        [1.1, 3.25, 0.13],
        [2.16, 3.53, 0.13],
      ],
      0.045,
      r.rope,
    ));
  for (const o of [-1.4, -0.48, 0.44, 1.32])
    Ot(e, o, 3.24 + Math.abs(o) * 0.09, 0.16, 0.58);
}
function es(n) {
  const e = z(n, -6.05, 0.06, 2.67);
  p(e, 3.36, 0.2, 2.87, 0, 0.1, 0, r.stoneDark);
  for (let t = -1; t <= 1; t++)
    for (let i = -1; i <= 1; i++)
      p(e, 0.98, 0.045, 0.84, t * 1.035, 0.22, i * 0.88, r.stone);
  for (const t of [-1.3, 1.3])
    for (const i of [-0.98, 0.98])
      (p(e, 0.4, 0.25, 0.4, t, 0.35, i, r.stone),
        p(e, 0.16, 2.38, 0.16, t, 1.58, i, r.wood),
        j(e, [t, 2.15, i], [t * 0.6, 2.67, i], 0.06, r.woodLight));
  for (const t of [-1.04, 1.04]) p(e, 2.9, 0.16, 0.21, 0, 2.7, t, r.woodDark);
  (me(e, 3.5, 3.05, 1.02, 0, 2.71, 0, !0),
    p(e, 1.82, 0.43, 1.02, 0, 0.68, 0, r.stoneDark));
  for (const t of [-0.9, 0.9]) p(e, 0.19, 0.25, 1.05, t, 0.98, 0, r.stone);
  for (const t of [-0.47, 0.47])
    p(e, 1.81, 0.25, 0.15, 0, 0.98, t, r.stoneLight);
  p(e, 1.59, 0.025, 0.72, 0, 0.965, 0, r.water, !1);
  for (const t of [-0.32, 0.29])
    j(e, [-1.05, 1.13, t], [1.05, 1.13, t], 0.042, r.rope);
  for (const t of [-0.53, 0.22])
    (j(e, [t, 1.17, -0.35], [t + 0.18, 1.18, 0.54], 0.026, r.woodLight),
      A(e, 0.105, 0.09, 0.12, t, 1.21, -0.29, r.woodLight, 12),
      A(e, 0.072, 0.072, 0.005, t, 1.275, -0.29, r.woodDark, 12));
  (j(e, [-0.85, 0.24, -0.36], [-0.85, 1.56, -0.36], 0.064, r.moss),
    j(e, [-0.85, 1.51, -0.36], [-0.4, 1.35, 0], 0.046, r.moss),
    j(e, [-0.4, 1.35, 0], [-0.4, 0.99, 0], 0.012, r.water));
  for (let t = 0; t < 3; t++) {
    const i = I(
      e,
      new Oe(0.08 + t * 0.08, 0.004, 3, 28),
      r.white,
      -0.4,
      0.984,
      0,
    );
    ((i.rotation.x = Math.PI / 2),
      W.push({ obj: i, type: "ripple", phase: t * 2 }));
  }
}
function ts(n) {
  const e = z(n, 6.55, 0.67, -4);
  (p(e, 3.04, 0.27, 3.88, 0, 0.15, 0, r.stoneDark),
    p(e, 2.74, 2.28, 3.35, 0, 1.45, 0, r.plaster));
  for (const i of [-1.38, 1.38]) {
    for (let a = 0; a < 17; a++)
      p(e, 0.06, 0.79, 0.18, i, 0.68, -1.57 + a * 0.195, r.wood, !1);
    for (const a of [-1.7, 0, 1.7])
      p(e, 0.14, 2.5, 0.14, i, 1.5, a, r.woodDark);
    pe(e, 1.29, 1.06, i * 1.01, 1.82, 0.16).rotation.y =
      i > 0 ? Math.PI / 2 : -Math.PI / 2;
  }
  for (let i = 0; i < 14; i++)
    p(e, 0.18, 0.78, 0.07, -1.29 + i * 0.2, 0.69, -1.7, r.wood, !1);
  (pe(e, 1.08, 1.76, -0.61, 1.29, 1.71),
    pe(e, 1.12, 1.21, 0.66, 1.71, 1.71),
    p(e, 2.75, 0.15, 0.2, 0, 2.59, 1.74, r.woodDark),
    me(e, 3.67, 4.39, 1.29, 0, 2.65, 0, !0),
    p(e, 2.78, 0.18, 0.92, 0, 0.36, 2.04, r.wood),
    p(e, 1.46, 0.14, 0.38, -0.52, 0.18, 2.65, r.stone),
    fe(e, "社 務 所", 0.87, 0.27, 0.62, 2.45, 1.86),
    It(e, 1.05, 2.05, 2.19, 0.68),
    p(e, 1.16, 0.11, 0.48, 0.55, 0.72, 2.23, r.woodLight));
  for (const i of [0.08, 1.03])
    p(e, 0.1, 0.32, 0.35, i, 0.54, 2.23, r.woodDark);
  (A(e, 0.16, 0.16, 0.025, 0.51, 0.793, 2.23, r.redDark, 18),
    A(e, 0.06, 0.045, 0.1, 0.48, 0.85, 2.22, r.paper, 10),
    ct(e, 1.79, 0.15, 0.97, 0.72),
    ct(e, 1.8, 0.15, 0.05, 0.86));
  const t = z(e, -1.54, 0.1, 1.83);
  ((t.rotation.z = -0.18), j(t, [0, 0.2, 0], [0, 1.84, 0], 0.028, r.woodLight));
  for (let i = 0; i < 15; i++)
    j(t, [0, 0.41, 0], [(i - 7) * 0.027, 0.02, _(-0.05, 0.05)], 0.012, r.rope);
  p(t, 0.22, 0.046, 0.11, 0, 0.33, 0, r.redDark);
}
function ct(n, e, t, i, a = 1) {
  const o = z(n, e, t, i);
  (o.scale.setScalar(a), A(o, 0.31, 0.29, 0.69, 0, 0.35, 0, r.woodLight, 14));
  for (let h = 0; h < 14; h++) {
    const s = (h * Math.PI * 2) / 14;
    j(
      o,
      [Math.cos(s) * 0.303, 0.03, Math.sin(s) * 0.303],
      [Math.cos(s) * 0.314, 0.68, Math.sin(s) * 0.314],
      0.01,
      r.woodDark,
    );
  }
  for (const h of [0.15, 0.57]) {
    const s = I(o, new Oe(0.311, 0.025, 4, 16), r.woodDark, 0, h, 0);
    s.rotation.x = Math.PI / 2;
  }
  A(o, 0.285, 0.285, 0.028, 0, 0.707, 0, r.wood, 14);
}
function os(n) {
  const e = z(n, 5.9, 0.05, 2.55);
  e.rotation.y = -0.17;
  for (const h of [-1.23, 1.23])
    (p(e, 0.16, 2.4, 0.17, h, 1.2, 0, r.wood),
      p(e, 0.42, 0.12, 0.62, h, 0.08, 0, r.stone));
  me(e, 2.98, 0.96, 0.55, 0, 2.43, 0, !0);
  for (const h of [1.25, 2.02]) p(e, 2.68, 0.09, 0.13, 0, h, 0, r.woodDark);
  const t = new ye();
  (t.moveTo(-0.17, -0.37),
    t.lineTo(0.17, -0.37),
    t.lineTo(0.17, -0.13),
    t.lineTo(0, 0),
    t.lineTo(-0.17, -0.13),
    t.closePath());
  const i = new Ke(t, { depth: 0.045, bevelEnabled: !1 });
  for (let h = 0; h < 2; h++)
    for (let s = 0; s < 6; s++) {
      const l = z(e, -0.98 + s * 0.39, 1.17 + h * 0.77, 0.095 + _(0, 0.05));
      if (
        (ce(
          l,
          [
            [-0.035, 0, 0],
            [0, 0.14, 0],
            [0.035, 0, 0],
          ],
          0.008,
          r.rope,
          8,
        ),
        I(l, i, s % 3 === 0 ? r.woodLight : r.rope),
        s % 2 === 0)
      )
        fe(l, ["願", "福", "縁"][s / 2], 0.17, 0.18, 0, -0.24, 0.048, {
          bg: "#cbb080",
          border: "#cbb080",
          fontSize: 135,
        });
      else {
        p(l, 0.16, 0.019, 0.01, 0, -0.18, 0.052, r.redDark, !1);
        for (let c = 0; c < 3; c++)
          p(l, 0.015, 0.1, 0.01, -0.05 + c * 0.05, -0.27, 0.052, r.wood, !1);
      }
      W.push({
        obj: l,
        type: "sway",
        amount: 0.17,
        depth: 0.18,
        phase: _(0, 6),
      });
    }
  const a = z(n, 6.9, 0.04, 5.11);
  for (const h of [-1.1, 1.1])
    (p(a, 0.13, 1.87, 0.13, h, 0.94, 0, r.red),
      p(a, 0.36, 0.14, 0.39, h, 0.1, 0, r.stone));
  for (const h of [0.8, 1.24, 1.71]) {
    j(a, [-1.1, h, 0], [1.1, h, 0], 0.018, r.woodDark);
    for (let s = 0; s < 10; s++) {
      const l = z(a, -0.93 + s * 0.205 + _(-0.03, 0.03), h, 0),
        c = p(l, 0.045, 0.21, 0.032, 0, -0.025, 0, r.white, !1);
      ((c.rotation.z = _(-0.6, 0.6)),
        p(l, 0.1, 0.045, 0.045, 0, 0, 0, r.white, !1),
        W.push({
          obj: l,
          type: "sway",
          amount: 0.24,
          depth: 0.12,
          phase: _(0, 6),
        }));
    }
  }
  const o = z(n, -4, 0.04, 5.55);
  o.rotation.y = 0.16;
  for (const h of [-0.55, 0.55]) p(o, 0.13, 1.95, 0.13, h, 0.98, 0, r.woodDark);
  (p(o, 1.55, 1.03, 0.12, 0, 1.44, 0, r.wood),
    fe(o, "境 内 案 内", 1.35, 0.34, 0, 1.72, 0.071));
  for (let h = 0; h < 3; h++) {
    p(o, 0.31, 0.51, 0.01, -0.45 + h * 0.44, 1.25, 0.071, r.paper, !1);
    for (let s = 0; s < 5; s++)
      p(
        o,
        _(0.15, 0.24),
        0.016,
        0.005,
        -0.45 + h * 0.44,
        1.4 - s * 0.064,
        0.079,
        r.woodLight,
        !1,
      );
  }
  me(o, 1.84, 0.65, 0.29, 0, 2.05, 0, !0);
}
const be = new k();
function X(n, e, t, i, a, o) {
  const h = (2 * Math.PI * a) / 4,
    s = Math.max(o - 2 * a, 0),
    l = Math.PI / 4;
  (be.copy(e), (be[i] = 0), be.normalize());
  const c = (0.5 * h) / (h + s),
    f = 1 - be.angleTo(n) / l;
  return Math.sign(be[t]) === 1 ? f * c : s / (h + s) + c + c * (1 - f);
}
class Je extends bt {
  constructor(e = 1, t = 1, i = 1, a = 2, o = 0.1) {
    const h = a * 2 + 1;
    if (
      ((o = Math.min(e / 2, t / 2, i / 2, o)),
      super(1, 1, 1, h, h, h),
      (this.type = "RoundedBoxGeometry"),
      (this.parameters = {
        width: e,
        height: t,
        depth: i,
        segments: a,
        radius: o,
      }),
      h === 1)
    )
      return;
    const s = this.toNonIndexed();
    ((this.index = null),
      (this.attributes.position = s.attributes.position),
      (this.attributes.normal = s.attributes.normal),
      (this.attributes.uv = s.attributes.uv));
    const l = new k(),
      c = new k(),
      f = new k(e, t, i).divideScalar(2).subScalar(o),
      m = this.attributes.position.array,
      u = this.attributes.normal.array,
      d = this.attributes.uv.array,
      y = m.length / 6,
      b = new k(),
      g = 0.5 / h;
    for (let w = 0, x = 0; w < m.length; w += 3, x += 2)
      switch (
        (l.fromArray(m, w),
        c.copy(l),
        (c.x -= Math.sign(c.x) * g),
        (c.y -= Math.sign(c.y) * g),
        (c.z -= Math.sign(c.z) * g),
        c.normalize(),
        (m[w + 0] = f.x * Math.sign(l.x) + c.x * o),
        (m[w + 1] = f.y * Math.sign(l.y) + c.y * o),
        (m[w + 2] = f.z * Math.sign(l.z) + c.z * o),
        (u[w + 0] = c.x),
        (u[w + 1] = c.y),
        (u[w + 2] = c.z),
        Math.floor(w / y))
      ) {
        case 0:
          (b.set(1, 0, 0),
            (d[x + 0] = X(b, c, "z", "y", o, i)),
            (d[x + 1] = 1 - X(b, c, "y", "z", o, t)));
          break;
        case 1:
          (b.set(-1, 0, 0),
            (d[x + 0] = 1 - X(b, c, "z", "y", o, i)),
            (d[x + 1] = 1 - X(b, c, "y", "z", o, t)));
          break;
        case 2:
          (b.set(0, 1, 0),
            (d[x + 0] = 1 - X(b, c, "x", "z", o, e)),
            (d[x + 1] = X(b, c, "z", "x", o, i)));
          break;
        case 3:
          (b.set(0, -1, 0),
            (d[x + 0] = 1 - X(b, c, "x", "z", o, e)),
            (d[x + 1] = 1 - X(b, c, "z", "x", o, i)));
          break;
        case 4:
          (b.set(0, 0, 1),
            (d[x + 0] = 1 - X(b, c, "x", "y", o, e)),
            (d[x + 1] = 1 - X(b, c, "y", "x", o, t)));
          break;
        case 5:
          (b.set(0, 0, -1),
            (d[x + 0] = X(b, c, "x", "y", o, e)),
            (d[x + 1] = 1 - X(b, c, "y", "x", o, t)));
          break;
      }
  }
  static fromJSON(e) {
    return new Je(e.width, e.height, e.depth, e.segments, e.radius);
  }
}
function q(n, e, t, i, a, o, h, s, l = 0.12) {
  return I(n, new Je(e, t, i, 2, l), s, a, o, h);
}
function ss(n) {
  (q(n, 21.8, 0.44, 21.8, 0, -1.1, 0, r.woodDark, 0.15),
    q(n, 21.65, 0.14, 21.65, 0, -0.82, 0, r.woodLight, 0.05),
    q(n, 21.45, 0.72, 21.45, 0, -0.44, 0, r.soil, 0.14),
    q(n, 21.48, 0.18, 21.48, 0, -0.04, 0, r.earth, 0.11),
    q(n, 20.92, 0.65, 11.45, 0, 0.34, -4.7, r.earth, 0.17));
  for (let t = 0; t < 2; t++)
    for (let i = 0; i < 22; i++) {
      const a = -10 + i * 0.94 + (t % 2) * 0.19;
      Math.abs(a) < 2.15 ||
        a > 10.15 ||
        q(
          n,
          _(0.82, 0.9),
          0.28,
          0.34,
          a,
          0.19 + t * 0.3,
          1.02,
          i % 3 ? r.stone : r.stoneDark,
          0.04,
        );
    }
  for (const t of [-1, 1])
    for (let i = 0; i < 2; i++)
      for (let a = 0; a < 11; a++)
        q(
          n,
          0.27,
          0.28,
          0.95,
          t * 10.4,
          0.18 + i * 0.3,
          -9.6 + a,
          a % 3 ? r.stone : r.stoneDark,
          0.05,
        );
  for (const t of [-1, 1])
    for (let i = 0; i < 25; i++)
      (q(
        n,
        0.79,
        0.42,
        0.18,
        -10.1 + i * 0.842,
        -0.42,
        t * 10.68,
        i % 4 ? r.stoneDark : r.stone,
        0.055,
      ),
        q(
          n,
          0.18,
          0.42,
          0.79,
          t * 10.68,
          -0.42,
          -10.1 + i * 0.842,
          i % 3 ? r.stoneDark : r.stone,
          0.055,
        ));
  for (let t = 0; t < 4; t++)
    (p(n, 4.06, 0.17, 0.48, 0, 0.1 + t * 0.155, 2.07 - t * 0.43, r.stone),
      p(
        n,
        4.15,
        0.04,
        0.47,
        0,
        0.2 + t * 0.155,
        2.07 - t * 0.43,
        r.stoneLight,
      ));
  for (let t = 0; t < 11; t++)
    for (let i = 0; i < 3; i++) {
      const a = 2.7 + t * 0.72,
        o = (i - 1) * 0.93,
        h = q(
          n,
          0.87,
          0.105,
          0.65,
          o + _(-0.016, 0.016),
          0.105,
          a,
          [r.stoneLight, r.stone, r.stoneLight][Math.floor(_(0, 3))],
          0.035,
        );
      ((h.rotation.y = _(-0.02, 0.02)),
        (t + i) % 4 === 0 &&
          (p(
            n,
            0.2,
            0.003,
            0.012,
            o + 0.2,
            0.162,
            a + 0.12,
            r.stoneDark,
            !1,
          ).rotation.y = 0.7));
    }
  for (let t = 0; t < 3; t++)
    for (let i = 0; i < 4; i++)
      q(
        n,
        0.87,
        0.07,
        0.55,
        (i - 1.5) * 0.92,
        0.71,
        0.5 - t * 0.61,
        r.stoneLight,
        0.03,
      );
  for (let t = 0; t < 13; t++) {
    const i = -1.65 + t * 0.68,
      a = 4.7 + Math.sin(t * 0.34) * 0.48;
    A(
      n,
      _(0.26, 0.38),
      _(0.3, 0.4),
      0.08,
      a,
      i < 1.15 ? 0.72 : 0.11,
      i,
      r.stone,
      6,
    ).rotation.y = _(0, 6);
  }
  for (const t of [-3.07, 3.07])
    (ht(n, t, 0.07, 4.73, 1.05), ht(n, t * 1.12, 0.68, 0.39, 0.84));
  const e = (t, i, a, o, h) => {
    const s = z(n, t, h, i);
    s.rotation.y = o;
    for (let l = 0; l <= a; l++)
      (p(s, 0.12, 0.9, 0.12, l - a / 2, 0.48, 0, r.wood),
        p(s, 0.18, 0.05, 0.19, l - a / 2, 0.94, 0, r.woodDark));
    for (const l of [0.33, 0.76]) p(s, a + 0.1, 0.1, 0.1, 0, l, 0, r.woodLight);
    for (let l = 0; l < a * 4; l++)
      p(s, 0.046, 0.53, 0.055, -a / 2 + l * 0.25, 0.5, 0, r.woodLight, !1);
  };
  e(0, -9.88, 20, 0, 0.65);
  for (const t of [-1, 1])
    (e(t * 9.89, -4.88, 10, Math.PI / 2, 0.65),
      e(t * 9.89, 5.22, 9, Math.PI / 2, 0.06),
      e(t * 6.02, 9.9, 7, 0, 0.06));
}
function _e(n, e, t, i, a, o = "cherry") {
  const h = z(n, e, t, i);
  h.scale.setScalar(a);
  const s = S(o === "pine" ? "#68624a" : "#6f5146"),
    l = [
      [0, 0, 0],
      [0.12, 1.2, -0.07],
      [-0.1, 2.2, 0.1],
      [0.28, 3.25, 0],
    ];
  for (let u = 0; u < l.length - 1; u++)
    j(h, l[u], l[u + 1], 0.2 - u * 0.045, s, 0.15 - u * 0.045);
  for (let u = 0; u < 6; u++) {
    const d = (u * Math.PI) / 3;
    j(
      h,
      [0, 0.26, 0],
      [Math.cos(d) * 0.62, 0.035, Math.sin(d) * 0.52],
      0.09,
      s,
      0.025,
    );
  }
  const c = z(h),
    f =
      o === "cherry"
        ? [r.pink, r.pinkLight, r.pinkDark, r.pinkLight]
        : o === "amber"
          ? [r.amber, r.amberLight, r.amber, r.leaf]
          : [r.leaf, r.leafLight, r.leafDark, r.leaf],
    m = [];
  for (let u = 0; u < 8; u++) {
    const d = u * 2.4,
      y = _(0.9, 1.85),
      b = _(2.45, 3.55),
      g = [Math.cos(d) * y, b, Math.sin(d) * y];
    (j(
      h,
      [0.02, 1.6 + u * 0.12, 0],
      [g[0] * 0.6, b - 0.3, g[2] * 0.6],
      0.095,
      s,
      0.05,
    ),
      j(h, [g[0] * 0.6, b - 0.3, g[2] * 0.6], g, 0.05, s, 0.018),
      m.push(g));
  }
  m.push([0.2, 3.85, 0]);
  for (const [u, d, y] of m) {
    Q(
      c,
      u,
      d,
      y,
      _(0.68, 1.05),
      o === "pine" ? 0.43 : 0.66,
      _(0.65, 0.98),
      f[Math.floor(_(0, 4))],
    );
    for (let b = 0; b < 7; b++) {
      const g = _(0, Math.PI * 2),
        w = _(0.3, 0.8);
      Q(
        c,
        u + Math.cos(g) * w,
        d + _(-0.25, 0.45),
        y + Math.sin(g) * w,
        _(0.25, 0.5),
        _(0.19, 0.39),
        _(0.25, 0.5),
        f[Math.floor(_(0, 4))],
      );
    }
  }
  if (
    (W.push({
      obj: c,
      type: "sway",
      amount: 0.03,
      depth: 0.013,
      phase: _(0, 6),
    }),
    o === "cherry")
  )
    for (let u = 0; u < 60; u++) {
      const d = m[Math.floor(_(0, m.length))];
      Q(
        c,
        d[0] + _(-0.8, 0.8),
        d[1] + _(0.12, 0.56),
        d[2] + _(-0.8, 0.8),
        0.085,
        0.05,
        0.08,
        r.pinkLight,
      );
    }
}
function is(n) {
  const e = [
    [-7.1, -6, 2.6, 2.65],
    [-7.8, -1.9, 1.9, 1.45],
    [7.1, -7.6, 2.1, 1.55],
    [-6.5, 7.55, 2.3, 1.5],
    [6.65, 7.5, 2.3, 1.65],
    [-3.8, -8.2, 1.2, 0.9],
    [3.2, -8.35, 1.05, 0.8],
    [-8.9, 4.2, 0.5, 2],
    [8.9, 0, 0.7, 2.1],
  ];
  for (const [d, y, b, g] of e) {
    const w = y < 1.1 ? 0.7 : 0.12;
    Q(n, d, w - 0.07, y, b, 0.17, g, r.moss);
    for (let x = 0; x < 10; x++) {
      const P = d + _(-b * 0.8, b * 0.8),
        R = y + _(-g * 0.8, g * 0.8);
      if (Math.abs(P) > 9.55 || Math.abs(R) > 9.55) continue;
      const V = _(0.2, 0.53);
      Q(
        n,
        P,
        w + V * 0.35,
        R,
        V,
        V * 0.65,
        V * 0.9,
        x % 3 ? r.leaf : r.leafLight,
      );
    }
  }
  (_e(n, -7, 0.7, -5.5, 1.43, "cherry"),
    _e(n, 7.25, 0.7, -7.35, 1.4, "amber"),
    _e(n, -7.3, 0.1, 7.25, 0.84, "pine"),
    _e(n, 7.45, 0.08, 7.4, 0.9, "cherry"),
    _e(n, -8.7, 0.7, -0.7, 0.77, "pine"));
  for (const [d, y, b] of [
    [-5.1, -6.8, 0.7],
    [-8.5, -3, 0.72],
    [-5.75, 7.7, 0.48],
    [5.8, 8, 0.63],
    [8.4, 5.9, 0.41],
    [-3.65, 1.55, 0.39],
    [3.8, 1.8, 0.46],
    [8.7, -8.5, 0.6],
  ]) {
    const g = y < 1.1 ? 0.7 : 0.1;
    (Q(n, d, g + b * 0.3, y, b, b * 0.68, b * 0.8, r.stoneDark),
      Q(n, d - 0.1, g + b * 0.67, y - 0.05, b * 0.7, 0.055, b * 0.53, r.moss));
    for (let w = 0; w < 3; w++)
      Q(
        n,
        d + _(-0.7, 0.7),
        g + 0.08,
        y + _(-0.7, 0.7),
        0.15,
        0.1,
        0.12,
        r.stone,
      );
  }
  const t = new go(),
    i = new Ne(new _t(1, 0), r.stoneLight, 1e3);
  for (let d = 0; d < 1e3; d++) {
    let y = _(-10.2, 10.2),
      b = _(-9.8, 9.8);
    (Math.abs(y) < 1.5 && b > 2.25 && (y += 2.1),
      t.position.set(y, b < 1.05 ? 0.711 : 0.1, b),
      t.scale.set(_(0.012, 0.045), _(0.007, 0.018), _(0.016, 0.05)),
      t.rotation.set(0, _(0, 6), 0),
      t.updateMatrix(),
      i.setMatrixAt(d, t.matrix));
  }
  ((i.receiveShadow = !0), n.add(i));
  const a = new Re();
  (a.setAttribute(
    "position",
    new Ce(
      [
        -0.075, 0, 0, 0.045, 0, 0, -0.08, 0.34, 0, 0, 0, -0.06, 0, 0, 0.06,
        0.07, 0.26, 0,
      ],
      3,
    ),
  ),
    a.computeVertexNormals());
  const o = S("#738951", { side: K }),
    h = { value: 0 };
  o.onBeforeCompile = (d) => {
    ((d.uniforms.uWind = h),
      (d.vertexShader =
        `uniform float uWind;
` + d.vertexShader),
      (d.vertexShader = d.vertexShader.replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
 transformed.x += sin(uWind * 1.1 + instanceMatrix[3].x * 1.7 + instanceMatrix[3].z) * position.y * 0.27;`,
      )));
  };
  const s = new Ne(a, o, 1e3);
  for (let d = 0; d < 1e3; d++) {
    const [y, b, g, w] = e[d % e.length],
      x = ne.clamp(y + _(-g, g), -9.6, 9.6),
      P = ne.clamp(b + _(-w, w), -9.6, 9.6);
    (t.position.set(x, P < 1.05 ? 0.72 : 0.12, P),
      t.scale.setScalar(_(0.35, 0.95)),
      (t.rotation.y = _(0, 6)),
      t.updateMatrix(),
      s.setMatrixAt(d, t.matrix));
  }
  (n.add(s), W.push({ type: "wind", uniform: h }));
  const l = new Ye(1, 5, 3),
    c = new Ne(l, r.pinkLight, 220);
  for (let d = 0; d < 220; d++) {
    const y = d % 3 === 0,
      b = (y ? 6.7 : -6.4) + _(-2.4, 2.4),
      g = (y ? 7.5 : -4.7) + _(-2.1, 2.1);
    (t.position.set(b, g < 1.05 ? 0.73 : 0.15, g),
      t.scale.set(_(0.035, 0.07), 0.01, _(0.02, 0.045)),
      t.rotation.set(0, _(0, 6), 0),
      t.updateMatrix(),
      c.setMatrixAt(d, t.matrix));
  }
  n.add(c);
  const f = S("#efa3b1", { side: K }),
    m = S("#ffd5d9", { side: K });
  for (let d = 0; d < 44; d++) {
    const y = I(n, l, d % 3 ? f : m),
      b = _(0.085, 0.135);
    y.scale.set(b, b * 0.26, b * 0.62);
    const g = d % 2 === 0;
    W.push({
      obj: y,
      type: "petal",
      phase: _(0, 1),
      speed: _(0.045, 0.075),
      size: b,
      x: g ? _(-8, -5) : _(6.3, 8.4),
      z: g ? _(-5.5, -2.8) : _(5.6, 8.3),
      height: g ? _(5.9, 7) : _(3.6, 4.3),
      driftX: g ? _(3.8, 5.8) : _(-5.6, -3.8),
      driftZ: g ? _(4.8, 7) : _(-2.4, 0.2),
    });
  }
  const u = new bo({ color: "#fff3c4", transparent: !0, opacity: 0.6 });
  for (let d = 0; d < 16; d++) {
    const y = I(n, new Ye(0.018, 5, 4), u, _(-8, 8), _(0.4, 2.5), _(-5, 8));
    ((y.castShadow = !1),
      W.push({
        obj: y,
        type: "mote",
        base: y.position.clone(),
        phase: _(0, 6),
      }));
  }
}
function as(n, e = !1) {
  const t = n[0].index !== null,
    i = new Set(Object.keys(n[0].attributes)),
    a = new Set(Object.keys(n[0].morphAttributes)),
    o = {},
    h = {},
    s = n[0].morphTargetsRelative,
    l = new Re();
  let c = 0;
  for (let f = 0; f < n.length; ++f) {
    const m = n[f];
    let u = 0;
    if (t !== (m.index !== null))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            f +
            ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.",
        ),
        null
      );
    for (const d in m.attributes) {
      if (!i.has(d))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              f +
              '. All geometries must have compatible attributes; make sure "' +
              d +
              '" attribute exists among all geometries, or in none of them.',
          ),
          null
        );
      (o[d] === void 0 && (o[d] = []), o[d].push(m.attributes[d]), u++);
    }
    if (u !== i.size)
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            f +
            ". Make sure all geometries have the same number of attributes.",
        ),
        null
      );
    if (s !== m.morphTargetsRelative)
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            f +
            ". .morphTargetsRelative must be consistent throughout all geometries.",
        ),
        null
      );
    for (const d in m.morphAttributes) {
      if (!a.has(d))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              f +
              ".  .morphAttributes must be consistent throughout all geometries.",
          ),
          null
        );
      (h[d] === void 0 && (h[d] = []), h[d].push(m.morphAttributes[d]));
    }
    if (e) {
      let d;
      if (t) d = m.index.count;
      else if (m.attributes.position !== void 0)
        d = m.attributes.position.count;
      else
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              f +
              ". The geometry must have either an index or a position attribute",
          ),
          null
        );
      (l.addGroup(c, d, f), (c += d));
    }
  }
  if (t) {
    let f = 0;
    const m = [];
    for (let u = 0; u < n.length; ++u) {
      const d = n[u].index;
      for (let y = 0; y < d.count; ++y) m.push(d.getX(y) + f);
      f += n[u].attributes.position.count;
    }
    l.setIndex(m);
  }
  for (const f in o) {
    const m = ft(o[f]);
    if (!m)
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " +
            f +
            " attribute.",
        ),
        null
      );
    l.setAttribute(f, m);
  }
  for (const f in h) {
    const m = h[f][0].length;
    if (m === 0) break;
    ((l.morphAttributes = l.morphAttributes || {}),
      (l.morphAttributes[f] = []));
    for (let u = 0; u < m; ++u) {
      const d = [];
      for (let b = 0; b < h[f].length; ++b) d.push(h[f][b][u]);
      const y = ft(d);
      if (!y)
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " +
              f +
              " morphAttribute.",
          ),
          null
        );
      l.morphAttributes[f].push(y);
    }
  }
  return l;
}
function ft(n) {
  let e,
    t,
    i,
    a = -1,
    o = 0;
  for (let c = 0; c < n.length; ++c) {
    const f = n[c];
    if ((e === void 0 && (e = f.array.constructor), e !== f.array.constructor))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.",
        ),
        null
      );
    if ((t === void 0 && (t = f.itemSize), t !== f.itemSize))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.",
        ),
        null
      );
    if ((i === void 0 && (i = f.normalized), i !== f.normalized))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.",
        ),
        null
      );
    if ((a === -1 && (a = f.gpuType), a !== f.gpuType))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.",
        ),
        null
      );
    o += f.count * t;
  }
  const h = new e(o),
    s = new _o(h, t, i);
  let l = 0;
  for (let c = 0; c < n.length; ++c) {
    const f = n[c];
    if (f.isInterleavedBufferAttribute) {
      const m = l / t;
      for (let u = 0, d = f.count; u < d; u++)
        for (let y = 0; y < t; y++) {
          const b = f.getComponent(u, y);
          s.setComponent(u + m, y, b);
        }
    } else h.set(f.array, l);
    l += f.count * t;
  }
  return (a !== void 0 && (s.gpuType = a), s);
}
function ns(n, e) {
  const t = new Set(e.filter((a) => a.obj?.isGroup).map((a) => a.obj)),
    i = new Set(e.filter((a) => a.obj).map((a) => a.obj));
  n.updateMatrixWorld(!0);
  for (const a of [n, ...t]) {
    const o = new Map(),
      h = a.matrixWorld.clone().invert(),
      s = (c) => {
        if (!(c !== a && i.has(c))) {
          if (
            ((c.isMesh && !c.isInstancedMesh) || c.isLineSegments) &&
            !Array.isArray(c.material)
          ) {
            const f = Object.keys(c.geometry.attributes).sort().join(","),
              m = `${c.type}:${c.material.uuid}:${f}:${c.castShadow}:${c.receiveShadow}`;
            (o.has(m) || o.set(m, []), o.get(m).push(c));
          }
          for (const f of c.children) s(f);
        }
      };
    s(a);
    const l = [];
    for (const c of o.values()) {
      if (c.length < 2) continue;
      const f = c.map((y) => {
          const b = y.geometry.clone();
          return (
            b.applyMatrix4(new wo().multiplyMatrices(h, y.matrixWorld)),
            b.index ? b.toNonIndexed() : b
          );
        }),
        m = as(f);
      for (const y of f) y.dispose();
      if (!m) continue;
      const u = c[0],
        d = u.isLineSegments ? new wt(m, u.material) : new $(m, u.material);
      ((d.castShadow = u.castShadow),
        (d.receiveShadow = u.receiveShadow),
        (d.name = `batched-${u.material.type}`),
        l.push({ objects: c, replacement: d }));
    }
    for (const { objects: c } of l)
      for (const f of c) {
        for (const m of [...f.children]) a.attach(m);
        f.removeFromParent();
      }
    for (const { replacement: c } of l) a.add(c);
  }
}
const ee = [
    [0.2, 8.45],
    [0.65, 8],
    [0.3, 6.95],
    [-0.55, 7.15],
    [-0.6, 8.15],
  ],
  Ze = [0.3, 0.16, 0.16, 0.26, 0.16, 0.18, 0.3, 0.22],
  Xe = Ze.reduce((n, e) => n + e, 0),
  Ee = 0.42,
  Pe = 0.18,
  Te = 0.5,
  Nt = 0.24,
  Le = ee.map((n, e) => (e % 2 ? 2 : 3) * Xe + Ee + Pe + Te + Nt),
  De = Le.reduce((n, e) => n + e, 0);
function rs(n, e = 1) {
  let t = ((n % De) + De) % De,
    i = 0;
  for (; i < Le.length - 1 && t >= Le[i];) t -= Le[i++];
  const a = ee[i],
    o = ee[(i + 1) % ee.length],
    h = (i % 2 ? 2 : 3) * Xe,
    s = Math.floor(Math.max(0, n) / De) * ee.length + i,
    l = {
      phase: "sweeping",
      stop: i,
      x: a[0],
      z: a[1],
      height: 0,
      stretch: 1,
      hopLean: 0,
      sweepTime: t,
      frame: 0,
      facingSign: s % 2 ? -1 : 1,
      directionX: o[0] - a[0],
      directionZ: o[1] - a[1],
    };
  if (t < h) {
    let c = t % Xe;
    for (; l.frame < 7 && c >= Ze[l.frame];) c -= Ze[l.frame++];
    return l;
  }
  if (((t -= h), t >= Ee / 2 && (l.facingSign *= -1), t < Ee))
    return ((l.phase = "resting"), (l.frame = 7), l);
  if (((t -= Ee), t < Pe))
    return (
      (l.phase = "preparing"),
      (l.frame = 6),
      (l.stretch = 1 - 0.075 * Math.sin(((t / Pe) * Math.PI) / 2) * e),
      l
    );
  if (((t -= Pe), t < Te)) {
    const c = t / Te,
      f = c * c * (3 - 2 * c);
    return (
      (l.phase = "hopping"),
      (l.frame = 7),
      (l.x += (o[0] - a[0]) * f),
      (l.z += (o[1] - a[1]) * f),
      (l.height = 4 * 0.34 * c * (1 - c) * e),
      (l.stretch =
        1 + (-0.075 * Math.exp(-c * 15) + 0.045 * Math.sin(Math.PI * c)) * e),
      (l.hopLean = Math.sin(c * Math.PI) * 0.055 * e),
      l
    );
  }
  return (
    (t -= Te),
    (l.phase = "landing"),
    (l.frame = 0),
    (l.x = o[0]),
    (l.z = o[1]),
    (l.stretch = 1 - 0.065 * Math.sin(Math.min(1, t / Nt) * Math.PI) * e),
    l
  );
}
const ls = "./assets/reimu/reimu-sweeping-atlas.png",
  we = (n, e) => (Math.abs(n) < 1.45 && e > 2.35 && e < 10.3 ? 0.166 : 0.065);
function Ge(n) {
  return (
    (n.onBeforeCompile = (e) => {
      e.fragmentShader = e.fragmentShader.replace(
        "#include <map_fragment>",
        `
      #include <map_fragment>
      float keyGreen = diffuseColor.g - max(diffuseColor.r, diffuseColor.b);
      if (keyGreen > 0.025 && diffuseColor.g > 0.045) discard;
    `,
      );
    }),
    (n.customProgramCacheKey = () => "reimu-pixel-chroma-v1"),
    n
  );
}
function hs(n) {
  const e = document.createElement("canvas");
  ((e.width = n.width), (e.height = n.height));
  const t = e.getContext("2d", { willReadFrequently: !0 });
  t.drawImage(n, 0, 0);
  const i = t.getImageData(0, 0, e.width, e.height).data,
    a = (o, h) => {
      const s = (h * e.width + o) * 4,
        [l, c, f, m] = i.subarray(s, s + 4);
      return m > 128 && !(c > Math.max(l, f) + 18 && c > 55);
    };
  return Array.from({ length: 8 }, (o, h) => {
    const s = Math.round(((h % 4) * n.width) / 4),
      l = Math.round((Math.floor(h / 4) * n.height) / 2),
      c = Math.round((((h % 4) + 1) * n.width) / 4),
      f = Math.round(((Math.floor(h / 4) + 1) * n.height) / 2),
      m = c - s,
      u = f - l;
    let d = Math.round(u * 0.9),
      y = !1;
    for (let w = u - 3; w > u * 0.74 && !y; w--) {
      let x = 0;
      for (let P = Math.round(m * 0.46); P < m * 0.79; P++)
        a(s + P, l + w) && x++;
      x > 12 && ((d = w), (y = !0));
    }
    let b = m,
      g = 0;
    for (let w = d - 7; w <= d; w++)
      for (let x = Math.round(m * 0.46); x < m * 0.79; x++)
        a(s + x, l + w) && ((b = Math.min(b, x)), (g = Math.max(g, x)));
    return {
      x0: s,
      y0: l,
      width: m,
      height: u,
      footX: (b + g) / 2,
      footY: d + 1,
    };
  });
}
function cs(n, e) {
  const t = new le();
  ((t.name = "Reimu sweeping in the courtyard"),
    t.position.set(ee[0][0], we(...ee[0]) + 0.012, ee[0][1]),
    n.add(t));
  const i = new le();
  t.add(i);
  const a = new le();
  i.add(a);
  const o = {
      ready: !1,
      frame: -1,
      phase: "sweeping",
      sweepCount: 0,
      framesVisited: new Set(),
      anchors: [],
      root: t,
      facing: i,
      portrait: a,
      error: null,
    },
    h = 2.92,
    s = new vt().load(
      ls,
      (v) => {
        ((o.anchors = hs(v.image)), (o.ready = !0));
      },
      void 0,
      (v) => {
        ((o.error = "Reimu sprite atlas could not be loaded"),
          console.error(o.error, v));
      },
    );
  ((s.colorSpace = xe),
    (s.magFilter = s.minFilter = qe),
    (s.generateMipmaps = !1));
  const l = Ge(S("#eee4d7", { map: s, alphaTest: 0.5, side: K })),
    c = l.onBeforeCompile;
  ((l.onBeforeCompile = (v) => {
    (c(v),
      (v.fragmentShader = v.fragmentShader.replace(
        "#include <color_fragment>",
        `
      float pigmentValue = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(pigmentValue) * vec3(1.03, 1.0, 0.97), 0.08);
      diffuseColor.rgb = diffuseColor.rgb * 0.97 + vec3(0.008, 0.006, 0.005);
      #include <color_fragment>
    `,
      )));
  }),
    (l.customProgramCacheKey = () => "reimu-pixel-chroma-palette-v2"));
  const f = new $(new he(1, 1), l);
  ((f.name = "Eight-frame lit pixel Reimu"),
    (f.visible = !1),
    (f.castShadow = f.receiveShadow = !0),
    (f.customDepthMaterial = Ge(
      new Dt({ map: s, alphaTest: 0.5, depthPacking: Et, side: K }),
    )),
    (f.customDistanceMaterial = Ge(
      new Pt({ map: s, alphaTest: 0.5, side: K }),
    )),
    a.add(f),
    (o.figure = f),
    (o.atlas = s));
  const m = new Ae({
      transparent: !0,
      depthWrite: !1,
      uniforms: { opacity: { value: 0.24 } },
      vertexShader:
        "varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader:
        "varying vec2 vUv; uniform float opacity; void main(){float r=length((vUv-.5)*2.);gl_FragColor=vec4(.20,.17,.20,(1.-smoothstep(.15,1.,r))*opacity);}",
    }),
    u = new $(new he(0.95, 0.51), m);
  ((u.rotation.x = -Math.PI / 2), (u.position.y = -0.005), i.add(u));
  const d = new $(new he(0.54, 0.28), m);
  ((d.rotation.x = -Math.PI / 2),
    d.position.set(-0.94, -0.004, 0.08),
    i.add(d),
    (o.footShadow = u),
    (o.broomShadow = d));
  const y = new yo(0.055, 5),
    b = [
      S("#c69b62", { side: K }),
      S("#e3b3a2", { side: K }),
      S("#ba8760", { side: K }),
    ],
    g = [];
  let w = 97;
  const x = () => (
    (w = (Math.imul(w, 1664525) + 1013904223) >>> 0),
    w / 4294967296
  );
  for (let v = 0; v < 45; v++) {
    const E = new $(y, b[v % 3]);
    (E.scale.set(0.7 + x() * 0.5, 0.45 + x() * 0.3, 1),
      E.rotation.set(-Math.PI / 2, 0, x() * Math.PI));
    const N = ee[v % ee.length],
      M = v % 2 ? -1 : 1,
      D = N[0] + M * (-1.04 + x() * 0.7),
      L = N[1] + M * (0.36 + x() * 0.6);
    (E.position.set(D, we(D, L) + 0.015, L),
      (E.castShadow = E.receiveShadow = !0),
      n.add(E),
      g.push({
        mesh: E,
        age: 5,
        start: E.position.clone(),
        velocity: new k(),
        phase: x() * 6,
      }));
  }
  o.leaves = g;
  let P = -1,
    R = 0;
  const V = () => {
    i.updateWorldMatrix(!0, !1);
    const v = o.motion.facingSign,
      E = i.localToWorld(new k(-1.26 * v, 0, 0.08)),
      N = new k(-v, 0, 0).applyQuaternion(i.quaternion);
    o.lastSweepDirection = N.clone();
    const M = g.filter(
      (D) => D.age > 0.4 && D.mesh.position.distanceToSquared(E) < 0.8 ** 2,
    );
    for (const D of M.slice(0, 5))
      (D.start.copy(D.mesh.position),
        (D.start.y = we(D.start.x, D.start.z) + 0.015),
        D.velocity.copy(N).multiplyScalar(0.35 + x() * 0.4),
        (D.velocity.y = 0.35 + x() * 0.27),
        (D.age = 0));
    o.sweepCount++;
  };
  function F(v, E = 1) {
    const N = Math.min(Math.max(v - R, 0), 0.25);
    R = v;
    const M = rs(v, E);
    ((o.phase = M.phase),
      (o.stop = M.stop),
      (o.motion = M),
      (t.position.x = M.x),
      (t.position.z = M.z),
      (t.position.y = we(M.x, M.z) + 0.012));
    const D = e.position.clone().sub(t.position);
    ((i.rotation.y = Math.atan2(D.x, D.z)),
      (a.rotation.x = -Math.min(
        0.68,
        Math.atan2(D.y, Math.hypot(D.x, D.z)) * 0.6,
      )));
    const L = Math.sin(v * 2.15) * 0.01 * E,
      U = (Math.sin(v * 1.35) + Math.sin(v * 2.7) * 0.2) * 0.011 * E,
      oe =
        M.directionX * Math.cos(i.rotation.y) -
        M.directionZ * Math.sin(i.rotation.y);
    if (
      ((a.position.y = M.height),
      (a.rotation.z = U - Math.sign(oe) * M.hopLean),
      a.scale.set(
        M.facingSign * (1 - L * 0.35 + (1 - M.stretch) * 0.32),
        M.stretch + L,
        1,
      ),
      u.scale.setScalar(1 + M.height * 0.65),
      (m.uniforms.opacity.value = 0.24 / (1 + M.height * 2.5)),
      (d.visible = M.phase !== "hopping"),
      !o.ready)
    )
      return;
    const Z = M.frame;
    if (Z !== P) {
      ((o.frame = Z), o.framesVisited.add(Z));
      const C = o.anchors[Z];
      (s.repeat.set(C.width / s.image.width, C.height / s.image.height),
        s.offset.set(
          C.x0 / s.image.width,
          1 - (C.y0 + C.height) / s.image.height,
        ),
        f.scale.set((h * C.width) / C.height, h, 1),
        f.position.set(
          (0.5 - C.footX / C.width) * f.scale.x,
          (C.footY / C.height - 0.5) * h,
          0,
        ),
        (f.visible = !0),
        M.phase === "sweeping" && (Z === 2 || (Z === 3 && P < 2)) && V(),
        (P = Z));
    }
    const Ht = [-0.99, -1.18, -1.34, -1.4, -0.89, -0.73, -0.72, -1.02][Z];
    d.position.x = Ht * M.facingSign;
    for (const C of g) {
      if (C.age >= 1.25) continue;
      C.age += N;
      const re = C.age,
        Yt = (1 - Math.exp(-re * 4)) * 0.5;
      (C.mesh.position.copy(C.start).addScaledVector(C.velocity, Yt * E),
        (C.mesh.position.y =
          we(C.mesh.position.x, C.mesh.position.z) +
          0.015 +
          Math.max(0, C.velocity.y * re - 1.6 * re * re) * E),
        (C.mesh.rotation.x =
          -Math.PI / 2 +
          Math.sin(re * 14 + C.phase) * Math.max(0, 0.5 - re) * E),
        (C.mesh.rotation.z += Math.max(0, 1 - re) * N * 2));
    }
  }
  return ((o.update = F), o);
}
function Fe(n) {
  return (
    (n.onBeforeCompile = (e) => {
      e.fragmentShader = e.fragmentShader.replace(
        "#include <map_fragment>",
        `
      #include <map_fragment>
      if (diffuseColor.g - max(diffuseColor.r, diffuseColor.b) > 0.025 && diffuseColor.g > 0.045) discard;
    `,
      );
    }),
    (n.customProgramCacheKey = () => "suika-chroma-v2"),
    n
  );
}
const We = [
    0.8, 0.16, 0.12, 0.12, 0.12, 0.12, 0.12, 0.16, 0.18, 0.32, 0.24, 0.14, 0.12,
    0.12, 0.16, 0.55,
  ],
  Be = We.reduce((n, e) => n + e, 0);
function fs(n, e) {
  const t = new le();
  ((t.name = "Suika drinking on the office veranda"),
    t.position.set(5.97, 1.13, -1.74),
    (t.visible = !1),
    n.add(t));
  const i = new le();
  t.add(i);
  const a = {
      root: t,
      facing: i,
      ready: !1,
      frame: -1,
      framesVisited: new Set(),
      error: null,
    },
    o = new vt().load(
      "./assets/suika/suika-drinking-v2-atlas.png",
      (m) => {
        const u = document.createElement("canvas");
        ((u.width = m.image.width), (u.height = m.image.height));
        const d = u.getContext("2d", { willReadFrequently: !0 });
        d.drawImage(m.image, 0, 0);
        const { data: y } = d.getImageData(0, 0, u.width, u.height);
        ((a.anchors = Array.from({ length: 16 }, (b, g) => {
          const w = Math.round(((g % 4) * u.width) / 4),
            x = Math.round((Math.floor(g / 4) * u.height) / 4),
            P = Math.round((((g % 4) + 1) * u.width) / 4) - w,
            R = Math.round(((Math.floor(g / 4) + 1) * u.height) / 4) - x;
          let V = 0,
            F = P,
            v = 0;
          for (let E = Math.floor(R * 0.65); E < R; E++) {
            let N = 0;
            for (let M = 0; M < P; M++) {
              const D = ((E + x) * u.width + M + w) * 4,
                [L, U, oe, Z] = y.subarray(D, D + 4);
              Z > 128 &&
                !(U > Math.max(L, oe) + 18 && U > 55) &&
                (N++,
                E > R * 0.85 && ((F = Math.min(F, M)), (v = Math.max(v, M))));
            }
            N > P * 0.08 && (V = E);
          }
          return {
            bottom: (V + 1) / R,
            center: (F + v) / 2 / P,
            x0: w,
            y0: x,
            w: P,
            h: R,
          };
        })),
          (a.ready = !0));
      },
      void 0,
      (m) => {
        ((a.error = "萃香图集加载失败"), console.error(a.error, m));
      },
    );
  ((o.colorSpace = xe),
    (o.magFilter = o.minFilter = qe),
    (o.generateMipmaps = !1),
    o.repeat.set(0.25, 0.25));
  const h = Fe(S("#e9d6bf", { map: o, alphaTest: 0.5, side: K })),
    s = new $(new he(1.72, 1.72), h);
  ((s.castShadow = s.receiveShadow = !0),
    (s.customDepthMaterial = Fe(
      new Dt({ map: o, alphaTest: 0.5, depthPacking: Et, side: K }),
    )),
    (s.customDistanceMaterial = Fe(
      new Pt({ map: o, alphaTest: 0.5, side: K }),
    )),
    (s.visible = !1),
    i.add(s));
  const l = new $(new yt(0.49, 0.49, 0.07, 24), S("#786078"));
  ((l.scale.z = 0.67), (l.position.y = -0.035), t.add(l));
  const c = new Ae({
      transparent: !0,
      depthWrite: !1,
      uniforms: { opacity: { value: 0.38 } },
      vertexShader:
        "varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader:
        "varying vec2 vUv; uniform float opacity; void main(){vec2 p=(vUv-.5)*2.; float ellipse=length(vec2(p.x*0.92,p.y*1.7)); float edge=1.-smoothstep(.18,1.,ellipse); gl_FragColor=vec4(.12,.09,.14,edge*opacity);}",
    }),
    f = new $(new he(1.72, 0.82), c);
  return (
    (f.name = "Suika seated contact shadow"),
    (f.rotation.x = -Math.PI / 2),
    f.position.set(0, -0.085, 0.02),
    (f.renderOrder = 1),
    t.add(f),
    (a.contactShadow = f),
    (a.figure = s),
    (a.update = (m, u = 1) => {
      if (!a.ready || !t.visible) return;
      const d = e.position.clone().sub(t.position),
        y = Math.atan2(d.x, d.z);
      ((i.rotation.y = ne.clamp(y, -Math.PI / 6, Math.PI / 6)),
        (i.rotation.x = -0.2));
      let b = ((m % Be) + Be) % Be,
        g = 0;
      for (; g < 15 && b >= We[g];) b -= We[g++];
      ((a.frame = g), a.framesVisited.add(g));
      const w = a.anchors[g];
      (o.repeat.set(w.w / o.image.width, w.h / o.image.height),
        o.offset.set(w.x0 / o.image.width, 1 - (w.y0 + w.h) / o.image.height),
        s.position.set((0.5 - w.center) * 1.72, (w.bottom - 0.5) * 1.72, 0),
        (f.scale.x = 1 + Math.sin(m * 1.4) * 0.012 * u),
        (s.visible = !0));
    }),
    a
  );
}

// Adapter for the static site's bundled geometry and sprite logic.
export function createGarden(scene, camera) {
  const courtyard = new le();
  scene.add(courtyard);
  ss(courtyard);
  $o(courtyard);
  Jo(courtyard);
  es(courtyard);
  ts(courtyard);
  os(courtyard);
  is(courtyard);
  ns(courtyard, W);

  const day = cs(scene, camera);
  let night;

  return {
    prepareNight() {
      night ??= fs(scene, camera);
    },
    update(time, daylight, still) {
      const strength = still ? 0 : 1;
      animateGarden(time, strength);
      day.root.visible = daylight >= 0.45;
      if (day.root.visible) day.update(time, strength);
      if (night) {
        night.root.visible = !day.root.visible;
        if (night.root.visible) night.update(time, strength);
      }
      const lanterns = (1 - daylight) * (still ? 1 :
        1 + Math.sin(time * 1.2) * .035 + Math.sin(time * 2.1) * .015);
      r.glow.emissiveIntensity = .12 + lanterns * 1.65;
      kt.emissiveIntensity = lanterns * .72;
      for (const {light, power} of At) light.intensity = power * lanterns;
      return lanterns;
    },
    get ready() {
      return day.root.visible ? day.ready || day.error : night?.ready || night?.error;
    }
  };
}

function animateGarden(t, i) {
  const a = .8 + .2 * Math.sin(t * .43);
  for (const o of W)
    if (o.type === "sway")
      ((o.obj.rotation.z =
        (Math.sin(t * 1.1 + o.phase) + 0.18 * Math.sin(t * 2.05 + o.phase)) *
        o.amount *
        a *
        i),
        (o.obj.rotation.x =
          Math.sin(t * 0.87 + o.phase + 0.7) * (o.depth || 0) * a * i));
    else if (o.type === "wind") o.uniform.value = t;
    else if (o.type === "petal") {
      const h = (t * o.speed + o.phase) % 1,
        s = o.z + h * o.driftZ + Math.sin(t * 0.9 + o.phase * 9) * 0.28 * i,
        l = s < 1.05 ? 0.76 : 0.18;
      (o.obj.position.set(
        o.x + h * o.driftX + Math.sin(t * 1.3 + o.phase * 7) * 0.36 * i,
        l + (o.height - l) * (1 - h),
        s,
      ),
        o.obj.rotation.set(
          t * 1.4 + o.phase * 6,
          t * 0.7,
          o.phase * 9 + t * 1.1,
        ));
      const c = ne.smoothstep(h, 0, 0.07) * (1 - ne.smoothstep(h, 0.9, 1));
      o.obj.scale.set(o.size * c, o.size * 0.26 * c, o.size * 0.62 * c);
    } else
      o.type === "mote"
        ? ((o.obj.position.y = o.base.y + Math.sin(t * 0.38 + o.phase) * 0.18),
          (o.obj.position.x = o.base.x + Math.sin(t * 0.15 + o.phase) * 0.12),
          o.obj.scale.setScalar(
            0.6 + (Math.sin(t * 0.63 + o.phase) + 1) * 0.28,
          ))
        : o.type === "ripple" &&
          o.obj.scale.setScalar(0.8 + ((t * 0.2 + o.phase) % 1) * 0.6);
}
