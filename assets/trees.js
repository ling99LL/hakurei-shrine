import {
  B as BufferGeometry,
  F as Float32BufferAttribute,
  V as Vector3,
  f as Color,
  x as CanvasTexture,
  y as SRGBColorSpace,
  v as DoubleSide,
} from "./three-OBJEQaXR.js";

const tau = 2 * Math.PI;
const vec = (x, y, z) => new Vector3(x, y, z);
const profiles = {
  cherry: {
    foliage: ["#a25268", "#d27487", "#f599aa", "#ffe0d9"],
    bark: "#6a403e",
    tile: 0,
    depth: 0.57,
    // Screen-right, elevation, depth, width and branch attachment.
    fans: [
      [-1.78, 2.42, 0.32, 0.78, 0],
      [0.98, 2.55, 1.11, 0.72, 0],
      [1.56, 2.94, -0.27, 0.87, 1],
      [-1.05, 2.91, -1.2, 0.85, 1],
      [-0.84, 3.06, 1.27, 0.73, 1],
      [0.69, 3.53, -1.14, 0.96, 2],
      [-1.32, 3.68, -0.37, 0.92, 2],
      [0.42, 3.67, 0.54, 0.95, 2],
      [-0.4, 4.1, -0.08, 1.01, 3],
    ],
  },
  amber: {
    foliage: ["#873b27", "#bd6227", "#de9036", "#ffcf66"],
    bark: "#624038",
    tile: 1,
    depth: 0.43,
    fans: [
      [1.88, 2.35, 0.36, 0.78, 0],
      [0.91, 2.92, 0.22, 0.77, 0],
      [-0.86, 3.71, -0.79, 0.76, 1],
      [0.7, 3.0, -1.25, 0.9, 1],
      [1.69, 3.37, 0.28, 0.93, 1],
      [-0.56, 3.84, 0.24, 0.91, 2],
      [-0.58, 3.81, -0.82, 0.9, 2],
      [0.75, 3.87, 0.15, 1.02, 2],
      [0.28, 4.34, -0.18, 0.85, 3],
    ],
  },
  pine: {
    foliage: ["#214537", "#35604a", "#5a884f", "#98b45a"],
    bark: "#674436",
    tile: 2,
    depth: 0.31,
    fans: [
      [-1.76, 1.91, 0.16, 0.89, 0],
      [0.92, 2.13, -0.2, 0.75, 0],
      [0.08, 2.43, 1.18, 0.66, 1],
      [-0.89, 2.88, -0.94, 0.86, 1],
      [1.49, 3.22, 0.27, 0.88, 2],
      [-0.82, 3.44, 0.72, 0.92, 2],
      [0.22, 3.76, -0.77, 0.77, 3],
      [0.04, 4.27, 0.12, 0.92, 3],
    ],
  },
};

function seeded(seed) {
  return (a = 0, b = 1) => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return a + ((b - a) * seed) / 4294967296;
  };
}

