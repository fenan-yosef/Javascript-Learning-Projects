// A phone modelled from primitives (no GLB download) whose screen cycles through
// real app screenshots. Loaded on demand by Hero.astro on capable devices only.
import {
  ACESFilmicToneMapping,
  Color,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  PerspectiveCamera,
  PMREMGenerator,
  Scene,
  Shape,
  ShapeGeometry,
  SRGBColorSpace,
  Texture,
  TextureLoader,
  WebGLRenderer,
  type BufferGeometry,
} from 'three';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

type Tex = { app: string; src: string; island: boolean };

// Dimensions in "phone widths" so they match the CSS frame (280px wide, 9px bezel, 688:1430 screen).
const W = 1;
const D = 0.085;
const BEZEL = 9 / 280;
const R = 38.4 / 280; // 2.4rem
const SW = W - BEZEL * 2;
const SH = (SW * 1430) / 688;
const H = SH + BEZEL * 2;
const SR = R - BEZEL; // concentric with the body, so the bezel is even all round

function roundedShape(w: number, h: number, r: number): Shape {
  const s = new Shape();
  const x = -w / 2;
  const y = -h / 2;
  // True circular arcs, like CSS border-radius.
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x + w, y + h - r);
  s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
  s.lineTo(x + r, y + h);
  s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(x, y + r);
  s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
}

// A slab whose face corners can be rounder than it is thick. (RoundedBoxGeometry
// caps the radius at half the depth, which left the body squarer than the screen.)
function slab(w: number, h: number, d: number, r: number, bevel: number): BufferGeometry {
  const g = new ExtrudeGeometry(roundedShape(w - bevel * 2, h - bevel * 2, r - bevel), {
    depth: d - bevel * 2,
    bevelEnabled: true,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 5,
    curveSegments: 24,
  });
  g.translate(0, 0, bevel - d / 2);
  return toCreasedNormals(g, 0.6);
}

function roundedRect(w: number, h: number, r: number): BufferGeometry {
  const x = -w / 2;
  const y = -h / 2;
  const g = new ShapeGeometry(roundedShape(w, h, r), 24);
  // Map UVs to the rectangle bounds so a texture spans the whole screen.
  const pos = g.attributes.position;
  const uv = g.attributes.uv;
  for (let i = 0; i < pos.count; i++) uv.setXY(i, (pos.getX(i) - x) / w, (pos.getY(i) - y) / h);
  uv.needsUpdate = true;
  return g;
}

// object-fit: cover, aligned to the top (same as the static CSS image).
function cover(t: Texture) {
  const img = t.image as HTMLImageElement;
  const imgA = img.width / img.height;
  const scrA = SW / SH;
  t.colorSpace = SRGBColorSpace;
  if (imgA > scrA) {
    t.repeat.set(scrA / imgA, 1);
    t.offset.set((1 - t.repeat.x) / 2, 0);
  } else {
    t.repeat.set(1, imgA / scrA);
    t.offset.set(0, 1 - t.repeat.y);
  }
}

