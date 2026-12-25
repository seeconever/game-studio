// the finished picture: low sun, snow, village, dust, glow
import * as THREE from 'three';
import { BloomEffect, EffectComposer, EffectPass, RenderPass, ToneMappingEffect, ToneMappingMode, VignetteEffect, HueSaturationEffect } from 'postprocessing';
import { BatchedRenderer, ParticleSystem, ConstantValue, IntervalValue, ConstantColor, ColorOverLife, Gradient, SizeOverLife, PiecewiseBezier, Bezier, SphereEmitter, HemisphereEmitter, ApplyForce, RenderMode, QuarksUtil, Vector3 as QV3, Vector4 as QV4 } from 'three.quarks';
import { S, THINGS, type Kind } from './settings.ts';
import { bend, ground, rng, type Sim, type Ev } from './sim.ts';
import { arch, forest, house, kinds, landGeo, mounds } from './world.ts';
const SUN = new THREE.Vector3(-0.62, 0.27, -1).normalize(), HAZE = '#e8b9b4';
const noise = (n: number, blur: number) => {
  // tileable bump picture for the snow
  const c = document.createElement('canvas');
  c.width = c.height = n;
  const g = c.getContext('2d')!, r = rng(3);
  g.fillStyle = '#808080';
  g.fillRect(0, 0, n, n);
  for (let i = 0; i < 2600; i++) {
    const x = r() * n, y = r() * n, s = blur * (0.3 + r() * 1.6), v = r() < 0.5 ? 0 : 255;
    for (const ox of [-n, 0, n]) for (const oy of [-n, 0, n]) {
      if (x + ox < -s || x + ox > n + s || y + oy < -s || y + oy > n + s) continue;
      const h = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, s);
      h.addColorStop(0, `rgba(${v},${v},${v},.13)`);
      h.addColorStop(1, `rgba(${v},${v},${v},0)`);
      g.fillStyle = h;
      g.fillRect(x + ox - s, y + oy - s, s * 2, s * 2);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
};
const puff = () => {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!, h = g.createRadialGradient(32, 32, 2, 32, 32, 31);
  h.addColorStop(0, 'rgba(255,255,255,1)');
  h.addColorStop(0.45, 'rgba(255,255,255,.7)');
  h.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = h;
  g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
};
const TRAIL = 260;

export class LookFull {
  stats = { calls: 0, triangles: 0 };
  grey = false;
  private comp: EffectComposer;
  private sun: THREE.DirectionalLight;
  private bump = noise(256, 9);
  private solid: THREE.MeshStandardMaterial;
  private snowM: THREE.MeshStandardMaterial;
  private ballM: THREE.MeshStandardMaterial;
  private moundM: THREE.MeshStandardMaterial;
  private marks: Record<string, THREE.MeshStandardMaterial> = {};
  private lamp = new THREE.MeshStandardMaterial({ color: '#2a1a10', emissive: '#ffb45a', emissiveIntensity: 2.6 });
  private bellM = new THREE.MeshStandardMaterial({ color: '#f0b03c', metalness: 0.2, roughness: 0.35, emissive: '#c26a10', emissiveIntensity: 0.45 });
  private bat = new BatchedRenderer();
  private dust!: ParticleSystem;
  private puffM: THREE.MeshBasicMaterial;
  private flakes!: THREE.Points;
  private time = { value: 0 };
  private flashV = { value: 0 };
  private trail!: THREE.Mesh;
  private tp!: THREE.BufferAttribute;
  private last = -99;
  private rows = 0;
  private sticks!: THREE.InstancedMesh;
  private nStick = 0;
  private bellG?: THREE.Object3D;
  private bellHit = 0;
  private land0: THREE.BufferGeometry;
  private trees: THREE.InstancedMesh[];
  private sky: THREE.Mesh;
  ren: THREE.WebGLRenderer;
  scene: THREE.Scene;
  cam: THREE.PerspectiveCamera;
  constructor(ren: THREE.WebGLRenderer, scene: THREE.Scene, cam: THREE.PerspectiveCamera) {
    this.ren = ren;
    this.scene = scene;
    this.cam = cam;
    ren.toneMapping = THREE.NoToneMapping;
    ren.shadowMap.enabled = true;
    ren.shadowMap.type = THREE.PCFShadowMap;
    ren.info.autoReset = false;
    scene.fog = new THREE.FogExp2(HAZE, 0.0052);
    scene.add(new THREE.HemisphereLight('#a9bdf2', '#8f8fc0', 1.55));
    const sun = this.sun = new THREE.DirectionalLight('#ffc08a', 4.1);
    sun.castShadow = true;
    sun.shadow.mapSize.setScalar(innerWidth < 700 ? 1024 : 2048);
    Object.assign(sun.shadow.camera, { left: -46, right: 46, top: 34, bottom: -30, near: 1, far: 190 });
    sun.shadow.bias = -0.0006;
    sun.shadow.normalBias = 0.05;
    scene.add(sun, sun.target);
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(700, 32, 20), new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { sun: { value: SUN } }, vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec3 d;uniform vec3 sun;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){vec3 v=normalize(d);float y=v.y;vec3 c=mix(vec3(.80,.47,.44),vec3(.83,.50,.40),smoothstep(-.25,.02,y));c=mix(c,vec3(.52,.40,.60),smoothstep(.03,.26,y));c=mix(c,vec3(.16,.21,.45),smoothstep(.2,.75,y));float s=max(dot(v,sun),0.);c+=vec3(1.,.55,.24)*(pow(s,7.)*.42+pow(s,60.)*.7)+vec3(1.,.82,.55)*smoothstep(.9988,.9994,s)*5.;
      vec2 q=v.xz/(abs(y)+.16);float k=n(q*vec2(1.2,3.)+3.)*.6+n(q*vec2(3.,8.))*.3;k=smoothstep(.45,.8,k)*smoothstep(.02,.16,y)*(1.-smoothstep(.5,.9,y));c=mix(c,vec3(1.,.62,.48)+pow(s,5.)*vec3(.5,.3,.1),k*.55);gl_FragColor=vec4(c,1.);}`
    }));
    this.sky.frustumCulled = false;
    this.sky.renderOrder = -2;
    scene.add(this.sky);
    const sparkle = (m: THREE.MeshStandardMaterial, rim = 0.16) => {
      m.customProgramCacheKey = () => 'snow' + rim;
      m.onBeforeCompile = s => {
        s.uniforms.uT = this.time;
        s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <fog_vertex>', '#include <fog_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;');
        s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;float hh(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}').replace('#include <opaque_fragment>', `vec3 cw=floor(vW*9.);float gg=hh(cw),vd=length(vViewPosition);vec3 cf=fract(vW*9.)-.5;gg=step(.985,gg)*smoothstep(.32,.0,length(cf))*pow(.5+.5*sin(gg*900.+dot(normalize(vViewPosition),vec3(40.,31.,17.))),12.);outgoingLight+=vec3(1.,.86,.7)*gg*3.2*(1.-smoothstep(10.,34.,vd));float bk=pow(1.-abs(dot(normalize(vNormal),normalize(vViewPosition))),3.);outgoingLight+=vec3(.95,.5,.36)*bk*RIM;\n#include <opaque_fragment>`.replace('RIM', rim.toFixed(2)));
      };
      return m;
    };
    this.solid = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92 });
    const b = this.bump;
    b.repeat.set(1, 1);
    this.snowM = sparkle(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, bumpMap: b, bumpScale: 3.5 }));
    this.moundM = sparkle(new THREE.MeshStandardMaterial({ color: '#ffe0a0', roughness: 0.75, emissive: '#ff9a2c', emissiveIntensity: 0.34 }));
    this.ballM = sparkle(new THREE.MeshStandardMaterial({ color: '#f7f9ff', roughness: 0.8, bumpMap: b, bumpScale: 5, emissive: '#ffffff', emissiveIntensity: 0 }), 0.95);
    for (const k of Object.keys(THINGS)) this.marks[k] = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, emissiveIntensity: 0.55 });
    this.puffM = new THREE.MeshBasicMaterial({ map: puff(), transparent: true, depthWrite: false });
    this.land0 = landGeo();
    {
      const p = this.land0.getAttribute('position'), uv = new Float32Array(p.count * 2);
      for (let i = 0; i < p.count; i++) { uv[i * 2] = p.getX(i) / 7; uv[i * 2 + 1] = p.getZ(i) / 7; } this.land0.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    }
    this.trees = forest(this.solid); // falling snow, moved on the graphics chip
    {
      const n = innerWidth < 700 ? 500 : 1100, r = rng(8), p = new Float32Array(n * 3);
      for (let i = 0; i < p.length; i++) p[i] = r() * 60;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(p, 3));
      this.flakes = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: this.time }, vertexShader: 'uniform float t;varying float a;void main(){vec3 p=position;p.y-=t*2.2;p.x+=sin(t*.7+p.z)*1.2;p=mod(p-cameraPosition,60.)-30.;vec4 m=viewMatrix*vec4(p+cameraPosition,1.);a=smoothstep(30.,14.,length(m.xyz))*smoothstep(1.,4.,-m.z);gl_Position=projectionMatrix*m;gl_PointSize=min(9.,74./-m.z);}', fragmentShader: 'varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,.93,.88,a*.75*smoothstep(.5,.15,d));}' }));
      this.flakes.frustumCulled = false;
      this.scene.add(this.flakes);
    }
    scene.add(this.bat);
    this.comp = new EffectComposer(ren, { frameBufferType: THREE.HalfFloatType, multisampling: innerWidth < 700 ? 2 : 4 });
    this.comp.addPass(new RenderPass(scene, cam));
    this.comp.addPass(new EffectPass(cam, new BloomEffect({ luminanceThreshold: 1.05, luminanceSmoothing: 0.25, intensity: 0.95, mipmapBlur: true, radius: 0.72 }), new ToneMappingEffect({ mode: ToneMappingMode.AGX }), new HueSaturationEffect({ saturation: 0.22 }), new VignetteEffect({ offset: 0.28, darkness: 0.48 })));
  }
  size(w: number, h: number) { this.comp.setSize(w, h); }
  clear() {
    for (const s of [...this.bat.children]) if (s.userData.fx) this.bat.remove(s);
    this.nStick = 0;
    this.rows = 0;
    this.last = -99;
    this.bellHit = 0;
  }
  land(sim: Sim) {
    const g = new THREE.Group(), m = new THREE.Mesh(this.land0, this.snowM);
    m.receiveShadow = true;
    m.userData.keep = true;
    g.add(m);
    const d = new THREE.Mesh(mounds(sim), this.moundM);
    d.receiveShadow = true;
    d.castShadow = true;
    d.userData.keep = true;
    g.add(d);
    this.old?.dispose();
    this.old = d.geometry;
    for (const t of this.trees) { t.userData.keep = true; g.add(t); }
    this.homes ??= this.village();
    g.add(this.homes); // track behind the ball: 5 points across
    const p = new Float32Array(TRAIL * 5 * 3), c = new Float32Array(TRAIL * 5 * 3), ix: number[] = [];
    const e = [1.04, 0.70, 0.58, 0.70, 1.04];
    for (let i = 0; i < TRAIL; i++) for (let k = 0; k < 5; k++) c.set([e[k] * 0.88, e[k] * 0.92, 1.02 * Math.min(1, e[k] + 0.12)], (i * 5 + k) * 3);
    for (let i = 0; i < TRAIL - 1; i++) for (let k = 0; k < 4; k++) { const a = i * 5 + k; ix.push(a, a + 1, a + 5, a + 1, a + 6, a + 5); }
    const tg = this.tg ??= new THREE.BufferGeometry();
    if (!tg.index) {
      tg.setIndex(ix);
      tg.setAttribute('color', new THREE.BufferAttribute(c, 3));
      tg.setAttribute('position', this.tp = new THREE.BufferAttribute(p, 3));
      const nn = new Float32Array(p.length);
      for (let i = 1; i < nn.length; i += 3) nn[i] = 1;
      tg.setAttribute('normal', new THREE.BufferAttribute(nn, 3));
      this.trail = new THREE.Mesh(tg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
      this.trail.frustumCulled = false;
      this.trail.receiveShadow = true;
      this.trail.userData.keep = true;
    }
    tg.setDrawRange(0, 0);
    g.add(this.trail);
    this.dust ??= this.system({ life: [0.35, 0.9], speed: [0.8, 3], size: [0.14, 0.42], rate: 46, loop: true, shape: new SphereEmitter({ radius: 0.6, thickness: 1, arc: Math.PI * 2 }), up: 0.4 });
    this.bat.add(this.dust.emitter);
    return g;
  }
  private old?: THREE.BufferGeometry;
  private tg?: THREE.BufferGeometry;
  private homes?: THREE.Group;
  private village() {
    const g = new THREE.Group(), r = rng(21);
    for (let i = 0; i < 22; i++) {
      const [a, w] = house(i), row = i >> 1, side = i % 2 ? 1 : -1, s = S.length + 8 + row * 6.5, x = side * (10.5 + r() * 5 + (row % 3) * 4), h = new THREE.Group(), A = new THREE.Mesh(a, this.solid), W = new THREE.Mesh(w, this.lamp);
      A.castShadow = A.receiveShadow = true;
      h.add(A, W);
      h.position.set(x + bend(s), ground(x, s) - 0.5, -s);
      h.rotation.y = -side * (0.5 + r() * 0.5);
      g.add(h);
    }
    const peak = (x: number, s: number, h: number, w: number) => {
      const c = new THREE.ConeGeometry(w, h, 7, 5), p = c.getAttribute('position'), q = rng(x * 7 + h);
      for (let i = 0; i < p.count; i++) if (p.getY(i) < h * 0.45) p.setXYZ(i, p.getX(i) + (q() - .5) * w * 0.2, p.getY(i) + (q() - .5) * h * 0.1, p.getZ(i) + (q() - .5) * w * 0.2);
      const f = c.toNonIndexed();
      f.computeVertexNormals();
      const m = new THREE.Mesh(f, this.peakM);
      m.position.set(x, -S.slope * s + h * 0.24, -s);
      g.add(m);
    };
    for (const [x, s, h, w] of [[-330, 1130, 260, 230], [-120, 1230, 330, 250], [130, 1190, 230, 210], [330, 1090, 320, 260], [-520, 900, 300, 260], [540, 880, 290, 260]]) peak(x, s, h, w);
    g.traverse(o => (o.userData.keep = true));
    return g;
  }
  private peakM = new THREE.MeshLambertMaterial({ color: '#8f8fbe', flatShading: true, fog: false, emissive: '#a8707e', emissiveIntensity: 0.62 });
  private ball0?: THREE.Mesh;
  private gate0?: THREE.Group; // built once, used again after every restart
  ball() {
    if (this.ball0) { this.sticks.count = 0; return this.ball0; }
    const g = new THREE.SphereGeometry(1, 56, 40), p = g.getAttribute('position');
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), n = 1 + 0.028 * Math.sin(x * 5 + y * 3) * Math.cos(z * 4 - y * 2) + 0.018 * Math.sin(x * 11 - z * 9) * Math.sin(y * 10);
      p.setXYZ(i, x * n, y * n, z * n);
    } g.computeVertexNormals();
    const uv = g.getAttribute('uv');
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 3, uv.getY(i) * 2);
    const m = new THREE.Mesh(g, this.ballM);
    m.castShadow = true;
    m.receiveShadow = true;
    m.userData.keep = true;
    this.sticks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.035, 0.05, 0.62, 5), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.8 }), 40);
    this.sticks.count = 0;
    this.sticks.castShadow = true;
    this.sticks.userData.keep = true;
    this.sticks.frustumCulled = false;
    m.add(this.sticks);
    return (this.ball0 = m);
  }
  thing(kind: Kind, _turn: number) {
    const [a, b] = kinds()[kind], m = new THREE.Group(), A = new THREE.Mesh(a, this.solid), M = new THREE.Mesh(b, this.marks[kind]);
    A.castShadow = A.receiveShadow = true;
    A.userData.keep = M.userData.keep = true;
    m.add(A, M);
    return { m, hot: [this.marks[kind]] as THREE.Material[] };
  }
  gate() {
    if (this.gate0) return this.gate0;
    const g = new THREE.Group(), [a, b] = arch(), A = new THREE.Mesh(a, this.solid), Bm = new THREE.Mesh(b, this.bellM);
    A.castShadow = A.receiveShadow = true;
    Bm.castShadow = true;
    Bm.position.y = 9.9;
    Bm.scale.setScalar(1.25);
    g.add(A, Bm);
    A.userData.keep = Bm.userData.keep = true;
    this.bellG = Bm;
    return (this.gate0 = g);
  }
  mark(m: THREE.Material, c: THREE.Color, can: boolean) {
    const q = m as THREE.MeshStandardMaterial;
    q.color.copy(c);
    q.emissive.copy(c);
    q.emissiveIntensity = can ? 0.75 : 0.5;
  }
  private system(o: {
    life: number[];
    speed: number[];
    size: number[];
    rate?: number;
    count?: number;
    loop?: boolean;
    shape: SphereEmitter | HemisphereEmitter;
    up?: number;
    down?: number;
    tint?: string
  }) {
    const c = new THREE.Color(o.tint ?? '#ffffff');
    const p = new ParticleSystem({ duration: o.loop ? 1 : 0.2, looping: !!o.loop, startLife: new IntervalValue(o.life[0], o.life[1]), startSpeed: new IntervalValue(o.speed[0], o.speed[1]), startSize: new IntervalValue(o.size[0], o.size[1]), startColor: new ConstantColor(new QV4(c.r, c.g, c.b, o.loop ? 0.5 : 0.9)), worldSpace: true, emissionOverTime: new ConstantValue(o.rate ?? 0), emissionBursts: o.count ? [{ time: 0, count: new ConstantValue(o.count), cycle: 1, interval: 0.01, probability: 1 }] : [], shape: o.shape, material: this.puffM, renderMode: RenderMode.BillBoard, renderOrder: 2 });
    p.addBehavior(new SizeOverLife(new PiecewiseBezier([[new Bezier(0.6, 1, 1.1, 1.25), 0]])));
    p.addBehavior(new ColorOverLife(new Gradient([[new QV3(1, 1, 1), 0], [new QV3(1, 0.93, 0.95), 1]], [[1, 0], [0.75, 0.45], [0, 1]])));
    p.addBehavior(new ApplyForce(new QV3(0, 1, 0), new ConstantValue((o.up ?? 0) - (o.down ?? 0))));
    this.bat.addSystem(p);
    return p;
  }
  burst(e: Ev, p: THREE.Vector3) {
    const put = (s: ParticleSystem, up = 0) => {
      s.emitter.position.copy(p);
      s.emitter.position.y += up;
      s.emitter.rotation.x = -Math.PI / 2;
      s.emitter.userData.fx = true;
      QuarksUtil.setAutoDestroy(s.emitter, true);
      this.bat.add(s.emitter);
    };
    const half = (r: number) => new HemisphereEmitter({ radius: r, thickness: 1, arc: Math.PI * 2 }), k = 0.6 + e.r * 0.5;
    if (e.type === 'smash') {
      const wood = e.kind === 'fence' || e.kind === 'cabin' || e.kind === 'stump', t = wood ? '#8a5a3c' : e.kind === 'rock' ? '#6d7388' : '#ffffff';
      put(this.system({ life: [0.5, 1.1], speed: [5, 14], size: [0.12, 0.4], count: 26, down: 22, tint: t, shape: half(0.6) }));
      put(this.system({ life: [0.4, 1.1], speed: [2, 8], size: [0.7 * k, 2 * k], count: 22, down: 3, shape: half(0.9) }));
      this.stick(wood ? '#7a5138' : e.kind === 'snowman' ? '#d8343a' : '#5c6277');
    }
    if (e.type === 'bite') {
      put(this.system({ life: [0.5, 1.3], speed: [4, 13], size: [0.3, 1.1], count: 46, down: 17, shape: half(0.7) }));
    }
    if (e.type === 'deep') put(this.system({ life: [0.5, 1], speed: [2, 6], size: [0.2, 0.7], count: 24, down: 6, tint: '#ffe3b0', shape: half(1) }));
    if (e.type === 'fail') put(this.system({ life: [0.8, 1.8], speed: [2, 9], size: [0.3, 1.4], count: 70, down: 6, shape: half(0.4) }));
    if (e.type === 'bell') {
      this.bellHit = 1;
      put(this.system({ life: [0.9, 2.2], speed: [5, 17], size: [0.4, 1.7], count: 90, down: 9, shape: half(2.4) }), 0.5);
    }
  }
  private stick(c: string) {
    const i = this.nStick++ % 40, r = rng(i * 91 + 5), v = new THREE.Vector3(r() - .5, r() - .5, r() - .5).normalize(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.clone().add(new THREE.Vector3(r() - .5, r() - .5, r() - .5).multiplyScalar(1.5)).normalize());
    const k = 0.5 + r() * 0.5;
    this.sticks.setMatrixAt(i, new THREE.Matrix4().compose(v.multiplyScalar(0.98), q, new THREE.Vector3(k, k, k)));
    this.sticks.setColorAt(i, new THREE.Color(c));
    this.sticks.count = Math.min(40, this.nStick);
    this.sticks.instanceMatrix.needsUpdate = true;
    if (this.sticks.instanceColor) this.sticks.instanceColor.needsUpdate = true;
  }
  frame(sim: Sim, dt: number, ball: THREE.Mesh, t: number, flash: boolean, started: boolean, _end: number) {
    this.time.value = t;
    this.flashV.value = flash ? 1 : 0;
    this.ballM.emissiveIntensity = flash ? 0.8 : 0.2;
    this.sky.position.copy(this.cam.position);
    const b = ball.position;
    const c = new THREE.Vector3(b.x, b.y, b.z - 16), step = 92 / this.sun.shadow.mapSize.x;
    c.x = Math.round(c.x / step) * step;
    c.z = Math.round(c.z / step) * step;
    this.sun.target.position.copy(c);
    this.sun.position.copy(c).addScaledVector(SUN, 90);
    if (sim.s - this.last > 0.55 && sim.over !== 'fail') {
      this.last = sim.s;
      const i = this.rows++ % TRAIL, w = Math.max(0.2, sim.r * 0.62);
      if (i === 0 && this.rows > 1) {
        this.rows = 40;
        const a = this.tp.array as Float32Array;
        a.copyWithin(0, (TRAIL - 40) * 15, TRAIL * 15);
      } const j = (this.rows - 1) % TRAIL;
      for (let k = 0; k < 5; k++) {
        const x = sim.x + [-1.25, -0.8, 0, 0.8, 1.25][k] * w;
        this.tp.setXYZ(j * 5 + k, x + bend(sim.s), ground(x, sim.s) + [0.03, 0.075, 0.07, 0.075, 0.03][k], -sim.s);
      } this.tp.needsUpdate = true;
      this.tg!.setDrawRange(0, Math.max(0, j) * 24);
    }
    this.dust.emitter.position.set(b.x, b.y - sim.r * 0.45, b.z + sim.r * 0.4);
    this.dust.emitter.scale.setScalar(0.6 + sim.r);
    (this.dust.emissionOverTime as ConstantValue).value = started && !sim.over ? 10 + sim.v * 2.4 : 0;
    if (this.bellG) {
      this.bellHit = Math.max(0, this.bellHit - dt * 0.22);
      this.bellG.rotation.x = Math.sin(t * 5.2) * this.bellHit * 0.75;
    }
    this.bat.update(sim.hold > 0 ? dt * 0.2 : dt);
  }
  render(dt: number) {
    this.ren.info.reset();
    this.comp.render(dt);
    this.stats.calls = this.ren.info.render.calls;
    this.stats.triangles = this.ren.info.render.triangles;
  }
}
