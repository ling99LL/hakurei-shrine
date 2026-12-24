import { x as CanvasTexture, y as SRGB, z as PlaneGeometry } from "./three-OBJEQaXR.js";

// Local, deterministic brush textures. They do not consume the particle
// generator's seed, so changing the model won't randomise its finishes.
function paintMap(w, h, draw) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  let seed = 13366;
  const rand = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  draw(ctx, rand);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGB;
  texture.anisotropy = 4;
  return texture;
}

export function finishes(paint, unitCube) {
  const timber = paintMap(512, 128, (g, rand) => {
    g.fillStyle = "#f9f4eb";
    g.fillRect(0, 0, 512, 128);
    for (let n = 0; n < 150; n++) {
      const yy = rand() * 136 - 4,
        x0 = rand() * 610 - 174;
      const len = 80 + rand() * 420;
      g.beginPath();
      for (let i = 0; i < 49; i++) {
        const x = x0 + (len * i) / 48,
          dx = (x - 205) / 36,
          dy = (yy - 65) / 7;
        const y =
          yy +
          Math.sin(x / 71 + yy * 0.044) * 2.2 +
          Math.sin(x / 40 + yy * 0.08) +
          8 * Math.tanh(dy) * Math.exp(-(dx * dx + dy * dy * 0.18));
        g.lineTo(x, y);
      }
      g.strokeStyle = n % 4 ? "rgba(95,51,25," + (0.024 + rand() * 0.14) + ")" : "#ffffff9e";
      g.lineWidth = 0.38 + rand() * 1.65;
      g.stroke();
    }
    const border = g.createLinearGradient(0, 0, 0, 128);
    border.addColorStop(0, "#60362340");
    border.addColorStop(0.055, "#ac692300");
    border.addColorStop(0.9, "#ac692300");
    border.addColorStop(1, "#401b1245");
    g.fillStyle = border;
    g.fillRect(0, 0, 512, 128);
  });
  const mineral = paintMap(160, 160, (g, rand) => {
    g.fillStyle = "#f6f4ef";
    g.fillRect(0, 0, 160, 160);
    for (let i = 0; i < 3700; i++) {
      g.fillStyle = i % 2 ? "#82797738" : "#ffffffba";
      const size = rand() ** 6 * 3 + 0.44;
      g.fillRect(rand() * 160, rand() * 160, size, size * 0.69);
    }
    g.strokeStyle = "#6a584032";
    g.lineWidth = 7;
    g.strokeRect(0, 0, 160, 160);
  });
  for (const m of [paint.red, paint.redDark, paint.redLight, paint.wood, paint.woodDark, paint.woodLight]) {
    m.map = timber;
    m.color.multiplyScalar(1.145);
  }
  for (const m of [paint.stone, paint.stoneDark, paint.stoneLight, paint.plaster]) {
    m.map = mineral;
    m.color.multiplyScalar(1.105);
  }
  // Three shared UV layouts align the wood fibres with posts, joists or boards.
  const upright = unitCube.clone(),
    plank = unitCube.clone();
  function rotateUV(geometry, faces) {
    const uv = geometry.attributes.uv;
    for (const f of faces) for (let k = 4 * f; k < 4 * f + 4; k++) uv.setXY(k, uv.getY(k), 1 - uv.getX(k));
  }
  rotateUV(upright, [0, 1, 4, 5]);
  rotateUV(plank, [2, 3]);
  return (w, h, d, finish) =>
    finish.map !== timber ? unitCube : h > Math.max(w, d) ? upright : d > w ? plank : unitCube;
}

