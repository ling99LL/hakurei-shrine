import {
  B as BufferGeometry,
  a4 as BufferAttribute,
  a5 as Matrix4,
  c as Mesh,
  u as LineSegments,
  G as Group,
  a2 as InstancedMesh,
} from "./three-OBJEQaXR.js";

// Only matching opaque toon paints can share a material by baking the tint.
// In particular the lanterns' emissive intensity still changes at runtime.
function paintKey(material) {
  if (
    !material.isMeshToonMaterial ||
    material.vertexColors ||
    material.emissive.r ||
    material.emissive.g ||
    material.emissive.b ||
    material.emissiveMap ||
    material.color.toArray().some((v) => v < 0 || v > 1) ||
    Object.keys(material.userData).length
  )
    return material.uuid;
  const { uuid, color, ...properties } = material;
  // Replace references before JSON.stringify can invoke Texture.toJSON().
  for (const key in properties) {
    if (properties[key]?.isTexture) properties[key] = properties[key].uuid;
  }
  return JSON.stringify(properties);
}

function compatible(object) {
  const { geometry: g, material: m } = object;
  if (
    !(object.isMesh || object.isLineSegments) ||
    object.isInstancedMesh ||
    object.isSkinnedMesh ||
    object.isBatchedMesh ||
    g.isInstancedBufferGeometry ||
    object.customDepthMaterial ||
    object.customDistanceMaterial ||
    Array.isArray(m) ||
    m.isShaderMaterial ||
    Object.hasOwn(m, "onBeforeCompile") ||
    !g.attributes.position ||
    Object.keys(g.morphAttributes).length ||
    g.drawRange.start ||
    g.drawRange.count !== Infinity
  )
    return false;
  // The garden's single-colour edge strokes are drawn together as before.
  // Leave other transparent surfaces separate for Three.js depth sorting.
  if (m.transparent && !(object.isLineSegments && m.isLineBasicMaterial && !m.vertexColors && !m.map))
    return false;
  return Object.values(g.attributes).every(
    (a) =>
      a.isBufferAttribute &&
      !a.isInstancedBufferAttribute &&
      !a.isFloat16BufferAttribute &&
      a.count === g.attributes.position.count,
  );
}

function merge(items, inverse, tint) {
  const geometry = new BufferGeometry();
  const source = items[0].geometry;
  const vertices = items.reduce((n, o) => n + o.geometry.attributes.position.count, 0);
  for (const [name, a] of Object.entries(source.attributes)) {
    const array = new a.array.constructor(vertices * a.itemSize);
    const attr = new BufferAttribute(array, a.itemSize, a.normalized);
    attr.gpuType = a.gpuType;
    geometry.setAttribute(name, attr);
  }
  if (source.index) {
    const count = items.reduce((n, o) => n + o.geometry.index.count, 0);
    const Index = vertices > 65535 ? Uint32Array : Uint16Array;
    geometry.setIndex(new BufferAttribute(new Index(count), 1));
  }
  if (tint) geometry.setAttribute("color", new BufferAttribute(new Uint16Array(vertices * 3), 3, true));

  // Transform views into the final arrays, without cloning the source meshes
  // or expanding indexed triangles. Three handles normal and tangent matrices.
  const slice = new BufferGeometry();
  const matrix = new Matrix4();
  let vertex = 0,
    index = 0;
  for (const object of items) {
    const { attributes, index: indices } = object.geometry;
    for (const [name, a] of Object.entries(attributes)) {
      const start = vertex * a.itemSize;
      const dst = geometry.attributes[name].array.subarray(start, start + a.array.length);
      dst.set(a.array);
      slice.setAttribute(name, new BufferAttribute(dst, a.itemSize, a.normalized));
    }
    slice.applyMatrix4(matrix.multiplyMatrices(inverse, object.matrixWorld));
    if (indices) {
      for (let i = 0; i < indices.count; i++) geometry.index.array[index++] = vertex + indices.array[i];
    }
    if (tint) {
      const { r, g, b } = object.material.color;
      for (let i = 0; i < attributes.position.count; i++)
        geometry.attributes.color.setXYZ(vertex + i, r, g, b);
    }
    vertex += attributes.position.count;
  }
  return geometry;
}

export function batchGarden(parent, motion) {
  const moving = new Set(motion.map((entry) => entry.obj).filter(Boolean));
  const paints = new Map(),
    keys = new Map();
  parent.updateWorldMatrix(true, true);
  // A swaying branch keeps its own local coordinate system and animation.
  for (const root of [parent, ...moving]) {
    if (root !== parent && !root.isGroup) continue;
    const inverse = root.matrixWorld.clone().invert();
    const batches = new Map();
    const order = [];
    function visit(object) {
      if (moving.has(object) || !object.visible || object.isLOD || object.matrix.determinant() <= 0) return;
      object.children.forEach(visit);
      if (!compatible(object)) return;
      const { geometry: g, material: m } = object;
      if (!paints.has(m)) {
        const key = paintKey(m);
        if (!keys.has(key)) keys.set(key, keys.size);
        paints.set(m, keys.get(key));
      }
      const layout = Object.entries(g.attributes)
        .map(([name, a]) => [name, a.array.constructor.name, a.itemSize, a.normalized, a.gpuType].join(":"))
        .sort();
      const key = [
        object.type,
        g.attributes.color ? m.uuid : paints.get(m),
        !!g.index,
        object.castShadow,
        object.receiveShadow,
        object.renderOrder,
        object.layers.mask,
        object.frustumCulled,
        ...layout,
      ].join("|");
      if (!batches.has(key)) batches.set(key, []);
      const items = batches.get(key);
      items.push(object);
      order.push({ object, items });
    }
    root.children.forEach(visit);
    for (const items of batches.values()) {
      if (items.length < 2) continue;
      const first = items[0];
      // A whole canopy uses one shape repeatedly. Keep one vertex buffer
      // when all transforms are direct children (no baked shear).
      const instances =
        first.isMesh &&
        items.every((o) => o.geometry === first.geometry && o.parent === root && o.matrixAutoUpdate);
      let material = first.material;
      const tint = items.some((o) => o.material !== material);
      if (tint) {
        material = material.clone();
        material.color.setRGB(1, 1, 1);
        material.vertexColors = !instances;
      }
      let batch;
      if (instances) {
        batch = new InstancedMesh(first.geometry, material, items.length);
        items.forEach((o, i) => {
          batch.setMatrixAt(i, o.matrix);
          if (tint) batch.setColorAt(i, o.material.color);
        });
      } else {
        const Shape = first.isLineSegments ? LineSegments : Mesh;
        batch = new Shape(merge(items, inverse, tint), material);
      }
      batch.name = "batched-" + material.type;
      batch.castShadow = first.castShadow;
      batch.receiveShadow = first.receiveShadow;
      batch.renderOrder = first.renderOrder;
      batch.layers.mask = first.layers.mask;
      batch.frustumCulled = first.frustumCulled;
      root.add(batch);
    }
    // Remove leaves first. Keep the local transform for any unbatched children,
    // including animated descendants under non-uniformly scaled meshes.
    for (const { object, items } of order) {
      if (items.length < 2) continue;
      if (object.children.length) {
        const pivot = new Group().copy(object, false);
        object.parent.add(pivot);
        pivot.add(...object.children);
      }
      object.removeFromParent();
    }
  }
}
