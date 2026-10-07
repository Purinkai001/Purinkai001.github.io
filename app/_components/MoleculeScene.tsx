"use client";

import { useEffect, useRef, type RefObject } from "react";
import * as THREE from "three";

/* ── Geometry ──────────────────────────────────────────────────
 * Molecule: anthracene, C14H10 — three fused hexagonal rings.
 * Network:  a 24-neuron multilayer perceptron, layers 4-6-6-5-3.
 * Both have exactly 24 nodes, so each atom becomes one neuron.
 */

type V3 = [number, number, number];

function buildMolecule() {
  const r = 1.05; // C–C bond length (scene units)
  const centers: V3[] = [-Math.sqrt(3) * r, 0, Math.sqrt(3) * r].map((x) => [x, 0, 0]);
  const atoms: { p: V3; carbon: boolean }[] = [];
  const ringOf: number[][] = []; // ring index list per carbon
  const key = (p: V3) => `${p[0].toFixed(2)},${p[1].toFixed(2)}`;
  const index = new Map<string, number>();
  const bonds = new Set<string>();
  const addBond = (a: number, b: number) => bonds.add(a < b ? `${a}-${b}` : `${b}-${a}`);

  centers.forEach((c, ring) => {
    const ids: number[] = [];
    for (let k = 0; k < 6; k++) {
      const ang = (Math.PI / 180) * (30 + 60 * k); // pointy-top hexagon
      const p: V3 = [c[0] + r * Math.cos(ang), c[1] + r * Math.sin(ang), 0];
      let id = index.get(key(p));
      if (id === undefined) {
        id = atoms.length;
        index.set(key(p), id);
        atoms.push({ p, carbon: true });
        ringOf.push([]);
      }
      ringOf[id].push(ring);
      ids.push(id);
    }
    ids.forEach((id, k) => addBond(id, ids[(k + 1) % 6]));
  });

  // One hydrogen on every carbon that belongs to a single ring (10 of them).
  const carbons = atoms.length;
  for (let i = 0; i < carbons; i++) {
    if (ringOf[i].length !== 1) continue;
    const c = centers[ringOf[i][0]];
    const p = atoms[i].p;
    const d = [p[0] - c[0], p[1] - c[1]];
    const len = Math.hypot(d[0], d[1]);
    const h: V3 = [p[0] + (d[0] / len) * 0.78, p[1] + (d[1] / len) * 0.78, 0];
    atoms.push({ p: h, carbon: false });
    addBond(i, atoms.length - 1);
  }

  return {
    atoms,
    bonds: [...bonds].map((s) => s.split("-").map(Number) as [number, number]),
  };
}

function buildNetwork(layers: number[]) {
  const nodes: V3[] = [];
  const layerOf: number[] = [];
  const spanX = 7.2;
  layers.forEach((n, l) => {
    const x = -spanX / 2 + (spanX * l) / (layers.length - 1);
    for (let i = 0; i < n; i++) {
      nodes.push([x, ((n - 1) / 2 - i) * 0.95, 0]);
      layerOf.push(l);
    }
  });
  const edges: [number, number][] = [];
  let start = 0;
  for (let l = 0; l < layers.length - 1; l++) {
    const next = start + layers[l];
    for (let a = start; a < next; a++)
      for (let b = next; b < next + layers[l + 1]; b++) edges.push([a, b]);
    start = next;
  }
  return { nodes, edges, layerOf };
}

const smooth = (t: number) => t * t * (3 - 2 * t);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