// Paint small cut-outs for the tips of branches. The silhouettes are drawn
// on the actual 3D crown, never oriented toward the camera.
function makeSprigs() {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  const rand = seeded(9561);
  function scatter(x, count, size, paint) {
    for (let i = 0; i < count; i++) {
      const angle = 2.4 * i;
      const radius = 82 * Math.sqrt(1 - (i + 1) / count);
      ctx.save();
      ctx.translate(x + Math.cos(angle) * radius, 128 + Math.sin(angle) * radius);
      ctx.rotate(rand(0, tau));
      const k = rand(0.81, 1.16) * size;
      ctx.scale(k, k);
      paint(i);
      ctx.restore();
    }
  }
  scatter(128, 6, 44, (i) => {
    for (let p = 0; p < 5; p++) {
      ctx.rotate(tau / 5);
      ctx.fillStyle = ["#ffbec5", "#ffd1d4", "#fff1e3", "#ffdad3", "#fffaff"][(i + (p % 2)) % 5];
      ctx.beginPath();
      ctx.moveTo(0, 0.06);
      ctx.bezierCurveTo(-0.75, -0.6, -0.41, -1.12, -0.1, -0.94);
      ctx.lineTo(0.01, -0.77);
      ctx.lineTo(0.14, -0.96);
      ctx.bezierCurveTo(0.63, -1.04, 0.53, -0.32, 0, 0.06);
      ctx.fill();
    }
    ctx.fillStyle = "#cc526b";
    ctx.beginPath();
    ctx.arc(0, 0, 0.21, 0, tau);
    ctx.fill();
    ctx.fillStyle = "#ffe49b";
    ctx.fillRect(-0.1, -0.1, 0.19, 0.19);
  });
  scatter(384, 9, 46, (i) => {
    ctx.fillStyle = ["#ffebcd", "#fffaf2", "#ffd8a7", "#ffad81"][i % 4];
    ctx.beginPath();
    for (let j = -3; j <= 3; j++) {
      const a = j * 0.68,
        s = 1 - 0.13 * Math.abs(j);
      for (const [angle, length] of [
        [a - 0.31, 0.27],
        [a - 0.19, 0.6],
        [a, 1],
        [a + 0.19, 0.58],
      ]) {
        ctx.lineTo(Math.sin(angle) * s * length, -Math.cos(angle) * s * length);
      }
    }
    ctx.fill();
  });
  scatter(640, 14, 45, (i) => {
    ctx.fillStyle = ["#fffbcb", "#f1f8d6", "#c2decb"][i % 3];
    for (let j = -3; j <= 3; j++) {
      ctx.beginPath();
      ctx.moveTo(-0.1, 0);
      ctx.lineTo(Math.sin(j * 0.35), -Math.cos(j * 0.35) * rand(0.65, 1));
      ctx.lineTo(0.14, 0);
      ctx.fill();
    }
  });
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  return map;
}

// Index the geometry in place. All branches and pads share a vertex-colour
// material, with one additional draw per tree for the fine leaves.
class Surface {
  points = [];
  tints = [];
  uv = [];
  triangles = [];

  add(p, tint, u, v) {
    this.points.push(p.x, p.y, p.z);
    this.tints.push(tint.r, tint.g, tint.b);
    if (u !== undefined) this.uv.push(u, v);
    return this.points.length / 3 - 1;
  }
  stitch(lower, upper) {
    for (let i = 0; i < lower.length; i++) {
      const j = (i + 1) % lower.length;
      this.triangles.push(lower[i], lower[j], upper[i], upper[i], lower[j], upper[j]);
    }
  }
  finish() {
    const geo = new BufferGeometry();
    geo.setAttribute("position", new Float32BufferAttribute(this.points, 3));
    geo.setAttribute("color", new Float32BufferAttribute(this.tints, 3));
    if (this.uv.length) geo.setAttribute("uv", new Float32BufferAttribute(this.uv, 2));
    geo.setIndex(this.triangles);
    geo.computeVertexNormals();
    return geo;
  }
}

// Follow bends with a local frame. Continuous bark stripes and fluted roots
// avoid visible seams where tapered segments meet.
function limb(surface, path, radii, sides, bark, rand) {
  // Round the elbows without losing their intentional change of direction.
  if (sides >= 7) {
    const curved = [path[0]],
      widths = [radii[0]];
    for (let n = 1; n < path.length - 1; n++) {
      for (const direction of [-1, 1]) {
        curved.push(path[n].clone().lerp(path[n + direction], 0.25));
        widths.push(radii[n] * 0.75 + radii[n + direction] * 0.25);
      }
    }
    path = curved.concat(path.at(-1));
    radii = widths.concat(radii.at(-1));
  }
  const strips = Array.from({ length: sides }, () => bark.clone().multiplyScalar(rand(0.45, 1.46)));
  let previous;
  let right = vec(1, 0, 0);
  path.forEach((point, n) => {
    const tangent = (path[n + 1] ?? point)
      .clone()
      .sub(path[n - 1] ?? point)
      .normalize();
    const across = tangent.clone().cross(right).normalize();
    right = across.clone().cross(tangent);
    const ring = strips.map((tint, j) => {
      const a = (tau * j) / sides + n * 0.14;
      const r = radii[n] * (j % 2 ? 0.86 : 1.1);
      const p = point
        .clone()
        .addScaledVector(right, Math.cos(a) * r)
        .addScaledVector(across, Math.sin(a) * r);
      return surface.add(p, tint);
    });
    if (previous) surface.stitch(previous, ring);
    previous = ring;
  });
}

