// all shapes, made in code. One merged mesh per thing plus one "mark" that shows red or gold
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { S, type Kind } from './settings.ts';
import { bend, ground, rng, type Sim } from './sim.ts';
type G = THREE.BufferGeometry;
const C = (h: string) => new THREE.Color(h);
const R = rng(99);

export function paint(g: G, c: string, top?: string, wob = 0): G {
  // flat colour, snow on what looks up
  const a = g.index ? g.toNonIndexed() : g;
  const p = a.getAttribute('position'), col = new Float32Array(p.count * 3), A = C(c), T = top ? C(top) : A;
  if (wob) {
    const seen = new Map<string, number[]>();
    for (let i = 0; i < p.count; i++) {
      const k = `${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)},${p.getZ(i).toFixed(3)}`;
      let o = seen.get(k);
      if (!o) seen.set(k, o = [R() - .5, R() - .5, R() - .5]);
      p.setXYZ(i, p.getX(i) + o[0] * wob, p.getY(i) + o[1] * wob, p.getZ(i) + o[2] * wob);
    }
  }
  a.computeVertexNormals();
  const n = a.getAttribute('normal');
  for (let i = 0; i < p.count; i++) {
    const q = top && n.getY(i) > 0.45 ? T : A, v = 1 + (Math.sin(i * 12.9) * 0.5) * 0.05;
    col.set([q.r * v, q.g * v, q.b * v], i * 3);
  }
  a.setAttribute('color', new THREE.BufferAttribute(col, 3));
  a.deleteAttribute('uv');
  return a;
}
const at = (g: G, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0) => {
  g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)).setPosition(x, y, z));
  return g;
};
const B = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d, 1, 1, 1);
const cyl = (a: number, b: number, h: number, n = 8) => new THREE.CylinderGeometry(a, b, h, n);
const ico = (r: number, d = 1) => new THREE.IcosahedronGeometry(r, d);
const SNOW = '#eef3ff', WOOD = '#7a5138', WOOD2 = '#5d3c2b', STONE = '#6d7388';