export async function mountPhone(canvas: HTMLCanvasElement) {
  const list: Tex[] = JSON.parse(canvas.dataset.textures ?? '[]');
  if (!list.length) return;
  const stage = canvas.parentElement as HTMLElement;
  const staticFrame = stage.firstElementChild as HTMLElement;
  const appLabel = document.querySelector('[data-phone-app]');

  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.outputColorSpace = SRGBColorSpace;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();

  const camera = new PerspectiveCamera(28, 1, 0.1, 50);

  // Body
  const phone = new Group();
  const body = new Mesh(
    slab(W, H, D, R, 0.02),
    new MeshPhysicalMaterial({ color: new Color('#16130f'), roughness: 0.32, metalness: 0.6, clearcoat: 1, clearcoatRoughness: 0.25 }),
  );
  phone.add(body);

  // Screen: two stacked planes for crossfades.
  const loader = new TextureLoader();
  const load = (src: string) =>
    new Promise<Texture>((res, rej) => loader.load(src, (t) => (cover(t), res(t)), undefined, rej));
  const textures: (Texture | undefined)[] = [];
  textures[0] = await load(list[0].src);

  const screenGeo = roundedRect(SW, SH, SR);
  const front = new Mesh(screenGeo, new MeshBasicMaterial({ map: textures[0], transparent: true, toneMapped: false }));
  const back = new Mesh(screenGeo, new MeshBasicMaterial({ map: textures[0], transparent: true, toneMapped: false, opacity: 0 }));
  front.position.z = D / 2 + 0.001;
  back.position.z = D / 2 + 0.0015;
  phone.add(front, back);

  // Dynamic island
  // (sized to cover the one inside OneSong's screenshots), or a camera dot.
  const camMat = new MeshBasicMaterial({ color: '#0b0a08' });
  const island = new Mesh(roundedRect(0.31, 0.097, 0.0485), camMat);
  island.position.set(0, H / 2 - BEZEL - 0.08, D / 2 + 0.002);
  const dot = new Mesh(roundedRect(0.036, 0.036, 0.018), camMat);
  dot.position.set(0, H / 2 - BEZEL - 0.036, D / 2 + 0.002);
  const setCamera = (i: number) => {
    island.visible = list[i].island;
    dot.visible = !list[i].island;
  };
  setCamera(0);
  phone.add(island, dot);

  // Camera bump on the back
  const bumpMat = new MeshPhysicalMaterial({ color: '#221e19', roughness: 0.25, metalness: 0.7, clearcoat: 1 });
  const bump = new Mesh(slab(0.42, 0.42, 0.04, 0.1, 0.012), bumpMat);
  bump.position.set(-W / 2 + 0.3, H / 2 - 0.3, -D / 2 - 0.015);
  phone.add(bump);
  for (const [x, y] of [[-0.09, 0.09], [0.09, 0.09], [-0.09, -0.09]]) {
    const lens = new Mesh(slab(0.13, 0.13, 0.03, 0.0649, 0.008), new MeshPhysicalMaterial({ color: '#050505', roughness: 0.05, metalness: 0.2, clearcoat: 1 }));
    lens.position.set(bump.position.x + x, bump.position.y + y, -D / 2 - 0.04);
    phone.add(lens);
  }
  scene.add(phone);

  // Size the camera so the 3D phone sits exactly over the CSS phone.
  const resize = () => {
    const cw = canvas.clientWidth;
    const ch = canvas.clientHeight;
    renderer.setSize(cw, ch, false);
    camera.aspect = cw / ch;
    const visibleH = H * (ch / staticFrame.clientHeight);
    camera.position.z = visibleH / (2 * Math.tan((camera.fov * Math.PI) / 360));
    camera.updateProjectionMatrix();
  };
  resize();
  new ResizeObserver(resize).observe(stage);

  // Interaction: tilt toward the cursor, drag to spin, settle back.
  let targetX = 0;
  let targetY = 0;
  let dragging = false;
  let dragStart = 0;
  let spin = 0;
  let spinVel = 0;
  addEventListener('pointermove', (e) => {
    const r = stage.getBoundingClientRect();
    targetY = ((e.clientX - (r.left + r.width / 2)) / innerWidth) * 0.7;
    targetX = ((e.clientY - (r.top + r.height / 2)) / innerHeight) * 0.4;
    if (dragging) {
      spinVel = (e.clientX - dragStart) * 0.012;
      dragStart = e.clientX;
      spin += spinVel;
    }
  }, { passive: true });
  // The canvas is wider than the phone and ignores pointers, so it never blocks
  // the hero text; dragging starts on the phone itself.
  stage.style.cursor = 'grab';
  stage.style.touchAction = 'pan-y';
  stage.addEventListener('pointerdown', (e) => {
    dragging = true;
    dragStart = e.clientX;
    stage.setPointerCapture(e.pointerId);
    stage.style.cursor = 'grabbing';
  });
  const release = () => {
    dragging = false;
    stage.style.cursor = 'grab';
  };
  stage.addEventListener('pointerup', release);
  stage.addEventListener('pointercancel', release);

  // Screen cycling
  let current = 0;
  let fade = 1;
  const next = async () => {
    const i = (current + 1) % list.length;
    textures[i] ??= await load(list[i].src).catch(() => undefined);
    const t = textures[i];
    if (!t) return;
    (back.material as MeshBasicMaterial).map = t;
    (back.material as MeshBasicMaterial).needsUpdate = true;
    fade = 0;
    current = i;
    setCamera(i);
    if (appLabel) appLabel.textContent = list[i].app;
  };
  const timer = setInterval(next, 3200);

  // Render loop, paused when off-screen or the tab is hidden.
  let visible = true;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(stage);
  const t0 = performance.now();
  let first = true;
  const tick = () => {
    requestAnimationFrame(tick);
    if (!visible || document.hidden) return;
    const t = (performance.now() - t0) / 1000;

    if (!dragging) {
      spinVel *= 0.92;
      spin += spinVel;
      // Settle to the nearest front-facing turn.
      const home = Math.round(spin / (Math.PI * 2)) * Math.PI * 2;
      spin += (home - spin) * 0.06;
    }
    phone.rotation.y += (targetY + spin - phone.rotation.y) * 0.08;
    phone.rotation.x += (targetX - phone.rotation.x) * 0.08;
    phone.position.y = Math.sin(t * 1.1) * 0.025;

    if (fade < 1) {
      fade = Math.min(1, fade + 0.04);
      (back.material as MeshBasicMaterial).opacity = fade;
      if (fade === 1) {
        (front.material as MeshBasicMaterial).map = (back.material as MeshBasicMaterial).map;
        (front.material as MeshBasicMaterial).needsUpdate = true;
        (back.material as MeshBasicMaterial).opacity = 0;
      }
    }

    renderer.render(scene, camera);
    if (first) {
      first = false;
      canvas.style.opacity = '1';
      staticFrame.style.opacity = '0';
    }
  };
  tick();

  addEventListener('pagehide', () => clearInterval(timer), { once: true });
}