function sprig(surface, center, normal, span, tint, tile, rand) {
  const right = vec(0, 0, 1).cross(normal).normalize().applyAxisAngle(normal, rand(0, tau));
  const up = normal.clone().cross(right);
  const ids = [];
  for (const [x, y] of [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ]) {
    const p = center
      .clone()
      .addScaledVector(right, span * x)
      .addScaledVector(up, span * y);
    ids.push(surface.add(p, tint, (tile + 0.5 + x * 0.485) / 3, 0.5 + y * 0.485));
  }
  surface.triangles.push(ids[0], ids[1], ids[2], ids[2], ids[3], ids[0]);
}

function canopy(body, tips, center, width, profile, ramp, rand) {
  const { tile, depth } = profile;
  const radius = width * rand(0.53, 0.73),
    height = width * depth * rand(0.77, 1.17);
  const tilt = rand(-0.2, 0.2),
    yaw = rand(0, tau);
  const side = vec(Math.cos(yaw), tilt, Math.sin(yaw));
  const forward = vec(Math.sin(yaw), 0, -Math.cos(yaw));
  function offset(a, r, h) {
    const p = center.clone().addScaledVector(side, radius * r * Math.cos(a));
    p.addScaledVector(forward, radius * 0.81 * r * Math.sin(a));
    p.y += height * h;
    return p;
  }
  const bottom = body.add(offset(0, 0, -0.62), ramp[0]);
  const top = body.add(offset(0, 0, 1), ramp[3]);
  const ring = [],
    shoulder = [];
  const shade = rand(0.83, 1.03);
  for (let j = 0; j < 9; j++) {
    const a = (tau * j) / 9;
    const w = rand(0.83, 1.12);
    ring.push(body.add(offset(a, w, rand(-0.28, 0.04)), ramp[1].clone().multiplyScalar(shade)));
    shoulder.push(body.add(offset(a, 0.7 * w, rand(0.41, 0.77)), ramp[2].clone().multiplyScalar(shade)));
  }
  body.stitch(ring, shoulder);
  for (let j = 0; j < ring.length; j++) {
    const k = (j + 1) % ring.length;
    body.triangles.push(bottom, ring[k], ring[j], top, shoulder[j], shoulder[k]);
  }
  for (let j = 0; j < 27; j++) {
    const a = j * 2.4;
    const h = rand(-0.23, 1);
    const r = Math.sqrt(1 - h * h);
    const center = offset(a, r * 0.97, h * 0.93);
    const normal = side
      .clone()
      .multiplyScalar(Math.cos(a) * r)
      .addScaledVector(forward, Math.sin(a) * r);
    normal.y += h * (tile === 2 ? 2 : 1.28);
    normal.normalize();
    const color = ramp[h < 0.12 ? 1 : 2].clone().lerp(ramp[3], rand(0.03, 0.71));
    sprig(tips, center, normal, radius * rand(0.27, 0.6), color, tile, rand);
  }
}

let solidMaterial, detailMaterial;