export function pine(h: number, snow = SNOW): G {
  const p: G[] = [paint(at(cyl(0.16, 0.26, h * 0.3), 0, h * 0.12, 0), WOOD2)];
  for (let i = 0; i < 5; i++) {
    const k = i / 5, r = (1 - k * 0.8) * h * 0.21, hh = h * 0.27;
    p.push(paint(at(new THREE.ConeGeometry(r, hh, 9, 1), 0, h * (0.27 + k * 0.62), 0, 0, i * 1.3, 0), '#1d5450', i % 2 ? '#3a6a6a' : undefined, 0.16));
    p.push(paint(at(new THREE.ConeGeometry(r * 0.7, hh * 0.6, 9, 1), 0, h * (0.27 + k * 0.62) + hh * 0.24, 0, 0, i * 1.3 + 0.2, 0), snow, undefined, 0.1));
  }
  return mergeGeometries(p);
}
function models(): Record<Kind, [G, G]> {
  const m = (...g: G[]) => mergeGeometries(g), W = '#ffffff';
  const planks: G[] = [];
  for (let i = 0; i < 6; i++) planks.push(paint(at(B(0.2, 1.05 + (i % 3) * 0.09, 0.12), -1.5 + i * 0.6, 0.55, 0, 0, 0, (i % 2 - 0.5) * 0.07), WOOD, SNOW, 0.03));
  for (const y of [0.36, 0.8]) planks.push(paint(at(B(3.5, 0.13, 0.1), 0, y, 0.11, 0, 0, 0.02), WOOD2, SNOW, 0.03));
  const logs: G[] = [];
  for (let i = 0; i < 6; i++) {
    for (const z of [-1.55, 1.55]) logs.push(paint(at(cyl(0.21, 0.21, 4.1, 7), 0, 0.2 + i * 0.36, z, 0, 0, Math.PI / 2), i % 2 ? '#8a5a3c' : '#7b4e34'));
    for (const x of [-1.75, 1.75]) logs.push(paint(at(cyl(0.21, 0.21, 3.5, 7), x, 0.38 + i * 0.36, 0, Math.PI / 2), i % 2 ? '#80543a' : '#6f4630'));
  }
  logs.push(paint(at(B(4.6, 0.16, 2.35), 0, 2.95, -0.98, -0.62), WOOD2), paint(at(B(4.6, 0.16, 2.35), 0, 2.95, 0.98, 0.62), WOOD2), paint(at(B(4.8, 0.34, 2.4), 0, 3.15, -1.02, -0.62), SNOW, undefined, 0.12), paint(at(B(4.8, 0.34, 2.4), 0, 3.15, 1.02, 0.62), SNOW, undefined, 0.12), paint(at(B(0.6, 1.2, 0.6), 1.2, 3.6, -0.4), STONE, SNOW, 0.05), paint(at(B(1.9, 1.5, 3.1), 0, 2.3, 0), '#7b4e34'));
  return {
    stump: [m(paint(at(cyl(0.48, 0.62, 0.7, 9), 0, 0.35, 0), WOOD2, '#d9b384', 0.05), paint(at(cyl(0.5, 0.42, 0.13, 9), 0.05, 0.76, 0.04), SNOW, undefined, 0.05), paint(at(cyl(0.09, 0.13, 0.5, 5), 0.5, 0.42, 0.1, 0, 0, -0.9), WOOD)), m(paint(at(cyl(0.585, 0.6, 0.24, 9), 0, 0.4, 0), W))],
    fence: [m(...planks), m(paint(at(B(3.3, 0.3, 0.05), 0, 0.6, 0.2, 0, 0, -0.03), W), paint(at(B(0.05, 0.5, 0.3), 1.62, 0.5, 0.24, 0.1), W))],
    snowman: [m(paint(at(ico(0.8, 2), 0, 0.62, 0), SNOW, undefined, 0.05), paint(at(ico(0.55, 2), 0, 1.55, 0), SNOW, undefined, 0.04), paint(at(ico(0.38, 2), 0, 2.2, 0), SNOW, undefined, 0.03), paint(at(new THREE.ConeGeometry(0.08, 0.45, 6), 0, 2.2, 0.52, Math.PI / 2), '#ff8a3a'), paint(at(ico(0.06, 0), -0.14, 2.32, 0.34), '#222533'), paint(at(ico(0.06, 0), 0.14, 2.32, 0.34), '#222533'), paint(at(cyl(0.03, 0.04, 1, 5), 0.85, 1.75, 0, 0, 0, -1), WOOD2), paint(at(cyl(0.03, 0.04, 1, 5), -0.85, 1.75, 0, 0, 0, 1), WOOD2)), m(paint(at(new THREE.TorusGeometry(0.38, 0.12, 6, 14), 0, 1.93, 0, Math.PI / 2), W), paint(at(B(0.2, 0.62, 0.08), 0.24, 1.58, 0.5, -0.1), W), paint(at(cyl(0.3, 0.34, 0.36, 10), 0, 2.6, 0), W), paint(at(cyl(0.5, 0.5, 0.05, 12), 0, 2.44, 0), W))],
    rock: [m(paint(at(ico(1.25, 1), 0, 0.75, 0, 0.3, 0.5), STONE, SNOW, 0.42), paint(at(ico(0.6, 1), 0.95, 0.3, 0.5, 1), '#5c6277', SNOW, 0.2)), m(paint(at(B(1.3, 0.24, 0.1), -0.05, 1.12, 1.2, -0.3, 0, 0.7), W), paint(at(B(1.3, 0.24, 0.1), -0.05, 1.12, 1.22, -0.3, 0, -0.7), W))],
    cabin: [m(...logs), m(paint(at(B(0.9, 0.8, 0.1), -0.85, 1.35, 1.79), W), paint(at(B(0.7, 1.4, 0.1), 0.75, 0.95, 1.79), W), paint(at(B(4.7, 0.2, 0.14), 0, 2.2, 2.02), W))],
    pine: [pine(8.5), m(paint(at(cyl(0.3, 0.34, 0.5, 9), 0, 1.15, 0), W))],
  };
}
let kept: Record<Kind, [G, G]> | undefined;
export const kinds = () => (kept ??= models());

export function house(i: number): [G, G] {
  const w = 4 + (i % 3), h = 3 + (i * 7 % 4) * 0.7, d = 4.5, wall = ['#b5594a', '#d9a65b', '#5f7ea6', '#c9c2b4', '#8d5a73'][i % 5], p: G[] = [paint(at(B(w, h, d), 0, h / 2, 0), wall, undefined, 0.05)], win: G[] = [];
  for (const s of [-1, 1]) p.push(paint(at(B(w * 0.72, 0.4, d + 0.8), s * w * 0.29, h + w * 0.24, 0, 0, 0, -s * 0.72), SNOW, undefined, 0.1));
  p.push(paint(at(cyl(0.02, w * 0.62, w * 0.5, 4), 0, h + w * 0.2, 0, 0, Math.PI / 4), wall), paint(at(B(0.6, 1.6, 0.6), w * 0.25, h + w * 0.5, 1), STONE, SNOW));
  for (let x = -1; x <= 1; x += 2) for (let y = 1.3; y < h - 0.4; y += 1.5) {
    win.push(paint(at(B(0.8, 0.9, 0.1), x * w * 0.24, y, d / 2 + 0.03), '#ffffff'));
    win.push(paint(at(B(0.1, 0.9, 0.8), x * (w / 2 + 0.03), y, 0.8), '#ffffff'));
  }
  return [mergeGeometries(p), mergeGeometries(win)];
}

