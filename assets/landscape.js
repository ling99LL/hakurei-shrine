import {
  B as BufferGeometry,
  F as Float32BufferAttribute,
  f as Color,
  v as DoubleSide,
} from "./three-OBJEQaXR.js";

// The lawn and the small two-sided foliage each cost one draw call.
function surface() {
  const xyz = [],
    rgb = [],
    indices = [];
  function point(x, y, z, color, value = 1) {
    xyz.push(x, y, z);
    rgb.push(color.r * value, color.g * value, color.b * value);
    return xyz.length / 3 - 1;
  }
  function build() {
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(xyz, 3));
    g.setAttribute("color", new Float32BufferAttribute(rgb, 3));
    g.setIndex(indices);
    g.computeVertexNormals();
    return g;
  }
  return { point, indices, build };
}

const palette = (...hex) => hex.map((value) => new Color(value));
const moss = palette("#718847", "#818d4b", "#607f4a");
const green = palette("#496f43", "#64834a", "#537441", "#386146", "#658540");
const tips = palette("#879a4e", "#618443", "#779451", "#92a859");
const bloom = [
  palette("#b63654", "#e05b7a", "#f6a6b3"),
  palette("#de9550", "#ffe5ab", "#fff7da"),
  palette("#645284", "#988abe", "#c9c2e9"),
];
const pollen = new Color("#ffca66");
const tau = 2 * Math.PI;