function gravel(upper) {
  const size = 1024,
    extent = upper ? 11.16 : 21.26;
  const height = upper ? 540 : size;
  return paintMap(size, height, (g, rnd) => {
    g.fillStyle = upper ? "#c4b091" : "#cabb9d";
    g.fillRect(0, 0, size, height);
    for (let i = 0; i < height * 20; i++) {
      g.fillStyle = ["#836b5422", "#f8ecc137", "#5a53462d", "#fffcdb63"][i % 4];
      const x = rnd() * size,
        y = rnd() * height,
        w = rnd() ** 4 * 4.5 + 0.9;
      g.fillRect(x, y, w, w * (0.3 + 0.4 * rnd()));
    }
    // Local X/Z coordinates follow the two walkable ground levels.
    g.translate(size / 2, height / 2);
    g.scale(size / (upper ? 20.6 : 21.26), height / extent);
    if (upper) g.translate(0, 4.7);
    function shade(x, z, rx, rz, alpha = 0.48, color = "58,35,27") {
      g.save();
      g.translate(x, z);
      g.scale(rx, rz);
      const tone = g.createRadialGradient(0, 0, 0.06, 0, 0, 1);
      tone.addColorStop(0, "rgba(" + color + "," + alpha + ")");
      tone.addColorStop(0.53, "rgba(" + color + "," + alpha * 0.66 + ")");
      tone.addColorStop(1, "rgba(" + color + ",0)");
      g.fillStyle = tone;
      g.fillRect(-1, -1, 2, 2);
      g.restore();
    }
    function contact(x, z, w, d) {
      for (const s of [-1, 1]) {
        for (let i = -w / 2; i <= w / 2; i += 0.36) shade(x + i, z + (s * d) / 2, 0.75, 0.5, 0.23);
        for (let j = -d / 2; j <= d / 2; j += 0.36) shade(x + (s * w) / 2, z + j, 0.48, 0.72, 0.23);
      }
    }
    for (const s of [-1, 1]) {
      const length = upper ? 10 : 9;
      for (let j = 0; j <= length; j++) {
        const z = (upper ? -9.88 : 0.72) + j;
        shade(s * 9.89, z, 0.42, 0.84, 0.45);
        shade(s * 9.89, z, 0.65, 1.4, 0.21, "75,88,25");
      }
      for (let j = upper ? 0 : 2.5; j < 10; j++) {
        shade(s * j, upper ? -9.88 : 9.9, 0.92, 0.35, 0.5);
      }
      for (const [x, z] of [
        [3.07, 4.73],
        [3.44, 0.39],
        [2.35, 7.1],
      ])
        shade(s * x, z, 0.93, 0.8, 0.62);
    }
    for (const [x, z, w, d] of [
      [-7, -5.5, 3.6, 3.3],
      [7.25, -7.35, 3.2, 3.1],
      [-8.7, -0.7, 2.1, 2.7],
      [-7.3, 7.25, 3.6, 2.7],
      [7.45, 7.4, 3.4, 2.9],
      [-3.8, -8.2, 1.8, 1.43],
      [3.2, -8.3, 1.9, 1.5],
    ]) {
      shade(x, z, w, d, 0.79, "80,99,27");
      for (let j = 0; j < 19; j++) {
        const angle = j * 2.4,
          m = 0.54 + 0.52 * rnd();
        shade(
          x + w * m * Math.cos(angle),
          z + d * m * Math.sin(angle),
          rnd() * 0.67 + 0.12,
          rnd() * 0.57 + 0.12,
          0.33,
          "94,109,42",
        );
      }
    }
    if (upper) {
      contact(0, -3.55, 7.8, 6.25);
      contact(6.55, -4, 3.04, 3.88);
      shade(0.1, -0.71, 3.9, 2.2, 0.44);
      shade(6.4, -1.71, 2.1, 0.65, 0.52);
      for (let j = 0; j < 12; j++) shade(8.25, -6 + j * 0.37, 0.52, 0.8, 0.33);
    } else {
      contact(-6.05, 2.67, 3.36, 2.87);
      contact(0, 1.33, 4.1, 1.95);
      shade(5.9, 2.55, 2.45, 0.61, 0.55);
      shade(6.9, 5.11, 1.7, 0.34, 0.47);
      shade(-4, 5.55, 1.29, 0.52, 0.52);
      for (let j = 0; j < 11; j++)
        for (let k = -1; k <= 1; k++) {
          shade(k * 0.93, 2.7 + j * 0.72, 0.8, 0.62, 0.53);
        }
      for (let j = -10; j <= 10; j++) shade(j, 1.03, 1.54, 0.71, 0.41);
    }
  });
}

export function groundwork(parent, { mesh, material, group, paint, cylinder }, rounded, details) {
  for (const high of [false, true]) {
    const top = mesh(
      parent,
      new PlaneGeometry(high ? 20.6 : 21.26, high ? 11.16 : 21.26),
      material("#ffffff", { map: gravel(high) }),
      0,
      high ? 0.668 : 0.053,
      high ? -4.7 : 0,
    );
    top.rotation.x = -Math.PI / 2;
    top.castShadow = false;
  }
  const { block, gold, bronze, charcoal } = details;
  const stones = [
    paint.stoneDark,
    paint.stone,
    material("#898b83"),
    material("#978e80"),
    material("#787e77"),
  ];
  const patina = material("#5a594b");
  for (let face = 0; face < 4; face++) {
    const side = group(parent);
    side.rotation.y = (face * Math.PI) / 2;
    // Offset the joints of the second course rather than repeating a grid.
    for (let k = 0; k < 2; k++) {
      let from = -10.73,
        j = 0;
      while (from < 10.7) {
        let span = 0.67 + 0.41 * Math.abs(Math.sin(0.87 * j + 3 * k + face));
        if (k && !j) span = 0.45;
        if (10.73 - from - span < 0.34) span = 10.73 - from;
        const stone = stones[(j * 3 + k + 2 * face) % stones.length];
        const center = from + span / 2;
        rounded(
          side,
          span - 0.018,
          0.3,
          0.145,
          center,
          -0.626 + k * 0.32,
          10.69 + 0.017 * Math.cos(j * 3),
          stone,
          0.046,
        );
        if ((j + face) % 4 === 0 && k)
          block(side, span * 0.68, 0.055, 0.026, center, -0.169, 10.767, patina);
        from += span;
        j++;
      }
    }
    block(side, 21.57, 0.08, 0.16, 0, -0.79, 10.77, charcoal);
    block(side, 21.71, 0.036, 0.043, 0, -0.873, 10.848, gold);
    block(side, 21.79, 0.04, 0.045, 0, -1.18, 10.889, bronze);
    for (const s of [-1, 1]) {
      block(side, 0.77, 0.26, 0.045, s * 10.52, -1.03, 10.899, bronze);
      block(side, 0.22, 0.32, 0.054, s * 10.793, -1.03, 10.91, bronze);
      for (const x of [10.23, 10.78]) {
        cylinder(side, 0.044, 0.044, 0.035, s * x, -1.03, 10.946, gold, 8).rotation.x = Math.PI / 2;
      }
    }
  }
}
