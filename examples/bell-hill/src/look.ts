// how things look. Grey stage: flat colours only
import * as THREE from 'three';
import { S, type Kind } from './settings.ts';
import { Sim, bend, ground, type Ev } from './sim.ts';
const flat = (c: string) => new THREE.MeshLambertMaterial({ color: c });
const box = (w: number, h: number, d: number, m: THREE.Material, y = h / 2) => {
  const a = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  a.position.y = y;
  return a;
};

export class Look {
  stats = { calls: 0, triangles: 0 };
  ren: THREE.WebGLRenderer;
  scene: THREE.Scene;
  cam: THREE.PerspectiveCamera;
  grey: boolean;
  constructor(ren: THREE.WebGLRenderer, scene: THREE.Scene, cam: THREE.PerspectiveCamera, grey: boolean) {
    this.ren = ren;
    this.scene = scene;
    this.cam = cam;
    this.grey = grey;
    scene.background = new THREE.Color('#b9bec6');
    scene.fog = new THREE.Fog('#b9bec6', 60, 260);
    scene.add(new THREE.HemisphereLight('#ffffff', '#8b8f98', 1.6));
    const sun = new THREE.DirectionalLight('#fff', 2);
    sun.position.set(-40, 60, 20);
    scene.add(sun);
  }
  size(_w: number, _h: number) {}
  clear() {}
  land(sim: Sim) {
    const g = new THREE.Group(), nx = 40, ns = 460, p: number[] = [], ix: number[] = [];
    for (let j = 0; j <= ns; j++) for (let i = 0; i <= nx; i++) {
      const s = -40 + j * 2.05, x = (i / nx * 2 - 1) * 40;
      p.push(x + bend(s), ground(x, s), -s);
    }
    for (let j = 0; j < ns; j++) for (let i = 0; i < nx; i++) {
      const a = j * (nx + 1) + i;
      ix.push(a, a + 1, a + nx + 1, a + 1, a + nx + 2, a + nx + 1);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    geo.setIndex(ix);
    geo.computeVertexNormals();
    g.add(new THREE.Mesh(geo, flat('#a7abb2')));
    for (const q of sim.snow) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(q.half * 2, 0.3, q.long * 2), flat('#ffb52e'));
      m.position.set(q.x + bend(q.s), ground(q.x, q.s) + 0.05, -q.s);
      m.rotation.x = -Math.atan(S.slope);
      g.add(m);
    }
    return g;
  }
  ball() {
    return new THREE.Mesh(new THREE.IcosahedronGeometry(1, 3), new THREE.MeshLambertMaterial({ color: '#ffffff', flatShading: true }));
  }
  thing(kind: Kind, _turn: number) {
    const m = new THREE.Group(), h = flat('#d8343a');
    if (kind === 'stump') m.add(box(1, 0.8, 1, h));
    if (kind === 'fence') m.add(box(3.4, 1.1, 0.35, h));
    if (kind === 'snowman') m.add(box(1.3, 2, 1.3, h));
    if (kind === 'rock') m.add(box(2.3, 1.9, 2.2, h));
    if (kind === 'cabin') m.add(box(4, 3.2, 3.6, h));
    if (kind === 'pine') m.add(box(1.2, 8, 1.2, h));
    return { m, hot: [h] as THREE.Material[] };
  }
  gate() {
    const g = new THREE.Group(), w = flat('#6f747d');
    for (const x of [-6, 6]) {
      const a = box(1, 9, 1, w);
      a.position.x = x;
      g.add(a);
    } g.add(box(13, 1, 1, w, 9));
    g.add(box(2, 2.4, 2, flat('#ffb52e'), 6.8));
    return g;
  }
  mark(m: THREE.MeshLambertMaterial, c: THREE.Color, _can: boolean) { m.color.copy(c); }
  burst(_e: Ev, _p: THREE.Vector3) {}
  frame(_sim: Sim, _dt: number, _ball: THREE.Mesh, _t: number, _flash: boolean, _started: boolean, _end: number) {}
  render(_dt: number) {
    this.ren.render(this.scene, this.cam);
    this.stats.calls = this.ren.info.render.calls;
    this.stats.triangles = this.ren.info.render.triangles;
  }
}
