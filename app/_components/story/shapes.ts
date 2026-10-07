/**
 * The page's five structures, each built from exactly 24 nodes so that one
 * set of meshes can morph through all of them.
 */

export type V3 = [number, number, number];
export type Shape = {
  nodes: V3[];
  edges: [number, number][];
  /** per-node scale multiplier */
  sizes: number[];
  /** per-node colour */
  colors: number[];
  /** uniform scale of the whole structure */
  scale: number;
};

export const N = 24;

const INK = 0xe6e8ee;
const DIM = 0x8a8f98;

/** Sort nodes left→right, top→bottom so morphs between shapes travel short paths. */
function normalize(s: Omit<Shape, "scale">, scale = 1): Shape {
  const order = s.nodes
    .map((p, i) => ({ i, p }))
    .sort((a, b) => a.p[0] - b.p[0] || b.p[1] - a.p[1])
    .map((o) => o.i);
  const remap: number[] = [];
  order.forEach((oldIdx, newIdx) => (remap[oldIdx] = newIdx));
  return {
    nodes: order.map((i) => s.nodes[i]),
    sizes: order.map((i) => s.sizes[i]),
    colors: order.map((i) => s.colors[i]),
    edges: s.edges.map(([a, b]) => [remap[a], remap[b]] as [number, number]),
    scale,
  };
}

/** Anthracene, C14H10: three fused hexagonal rings, ten hydrogens. */
export function buildMolecule(): Shape {
  const r = 1.05;
  const centers: V3[] = [-Math.sqrt(3) * r, 0, Math.sqrt(3) * r].map((x) => [x, 0, 0]);
  const nodes: V3[] = [];
  const carbon: boolean[] = [];
  const rings: number[][] = [];
  const index = new Map<string, number>();
  const edges = new Set<string>();
  const bond = (a: number, b: number) => edges.add(a < b ? `${a}-${b}` : `${b}-${a}`);

  centers.forEach((c, ring) => {
    const ids: number[] = [];
    for (let k = 0; k < 6; k++) {
      const ang = (Math.PI / 180) * (30 + 60 * k);
      const p: V3 = [c[0] + r * Math.cos(ang), c[1] + r * Math.sin(ang), 0];
      const key = `${p[0].toFixed(2)},${p[1].toFixed(2)}`;
      let id = index.get(key);
      if (id === undefined) {
        id = nodes.length;
        index.set(key, id);
        nodes.push(p);
        carbon.push(true);
        rings.push([]);
      }
      rings[id].push(ring);
      ids.push(id);
    }
    ids.forEach((id, k) => bond(id, ids[(k + 1) % 6]));
  });

  const carbons = nodes.length;
  for (let i = 0; i < carbons; i++) {
    if (rings[i].length !== 1) continue;
    const c = centers[rings[i][0]];
    const p = nodes[i];
    const len = Math.hypot(p[0] - c[0], p[1] - c[1]);
    nodes.push([p[0] + ((p[0] - c[0]) / len) * 0.78, p[1] + ((p[1] - c[1]) / len) * 0.78, 0]);
    carbon.push(false);
    bond(i, nodes.length - 1);
  }

  return normalize({
    nodes,
    edges: [...edges].map((e) => e.split("-").map(Number) as [number, number]),
    sizes: carbon.map((c) => (c ? 1 : 0.62)),
    colors: carbon.map((c) => (c ? INK : DIM)),
  });
}

/** DNA double helix: 12 base pairs, two backbones. */
export function buildHelix(): Shape {
  const nodes: V3[] = [];
  const edges: [number, number][] = [];
  const R = 1.25;
  for (let i = 0; i < 12; i++) {
    const y = (5.5 - i) * 0.56;
    const a = i * 0.58;
    nodes.push([R * Math.cos(a), y, R * Math.sin(a)]);
    nodes.push([R * Math.cos(a + Math.PI), y, R * Math.sin(a + Math.PI)]);
    edges.push([2 * i, 2 * i + 1]); // base pair
    if (i > 0) {
      edges.push([2 * (i - 1), 2 * i]); // backbone A
      edges.push([2 * (i - 1) + 1, 2 * i + 1]); // backbone B
    }
  }
  return normalize({
    nodes,
    edges,
    sizes: nodes.map(() => 0.82),
    colors: nodes.map((_, i) => (i % 2 ? 0xffb3c4 : INK)),
  });
}

/** Multilayer perceptron, layers 4-6-6-5-3. */
export function buildNetwork(): Shape {
  const layers = [4, 6, 6, 5, 3];
  const nodes: V3[] = [];
  const layerOf: number[] = [];
  const span = 7.2;
  layers.forEach((n, l) => {
    const x = -span / 2 + (span * l) / (layers.length - 1);
    for (let i = 0; i < n; i++) {
      nodes.push([x, ((n - 1) / 2 - i) * 0.95, 0]);
      layerOf.push(l);
    }
  });
  const edges: [number, number][] = [];
  let start = 0;
  for (let l = 0; l < layers.length - 1; l++) {
    const next = start + layers[l];
    for (let a = start; a < next; a++) for (let b = next; b < next + layers[l + 1]; b++) edges.push([a, b]);
    start = next;
  }
  return normalize(
    {
      nodes,
      edges,
      sizes: layerOf.map((l) => (l === 4 ? 1.05 : 0.82)),
      colors: layerOf.map((l) => (l === 4 ? 0x9aa0ff : 0xd5d8de)),
    },
    0.74,
  );
}

/** One server, 23 clients in two rings: edges point client → hub. */
export function buildHub(): Shape {
  const nodes: V3[] = [[0, 0, 0]];
  const edges: [number, number][] = [];
  const inner = 8;
  const outer = 15;
  for (let i = 0; i < inner; i++) {
    const a = (i / inner) * Math.PI * 2;
    nodes.push([1.7 * Math.cos(a), 1.7 * Math.sin(a), 0.25 * Math.sin(a * 3)]);
    edges.push([nodes.length - 1, 0]);
  }
  for (let i = 0; i < outer; i++) {
    const a = (i / outer) * Math.PI * 2 + 0.2;
    nodes.push([3.1 * Math.cos(a), 3.1 * Math.sin(a), 0.4 * Math.cos(a * 2)]);
    const parent = 1 + (Math.round((a / (Math.PI * 2)) * inner) % inner);
    edges.push([nodes.length - 1, parent]);
  }
  return normalize({
    nodes,
    edges,
    sizes: nodes.map((_, i) => (i === 0 ? 2.1 : i <= inner ? 0.8 : 0.6)),
    colors: nodes.map((_, i) => (i === 0 ? 0x7fe3d4 : i <= inner ? INK : DIM)),
  });
}

/** 24 points evenly spread on a sphere, joined to their nearest neighbours. */
export function buildSphere(): Shape {
  const nodes: V3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const t = golden * i;
    nodes.push([2.3 * r * Math.cos(t), 2.3 * y, 2.3 * r * Math.sin(t)]);
  }
  const set = new Set<string>();
  nodes.forEach((p, i) => {
    nodes
      .map((q, j) => ({ j, d: Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) }))
      .filter((o) => o.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 3)
      .forEach(({ j }) => set.add(i < j ? `${i}-${j}` : `${j}-${i}`));
  });
  return normalize({
    nodes,
    edges: [...set].map((e) => e.split("-").map(Number) as [number, number]),
    sizes: nodes.map(() => 0.78),
    colors: nodes.map(() => INK),
  });
}

export const buildAll = () => [buildMolecule(), buildHelix(), buildNetwork(), buildHub(), buildSphere()];