export function arch(): [G, G] {
  const p: G[] = [], n = 13;
  for (const x of [-6, 6]) {
    for (let i = 0; i < 5; i++) p.push(paint(at(B(2 + (i % 2) * 0.16, 1.32, 2 + (i % 2) * 0.16), x, 0.6 + i * 1.32, 0), i % 2 ? '#8a8fa6' : '#7b8099', undefined, 0.09));
    p.push(paint(at(ico(1.5, 1), x * 1.12, 0.2, 0.6), SNOW, undefined, 0.3));
  }
  for (let i = 0; i < n; i++) {
    const a = Math.PI * (i + 0.5) / n;
    p.push(paint(at(B(1.62, 1.7, 2.1), Math.cos(a) * 6, 6.6 + Math.sin(a) * 4.6, 0, 0, 0, a - Math.PI / 2), i % 2 ? '#8a8fa6' : '#767b94', SNOW, 0.08));
  }
  p.push(paint(at(B(0.4, 1.6, 0.4), 0, 10.4, 0), WOOD2));
  const prof = [[0.05, 1.9], [0.55, 1.8], [0.8, 1.3], [0.95, 0.6], [1.35, 0.1], [1.4, 0], [1.2, 0]].map(q => new THREE.Vector2(q[0], q[1])), bell = new THREE.LatheGeometry(prof, 20);
  return [mergeGeometries(p), mergeGeometries([paint(at(bell, 0, -2, 0), '#ffffff'), paint(at(ico(0.28, 1), 0, -2.05, 0), '#ffffff')])];
}

export function landGeo() {
  const nx = 64, ns = 520, p: number[] = [], c: number[] = [], ix: number[] = [], a = C('#cfdaf6'), b = C('#aebfe8');
  for (let j = 0; j <= ns; j++) for (let i = 0; i <= nx; i++) {
    const u = i / nx * 2 - 1, x = Math.sign(u) * Math.pow(Math.abs(u), 1.5) * 62, s = -40 + j * 2, d = (Math.sin(x * 1.7 + s * 0.31) + Math.sin(x * 0.6 - s * 0.83)) * 0.035;
    p.push(x + bend(s), ground(x, s) + d, -s);
    const k = 0.5 + 0.5 * Math.sin(x * 0.35 + Math.sin(s * 0.08) * 2);
    c.push(a.r + (b.r - a.r) * k * 0.5, a.g + (b.g - a.g) * k * 0.5, a.b + (b.b - a.b) * k * 0.5);
  }
  for (let j = 0; j < ns; j++) for (let i = 0; i < nx; i++) {
    const q = j * (nx + 1) + i;
    ix.push(q, q + 1, q + nx + 1, q + 1, q + nx + 2, q + nx + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  g.setIndex(ix);
  g.computeVertexNormals();
  return g;
}

export function forest(mat: THREE.Material) {
  const r = rng(5), n = 640, out: THREE.InstancedMesh[] = [], M = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
  for (let v = 0; v < 8; v++) {
    // eight stretches of the valley, so what is behind is not drawn
    const m = new THREE.InstancedMesh(pine(7 + v % 3), mat, n / 8);
    for (let i = 0; i < n / 8; i++) {
      const s = (v + r()) / 8 * (S.length + 90) - 25, side = r() < 0.5 ? -1 : 1, x = side * (S.halfWidth + 4.5 + Math.pow(r(), 1.6) * 34), k = 0.7 + r() * 0.9;
      M.compose(new THREE.Vector3(x + bend(s), ground(x, s) - 0.2, -s), q.setFromAxisAngle(up, r() * 6.3), new THREE.Vector3(k, k * (0.9 + r() * 0.35), k));
      m.setMatrixAt(i, M);
    }
    m.castShadow = true;
    m.receiveShadow = true;
    m.computeBoundingSphere();
    out.push(m);
  }
  return out;
}

export function mounds(sim: Sim) {
  const gs: G[] = sim.snow.map(q => {
    const g = new THREE.SphereGeometry(1, 18, 10, 0, 6.2832, 0, Math.PI / 2);
    const p = g.getAttribute('position');
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i) * (q.half + 0.25), z = p.getZ(i) * q.long, y = p.getY(i) * 0.42 * (1 + 0.2 * Math.sin(z * 1.9 + x * 2));
      p.setXYZ(i, q.x + x + bend(q.s - z), ground(q.x + x, q.s - z) - 0.05 + y, -(q.s - z));
    } g.computeVertexNormals();
    g.deleteAttribute('uv');
    return g;
  });
  return mergeGeometries(gs);
}