export default function MoleculeScene({
  progress,
  className = "",
}: {
  /** 0 = molecule, 1 = neural network. Written by the parent's ScrollTrigger. */
  progress: RefObject<number>;
  className?: string;
}) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0, 17);

    scene.add(new THREE.HemisphereLight(0xdfe3ff, 0x08090a, 1.1));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(4, 6, 8);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x7c84ff, 1.6);
    rim.position.set(-6, -2, -4);
    scene.add(rim);

    const root = new THREE.Group();
    scene.add(root);

    // ── Mapping atoms → neurons: both sorted left-to-right so the morph reads cleanly.
    const mol = buildMolecule();
    const net = buildNetwork([4, 6, 6, 5, 3]);
    const atomOrder = mol.atoms
      .map((a, i) => ({ i, x: a.p[0], y: a.p[1] }))
      .sort((a, b) => a.x - b.x || b.y - a.y)
      .map((a) => a.i);
    const neuronForAtom: number[] = [];
    atomOrder.forEach((atomIdx, k) => (neuronForAtom[atomIdx] = k));

    // ── Nodes: flat-shaded low-poly icosahedra.
    const geoC = new THREE.IcosahedronGeometry(0.3, 0);
    const nodes = mol.atoms.map((a, i) => {
      const mat = new THREE.MeshStandardMaterial({
        color: a.carbon ? 0xe6e8ee : 0x8a8f98,
        roughness: 0.45,
        metalness: 0.15,
        flatShading: true,
      });
      const mesh = new THREE.Mesh(geoC, mat);
      root.add(mesh);
      const n = neuronForAtom[i];
      return {
        mesh,
        mat,
        from: new THREE.Vector3(...a.p),
        to: new THREE.Vector3(...net.nodes[n]),
        sFrom: a.carbon ? 1 : 0.62,
        sTo: net.layerOf[n] === 4 ? 1.05 : 0.82,
        cFrom: new THREE.Color(a.carbon ? 0xe6e8ee : 0x8a8f98),
        cTo: new THREE.Color(net.layerOf[n] === 4 ? 0x9aa0ff : 0xd5d8de),
        spin: new THREE.Vector3(Math.random(), Math.random(), Math.random()).multiplyScalar(0.6),
        phase: Math.random() * Math.PI * 2,
      };
    });

    // Neuron index → mesh, for drawing network edges.
    const meshForNeuron: THREE.Mesh[] = [];
    nodes.forEach((n, i) => (meshForNeuron[neuronForAtom[i]] = n.mesh));

    // ── Edges: bonds fade out, synapses fade in.
    const mkLines = (count: number, color: number) => {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 6), 3));
      const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0 });
      const lines = new THREE.LineSegments(geo, mat);
      root.add(lines);
      return { geo, mat };
    };
    const bondLines = mkLines(mol.bonds.length, 0xb9bec8);
    const synLines = mkLines(net.edges.length, 0x6c72c9);

    // ── Signal pulses travelling along synapses once the network has formed.
    const PULSES = 18;
    const pulseGeo = new THREE.BufferGeometry();
    pulseGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(PULSES * 3), 3));
    const pulseMat = new THREE.PointsMaterial({
      color: 0xc8cbff,
      size: 0.16,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    root.add(new THREE.Points(pulseGeo, pulseMat));
    const pulses = Array.from({ length: PULSES }, () => ({
      edge: Math.floor(Math.random() * net.edges.length),
      t: Math.random(),
      speed: 0.35 + Math.random() * 0.4,
    }));

    // ── Sizing & pointer.
    let layoutScale = 1;
    let netGrow = 0.08; // how much the network scales relative to the molecule
    let offsetX = 0;
    let offsetY = 0;
    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const mobile = w < 768;
      layoutScale = mobile ? 0.6 : 1;
      netGrow = mobile ? -0.22 : 0.08;
      offsetX = mobile ? 0 : 3.8;
      offsetY = mobile ? 1.6 : 0; // clear the hero copy at the bottom of phone screens // sit to the right of the hero copy on desktop
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove);

    // ── Render loop (paused when off-screen).
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);

    const clock = new THREE.Clock();
    const tmp = new THREE.Vector3();
    let raf = 0;
    let elapsed = 0;

    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      elapsed += dt;
      const t = reduced ? 0 : elapsed;
      const p = smooth(clamp01(progress.current ?? 0));

      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      // Molecule tumbles gently; the network settles face-on.
      root.rotation.y = (1 - p) * (0.55 * Math.sin(t * 0.25) + 0.35) + pointer.x * 0.18;
      root.rotation.x = (1 - p) * (0.45 + 0.15 * Math.cos(t * 0.2)) + pointer.y * 0.12;
      root.rotation.z = (1 - p) * -0.25;
      root.scale.setScalar(layoutScale * (1 + netGrow * p));
      root.position.x = offsetX * (1 - p);
      root.position.y = offsetY * (1 - p) + Math.sin(t * 0.6) * 0.08;

      nodes.forEach((n) => {
        tmp.copy(n.from).lerp(n.to, p);
        tmp.z += Math.sin(t * 0.8 + n.phase) * 0.12 * (1 - p);
        n.mesh.position.copy(tmp);
        n.mesh.scale.setScalar(n.sFrom + (n.sTo - n.sFrom) * p);
        n.mesh.rotation.set(t * n.spin.x, t * n.spin.y, t * n.spin.z);
        n.mat.color.copy(n.cFrom).lerp(n.cTo, p);
      });

      const write = (geo: THREE.BufferGeometry, pairs: [number, number][], get: (i: number) => THREE.Vector3) => {
        const arr = geo.attributes.position.array as Float32Array;
        pairs.forEach(([a, b], i) => {
          const A = get(a);
          const B = get(b);
          arr.set([A.x, A.y, A.z, B.x, B.y, B.z], i * 6);
        });
        geo.attributes.position.needsUpdate = true;
      };
      write(bondLines.geo, mol.bonds, (i) => nodes[i].mesh.position);
      write(synLines.geo, net.edges, (i) => meshForNeuron[i].position);
      bondLines.mat.opacity = 0.75 * (1 - smooth(clamp01((p - 0.2) * 2.4)));
      synLines.mat.opacity = 0.32 * smooth(clamp01((p - 0.3) * 2.4));

      const pulseOn = smooth(clamp01((p - 0.75) * 4));
      pulseMat.opacity = pulseOn;
      if (pulseOn > 0) {
        const arr = pulseGeo.attributes.position.array as Float32Array;
        pulses.forEach((q, i) => {
          q.t += dt * q.speed;
          if (q.t > 1) {
            q.t = 0;
            q.edge = Math.floor(Math.random() * net.edges.length);
          }
          const [a, b] = net.edges[q.edge];
          tmp.copy(meshForNeuron[a].position).lerp(meshForNeuron[b].position, q.t);
          arr.set([tmp.x, tmp.y, tmp.z], i * 3);
        });
        pulseGeo.attributes.position.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };
    frame();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      geoC.dispose();
      nodes.forEach((n) => n.mat.dispose());
      [bondLines, synLines].forEach((l) => {
        l.geo.dispose();
        l.mat.dispose();
      });
      pulseGeo.dispose();
      pulseMat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [progress]);

  return <div ref={host} className={`[&>canvas]:block [&>canvas]:h-full [&>canvas]:w-full ${className}`} aria-hidden="true" />;
}
