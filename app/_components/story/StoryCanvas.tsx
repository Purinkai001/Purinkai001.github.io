"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { buildAll, N } from "./shapes";
import { story } from "./store";

const smooth = (t: number) => t * t * (3 - 2 * t);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
const lerpAngle = (a: number, b: number, t: number) => a + wrap(b - a) * t;

/** Background glow per shape: indigo, rose, violet, teal, white. */
const TINTS: [number, number, number][] = [
  [124, 132, 255],
  [255, 112, 146],
  [150, 110, 255],
  [64, 200, 186],
  [210, 216, 230],
];

/** Resting orientation of each shape at time t. */
function pose(shape: number, t: number): [number, number, number] {
  switch (shape) {
    case 0: // molecule tumbles
      return [0.45 + 0.15 * Math.cos(t * 0.2), 0.35 + 0.55 * Math.sin(t * 0.25), -0.25];
    case 1: // helix spins on its axis
      return [0.12, wrap(t * 0.45), 0.2];
    case 2: // network faces the viewer
      return [0.08 * Math.sin(t * 0.3), 0.22 * Math.sin(t * 0.2), 0];
    case 3: // hub seen from above at an angle, slowly orbiting
      return [-0.95, 0, wrap(t * 0.12)];
    default: // sphere turns
      return [0.3, wrap(t * 0.3), 0];
  }
}