export function plantTree(parent, x, y, z, scale, species, { group, mesh, material, motion }) {
  const seed = Math.round(x * 39141 + z * 51977);
  const rand = seeded(seed),
    accent = seeded(seed + 4321);
  const profile = profiles[species];
  const ramp = profile.foliage.map((c) => new Color(c));
  const bark = new Color(profile.bark);
  const tree = group(parent, x, y, z);
  tree.rotation.y = 0.69 + rand(-0.12, 0.12);
  tree.scale.setScalar(scale);
  const roots = new Surface(),
    body = new Surface(),
    tips = new Surface();
  const pine = species === "pine";
  const swing = pine ? 0.45 : 0.19;
  const stem = [vec(0, -0.1, 0), vec(-0.08, 0.26, 0.02), vec(-swing, 0.73, -0.08), vec(0.04, 1.37, 0.02)];
  limb(roots, stem, [0.4, 0.22, 0.17, 0.152], 12, bark, rand);
  for (let j = 0; j < 7; j++) {
    const a = (tau * j) / 7;
    const foot = vec(Math.cos(a), 0, Math.sin(a));
    limb(
      roots,
      [
        stem[1],
        foot
          .clone()
          .multiplyScalar(0.38)
          .add(vec(0, 0.07, 0)),
        foot.multiplyScalar(rand(0.53, 0.86)).add(vec(0, -0.04, 0)),
      ],
      [0.13, 0.082, 0.015],
      5,
      bark,
      rand,
    );
  }

  const crown = group(tree, 0, 1.31, 0);
  const spine = [
    vec(0.04, -0.05, 0.02),
    vec(-swing, 0.67, 0.1),
    vec(0.12, 1.29, -0.06),
    vec(-0.12, 1.95, 0.04),
    vec(0.02, 2.73, -0.02),
  ];
  limb(body, spine, [0.154, 0.128, 0.1, 0.071, 0.025], 11, bark, rand);
  const fans = profile.fans.slice();
  if (species === "cherry" && z < 0) {
    // Guide the eastern limbs of the mature cherry around the hall eaves.
    fans[1] = [0.18, 2.3, 0.87, 0.67, 0];
    fans[2] = [1.42, 3.03, -0.98, 0.8, 1];
  }
  for (const [dx, dy, dz, width, joint] of fans) {
    const fork = spine[joint];
    const end = vec(dx, dy - crown.position.y, dz);
    const elbow = fork
      .clone()
      .lerp(end, 0.38)
      .add(vec(rand(-0.16, 0.16), 0.19, rand(-0.17, 0.17)));
    const tip = fork
      .clone()
      .lerp(end, 0.77)
      .add(vec(0, -0.18, 0));
    limb(body, [fork, elbow, tip, end], [0.095 - joint * 0.013, 0.066, 0.039, 0.017], 7, bark, rand);
    const tint = ramp.map((c) => c.clone().multiplyScalar(rand(0.82, 1.12)));
    canopy(body, tips, end, width * 1.07, profile, tint, rand);
    const angle = rand(0, tau);
    for (let j = 0; j < 5; j++) {
      const a = angle + (j * tau) / 5;
      const spread = rand(0.43, 0.79) * width;
      const node = end
        .clone()
        .add(vec(Math.cos(a) * spread, rand(-0.46, 0.4) * width * profile.depth, Math.sin(a) * spread));
      const split = tip
        .clone()
        .lerp(node, 0.68)
        .add(vec(0, -0.13, 0));
      limb(body, [tip, split, node], [0.041, 0.024, 0.009], 4, bark, rand);
      canopy(body, tips, node, width * rand(0.53, 0.86), profile, tint, rand);
      // A few exposed offshoots break the outlines of the broad leaf pads.
      if (j % 2 === 0) {
        const reach = width * accent(0.35, 0.58);
        const lift = pine ? -0.12 : accent(-0.43, 0.01);
        const spur = node.clone().add(vec(Math.cos(a) * reach, lift, Math.sin(a) * reach));
        const bend = split
          .clone()
          .lerp(spur, 0.63)
          .add(vec(0, -0.085, 0));
        limb(body, [split, bend, spur], [0.022, 0.016, 0.005], 4, bark, accent);
        for (let m = 0; m < 6; m++) {
          const n = vec(accent(-1, 1), accent(-0.14, 1), accent(-1, 1)).normalize();
          const center = bend.clone().lerp(spur, accent(0.37, 1)).addScaledVector(n, 0.068);
          const color = tint[1].clone().lerp(tint[3], accent(0.15, 0.83));
          sprig(tips, center, n, width * accent(0.12, 0.21), color, profile.tile, accent);
        }
      }
    }
  }

  solidMaterial ??= material("#ffffff", { vertexColors: true });
  detailMaterial ??= material("#ffffff", {
    vertexColors: true,
    map: makeSprigs(),
    alphaTest: 0.43,
    side: DoubleSide,
  });
  mesh(tree, roots.finish(), solidMaterial).name = "tree-roots";
  mesh(crown, body.finish(), solidMaterial).name = "tree-crown";
  const spray = mesh(crown, tips.finish(), detailMaterial);
  spray.name = "tree-sprigs";
  spray.castShadow = false;
  motion.push({ obj: crown, type: "sway", amount: 0.022, depth: 0.013, phase: rand(0, tau) });
  return tree;
}
