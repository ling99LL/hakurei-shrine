import {
  B as BufferGeometry,
  F as Float32BufferAttribute,
  f as Color,
  v as DoubleSide,
  V as Vector3,
  _ as TorusGeometry,
  Z as SphereGeometry,
} from "./three-OBJEQaXR.js";

// The same profiles are used for the hall, the veranda, the office and the
// smaller shelters. Distances are in the model's local coordinates.
export function architecture({ group, mesh, material, box, cylinder, bar, curve, paint }) {
  const bronze = material("#906033");
  const gold = material("#e1b456");
  const charcoal = material("#212c34");
  const lacquer = material("#633329");
  const indigo = material("#363855", { side: DoubleSide });
  const tiles = material("#ffffff", { vertexColors: true, side: DoubleSide });
  const baseTile = new Color("#3b505c");
  const sphere = new SphereGeometry(1, 8, 5);
  const ring = new TorusGeometry(0.92, 0.065, 4, 20);

  function block(node, w, h, d, x, y, z, finish) {
    return box(node, w, h, d, x, y, z, finish, false);
  }
  function beam(node, start, end, width, depth, finish) {
    const a = new Vector3(...start),
      b = new Vector3(...end);
    const m = a.clone().lerp(b, 0.5);
    const piece = block(node, width, a.distanceTo(b), depth, m.x, m.y, m.z, finish);
    piece.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), b.sub(a).normalize());
    return piece;
  }
  function crest(parent, x, y, z, size, angle = 0) {
    const medallion = group(parent, x, y, z);
    medallion.rotation.y = angle;
    medallion.scale.setScalar(size);
    cylinder(medallion, 1, 1, 0.23, 0, 0, 0, charcoal, 18).rotation.x = Math.PI / 2;
    mesh(medallion, ring, gold, 0, 0, 0.125);
    for (let i = 0; i < 5; i++) {
      const turn = (i * 2 * Math.PI) / 5;
      const petal = mesh(medallion, sphere, gold, 0.44 * Math.sin(turn), 0.44 * Math.cos(turn), 0.139);
      petal.scale.set(0.18, 0.32, 0.08);
      petal.rotation.z = -turn;
    }
    mesh(medallion, sphere, gold, 0, 0, 0.17).scale.setScalar(0.135);
  }

  function roof(parent, width, length, rise, x, y, z, small = false) {
    const node = group(parent, x, y, z),
      half = width / 2,
      end = length / 2;
    const scale = small ? Math.min(0.71, width / 5.7) : 1;
    const courses = Math.max(4, Math.round(Math.hypot(half, rise) / (0.42 * scale)));
    const count = Math.max(5, Math.round(length / (0.315 * Math.max(0.72, scale))));
    const lift = small ? 0.26 * scale : 0.33;
    // u runs down the pitch. v is signed distance along the ridge, normalized.
    function surface(u, v) {
      return rise * (1 - u) ** 1.52 + 0.165 * scale * u ** 8 + lift * v ** 4 * (0.16 + 0.84 * u ** 2);
    }
    const edgeV = (u, v) => v * (end + 0.13 * scale * u ** 4);
    const out = (u, v) => half * u + 0.07 * scale * u ** 4 * v ** 4;
    const pos = [],
      colors = [],
      indices = [];
    function point(x, y, z, color, shade = 1) {
      pos.push(x, y, z);
      colors.push(color.r * shade, color.g * shade, color.b * shade);
      return pos.length / 3 - 1;
    }
    function quad(a, b, c, d, reverse = false) {
      if (reverse) indices.push(a, c, b, b, c, d);
      else indices.push(a, b, c, b, d, c);
    }
    // Extrude a solid curved timber with an independent face at each crease.
    function trim(sample, n, finish) {
      for (let face = 0; face < 4; face++) {
        for (let i = 0; i <= n; i++) {
          const corners = sample(i / n);
          const k = point(...corners[face], finish.color);
          point(...corners[(face + 1) % 4], finish.color);
          if (i) quad(k - 2, k - 1, k, k + 1);
        }
      }
      for (const t of [0, 1]) {
        const pts = sample(t).map((p) => point(...p, finish.color));
        quad(pts[0], pts[1], pts[3], pts[2], !!t);
      }
    }
    for (const sign of [-1, 1]) {
      // A corrugated section for each line of convex caps and concave pans.
      // A short return at every lap gives the courses real self-shadowing.
      const profile = [
        [0, 0.06, 1.15],
        [0.115, 0.043, 1.02],
        [0.17, 0.004, 0.7],
        [0.5, -0.005, 0.91],
        [0.83, 0.004, 0.93],
        [0.885, 0.043, 1.18],
        [1, 0.06, 1.15],
      ];
      const rows = [[0, 0, 0.72]];
      for (let i = 1; i <= courses; i++) {
        const u = i / courses;
        rows.push([u - 0.025 / courses, 0.021, 1.08], [u, 0.017, 0.95], [u, -0.01, 0.57]);
      }
      for (let c = 0; c < count; c++) {
        const start = pos.length / 3;
        rows.forEach(([u, dy, shade], row) => {
          const variation = 1 + 0.063 * Math.sin(c * 84.3 + Math.floor((row + 2) / 3) * 8.7);
          profile.forEach(([across, relief, tint], j) => {
            const v = ((c + across) * 2) / count - 1;
            const k = point(
              sign * out(u, v),
              surface(u, v) + (dy + relief) * scale,
              edgeV(u, v),
              baseTile,
              shade * tint * variation,
            );
            const stride = profile.length;
            if (j && k >= start + stride) quad(k - stride - 1, k - stride, k - 1, k, sign < 0);
          });
        });
      }
      // Solid soffits close the bottom. Edge boards and rafters follow the
      // same pitch, including the upsweep at the four corners.
      for (let row = 0; row <= 16; row++) {
        for (let col = 0; col <= 12; col++) {
          const u = row / 16,
            v = col / 6 - 1;
          const k = point(sign * out(u, v), surface(u, v) - 0.09 * scale, edgeV(u, v), charcoal.color);
          if (row && col) quad(k - 14, k - 13, k - 1, k, sign > 0);
        }
      }
      for (const face of [-1, 1]) {
        function fascia(drop, height, offset, thickness, finish) {
          trim(
            (u) => {
              const zz = edgeV(u, face) + face * offset * scale;
              const xx = sign * out(u, face);
              const yy = surface(u, face) - drop * scale;
              return [
                [xx, yy, zz],
                [xx, yy - height * scale, zz],
                [xx, yy - height * scale, zz + face * thickness * scale],
                [xx, yy, zz + face * thickness * scale],
              ];
            },
            22,
            finish,
          );
        }
        fascia(0.015, 0.27, -0.09, 0.16, paint.woodDark);
        fascia(0.135, 0.12, 0.07, 0.018, small ? paint.woodLight : paint.redDark);
        fascia(0.242, 0.027, 0.084, 0.014, gold);
        fascia(-0.085, 0.206, -0.075, 0.19, paint.roofEdge);
        fascia(-0.09, 0.04, 0.113, 0.016, paint.tile);
        const xx = sign * out(1, face);
        block(
          node,
          0.105 * scale,
          0.31 * scale,
          0.18 * scale,
          xx,
          surface(1, face) - 0.101 * scale,
          edgeV(1, face) + face * 0.021 * scale,
          bronze,
        );
        if (!small)
          crest(
            node,
            xx,
            surface(1, face) - 0.06,
            edgeV(1, face) + face * 0.14,
            0.121,
            face < 0 ? Math.PI : 0,
          );
      }
      function eave(drop, height, ext, w, finish) {
        trim(
          (t) => {
            const v = t * 2 - 1,
              xx = sign * (out(1, v) + ext * scale),
              zz = edgeV(1, v);
            const yy = surface(1, v) - drop * scale;
            return [
              [xx, yy, zz],
              [xx, yy - height * scale, zz],
              [xx + sign * w * scale, yy - height * scale, zz],
              [xx + sign * w * scale, yy, zz],
            ];
          },
          16,
          finish,
        );
      }
      eave(0.005, 0.16, -0.11, 0.14, charcoal);
      eave(0.156, 0.1, -0.19, 0.15, small ? lacquer : paint.redDark);
      eave(0.14, 0.022, -0.05, 0.035, bronze);
      for (let i = 0; i <= count; i++) {
        const v = (i * 2) / count - 1,
          h = surface(1, v),
          xx = sign * out(1, v),
          zz = edgeV(1, v);
        cylinder(
          node,
          0.077 * scale,
          0.077 * scale,
          0.063 * scale,
          xx + sign * 0.043 * scale,
          h - 0.002 * scale,
          zz,
          paint.tile,
          9,
        ).rotation.z = Math.PI / 2;
        if (!small && i % 2 === 0)
          cylinder(node, 0.034, 0.034, 0.015, xx + sign * 0.078, h, zz, bronze, 8).rotation.z = Math.PI / 2;
        if (i === 0 || i === count) continue;
        const beamStart = half * 0.7,
          overhang = half - beamStart - 0.07 * scale;
        block(
          node,
          overhang,
          0.119 * scale,
          0.112 * scale,
          sign * (beamStart + overhang / 2),
          h - 0.24 * scale,
          zz,
          paint.woodDark,
        );
        block(
          node,
          0.05 * scale,
          0.1 * scale,
          0.104 * scale,
          sign * (half - 0.08 * scale),
          h - 0.24 * scale,
          zz,
          paint.paper,
        );
      }
    }

    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new Float32BufferAttribute(pos, 3));
    geometry.setAttribute("color", new Float32BufferAttribute(colors, 3));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    mesh(node, geometry, tiles).name = "Interlocking tiles, bargeboards and eaves";

    // Dark ceramic ridge above a reveal picked out in bronze.
    for (const [w, h, dy, extra, finish] of [
      [0.44, 0.135, 0.077, 0.31, charcoal],
      [0.39, 0.035, 0.158, 0.33, bronze],
      [0.315, 0.102, 0.221, 0.42, paint.roof],
    ])
      block(node, w * scale, h * scale, length + extra * scale, 0, rise + dy * scale, 0, finish);
    cylinder(
      node,
      0.152 * scale,
      0.152 * scale,
      length + 0.54 * scale,
      0,
      rise + 0.32 * scale,
      0,
      paint.tile,
      12,
    ).rotation.x = Math.PI / 2;
    for (const s of [-1, 1]) {
      const yy = rise + 0.31 * scale;
      block(
        node,
        0.38 * scale,
        0.33 * scale,
        0.17 * scale,
        0,
        yy,
        s * (end + 0.16 * scale),
        paint.roofEdge,
      );
      crest(node, 0, yy, s * (end + 0.28 * scale), 0.228 * scale, s > 0 ? 0 : Math.PI);
      if (small) continue;
      // Crossed finials emerge from the end of the gable instead of floating
      // on the roof. The tips have separate gilded sleeves.
      for (const dir of [-1, 1]) {
        const at = (t) => [dir * t, rise + 0.32 + t * 0.98, s * (end - 0.11 + dir * 0.082)];
        beam(node, at(-0.42), at(0.83), 0.147, 0.143, charcoal);
        beam(node, at(0.57), at(0.63), 0.164, 0.163, bronze);
        beam(node, at(0.69), at(0.84), 0.16, 0.16, gold);
        beam(node, at(-0.33), at(-0.26), 0.16, 0.16, bronze);
      }
    }
    if (!small) {
      for (const z of [-2.24, -1.12, 0, 1.12, 2.24]) {
        const h = rise + 0.48;
        cylinder(node, 0.163, 0.163, 1.34, 0, h, z, paint.woodDark, 12).rotation.z = Math.PI / 2;
        for (const sign of [-1, 1]) {
          cylinder(node, 0.17, 0.17, 0.135, sign * 0.615, h, z, bronze, 12).rotation.z = Math.PI / 2;
          cylinder(node, 0.11, 0.11, 0.013, sign * 0.685, h, z, gold, 10).rotation.z = Math.PI / 2;
        }
      }
    }
    return node;
  }
  function bracket(node, x, y, z, scale, angle, painted) {
    const arm = group(node, x, y, z);
    arm.rotation.y = angle;
    arm.scale.setScalar(scale);
    const main = painted ? paint.red : paint.wood;
    const dark = painted ? paint.redDark : paint.woodDark;
    block(arm, 0.34, 0.16, 0.34, 0, -0.4, 0, dark);
    block(arm, 0.58, 0.12, 0.47, 0, -0.285, 0.042, main);
    block(arm, 0.25, 0.127, 0.74, 0, -0.19, 0.17, main);
    for (const s of [-1, 1]) {
      block(arm, 0.164, 0.106, 0.175, s * 0.186, -0.184, 0.094, paint.paper);
    }
    block(arm, 0.76, 0.116, 0.32, 0, -0.07, 0.215, dark);
    block(arm, 0.184, 0.09, 0.034, 0, -0.187, 0.541, paint.paper);
    block(arm, 0.08, 0.054, 0.04, 0, -0.187, 0.552, bronze);
  }

  function hall(node) {
    // Post shoes, corner brackets and the three exposed tie beams.
    for (const s of [-1, 1]) {
      for (const z of [-2.61, -0.5, 1.69]) {
        bracket(node, 3.19 * s, 4.21, z, 1, (s * Math.PI) / 2, true);
        block(node, 0.32, 0.26, 0.32, 3.16 * s, 1.27, z, charcoal);
        block(node, 0.31, 0.044, 0.31, 3.16 * s, 1.425, z, gold);
      }
      for (const x of [1.12, 3.16]) bracket(node, s * x, 4.115, 1.76, 0.84, 0, true);
      for (const y of [1.415, 3.59]) {
        block(node, 0.347, 0.087, 0.345, s * 1.7, y, 3.08, charcoal);
        block(node, 0.36, 0.03, 0.36, s * 1.7, y + 0.046, 3.08, gold);
      }
      bracket(node, s * 1.7, 4.12, 3.1, 0.89, 0, true);
      block(node, 0.083, 1.01, 0.085, s * 2.14, 2.72, 1.894, paint.woodDark);
      const gable = group(node, 0, 4.21, s === 1 ? 2.185 : -3.03);
      if (s < 0) gable.rotation.y = Math.PI;
      block(gable, 6.89, 0.123, 0.163, 0, 0.118, 0, paint.redDark);
      block(gable, 6.91, 0.042, 0.172, 0, 0.194, 0, bronze);
      block(gable, 5.58, 0.162, 0.165, 0, 0.44, 0, paint.red);
      block(gable, 3.15, 0.13, 0.17, 0, 1.032, 0, paint.red);
      block(gable, 0.191, 2.01, 0.18, 0, 1.03, 0, paint.red);
      for (const t of [-1, 1]) {
        block(gable, 0.102, 0.88, 0.096, t * 1.04, 0.79, 0, paint.red);
        beam(gable, [t * 1.58, 0.48, 0.024], [t * 0.14, 1.53, 0.024], 0.097, 0.14, paint.redDark);
        for (let i = 0; i < 5; i++)
          block(gable, 0.046, 0.52, 0.06, t * (0.21 + i * 0.168), 0.744, -0.015, paint.wood);
        block(gable, 0.22, 0.22, 0.27, t * 1.86, 0.464, 0.04, paint.redDark);
        block(gable, 0.15, 0.15, 0.028, t * 1.86, 0.464, 0.183, paint.paper);
        block(gable, 0.075, 0.075, 0.031, t * 1.86, 0.464, 0.194, gold);
      }
      crest(gable, 0, 1.33, 0.151, 0.29);
      // The veranda balustrade turns down with the pitch of the steps.
      const x = 1.854 * s;
      for (let j = 0; j <= 2; j++) {
        const z = 3.24 + j * 0.633,
          y = 1.025 - 0.394 * j;
        block(node, 0.126, 0.83, 0.13, x, y + 0.347, z, paint.red);
        block(node, 0.186, 0.159, 0.185, x, y + 0.041, z, paint.redDark);
        block(node, 0.163, 0.074, 0.161, x, y + 0.77, z, charcoal);
        cylinder(node, 0.062, 0.093, 0.105, x, y + 0.856, z, gold, 9);
      }
      for (const d of [0.31, 0.687]) {
        beam(node, [x, 1.025 + d, 3.2], [x, 0.237 + d, 4.53], 0.123, 0.124, paint.red);
      }
      beam(node, [x, 1.8, 3.2], [x, 1.012, 4.53], 0.156, 0.051, paint.woodDark);
      block(node, 0.11, 0.15, 5.84, s * 3.72, 1.12, 0.18, paint.redDark);
      block(node, 0.126, 0.03, 5.83, s * 3.73, 1.195, 0.18, bronze);
      for (let i = 0; i < 5; i++) {
        block(node, 0.096, 0.49, 0.07, 3.68 * s, 1.68, -2.16 + i * 1.16, paint.red);
      }
      for (const z of [-2.57, -0.45, 1.68]) {
        block(node, 0.32, 0.36, 0.32, 3.43 * s, 0.59, z, paint.woodDark);
        block(node, 0.43, 0.079, 0.46, 3.43 * s, 0.735, z, paint.redDark);
      }
      // Decorative hinge plates on the paired doors.
      for (const y of [1.52, 2.04, 3.28]) {
        block(node, 0.31, 0.12, 0.05, 0.84 * s, y, 2.065, charcoal);
        for (const x of [0.76, 0.928])
          cylinder(node, 0.022, 0.022, 0.037, s * x, y, 2.098, gold, 8).rotation.x = Math.PI / 2;
      }
      block(node, 0.124, 0.345, 0.05, 0.17 * s, 2.27, 2.06, bronze);
      block(node, 0.098, 0.62, 0.11, 0.762 * s, 1.518, 3.089, paint.woodDark);
      for (const y of [1.287, 1.777]) block(node, 0.124, 0.095, 0.12, 0.762 * s, y, 3.107, bronze);
    }
    for (const z of [1.92, -2.78]) {
      block(node, 6.69, 0.071, 0.092, 0, 3.642, z, bronze);
      block(node, 6.78, 0.11, 0.164, 0, 3.59, z, paint.redDark);
    }
    // Deep blue valance visible above the entrance rope.
    for (const s of [-1, 1]) {
      for (let j = 0; j < 3; j++) {
        const x = s * (0.46 + j * 0.405);
        block(node, 0.393, 0.57, 0.043, x, 3.615, 2.91, indigo);
        block(node, 0.392, 0.023, 0.046, x, 3.369, 2.918, paint.paper);
        if (j === 1) crest(node, x, 3.505, 2.95, 0.126);
      }
    }
    block(node, 3.46, 0.102, 0.088, 0, 3.943, 2.91, paint.woodDark);
  }

  function gate(node) {
    // Lacquered caps at both ends of the projecting crossbeam.
    for (const s of [-1, 1]) {
      const post = group(node, s * 2.25, 2.64, 0);
      post.rotation.z = s * 0.043;
      for (const [h, r, depth, tint] of [
        [-2.13, 0.339, 0.132, charcoal],
        [-2.042, 0.331, 0.046, bronze],
        [-1.969, 0.306, 0.064, charcoal],
        [-1.923, 0.307, 0.022, gold],
        [1.619, 0.265, 0.072, bronze],
        [1.73, 0.312, 0.134, charcoal],
        [1.805, 0.326, 0.049, gold],
      ])
        cylinder(post, r, r, depth, 0, h, 0, tint, 18);
      block(node, 0.18, 0.333, 0.368, s * 2.84, 3.74, 0, charcoal);
      block(node, 0.034, 0.34, 0.38, s * 2.765, 3.74, 0, bronze);
      crest(node, s * 2.84, 3.74, 0.195, 0.063);
      block(node, 0.52, 0.095, 0.618, s * 2.16, 4.487, 0, paint.redDark);
      block(node, 0.53, 0.034, 0.628, s * 2.16, 4.44, 0, bronze);
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        cylinder(
          node,
          0.029,
          0.029,
          0.079,
          s * 2.35 + 0.365 * Math.cos(a),
          0.49,
          0.365 * Math.sin(a),
          bronze,
          7,
        );
      }
    }
    for (const dir of [-1, 1]) {
      const edge = [];
      for (let i = -16; i <= 16; i++)
        edge.push([(3.31 * i) / 16, 4.677 + 0.21 * (i / 16) ** 4, 0.353 * dir]);
      curve(node, edge, 0.014, bronze, 32);
    }
    // Interlocking helices follow the catenary. Straw tufts sit between shide.
    const sag = (x) => 3.165 + 0.365 * (x / 2.19) ** 2;
    for (let strand = 0; strand < 3; strand++) {
      const cord = [];
      for (let k = 0; k <= 162; k++) {
        const x = (4.4 * k) / 162 - 2.2;
        const a = (k * Math.PI) / 3 + (strand * Math.PI * 2) / 3;
        cord.push([x, sag(x) + Math.cos(a) * 0.034, 0.175 + Math.sin(a) * 0.034]);
      }
      curve(node, cord, 0.038, [paint.rope, paint.woodLight, paint.paper][strand], 162);
    }
    for (const x of [-1.91, -1.01, 0, 1.01, 1.91]) {
      const h = sag(x);
      cylinder(node, 0.061, 0.078, 0.14, x, h - 0.057, 0.191, paint.rope, 7);
      cylinder(node, 0.066, 0.069, 0.028, x, h - 0.104, 0.191, paint.redDark, 8);
      for (let j = -2; j <= 2; j++)
        bar(
          node,
          [x, h - 0.12, 0.19],
          [x + j * 0.045, h - (x === 0 ? 0.425 : 0.31) + Math.abs(j) * 0.022, 0.21 + 0.026 * (j % 2)],
          0.022,
          j % 2 ? paint.rope : paint.woodLight,
          0.012,
        );
    }
  }

  function office(node) {
    // Gable timbers and a vent under the peak on both sides.
    for (const sign of [-1, 1]) {
      const face = group(node, 0, 2.653, sign * 1.76);
      face.rotation.y = sign === 1 ? 0 : Math.PI;
      block(face, 2.86, 0.13, 0.14, 0, 0.047, 0, paint.woodDark);
      block(face, 0.115, 1.06, 0.112, 0, 0.545, 0.014, paint.wood);
      for (const s of [-1, 1]) {
        beam(face, [s * 1.25, 0.08, 0], [0, 0.983, 0], 0.078, 0.131, paint.woodLight);
        for (let i = 1; i <= 4; i++) {
          const h = 0.89 - i * 0.157;
          block(face, 0.048, h, 0.056, s * 0.19 * i, 0.059 + h * 0.5, 0.022, paint.wood);
        }
      }
      crest(face, 0, 0.495, 0.102, 0.177);
      for (const z of [-1.69, 0, 1.69])
        bracket(node, 1.38 * sign, 2.76, z, 0.68, (sign * Math.PI) / 2, false);
      block(node, 0.134, 0.125, 3.46, 1.41 * sign, 1.057, 0, paint.woodDark);
      block(node, 0.132, 0.163, 3.64, 1.414 * sign, 2.537, 0, paint.woodDark);
      block(node, 0.131, 0.13, 3.51, 1.399 * sign, 0.345, 0, paint.woodDark);
      for (const z of [-1.7, 1.7]) {
        block(node, 0.189, 0.23, 0.189, sign * 1.38, 0.411, z, charcoal);
        block(node, 0.176, 0.033, 0.176, sign * 1.38, 0.528, z, bronze);
      }
      block(node, 0.145, 2.36, 0.112, sign * 0.81, 1.462, -1.694, paint.woodDark);
    }
    block(node, 2.9, 0.14, 0.145, 0, 2.542, -1.718, paint.woodDark);
    block(node, 2.84, 0.107, 0.12, 0, 1.035, -1.696, paint.woodDark);
    block(node, 1.31, 0.79, 0.104, 0, 1.777, -1.721, paint.woodDark);
    for (let i = -3; i <= 3; i++)
      block(node, 1.25, 0.055, 0.144, 0, 1.777 + i * 0.11, -1.791, paint.woodLight);
    for (let i = 0; i < 14; i++)
      block(
        node,
        0.186,
        0.042,
        0.903,
        -1.298 + i * 0.199,
        0.451,
        2.04,
        i % 3 ? paint.woodLight : paint.wood,
      );
    for (const x of [-1.32, -0.12, 1.3]) {
      block(node, 0.116, 2.09, 0.128, x, 1.477, 1.761, paint.woodDark);
      bracket(node, x, 2.723, 1.762, 0.599, 0, false);
    }
    block(node, 1.12, 0.081, 0.29, 0.672, 1.062, 1.779, paint.wood);
    // Lidded tea vessel with a handle, spout and tray.
    cylinder(node, 0.119, 0.123, 0.037, 0.793, 0.8, 2.245, paint.redDark, 12);
    mesh(node, sphere, indigo, 0.793, 0.898, 2.245).scale.set(0.123, 0.099, 0.11);
    cylinder(node, 0.074, 0.088, 0.029, 0.793, 0.98, 2.245, bronze, 12);
    cylinder(node, 0.024, 0.028, 0.04, 0.793, 1.01, 2.245, indigo, 9);
    bar(node, [0.697, 0.871, 2.245], [0.611, 0.953, 2.245], 0.049, indigo, 0.023);
    curve(
      node,
      [
        [0.874, 0.862, 2.245],
        [0.978, 0.889, 2.245],
        [0.973, 0.943, 2.245],
        [0.887, 0.945, 2.245],
      ],
      0.017,
      indigo,
      9,
    );
  }

  function basin(node) {
    for (const s of [-1, 1]) {
      for (const z of [-0.98, 0.98]) {
        bracket(node, 1.3 * s, 2.78, z, 0.7, (Math.PI / 2) * s, false);
        block(node, 0.22, 0.094, 0.22, s * 1.3, 0.497, z, charcoal);
        block(node, 0.203, 0.033, 0.203, s * 1.3, 0.56, z, bronze);
      }
      block(node, 0.185, 0.144, 2.43, s * 1.3, 2.62, 0, paint.woodDark);
      block(node, 0.141, 0.19, 0.151, s * 0.54, 2.862, 1.126, paint.wood);
      beam(node, [s * 1.27, 2.69, 1.061], [0, 3.39, 1.061], 0.107, 0.126, paint.woodDark);
      block(node, 0.27, 0.245, 0.73, s * 0.594, 0.359, 0, paint.stone);
    }
    block(node, 0.135, 0.737, 0.133, 0, 3.091, 1.076, paint.wood);
    crest(node, 0, 3.016, 1.167, 0.157);
    block(node, 1.95, 0.091, 1.095, 0, 0.506, 0, paint.stone);
    for (const x of [-0.594, 0.594]) {
      block(node, 0.275, 0.202, 0.034, x, 0.724, 0.521, paint.stone);
    }
    for (const y of [0.622, 0.988, 1.317, 1.527]) {
      cylinder(node, 0.078, 0.078, 0.054, -0.85, y, -0.36, paint.woodLight, 9);
    }
  }

  return { roof, crest, block, gold, bronze, charcoal, lacquer, hall, gate, office, basin };
}