export default function StoryCanvas() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const shapes = buildAll();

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
    const rim = new THREE.DirectionalLight(0x7c84ff, 1.4);
    rim.position.set(-6, -2, -4);
    scene.add(rim);

    const root = new THREE.Group();
    scene.add(root);

    // ── 24 low-poly nodes shared by every shape
    const geo = new THREE.IcosahedronGeometry(0.3, 0);
    const colors = shapes.map((s) => s.colors.map((c) => new THREE.Color(c)));
    const nodes = Array.from({ length: N }, () => {
      const mat = new THREE.MeshStandardMaterial({ roughness: 0.45, metalness: 0.15, flatShading: true });
      const mesh = new THREE.Mesh(geo, mat);
      root.add(mesh);
      return {
        mesh,
        mat,
        spin: new THREE.Vector3(Math.random(), Math.random(), Math.random()).multiplyScalar(0.6),
        phase: Math.random() * Math.PI * 2,
      };
    });

    // ── One edge set per shape, cross-faded while morphing
    const edgeSets = shapes.map((s, k) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(s.edges.length * 6), 3));
      const m = new THREE.LineBasicMaterial({
        color: k === 2 ? 0x6c72c9 : k === 3 ? 0x4fb8aa : 0xb9bec8,
        transparent: true,
        opacity: 0,
      });
      root.add(new THREE.LineSegments(g, m));
      return { g, m, max: k === 2 ? 0.32 : 0.6 };
    });

    // ── Pulses: neural signals (network) or requests flowing into the server (hub)
    const P = 22;
    const pulseGeo = new THREE.BufferGeometry();
    pulseGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(P * 3), 3));
    const pulseMat = new THREE.PointsMaterial({ color: 0xd6d9ff, size: 0.16, transparent: true, opacity: 0, depthWrite: false });
    root.add(new THREE.Points(pulseGeo, pulseMat));
    const pulses = Array.from({ length: P }, () => ({ e: 0, t: Math.random(), v: 0.35 + Math.random() * 0.45 }));
    let pulseShape = 2;

    // ── Layout
    let mobile = false;
    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      mobile = w < 768;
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

    const clock = new THREE.Clock();
    const tmp = new THREE.Vector3();
    const posOf: THREE.Vector3[] = nodes.map((n) => n.mesh.position);
    let elapsed = 0;
    let raf = 0;
    let focus = 0;
    let lastTint = "";

    const frame = () => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(clock.getDelta(), 0.05);
      elapsed += dt;
      const t = reduced ? 0 : elapsed;

      const s = Math.min(shapes.length - 1, Math.max(0, story.stage));
      const a = Math.floor(s);
      const b = Math.min(shapes.length - 1, a + 1);
      const f = smooth(s - a);
      const A = shapes[a];
      const B = shapes[b];

      // Canvas recedes behind proof media
      focus += (story.focus - focus) * 0.08;
      el.style.opacity = String(1 - 0.86 * focus);

      // Background tint follows the story
      const tint = TINTS[a].map((c, i) => Math.round(lerp(c, TINTS[b][i], f))).join(" ");
      if (tint !== lastTint) {
        document.documentElement.style.setProperty("--tint", tint);
        lastTint = tint;
      }

      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      const pa = pose(a, t);
      const pb = pose(b, t);
      root.rotation.set(
        lerpAngle(pa[0], pb[0], f) + pointer.y * 0.1,
        lerpAngle(pa[1], pb[1], f) + pointer.x * 0.16,
        lerpAngle(pa[2], pb[2], f),
      );
      const scale = lerp(A.scale, B.scale, f) * (mobile ? 0.58 : 1);
      root.scale.setScalar(scale);
      root.position.set(mobile ? 0 : 3.8, (mobile ? 1.9 : 0) + Math.sin(t * 0.6) * 0.08, -3 * focus);

      nodes.forEach((n, i) => {
        const pA = A.nodes[i];
        const pB = B.nodes[i];
        tmp.set(lerp(pA[0], pB[0], f), lerp(pA[1], pB[1], f), lerp(pA[2], pB[2], f));
        // Mid-morph the nodes bow outward a little, so the change reads as motion
        const bow = Math.sin(Math.PI * f) * 0.6;
        tmp.z += bow * Math.sin(n.phase) + Math.sin(t * 0.8 + n.phase) * 0.1 * (a === 0 && f < 0.5 ? 1 : 0.3);
        n.mesh.position.copy(tmp);
        n.mesh.scale.setScalar(lerp(A.sizes[i], B.sizes[i], f));
        n.mesh.rotation.set(t * n.spin.x, t * n.spin.y, t * n.spin.z);
        n.mat.color.copy(colors[a][i]).lerp(colors[b][i], f);
      });

      // Edges
      edgeSets.forEach((set, k) => {
        const w =
          k === a ? 1 - smooth(clamp01((s - a - 0.08) * 1.9)) : k === b && b !== a ? smooth(clamp01((s - a - 0.38) * 1.9)) : 0;
        set.m.opacity = w * set.max;
        if (w <= 0) return;
        const arr = set.g.attributes.position.array as Float32Array;
        shapes[k].edges.forEach(([i, j], e) => {
          const P1 = posOf[i];
          const P2 = posOf[j];
          arr.set([P1.x, P1.y, P1.z, P2.x, P2.y, P2.z], e * 6);
        });
        set.g.attributes.position.needsUpdate = true;
      });

      // Pulses near the network (2) and hub (3)
      const near = (k: number) => smooth(clamp01(1 - Math.abs(s - k) * 2.5));
      const pw = Math.max(near(2), near(3));
      pulseMat.opacity = pw;
      if (pw > 0) {
        const want = near(2) >= near(3) ? 2 : 3;
        if (want !== pulseShape) {
          pulseShape = want;
          pulses.forEach((q) => (q.e = Math.floor(Math.random() * shapes[want].edges.length)));
        }
        const E = shapes[pulseShape].edges;
        const arr = pulseGeo.attributes.position.array as Float32Array;
        pulses.forEach((q, i) => {
          q.t += dt * q.v;
          if (q.t > 1 || q.e >= E.length) {
            q.t = 0;
            q.e = Math.floor(Math.random() * E.length);
          }
          const [i1, i2] = E[q.e];
          tmp.copy(posOf[i1]).lerp(posOf[i2], q.t);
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
      window.removeEventListener("pointermove", onMove);
      geo.dispose();
      nodes.forEach((n) => n.mat.dispose());
      edgeSets.forEach((s) => {
        s.g.dispose();
        s.m.dispose();
      });
      pulseGeo.dispose();
      pulseMat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <div className="absolute inset-0 bg-[radial-gradient(55%_50%_at_72%_48%,rgb(var(--tint,124_132_255)/0.11),transparent_70%)] max-md:bg-[radial-gradient(80%_45%_at_50%_30%,rgb(var(--tint,124_132_255)/0.13),transparent_70%)]" />
      <div ref={host} className="absolute inset-0 [&>canvas]:block [&>canvas]:h-full [&>canvas]:w-full" />
    </div>
  );
}