export function landscape(parent, beds, { mesh, material }) {
  let seed = 37459;
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const pick = (colors) => colors[Math.floor(random() * colors.length)];
  const turf = surface(),
    detail = surface();
  const ground = (z) => (z < 1 ? 0.665 : 0.05);

  // Each outer ring runs below the local terrace, hiding its cut edge.
  function mound(x, z, rx, rz, height, shrub = false) {
    const y = ground(z),
      count = shrub ? 9 : 17;
    rz = Math.min(rz, 0.81 * (z < 1 ? 0.91 - z : z - 1.17));
    const tone = pick(shrub ? green : moss);
    const top = turf.point(x, y + height, z, tone, 1.3);
    const phase = random() * tau;
    let prev;
    for (const [radius, level, light] of shrub
      ? [
          [0.53, 0.91, 1.12],
          [0.93, 0.62, 0.77],
          [1, 0.28, 0.46],
          [0.76, -0.15, 0.23],
        ]
      : [
          [0.5, 0.8, 1],
          [0.86, 0.4, 0.77],
          [1, -0.15, 0.36],
        ]) {
      const ring = [];
      for (let k = 0; k < count; k++) {
        const a = (k * tau) / count + phase;
        const size =
          radius * (1 + 0.1 * Math.sin(a * 3) + 0.09 * Math.cos(a * 5) + 0.09 * (random() - 0.5));
        const px = x + Math.cos(a) * rx * size;
        const py = y + height * (level + (random() - 0.5) * 0.15);
        const pz = z + Math.sin(a) * rz * size;
        ring.push(turf.point(px, py, pz, tone, light * (0.82 + 0.36 * random())));
      }
      for (let k = 0; k < count; k++) {
        const next = (k + 1) % count;
        if (prev) turf.indices.push(prev[k], prev[next], ring[k], ring[k], prev[next], ring[next]);
        else turf.indices.push(top, ring[next], ring[k]);
      }
      prev = ring;
    }
  }

  // Fold each leaf along a raised midrib. A brighter tip catches the light.
  function shoots(x, y, z, length, count) {
    const base = random() * tau;
    for (let k = 0; k < count; k++) {
      const angle = base + k * 2.4,
        leaf = pick(tips);
      const dx = Math.cos(angle),
        dz = Math.sin(angle);
      const len = length * (0.52 + random() * 0.55),
        w = len * 0.145;
      const h = len * (0.38 + 0.65 * random());
      const mid = (off, rise, tint) =>
        detail.point(
          x + dx * len * 0.52 - dz * off,
          y + h * rise,
          z + dz * len * 0.52 + dx * off,
          leaf,
          tint,
        );
      const stem = detail.point(x, y, z, leaf, 0.27);
      const tip = detail.point(x + dx * len, y + h, z + dz * len, leaf, 1.36);
      const l = mid(w, 0.66, 0.71),
        r = mid(-w, 0.69, 0.94),
        ridge = mid(0, 0.84, 1);
      detail.indices.push(stem, l, ridge, ridge, l, tip, stem, ridge, r, ridge, tip, r);
    }
  }

  // A cupped five-petal flower, tilted outwards on the side of its bush.
  function flower(x, y, z, angle, radius, colors) {
    const dx = Math.cos(angle),
      dz = Math.sin(angle);
    const tint = random() > 0.7 ? colors[2] : colors[1];
    const center = detail.point(x, y, z, pollen);
    const petal = (a, size, lift, color) => {
      const u = Math.cos(a) * radius * size,
        v = Math.sin(a) * radius * size;
      return detail.point(
        x + u * dz + v * dx * 0.76,
        y + radius * lift - v * 0.65,
        z - u * dx + v * dz * 0.76,
        color,
      );
    };
    const base = detail.point(x - radius * 0.57 * dx, y - radius, z - radius * 0.57 * dz, green[3]);
    const leaf = petal(Math.PI * 0.62, 0.69, -0.12, green[1]);
    const sepal = petal(Math.PI * 1.96, 0.42, -0.36, green[0]);
    detail.indices.push(base, leaf, center, base, center, sepal);
    for (let k = 0; k < 5; k++) {
      const a = (k * tau) / 5 + angle;
      const l = petal(a - 0.52, 0.64, 0.21, colors[0]);
      const r = petal(a + 0.52, 0.64, 0.21, tint);
      const leftTip = petal(a - 0.21, 1, 0.34, tint);
      const rightTip = petal(a + 0.21, 0.97, 0.37, colors[2]);
      detail.indices.push(center, l, r, l, leftTip, r, leftTip, rightTip, r);
    }
  }

  function azalea(x, z, r, variety) {
    const h = r * (0.88 + random() * 0.42),
      y = ground(z);
    mound(x, z, r, r * 0.88, h, true);
    const phase = random() * tau;
    for (let k = 0; k < 7; k++) {
      const a = phase + k * 2.4,
        ring = k % 2 ? 0.71 : 0.45;
      const sx = x + Math.cos(a) * r * ring,
        sz = z + Math.sin(a) * r * ring * 0.88;
      const sy = y + h * (ring > 0.6 ? 0.69 : 0.82);
      shoots(sx, sy, sz, r * 0.49, 3);
      if (variety == null) continue;
      const size = Math.min(0.153, r * 0.32);
      flower(sx, sy + h * 0.17, sz, a, size, bloom[variety]);
      if (k % 2)
        flower(
          sx + size * Math.sin(a),
          sy + h * 0.12,
          sz - size * Math.cos(a),
          a - 0.5,
          size * 0.8,
          bloom[variety],
        );
    }
  }

  // Reshape the original planting beds to stop at the fence and terrace step.
  beds.forEach(([x, z, rx, rz], i) => {
    if (i === 8) {
      z = -0.71;
      rz = 1.37;
    }
    rx = Math.min(rx, (9.86 - Math.abs(x)) * 0.84);
    rz = Math.min(rz, (9.86 - Math.abs(z)) * 0.84);
    mound(x, z, rx, rz, 0.145);
    for (let j = 0; j < 8; j++) {
      const a = ((j + random()) * tau) / 8;
      const px = x + rx * 0.82 * Math.cos(a),
        pz = z + rz * 0.82 * Math.sin(a);
      shoots(px, ground(pz) - 0.015, pz, 0.22 + random() * 0.17, 7);
    }
  });

  // Offset the clusters rather than repeating a mirrored hedge. Gaps give
  // the sweeping path, water basin, noticeboard and ema rack room to breathe.
  const islands = [
    [-8.93, 2.28, 0.62, 0.87],
    [8.93, 3.44, 0.64, 1.87],
    [-8.42, 8.79, 1.11, 0.66],
    [8.52, 8.42, 0.93, 1.14],
    [-4.29, 8.86, 1.58, 0.66],
    [4.31, 9, 1.43, 0.56],
    [-3.02, 4.33, 0.96, 0.99],
    [3.14, 4.86, 0.82, 1.18],
    [-3.08, 2.08, 0.91, 0.65],
    [3.08, 2.08, 0.88, 0.67],
    [7.75, -0.35, 1.46, 0.54],
    [-5.69, -0.06, 1.3, 0.7],
  ];
  for (const [x, z, rx, rz] of islands) {
    mound(x, z, rx, rz, 0.104);
    for (const side of [-1, 1]) shoots(x + side * rx * 0.64, ground(z), z, 0.34, 8);
  }

  // Azaleas, small white flowers, and cooler violet accents by the water.
  const shrubs = [
    [-8.65, -7.25, 0.71],
    [-7.4, -8.42, 0.8, 1],
    [-6.36, -8.36, 0.64],
    [-4.34, -8.39, 0.57],
    [3.42, -8.54, 0.67, 0],
    [4.45, -8.14, 0.49],
    [7.87, -8.18, 0.68],
    [8.86, -7.64, 0.56, 1],
    [8.98, -6.62, 0.41],
    [-8.06, -3.86, 0.65, 1],
    [-7.35, -3.57, 0.54],
    [-6.21, -3.48, 0.39],
    [-9.03, -1.77, 0.46],
    [-7.55, -1.52, 0.55, 0],
    [-7.05, -1.15, 0.41],
    [-5.87, -0.16, 0.47],
    [-5.35, 0.02, 0.31, 1],
    [7.24, -0.34, 0.43, 0],
    [7.75, -0.52, 0.32],
    [8.96, -0.72, 0.46],
    [9.12, 0.08, 0.49, 1],
    [-8.94, 2.45, 0.52, 2],
    [-8.72, 3.23, 0.41],
    [-8.93, 4.54, 0.58],
    [-9.12, 5.24, 0.39, 2],
    [8.91, 2.32, 0.56, 0],
    [8.73, 3.02, 0.48],
    [9.11, 3.51, 0.36, 0],
    [8.99, 4.53, 0.48],
    [-3.41, 2.08, 0.42],
    [-2.99, 1.81, 0.36, 2],
    [-2.54, 2.18, 0.26],
    [3.41, 1.99, 0.44],
    [2.94, 1.76, 0.34, 1],
    [2.64, 2.15, 0.26],
    [-3.46, 3.83, 0.39, 1],
    [-2.86, 3.73, 0.37],
    [-2.42, 4.19, 0.25],
    [3.32, 5.51, 0.36, 0],
    [3.01, 5.79, 0.26],
    [2.47, 4.04, 0.32],
    [-8.68, 7.22, 0.67],
    [-8.03, 8.11, 0.49, 0],
    [-7.32, 8.39, 0.35],
    [-6.25, 6.72, 0.53],
    [-5.31, 6.81, 0.42, 1],
    [-4.68, 7.28, 0.34],
    [-5.39, 8.66, 0.66],
    [-4.62, 8.82, 0.53, 0],
    [-3.95, 8.85, 0.42, 0],
    [-3.44, 9.04, 0.28],
    [3.61, 8.96, 0.35],
    [4.24, 9.12, 0.43, 1],
    [4.86, 8.83, 0.51],
    [5.35, 8.74, 0.48],
    [6.53, 8.17, 0.43, 0],
    [6.17, 6.63, 0.58],
    [6.94, 6.25, 0.37, 1],
    [8.53, 6.68, 0.49],
    [8.97, 7.59, 0.56, 0],
    [8.74, 8.45, 0.61],
    [8.01, 8.78, 0.43, 0],
  ];
  for (const shrub of shrubs) azalea(...shrub);

  // Keep the narrow strip behind the office clear of its barrels.
  mound(9.25, -4.24, 0.46, 2.34, 0.11);
  mound(0.09, -8.98, 2.75, 0.63, 0.12);
  azalea(9.21, -5.53, 0.42);
  azalea(9.26, -4.98, 0.34, 1);
  shoots(9.18, ground(-4.52), -4.52, 0.36, 8);
  azalea(9.18, -2.89, 0.4, 2);
  azalea(9.36, -3.41, 0.28);
  azalea(-1.31, -8.94, 0.54, 0);
  azalea(-0.61, -9.03, 0.43);
  azalea(1.89, -8.97, 0.51, 1);

  mesh(parent, turf.build(), material("#ffffff", { vertexColors: true })).name = "Moss banks and azaleas";
  const foliage = mesh(
    parent,
    detail.build(),
    material("#ffffff", { vertexColors: true, side: DoubleSide }),
  );
  foliage.name = "Azalea blossoms and understory";
  foliage.castShadow = false;
}
