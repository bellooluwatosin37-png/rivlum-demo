import * as THREE from 'three';
import { GLTFLoader } from './v/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from './v/meshopt_decoder.module.js';
import { OrbitControls } from './v/addons/controls/OrbitControls.js';
import { RoomEnvironment } from './v/addons/environments/RoomEnvironment.js';

const $ = (s, r = document) => r.querySelector(s);
const stage = $('#stage');

// ---------- palette (client's colour names; hex sampled from their screenshot, to be replaced by official codes)
const PALETTE = [
  ['Core', [['Black', '#141414'], ['White', '#f4f4f2'], ['Silver', '#c0c0c0'], ['Charcoal', '#424348'], ['Gold', '#c49b32'], ['Cream', '#f1e3c8']]],
  ['Red and warm', [['Red', '#d51721'], ['Burgundy', '#661524'], ['Orange', '#f57418'], ['Yellow', '#f4d903'], ['Hot pink', '#ed1987'], ['Light pink', '#f4aac5']]],
  ['Blue and purple', [['Navy', '#13254b'], ['Royal blue', '#203cc4'], ['Sky blue', '#50b9e8'], ['Turquoise', '#20c9cc'], ['Purple', '#6124a5'], ['Lilac', '#b49ad9']]],
  ['Green and earth', [['Forest green', '#154a2c'], ['Green', '#269d39'], ['Lime', '#90d928'], ['Olive', '#737a44'], ['Khaki', '#a39169'], ['Brown', '#59371e']]],
  ['Other', [['Cyan', '#179fc9']]],
];
const NAMEOF = {}; PALETTE.forEach(([, l]) => l.forEach(([n, h]) => NAMEOF[h] = n));

const PARTS = [
  { id: 'body', label: 'Main body', keys: ['body_front', 'body_back'], color: '#141414' },
  { id: 'side', label: 'Side panels', keys: ['side'], color: '#179fc9' },
  { id: 'wb', label: 'Waistband', keys: ['wb'], color: '#179fc9' },
  { id: 'wbc', label: 'Waistband centre', keys: ['wbc'], color: '#141414' },
  { id: 'trim', label: 'Trim', keys: ['trim'], color: '#141414' },
  { id: 'bow', label: 'Bows', keys: ['bow'], color: '#141414' },
  { id: 'rib', label: 'Ribbon colour', keys: ['ribbon'], color: '#ffffff', plainOnly: true },
  { id: 'name', label: 'Text colour', keys: [], color: '#1ba6d4', hidden: true },
  { id: 'under', label: 'Text outline', keys: [], color: '#141414', hidden: true },
];
const P = id => PARTS.find(p => p.id === id);
const state = { sel: 'body' };
const keyToPart = {}; PARTS.forEach(p => p.keys.forEach(k => keyToPart[k] = p));

// ---------- renderer / scene
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.toneMappingExposure = 1.0;
stage.prepend(renderer.domElement);

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.5;

const camera = new THREE.PerspectiveCamera(27, 1, 0.05, 20);
const target = new THREE.Vector3(0, 0.168, 0);
camera.position.set(0.35, 0.33, 1.3);
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.copy(target);
controls.enableDamping = true; controls.dampingFactor = 0.08;
controls.minDistance = 0.55; controls.maxDistance = 2.2;
controls.enablePan = false;
const mqPhone = matchMedia('(max-width: 860px)'); const setTouch = () => { renderer.domElement.style.touchAction = mqPhone.matches ? 'pan-y' : 'none'; }; setTouch(); mqPhone.addEventListener('change', setTouch);
controls.minPolarAngle = 0.35; controls.maxPolarAngle = 1.75;
controls.update();

// lights: warm key, cool rim, soft fill (product-shot rig)
const key = new THREE.DirectionalLight(0xfff1e0, 1.8); key.position.set(-0.8, 1.2, 1.3); scene.add(key);
const fill = new THREE.DirectionalLight(0xbcd2ff, 0.7); fill.position.set(1.3, 0.3, 0.9); scene.add(fill);
const rimL = new THREE.DirectionalLight(0xbfe6ff, 1.2); rimL.position.set(-1.2, 0.7, -1.1); scene.add(rimL);
const rimR = new THREE.DirectionalLight(0xffffff, 1.0); rimR.position.set(1.2, 0.8, -1.0); scene.add(rimR);

// soft ground shadow blob
{
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d'); const gr = g.createRadialGradient(128, 128, 4, 128, 128, 128);
  gr.addColorStop(0, 'rgba(0,0,0,.65)'); gr.addColorStop(0.55, 'rgba(0,0,0,.25)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.7), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.y = -0.012; scene.add(m);
}

// ---------- fabric maps (uneven satin: sheen/roughness vary across the cloth)
function noiseCanvas(size, oct, seed, lo = 0, hi = 1) {
  const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d');
  const img = g.createImageData(size, size);
  let s = seed; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const grids = oct.map(([n]) => Array.from({ length: n * n }, rnd));
  const sm = t => t * t * (3 - 2 * t);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    let v = 0, wsum = 0;
    oct.forEach(([n, w], k) => {
      const fx = x / size * n, fy = y / size * n, x0 = Math.floor(fx), y0 = Math.floor(fy), tx = sm(fx - x0), ty = sm(fy - y0);
      const G = grids[k], a = G[(y0 % n) * n + (x0 % n)], b = G[(y0 % n) * n + ((x0 + 1) % n)], c2 = G[((y0 + 1) % n) * n + (x0 % n)], d = G[((y0 + 1) % n) * n + ((x0 + 1) % n)];
      v += w * ((a * (1 - tx) + b * tx) * (1 - ty) + (c2 * (1 - tx) + d * tx) * ty); wsum += w;
    });
    v /= wsum; const i = (y * size + x) * 4; const q = Math.max(0, Math.min(255, (lo + (hi - lo) * v) * 255));
    img.data[i] = img.data[i + 1] = img.data[i + 2] = q; img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0); return c;
}
function fabricTex(seed, repeat, oct, lo, hi) {
  const t = new THREE.CanvasTexture(noiseCanvas(256, oct, seed, lo, hi));
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); t.flipY = false; return t;
}
const roughTex = fabricTex(7, [1, 1], [[3, 0.55], [7, 0.3], [17, 0.15]], 0.78, 1.0);
const bumpTex = fabricTex(11, [1, 1], [[5, 0.4], [13, 0.35], [29, 0.25]]);
const weaveTex = (() => { // fine cross-hatch so the satin glints like thread
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const v = 128 + 60 * Math.sin(x * Math.PI / 2) * 0.6 + 40 * Math.sin(y * Math.PI / 4); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(x, y, 1, 1); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(90, 90); t.flipY = false; return t;
})();

const lighten = (hex, k) => new THREE.Color(hex).lerp(new THREE.Color('#ffffff'), k);
function satin(hex, { rough = 0.68, sheen = 0.6, coat = 0.0, gloss = 0.5 } = {}) {
  const m = new THREE.MeshPhysicalMaterial({
    color: hex, roughness: rough, roughnessMap: roughTex, metalness: 0,
    sheen: sheen * 0.6, specularIntensity: 0.55, sheenRoughness: 0.7, sheenColor: lighten(hex, 0.12),
    clearcoat: coat, clearcoatRoughness: 0.35, bumpMap: bumpTex, bumpScale: 1.3,
    envMapIntensity: gloss,
  });
  return m;
}

// ---------- textures for logo + tape
const tl = new THREE.TextureLoader();
const T = (u, srgb = false) => new Promise(r => tl.load(u, t => { t.flipY = false; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 8; r(t); }));
const tex = {};
await Promise.all([T('tex/tape.png', true).then(t => tex.tape = t), T('tex/tape_w.png', true).then(t => tex.tapeW = t), T('tex/tape_hem.png', true).then(t => tex.tapeHem = t), T('tex/tape_hem_w.png', true).then(t => tex.tapeHemW = t), T('tex/mono.png', true).then(t => tex.mono = t), T('tex/patch.png', true).then(t => tex.patch = t), T('tex/patch_mask.png').then(t => tex.patchMask = t), T('tex/patch_h.png').then(t => tex.patchH = t), T('tex/badge.png', true).then(t => tex.badge = t), T('tex/badge_mask.png').then(t => tex.badgeMask = t), T('tex/badge_h.png').then(t => tex.badgeH = t), T('tex/team_mask.png').then(t => tex.teamMask = t), T('tex/team_h.png').then(t => tex.teamH = t)]);
tex.tape.wrapS = tex.tape.wrapT = THREE.RepeatWrapping; tex.tapeHem.wrapS = tex.tapeHem.wrapT = THREE.RepeatWrapping; tex.tapeHemW.wrapS = tex.tapeHemW.wrapT = THREE.RepeatWrapping; tex.tapeW.wrapS = tex.tapeW.wrapT = THREE.RepeatWrapping;

// ---------- lettering zones: centre front, left leg, right leg, back waistband
const FONTS = { block: '700 {s}px "Chakra Petch"', tall: '400 {s}px "Anton"', script: '400 {s}px "Pacifico"', brush: '400 {s}px "Permanent Marker"' };
await Promise.all(Object.values(FONTS).map(f => document.fonts.load(f.replace('{s}', '120'))));
// W,H = canvas (= the whole printable decal); bw,bh = the box the content is fitted into; dw = decal width in metres
const ZONES = {
  name: { W: 1740, H: 1140, bw: 1420, bh: 820, dw: 0.29, ids: ['l1', 'l2'], align: 'stagger', dalign: 'stagger', mode: 'text', size: 'large', img: null, flag: 'it' },
  legL: { W: 980, H: 1120, bw: 644, bh: 434, dw: 0.14, oy0: 280, ids: ['tl'], align: 'center', dalign: 'center', mode: 'none', size: 'small', img: null, flag: 'it' },
  legR: { W: 980, H: 1120, bw: 644, bh: 434, dw: 0.14, oy0: 280, ids: ['tr'], align: 'center', dalign: 'center', mode: 'none', size: 'small', img: null, flag: 'it' },
  blegL: { W: 980, H: 1120, bw: 644, bh: 434, dw: 0.14, oy0: 280, ids: ['tbl'], align: 'center', dalign: 'center', mode: 'none', size: 'small', img: null, flag: 'it' },
  blegR: { W: 980, H: 1120, bw: 644, bh: 434, dw: 0.14, oy0: 280, ids: ['tbr'], align: 'center', dalign: 'center', mode: 'none', size: 'small', img: null, flag: 'it' },
  backwb: { W: 1540, H: 504, bw: 1050, bh: 238, dw: 0.22, ids: ['tb'], align: 'center', dalign: 'center', mode: 'text', size: 'large', img: null },
  backbig: { W: 1740, H: 1140, bw: 1420, bh: 820, dw: 0.29, ids: ['b1', 'b2'], align: 'center', dalign: 'center', mode: 'none', size: 'large', img: null },
};
const style = { font: 'block', outline: false };
for (const z of Object.values(ZONES)) {
  z.ox = 0; z.oy = z.oy0 || 0; z.sc = 1;
  z.c = document.createElement('canvas'); z.c.width = z.W; z.c.height = z.H;
  z.b = document.createElement('canvas'); z.b.width = z.W; z.b.height = z.H;
  z.tex = new THREE.CanvasTexture(z.c); z.tex.flipY = false; z.tex.anisotropy = 8; z.tex.colorSpace = THREE.SRGBColorSpace;
  z.btex = new THREE.CanvasTexture(z.b); z.btex.flipY = false;
}
const FLAGS = {
  it: ['Italy', 'v', [['#009246'], ['#ffffff'], ['#ce2b37']]], fr: ['France', 'v', [['#0055a4'], ['#ffffff'], ['#ef4135']]],
  ie: ['Ireland', 'v', [['#169b62'], ['#ffffff'], ['#ff883e']]], ng: ['Nigeria', 'v', [['#008751'], ['#ffffff'], ['#008751']]],
  be: ['Belgium', 'v', [['#111111'], ['#fdda24'], ['#ef3340']]], ro: ['Romania', 'v', [['#002b7f'], ['#fcd116'], ['#ce1126']]],
  de: ['Germany', 'h', [['#000000'], ['#dd0000'], ['#ffce00']]], nl: ['Netherlands', 'h', [['#ae1c28'], ['#ffffff'], ['#21468b']]],
  pl: ['Poland', 'h', [['#ffffff'], ['#dc143c']]], ua: ['Ukraine', 'h', [['#0057b7'], ['#ffd700']]],
  ru: ['Russia', 'h', [['#ffffff'], ['#0039a6'], ['#d52b1e']]], at: ['Austria', 'h', [['#ed2939'], ['#ffffff'], ['#ed2939']]],
  es: ['Spain', 'h', [['#aa151b', 1], ['#f1bf00', 2], ['#aa151b', 1]]],
  th: ['Thailand', 'h', [['#a51931', 1], ['#f4f5f8', 1], ['#2d2a4a', 2], ['#f4f5f8', 1], ['#a51931', 1]]],
  se: ['Sweden', 'se'], jm: ['Jamaica', 'jm'], jp: ['Japan', 'jp'], gb: ['United Kingdom', 'gb'], us: ['United States', 'us'],
};
function flagCanvas(code) {
  const w = 600, h = 400, c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); const f = FLAGS[code];
  if (f[1] === 'v' || f[1] === 'h') {
    const tot = f[2].reduce((s, x) => s + (x[1] || 1), 0); let p = 0;
    f[2].forEach(([col, wt]) => { const sz = ((wt || 1) / tot) * (f[1] === 'v' ? w : h); g.fillStyle = col; if (f[1] === 'v') g.fillRect(p, 0, sz + 1, h); else g.fillRect(0, p, w, sz + 1); p += sz; });
  } else if (f[1] === 'se') { g.fillStyle = '#006aa7'; g.fillRect(0, 0, w, h); g.fillStyle = '#fecc00'; g.fillRect(190, 0, 90, h); g.fillRect(0, 155, w, 90); }
  else if (f[1] === 'jm') { g.fillStyle = '#009b3a'; g.fillRect(0, 0, w, h); g.fillStyle = '#000'; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, 0); g.lineTo(w / 2, h / 2); g.lineTo(w, h); g.lineTo(0, h); g.lineTo(w / 2, h / 2); g.fill(); g.fillStyle = '#009b3a'; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, h); g.lineTo(w / 2, h / 2); g.moveTo(w, 0); g.lineTo(w, h); g.lineTo(w / 2, h / 2); g.fill(); g.strokeStyle = '#fed100'; g.lineWidth = 64; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, h); g.moveTo(w, 0); g.lineTo(0, h); g.stroke(); }
  else if (f[1] === 'jp') { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#bc002d'; g.beginPath(); g.arc(w / 2, h / 2, 120, 0, 7); g.fill(); }
  else if (f[1] === 'gb') { g.fillStyle = '#012169'; g.fillRect(0, 0, w, h); g.strokeStyle = '#fff'; g.lineWidth = 80; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, h); g.moveTo(w, 0); g.lineTo(0, h); g.stroke(); g.strokeStyle = '#c8102e'; g.lineWidth = 26; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, h); g.moveTo(w, 0); g.lineTo(0, h); g.stroke(); g.fillStyle = '#fff'; g.fillRect(230, 0, 140, h); g.fillRect(0, 130, w, 140); g.fillStyle = '#c8102e'; g.fillRect(262, 0, 76, h); g.fillRect(0, 162, w, 76); }
  else if (f[1] === 'us') { for (let i = 0; i < 13; i++) { g.fillStyle = i % 2 ? '#fff' : '#b22234'; g.fillRect(0, i * h / 13, w, h / 13 + 1); } g.fillStyle = '#3c3b6e'; g.fillRect(0, 0, 250, h * 7 / 13); g.fillStyle = '#fff'; for (let r = 0; r < 5; r++) for (let q = 0; q < 6; q++) { g.beginPath(); g.arc(22 + q * 40 + (r % 2) * 0, 22 + r * 40, 6, 0, 7); g.fill(); } }
  g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6);
  return c;
}
function prepImage(img) {
  const c = document.createElement('canvas'); const s = Math.min(1, 900 / Math.max(img.width, img.height)); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
  const g = c.getContext('2d'); g.drawImage(img, 0, 0, c.width, c.height);
  try {
    const id = g.getImageData(0, 0, c.width, c.height), d = id.data, W = c.width, H = c.height;
    const px = (x, y) => { const i = (y * W + x) * 4; return [d[i], d[i + 1], d[i + 2], d[i + 3]]; };
    const cs = [px(0, 0), px(W - 1, 0), px(0, H - 1), px(W - 1, H - 1)];
    if (cs.every(p => p[3] > 250) && cs.every(p => Math.abs(p[0] - cs[0][0]) + Math.abs(p[1] - cs[0][1]) + Math.abs(p[2] - cs[0][2]) < 40)) {
      const [br, bg, bb] = cs[0];
      for (let i = 0; i < d.length; i += 4) { const dist = Math.abs(d[i] - br) + Math.abs(d[i + 1] - bg) + Math.abs(d[i + 2] - bb); if (dist < 90) d[i + 3] = 0; else if (dist < 150) d[i + 3] = Math.round((dist - 90) / 60 * 255); }
      g.putImageData(id, 0, 0);
    }
  } catch (e) { /* cross-origin not possible for uploads; ignore */ }
  return c;
}
function renderContent(z, k, g, b, W, H) {
  const drawPic = src => {
    const f = z.size === 'small' ? 0.66 : 0.98, sc = Math.min(W * f / src.width, H * f / src.height), dw = src.width * sc, dh = src.height * sc, x = (W - dw) / 2, y = (H - dh) / 2;
    g.drawImage(src, x, y, dw, dh);
    const t = document.createElement('canvas'); t.width = W; t.height = H; const tg = t.getContext('2d'); tg.filter = 'blur(5px)'; tg.drawImage(src, x, y, dw, dh); tg.filter = 'none';
    tg.globalCompositeOperation = 'source-in'; tg.fillStyle = '#fff'; tg.fillRect(0, 0, W, H); b.drawImage(t, 0, 0);
  };
  if (z.mode === 'logo' && z.img) return drawPic(z.img);
  if (z.mode === 'flag') return drawPic(flagCanvas(z.flag));
  if (z.mode === 'none') return;
  if (z.mode === 'mtm') {
    const LP = new Path2D(document.querySelector('.bar svg path').getAttribute('d')), vx = 47.8, vy = 38.5, vw = 357.3, vh = 262.6;
    const sc = Math.min(W * 0.92 / vw, H * 0.92 / vh), ox = (W - vw * sc) / 2 - vx * sc, oy = (H - vh * sc) / 2 - vy * sc;
    const fill = P('name').color, ol = P('under').color;
    for (const [ctx, f, o, blur] of [[g, fill, ol, 0], [b, '#fff', '#fff', 5]]) {
      ctx.save(); ctx.translate(ox, oy); ctx.scale(sc, sc); ctx.lineJoin = 'round'; if (blur) ctx.filter = 'blur(' + blur + 'px)';
      if (style.outline) { ctx.lineWidth = 16; ctx.strokeStyle = o; ctx.stroke(LP); }
      ctx.fillStyle = f; ctx.fill(LP); ctx.restore(); ctx.filter = 'none';
    }
    return;
  }
  const script = style.font === 'script';
  const lines = z.ids.map(i => { const v = $('#' + i).value.trim(); return script ? v : v.toUpperCase(); }).filter(Boolean);
  if (!lines.length) return;
  const font = s => FONTS[style.font].replace('{s}', s);
  const lh = style.font === 'script' ? 1.12 : 0.92;
  let size = Math.round((k === 'name' ? 420 : (k === 'backwb' ? 220 : 300)) * H / z.bh);
  const widest = s => { g.font = font(s); return Math.max(...lines.map(l => g.measureText(l).width)); };
  while (size > 40 && (widest(size) > W * 0.95 || lines.length * size * lh > H * 0.92)) size -= 6;
  const total = lines.length * size * lh, y0 = (H - total) / 2 + size * 0.82;
  const bw = widest(size), bx0 = (W - bw) / 2, bx1 = (W + bw) / 2;
  [g, b].forEach(c => { c.font = font(size); c.lineJoin = 'round'; });
  lines.forEach((l, i) => {
    const y = y0 + i * size * lh;
    const al = z.align === 'stagger' ? (lines.length === 1 ? 'center' : (i % 2 === 0 ? 'left' : 'right')) : z.align, x = al === 'center' ? W / 2 : (al === 'left' ? bx0 : bx1);
    [g, b].forEach(c => c.textAlign = al);
    if (style.outline) { g.lineWidth = size * 0.13; g.strokeStyle = P('under').color; g.strokeText(l, x, y); }
    g.fillStyle = P('name').color; g.fillText(l, x, y);
    b.filter = 'blur(4px)'; b.fillStyle = '#fff'; if (style.outline) { b.lineWidth = size * 0.13; b.strokeStyle = '#fff'; b.strokeText(l, x, y); } b.fillText(l, x, y); b.filter = 'none';
  });
}
function clampZone(z) {
  z.sc = Math.max(0.4, Math.min(z.sc, Math.min(z.W / z.bw, z.H / z.bh)));
  const lx = Math.max(0, (z.W - z.bw * z.sc) / 2 - z.W * 0.05), ly = Math.max(0, (z.H - z.bh * z.sc) / 2 - z.H * 0.02);
  z.ox = Math.max(-lx, Math.min(lx, z.ox)); z.oy = Math.max(-ly, Math.min(ly, z.oy));
}
function drawZone(k) {
  const z = ZONES[k], g = z.c.getContext('2d'), b = z.b.getContext('2d');
  clampZone(z);
  const cw = Math.round(z.bw * z.sc), ch = Math.round(z.bh * z.sc);
  const cc = document.createElement('canvas'); cc.width = cw; cc.height = ch;
  const cb = document.createElement('canvas'); cb.width = cw; cb.height = ch;
  const cg = cc.getContext('2d'), cbg = cb.getContext('2d', { willReadFrequently: true });
  renderContent(z, k, cg, cbg, cw, ch);
  const id = cbg.getImageData(0, 0, cw, ch), d = id.data;   // fine thread lines in the relief
  for (let y = 0; y < ch; y++) { const s = 0.88 + 0.12 * Math.sin(y * 0.95); for (let x = 0; x < cw; x++) { const i = (y * cw + x) * 4; d[i] = d[i + 1] = d[i + 2] = d[i] * s; } }
  cbg.putImageData(id, 0, 0);
  g.clearRect(0, 0, z.W, z.H); b.fillStyle = '#000'; b.fillRect(0, 0, z.W, z.H);
  const x = Math.round((z.W - cw) / 2 + z.ox), y = Math.round((z.H - ch) / 2 + z.oy);
  g.drawImage(cc, x, y); b.drawImage(cb, x, y);
  z.tex.needsUpdate = z.btex.needsUpdate = true;
}
const drawName = () => Object.keys(ZONES).forEach(drawZone);

// ---------- materials
const mats = {
  body_front: satin(P('body').color), body_back: satin(P('body').color),
  side: satin(P('side').color), wb: satin(P('wb').color),
  wbc: satin(P('wbc').color), trim: satin(P('trim').color),
  ribbon: satin(P('rib').color), lining: satin('#1c1c1f'), bow: satin(P('bow').color),
  tape: new THREE.MeshStandardMaterial({ map: tex.tape, roughness: 0.55, metalness: 0 }),
  patch: new THREE.MeshStandardMaterial({ map: tex.patch, alphaMap: tex.patchMask, transparent: true, bumpMap: tex.patchH, bumpScale: 2.0, roughness: 0.72, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
  name: new THREE.MeshStandardMaterial({ color: 0xffffff, map: ZONES.name.tex, transparent: true, alphaTest: 0.02, bumpMap: ZONES.name.btex, bumpScale: 1.0, roughness: 0.62, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }),
  badge: new THREE.MeshStandardMaterial({ map: tex.badge, alphaMap: tex.badgeMask, transparent: true, bumpMap: tex.badgeH, bumpScale: 1.6, roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
  team: new THREE.MeshStandardMaterial({ color: 0x141414, alphaMap: tex.teamMask, transparent: true, bumpMap: tex.teamH, bumpScale: 1.6, roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
};
for (const k of ['legL', 'legR', 'blegL', 'blegR', 'backwb', 'backbig']) { mats[k] = mats.name.clone(); mats[k].map = ZONES[k].tex; mats[k].bumpMap = ZONES[k].btex; }
mats.hemtape = mats.tape.clone(); mats.hemtape.map = tex.tapeHem;
mats.hemtapeW = mats.tape.clone(); mats.hemtapeW.map = tex.tapeHemW;
mats.sidetape = mats.tape.clone(); mats.sidetapeW = mats.tape.clone(); mats.sidetapeW.map = tex.tapeW;
mats.lining.side = THREE.DoubleSide;
for (const [k, mm] of Object.entries(mats)) mm.name = k;

// ---------- load model
const root = new THREE.Group(); scene.add(root);
const pickables = [];
const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
const gltf = await loader.loadAsync('shorts.glb?v=39', ev => { if (ev.total) { const p = Math.min(99, Math.round(ev.loaded / ev.total * 100)); $('#lt').textContent = 'Loading 3D shorts… ' + p + '%'; $('#lb').style.width = p + '%'; } });
const hemTapes = [], sideTapes = [], bowMeshes = [], badgeMeshes = [], teamMeshes = [];
gltf.scene.traverse(o => {
  if (!o.isMesh) return;
  const nm = (o.material.name || '').replace(/\.\d+$/, '');
  let m = mats[nm] || mats.trim;
  if (['legL', 'legR', 'blegL', 'blegR', 'backwb', 'backbig'].includes(o.name)) m = mats[{ legL: 'legR', legR: 'legL' }[o.name] || o.name];
  else if (/^hemtape/.test(o.name)) { m = mats.hemtape; hemTapes.push(o); }
  else if (/^sidetape/.test(o.name)) { m = mats.sidetape; sideTapes.push(o); }
  if (/^(loop|tail|Sphere)/.test(o.name)) bowMeshes.push(o);
  if (/^team/.test(o.name)) { m = mats.team; teamMeshes.push(o); o.renderOrder = 4; }
  if (/^badge/.test(o.name)) { m = mats.badge; badgeMeshes.push(o); o.renderOrder = 4; }
  o.material = m; o.userData.mat = m.name; o.frustumCulled = false;
  if (/^(patch|name|legL|legR|blegL|blegR|backwb|backbig)$/.test(o.name)) o.renderOrder = 5;
  pickables.push(o);
});
root.add(gltf.scene);
// centre the garment on the turntable
{ const bb = new THREE.Box3().setFromObject(gltf.scene); const c = bb.getCenter(new THREE.Vector3()); gltf.scene.position.x -= c.x; gltf.scene.position.z -= c.z; }
drawName();
$('#load').style.opacity = 0; setTimeout(() => $('#load').remove(), 700);

// ---------- UI
function setColour(partId, hex) {
  const p = PARTS.find(x => x.id === partId); p.color = hex; pulse();
  p.keys.forEach(k => { const m = mats[k]; m.color.set(hex); if (m.sheenColor) m.sheenColor.copy(lighten(hex, 0.12)); });
  if (partId === 'side' && typeof applySide === 'function' && sideMat === 'pattern') applySide();
  if (partId === 'name' || partId === 'under') drawName();
  renderParts(); renderSwatches();
}
function renderParts() {
  $('#parts').innerHTML = '';
  PARTS.filter(p => !p.hidden && (!p.plainOnly || ribbonMode === 'plain')).forEach(p => {
    const b = document.createElement('button'); b.className = 'part' + (p.id === state.sel ? ' on' : '');
    b.innerHTML = `<i style="background:${p.color}"></i><span><b>${p.label}</b><small>${NAMEOF[p.color] || p.color}</small></span>`;
    b.onclick = () => select(p.id); $('#parts').appendChild(b);
  });
}
function swatchBlock(host, current, onPick) {
  host.innerHTML = '';
  PALETTE.forEach(([g, list]) => {
    const t = document.createElement('div'); t.className = 'grp'; t.textContent = g; host.appendChild(t);
    const row = document.createElement('div'); row.className = 'sw';
    list.forEach(([n, h]) => { const b = document.createElement('button'); b.style.background = h; b.title = n; b.setAttribute('aria-label', n); if (h.toLowerCase() === current.toLowerCase()) b.className = 'on'; b.onclick = () => onPick(h); row.appendChild(b); });
    host.appendChild(row);
  });
}
function renderSwatches() { const p = PARTS.find(x => x.id === state.sel); $('#ptitle').textContent = p.label; swatchBlock($('#swatches'), p.color, h => setColour(p.id, h)); }
function select(id) { state.sel = id; flash(id); renderParts(); renderSwatches(); document.querySelector('[data-t=c]').click(); }
function renderNameSwatches() { swatchBlock($('#tsw'), P('name').color, h => { setColour('name', h); renderNameSwatches(); }); swatchBlock($('#usw'), style.outline ? P('under').color : '', h => { style.outline = true; setColour('under', h); renderNameSwatches(); refreshZones(); }); }
let flashT = 0;
function flash(id) { const p = PARTS.find(x => x.id === id); flashT = 1; flashKeys = p.keys; }
let flashKeys = [];
document.querySelectorAll('.tabs button').forEach(b => b.onclick = () => {
  document.querySelectorAll('.tabs button').forEach(x => x.classList.toggle('on', x === b));
  $('#p-c').classList.toggle('on', b.dataset.t === 'c'); $('#p-n').classList.toggle('on', b.dataset.t === 'n'); $('#p-o').classList.toggle('on', b.dataset.t === 'o');
  if (b.dataset.t === 'n') renderNameSwatches();
});
const typed = (k) => () => { drawZone(k); refreshZones(); pulse(0.6); };
['l1', 'l2'].forEach(i => $('#' + i).oninput = typed('name')); $('#tl').oninput = typed('legL'); $('#tr').oninput = typed('legR'); $('#tbl').oninput = typed('blegL'); $('#tbr').oninput = typed('blegR'); $('#tb').oninput = typed('backwb'); ['b1', 'b2'].forEach(i => $('#' + i).oninput = typed('backbig'));
// ---------- one fabric for the whole short, side panel print, lettering finish, shake on change
let wob = 0, booted = false;
const pulse = (a = 1) => { if (booted) wob = Math.max(wob, a); };
const patTex = tex.mono.clone(); patTex.wrapS = patTex.wrapT = THREE.RepeatWrapping; patTex.repeat.set(27, 54); patTex.anisotropy = 8; patTex.needsUpdate = true;
let sideMat = 'plain', finish = 'embroidery', fabric = 'satin';
const FAB = {
  satin: { rough: 0.50, sheen: 0.32, spec: 0.7, env: 0.62, sheenRough: 0.5, bump: 1.0, coat: 0.08 },
  micro: { rough: 1.0, sheen: 0.10, spec: 0.10, env: 0.28, sheenRough: 0.9, bump: 1.5, coat: 0 },
};
const FABOFF = { body_front: 0, body_back: 0, side: 0, wb: 0.02, wbc: 0, trim: -0.06, lining: 0.05, ribbon: -0.04, bow: -0.06 };
function applyFabric() {
  const f = FAB[fabric];
  for (const [k, off] of Object.entries(FABOFF)) {
    const m = mats[k]; m.roughness = Math.min(1, f.rough + (fabric === 'satin' ? off : 0));
    m.sheen = f.sheen; m.sheenRoughness = f.sheenRough; m.specularIntensity = f.spec; m.envMapIntensity = f.env; m.bumpScale = f.bump * 1.3;
    m.clearcoat = (k === 'trim' || k === 'bow' || k === 'ribbon') ? f.coat : 0; m.needsUpdate = true;
  }
  document.querySelectorAll('[data-fabric]').forEach(b => b.classList.toggle('on', b.dataset.fabric === fabric));
}
let monoTone = 'black';
const monoSrc = (() => { const im = tex.mono.image, c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0); return g.getImageData(0, 0, c.width, c.height); })();
const patCanvas = document.createElement('canvas'); patCanvas.width = monoSrc.width; patCanvas.height = monoSrc.height;
const patTex2 = new THREE.CanvasTexture(patCanvas); patTex2.wrapS = patTex2.wrapT = THREE.RepeatWrapping; patTex2.repeat.set(27, 54); patTex2.flipY = false; patTex2.colorSpace = THREE.SRGBColorSpace; patTex2.anisotropy = 8;
function paintPattern() {
  const g = patCanvas.getContext('2d'), out = g.createImageData(monoSrc.width, monoSrc.height), s = monoSrc.data, o = out.data;
  const base = hexRGB(P('side').color), mk = monoTone === 'white' ? [246, 246, 244] : [12, 12, 14];
  for (let i = 0; i < s.length; i += 4) { const a = 1 - s[i] / 255, ia = 1 - a; o[i] = base[0] * ia + mk[0] * a; o[i + 1] = base[1] * ia + mk[1] * a; o[i + 2] = base[2] * ia + mk[2] * a; o[i + 3] = 255; }
  g.putImageData(out, 0, 0); patTex2.needsUpdate = true;
}
function applySide() {
  if (sideMat === 'pattern') { paintPattern(); mats.side.map = patTex2; mats.side.color.set('#ffffff'); }
  else { mats.side.map = null; mats.side.color.set(P('side').color); }
  mats.side.needsUpdate = true;
  document.querySelectorAll('[data-side]').forEach(b => b.classList.toggle('on', b.dataset.side === sideMat));
  document.querySelectorAll('[data-mono]').forEach(b => b.classList.toggle('on', b.dataset.mono === monoTone));
  $('#monotone').style.display = sideMat === 'pattern' ? '' : 'none';
}
document.querySelectorAll('[data-mono]').forEach(b => b.onclick = () => { monoTone = b.dataset.mono; applySide(); pulse(); });
function applyFinish() {
  const F = { embroidery: [1.0, 0.62], patch: [1.7, 0.78], sublimation: [0.0, 0.5] }[finish];
  ['name', 'legL', 'legR', 'blegL', 'blegR', 'backwb', 'backbig'].forEach(k => { mats[k].bumpScale = F[0]; mats[k].roughness = F[1]; });
  document.querySelectorAll('[data-finish]').forEach(b => b.classList.toggle('on', b.dataset.finish === finish));
}
document.querySelectorAll('[data-fabric]').forEach(b => b.onclick = () => { fabric = b.dataset.fabric; applyFabric(); pulse(); });
document.querySelectorAll('[data-side]').forEach(b => b.onclick = () => { sideMat = b.dataset.side; applySide(); pulse(); });
document.querySelectorAll('[data-finish]').forEach(b => b.onclick = () => { finish = b.dataset.finish; applyFinish(); refreshZones(); pulse(); });

Object.entries(FLAGS).forEach(([k, f]) => ['flagL', 'flagR', 'flagBL', 'flagBR', 'flagN'].forEach(id => { const o = document.createElement('option'); o.value = k; o.textContent = f[0]; $('#' + id).appendChild(o); }));
function price() {
  let p = 100; const items = [];
  for (const k of ['legL', 'legR', 'blegL', 'blegR']) { const z = ZONES[k]; if (z.mode === 'none') continue; const c = (z.mode === 'text' ? 5 : (z.size === 'large' ? 7 : 5)); p += c; items.push([{ legL: 'Left leg ', legR: 'Right leg ', blegL: 'Back left leg ', blegR: 'Back right leg ' }[k] + z.mode, c]); }
  if ($('#tb').value.trim()) { p += 5; items.push(['Back waistband name', 5]); }
  return { total: p, items };
}
function refreshZones() {
  document.querySelectorAll('[data-zone]').forEach(seg => { const z = ZONES[seg.dataset.zone]; seg.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.m === z.mode)); });
  document.querySelectorAll('[data-show]').forEach(el => { const [k, md] = el.dataset.show.split(':'); el.style.display = md.split(',').includes(ZONES[k].mode) ? 'block' : 'none'; });
  document.querySelectorAll('[data-size]').forEach(seg => seg.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.s === ZONES[seg.dataset.size].size)));
  document.querySelectorAll('[data-align]').forEach(seg => seg.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.al === ZONES[seg.dataset.align].align)));
  $('#fontsel').value = style.font; $('#outl').querySelectorAll('button').forEach(b => b.classList.toggle('on', (b.dataset.o === '1') === style.outline));
  const p = price(); $('#cart').textContent = 'Add to cart · £' + p.total + '.00 (preview)';
  $('#sumlist').innerHTML = '<div><span>Custom Muay Thai shorts, retro style</span><b>£100.00</b></div>' + p.items.map(([n, c]) => `<div><span>${n}</span><b>+£${c}.00</b></div>`).join('') + `<div class="tot"><span>Estimated total</span><b>£${p.total}.00</b></div>`;
}
document.querySelectorAll('[data-zone] button').forEach(b => b.onclick = () => { const k = b.parentElement.dataset.zone; ZONES[k].mode = b.dataset.m; drawZone(k); refreshZones(); pulse(); });
document.querySelectorAll('[data-align] button').forEach(b => b.onclick = () => { const k = b.parentElement.dataset.align; ZONES[k].align = b.dataset.al; drawZone(k); refreshZones(); pulse(); });
document.querySelectorAll('[data-size] button').forEach(b => b.onclick = () => { const k = b.parentElement.dataset.size; ZONES[k].size = b.dataset.s; drawZone(k); refreshZones(); pulse(); });
// move and resize what is printed in a zone
const STEP = 0.006;   // metres per tap
document.querySelectorAll('[data-move]').forEach(box => box.querySelectorAll('button').forEach(b => b.onclick = () => {
  const z = ZONES[box.dataset.move], st = STEP * z.W / z.dw, a = b.dataset.a;
  if (a === 'l') z.ox -= st; else if (a === 'r') z.ox += st; else if (a === 'u') z.oy -= st; else if (a === 'd') z.oy += st;
  else if (a === '+') z.sc *= 1.1; else if (a === '-') z.sc /= 1.1; else if (a === '0') { z.ox = 0; z.oy = z.oy0 || 0; z.sc = 1; }
  drawZone(box.dataset.move); pulse(0.7);
}));
[['fname', 'name'], ['fl', 'legL'], ['fr', 'legR'], ['fbl', 'blegL'], ['fbr', 'blegR'], ['fb', 'backbig']].forEach(([id, k]) => $('#' + id).onchange = e => {
  const f = e.target.files[0]; if (!f) return; const url = URL.createObjectURL(f); const img = new Image();
  img.onload = () => { ZONES[k].img = prepImage(img); ZONES[k].mode = 'logo'; URL.revokeObjectURL(url); drawZone(k); refreshZones(); pulse(); };
  img.onerror = () => { alert('That file could not be read. Please use a PNG or JPG file.'); }; img.src = url;
});
[['flagL', 'legL'], ['flagR', 'legR'], ['flagBL', 'blegL'], ['flagBR', 'blegR'], ['flagN', 'name']].forEach(([id, k]) => $('#' + id).onchange = e => { ZONES[k].flag = e.target.value; drawZone(k); pulse(); });
$('#fontsel').onchange = e => { style.font = e.target.value; drawName(); pulse(); };
$('#outl').querySelectorAll('button').forEach(b => b.onclick = () => { style.outline = b.dataset.o === '1'; drawName(); refreshZones(); renderNameSwatches(); pulse(); });
let badgesOn = false, teamOn = false, teamTone = 'black';
function applyBadges() {
  badgeMeshes.forEach(o => o.visible = badgesOn); teamMeshes.forEach(o => o.visible = teamOn);
  mats.team.color.set(teamTone === 'white' ? '#f4f4f2' : '#141414');
  const cur = teamOn ? '2' : badgesOn ? '1' : '0';
  $('#badgetog').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.b === cur));
  $('#teamtone').style.display = teamOn ? '' : 'none';
  $('#teamtone').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.tt === teamTone));
}
$('#badgetog').querySelectorAll('button').forEach(b => b.onclick = () => { badgesOn = b.dataset.b === '1'; teamOn = b.dataset.b === '2'; applyBadges(); pulse(); });
$('#teamtone').querySelectorAll('button').forEach(b => b.onclick = () => { teamTone = b.dataset.tt; applyBadges(); pulse(); });
document.querySelectorAll('#bgsw button').forEach(b => b.onclick = () => {
  document.querySelectorAll('#bgsw button').forEach(x => x.classList.toggle('on', x === b));
  stage.classList.remove('bg0', 'bg1', 'bg2'); stage.classList.add('bg' + b.dataset.b);
  scene.environmentIntensity = b.dataset.b === '2' ? 0.8 : 0.5;
});
stage.classList.add('bg0');

// picking: tap a part
const ray = new THREE.Raycaster(); const ptr = new THREE.Vector2(); let down = null;
renderer.domElement.addEventListener('pointerdown', e => down = [e.clientX, e.clientY]);
renderer.domElement.addEventListener('pointerup', e => {
  if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 5) return; down = null;
  const r = renderer.domElement.getBoundingClientRect();
  ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ptr, camera);
  const hits = ray.intersectObjects(pickables, false);
  for (const h of hits) { let key = h.object.userData.mat; if (key === 'sidetape') key = 'ribbon'; const p = keyToPart[key]; if (p) { select(p.id); if (p.id === 'name') document.querySelector('[data-t=n]').click(); break; } }
});

// camera moves
let tween = null;
function orbitTo(deg, keepPolar = true) {
  const off = camera.position.clone().sub(controls.target); const sph = new THREE.Spherical().setFromVector3(off);
  const a0 = sph.theta; let a1 = THREE.MathUtils.degToRad(deg);
  while (a1 - a0 > Math.PI) a1 -= Math.PI * 2; while (a1 - a0 < -Math.PI) a1 += Math.PI * 2;
  tween = { t0: performance.now(), a0, a1, sph };
}
document.querySelectorAll('[data-v]').forEach(b => b.onclick = () => orbitTo(+b.dataset.v));
const cur = () => { const o = camera.position.clone().sub(controls.target); return THREE.MathUtils.radToDeg(Math.atan2(o.x, o.z)); };
$('#rl').onclick = () => orbitTo(cur() - 30); $('#rr').onclick = () => orbitTo(cur() + 30);
const zoom = k => { const o = camera.position.clone().sub(controls.target); const d = THREE.MathUtils.clamp(o.length() * k, controls.minDistance, controls.maxDistance); camera.position.copy(controls.target).add(o.setLength(d)); };
$('#zi').onclick = () => zoom(0.82); $('#zo').onclick = () => zoom(1.22);
controls.addEventListener('start', () => { $('#tip').style.opacity = 0.0; tween = null; });

// sizing
function resize() { const w = stage.clientWidth, h = stage.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); const narrow = w / h < 1; camera.fov = narrow ? 36 : 27; camera.updateProjectionMatrix(); }
new ResizeObserver(resize).observe(stage); resize();

// ---------- ribbon option (tape along the bottom of each leg; it stops at the side panels)
let ribbonMode = 'brand', ribTone = 'black', ribUp = false;
function applyRibbon() {
  const none = ribbonMode === 'none';
  const m = ribbonMode === 'plain' ? mats.ribbon : (ribTone === 'white' ? mats.hemtapeW : mats.hemtape);
  const ms = ribbonMode === 'plain' ? mats.ribbon : (ribTone === 'white' ? mats.sidetapeW : mats.sidetape);
  hemTapes.forEach(o => { o.visible = !none; o.material = m; o.userData.mat = ribbonMode === 'plain' ? 'ribbon' : 'hemtape'; });
  sideTapes.forEach(o => { o.visible = !none && ribUp; o.material = ms; o.userData.mat = ribbonMode === 'plain' ? 'ribbon' : 'hemtape'; });
  document.querySelectorAll('[data-rib]').forEach(b => b.classList.toggle('on', b.dataset.rib === ribbonMode));
  document.querySelectorAll('[data-rtone]').forEach(b => b.classList.toggle('on', b.dataset.rtone === ribTone));
  document.querySelectorAll('[data-rup]').forEach(b => b.classList.toggle('on', (b.dataset.rup === '1') === ribUp));
  $('#ribtone').style.display = ribbonMode === 'brand' ? '' : 'none';
  $('#ribup').style.display = none ? 'none' : '';
}
document.querySelectorAll('[data-rup]').forEach(b => b.onclick = () => { ribUp = b.dataset.rup === '1'; applyRibbon(); pulse(); });
document.querySelectorAll('[data-rib]').forEach(b => b.onclick = () => { ribbonMode = b.dataset.rib; applyRibbon(); renderParts(); if (ribbonMode === 'plain') select('rib'); pulse(); });
document.querySelectorAll('[data-rtone]').forEach(b => b.onclick = () => { ribTone = b.dataset.rtone; applyRibbon(); pulse(); });
let bowsOn = true;
function applyBows() { bowMeshes.forEach(o => o.visible = bowsOn); $('#bowtog').classList.toggle('on', bowsOn); $('#bowtog').textContent = bowsOn ? 'Bows: on' : 'Bows: off'; }
$('#bowtog').onclick = () => { bowsOn = !bowsOn; applyBows(); pulse(); };
applyRibbon(); applyBows();

// ---------- size + order
const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'];
const order = { size: (SIZES.includes(new URLSearchParams(location.search).get('size')) ? new URLSearchParams(location.search).get('size') : 'M'), qty: 1 };
SIZES.forEach(s => { const b = document.createElement('button'); b.textContent = s; b.className = s === order.size ? 'on' : ''; b.onclick = () => { order.size = s; [...$('#sizes').children].forEach(x => x.classList.toggle('on', x === b)); }; $('#sizes').appendChild(b); });
$('#qty').oninput = e => order.qty = Math.max(1, Math.min(999, +e.target.value || 1));

function snap(deg, w = 900, h = 1000, lift = 0.05) {
  const oldPos = camera.position.clone(), oldSize = renderer.getSize(new THREE.Vector2()), oldAsp = camera.aspect, oldFov = camera.fov;
  const off = oldPos.clone().sub(controls.target), sph = new THREE.Spherical().setFromVector3(off);
  const dist = 1.15; const a = THREE.MathUtils.degToRad(deg);
  camera.position.copy(controls.target).add(new THREE.Vector3().setFromSphericalCoords(dist, Math.PI / 2 - lift, a));
  camera.lookAt(controls.target); renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = 27; camera.updateProjectionMatrix();
  renderer.render(scene, camera);
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  const gr = g.createRadialGradient(w / 2, h * 0.45, 40, w / 2, h * 0.45, h * 0.75); gr.addColorStop(0, '#f3f4f6'); gr.addColorStop(1, '#c9ccd2');
  g.fillStyle = gr; g.fillRect(0, 0, w, h); g.drawImage(renderer.domElement, 0, 0, w, h);
  camera.position.copy(oldPos); camera.lookAt(controls.target); renderer.setSize(oldSize.x, oldSize.y, false); camera.aspect = oldAsp; camera.fov = oldFov; camera.updateProjectionMatrix();
  return c.toDataURL('image/jpeg', 0.9);
}
const hexRGB = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
async function loadJsPDF() { if (window.jspdf) return window.jspdf; await new Promise((res, rej) => { const s = document.createElement('script'); s.src = './v/jspdf.umd.min.js'; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); return window.jspdf; }
$('#sheet').onclick = async () => {
  const btn = $('#sheet'); btn.disabled = true; btn.textContent = 'Preparing PDF…';
  try {
    const { jsPDF } = await loadJsPDF(); const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    const views = [['Front', 0], ['Back', 180], ['Left side', 90], ['Right side', 270]].map(([n, d]) => [n, snap(d)]);
    doc.setFont('helvetica', 'bold'); doc.setFontSize(18); doc.text('MTM SPORT · Production sheet', 14, 16);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(10);
    doc.text('Product: Custom Muay Thai shorts, retro style   |   Size: ' + order.size + '   |   Quantity: ' + order.qty + '   |   ' + new Date().toISOString().slice(0, 10), 14, 23);
    doc.setDrawColor(16); doc.line(14, 26, 196, 26);
    const iw = 64, ih = 70; views.forEach(([n, url], i) => { const x = 14 + (i % 2) * 94, y = 30 + Math.floor(i / 2) * (ih + 6); doc.addImage(url, 'JPEG', x, y, iw, ih); doc.setFontSize(9); doc.text(n, x + 2, y + 6); });
    let y = 30 + 2 * (ih + 6) + 4; doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.text('Colours', 14, y); doc.text('Details', 110, y); y += 6; doc.setFont('helvetica', 'normal'); doc.setFontSize(9);
    PARTS.filter(p => (p.id !== 'rib' || ribbonMode === 'plain') && (p.id !== 'under' || style.outline)).forEach((p, i) => { const yy = y + i * 5.3; const [r, g, b] = hexRGB(p.color); doc.setFillColor(r, g, b); doc.rect(14, yy - 3.5, 6, 4.5, 'F'); doc.setDrawColor(150); doc.rect(14, yy - 3.5, 6, 4.5); doc.text(p.label + ': ' + (NAMEOF[p.color] || p.color) + '  ' + p.color, 23, yy); });
    const t = id => $('#' + id).value.trim().toUpperCase() || '—';
    const ALN = { stagger: 'staggered', left: 'left', center: 'centre', right: 'right' };
    const zd = k => { const z = ZONES[k]; if (z.mode === 'none') return 'None'; if (z.mode === 'mtm') return 'MTM logo'; if (z.mode === 'flag') return 'Flag: ' + FLAGS[z.flag][0] + ' (' + z.size + ')'; if (z.mode === 'logo') return z.img ? 'Logo uploaded (' + z.size + ')' : 'None'; const tx = z.ids.map(i => $('#' + i).value.trim().toUpperCase()).filter(Boolean).join(' / '); return tx ? tx + ' (' + ALN[z.align] + ')' : 'None'; };
    const fmtFont = { block: 'Block', tall: 'Tall', script: 'Script', brush: 'Brush' }[style.font];
    const txt = [['Fabric (whole short)', { satin: 'Satin (shiny)', micro: 'Microfibre (matte)' }[fabric]], ['Centre front', zd('name')], ['Left leg', zd('legL')], ['Right leg', zd('legR')], ['Back left leg', zd('blegL')], ['Back right leg', zd('blegR')], ['Front waistband', 'Fixed MTM logo'], ['Back waistband', zd('backwb')], ['Back panel (extra)', zd('backbig')], ['Lettering', fmtFont + (style.outline ? ', outline ' + (NAMEOF[P('under').color] || P('under').color) : '')], ['Lettering finish', { embroidery: 'Embroidery', patch: 'Patch', sublimation: 'Sublimation' }[finish]], ['Side panels', sideMat === 'pattern' ? 'MTM monogram print, ' + monoTone : 'Plain colour'], ['Side badges', teamOn ? 'Team MTM est. 2020, ' + teamTone + ', both sides' : badgesOn ? 'Shield, both sides' : 'None'], ['Ribbon', ribbonMode === 'none' ? 'None' : ({ plain: 'Colour, ' + (NAMEOF[P('rib').color] || P('rib').color), brand: 'MTM branded, ' + ribTone }[ribbonMode] + (ribUp ? ', bottom of legs and up the sides' : ', bottom of legs only'))], ['Bows', bowsOn ? 'Yes' : 'No'], ['Estimated price', '£' + price().total + '.00']];
    txt.forEach(([k, v], i) => doc.text(k + ': ' + v, 110, y + i * 5.3));
    doc.setFontSize(8); doc.setTextColor(110); doc.text('Preview sheet. Measurements will be added from the official MTM size chart. Colours are on-screen values, not print references.', 14, 289);
    doc.save('MTM-production-sheet.pdf');
  } catch (e) { alert('Could not make the PDF: ' + e.message); }
  btn.disabled = false; btn.textContent = 'Download production sheet (PDF)';
};

// ---------- starting looks (colours taken from the photos MTM supplied)
const NEUTRAL = { body: '#141414', side: '#141414', wb: '#141414', wbc: '#141414', trim: '#141414', bow: '#141414', name: '#f4f4f2', under: '#141414' };
const PRESETS = {
  blank: { c: { ...NEUTRAL }, bows: false },
  'black-cyan': { c: { body: '#141414', side: '#179fc9', wb: '#179fc9', wbc: '#141414', trim: '#141414', bow: '#141414', name: '#1ba6d4', under: '#141414' }, bows: true },
  'black-red': { c: { body: '#141414', side: '#d51721', wb: '#d51721', wbc: '#141414', trim: '#d51721', bow: '#d51721', name: '#f4f4f2', under: '#d51721' }, outline: true, bows: true },
  'white-purple': { c: { body: '#f4f4f2', side: '#6124a5', wb: '#f4f4f2', wbc: '#6124a5', trim: '#141414', bow: '#f4f4f2', name: '#6124a5', under: '#141414' }, outline: true, bows: true },
  'white-gold': { c: { body: '#f4f4f2', side: '#c49b32', wb: '#c49b32', wbc: '#c49b32', trim: '#141414', bow: '#f4f4f2', name: '#141414', under: '#c49b32' }, nameMode: 'mtm', side2: 'pattern', outline: true, bows: false },
  'black-gold': { c: { body: '#141414', side: '#c49b32', wb: '#c49b32', wbc: '#c49b32', trim: '#141414', bow: '#141414', name: '#f4f4f2', under: '#c49b32' }, nameMode: 'mtm', side2: 'pattern', outline: true, bows: false },
};
const ALIAS = { corey: 'black-cyan', red: 'black-red', purple: 'white-purple', warw: 'white-gold', warb: 'black-gold' };
function applyPreset(key) {
  const p = PRESETS[ALIAS[key] || key] || PRESETS['black-cyan'];
  style.outline = !!p.outline; style.font = 'block';
  for (const [id, hex] of Object.entries(p.c)) setColour(id, hex);
  for (const id of ['l1', 'l2', 'tl', 'tr', 'tbl', 'tbr', 'tb', 'b1', 'b2']) $('#' + id).value = '';
  for (const z of Object.values(ZONES)) { z.ox = 0; z.oy = z.oy0 || 0; z.sc = 1; z.align = z.dalign; }
  ZONES.name.mode = p.nameMode || 'text'; ZONES.backwb.mode = 'text'; ZONES.backbig.mode = 'none';
  monoTone = p.mono || 'black'; ribbonMode = 'brand'; ribTone = 'black'; ribUp = false; applyRibbon();
  sideMat = p.side2 || 'plain'; applySide(); fabric = 'satin'; applyFabric(); finish = 'embroidery'; applyFinish();
  ['legL', 'legR', 'blegL', 'blegR'].forEach(k => { ZONES[k].mode = 'none'; });
  bowsOn = p.bows; applyBows(); badgesOn = false; teamOn = false; teamTone = 'black'; applyBadges(); drawName(); refreshZones(); renderNameSwatches(); renderParts(); renderSwatches();
}
applyPreset(new URLSearchParams(location.search).get('p') || 'black-cyan'); booted = true;
$('#cart').onclick = () => { const t = $('#toast'); t.textContent = 'Preview only. The cart connects to the MTM store once Shopify access is set up.'; t.style.display = 'block'; clearTimeout(t._t); t._t = setTimeout(() => t.style.display = 'none', 3500); };

renderParts(); renderSwatches();
const clock = new THREE.Clock();
renderer.setAnimationLoop(() => {
  const dt = clock.getDelta();
  if (tween) {
    const k = Math.min(1, (performance.now() - tween.t0) / 650), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
    const s = tween.sph; const th = tween.a0 + (tween.a1 - tween.a0) * e; const r = new THREE.Vector3().setFromSphericalCoords(s.radius, s.phi, th);
    camera.position.copy(controls.target).add(r); if (k >= 1) tween = null;
  }
  if (wob > 0) {
    wob = Math.max(0, wob - Math.min(dt, 0.05) * 1.7); const t = performance.now() / 1000, a = wob * wob * (matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.35 : 1);
    root.rotation.z = Math.sin(t * 46) * 0.020 * a; root.rotation.x = Math.sin(t * 39 + 1) * 0.012 * a; root.position.x = Math.sin(t * 53) * 0.0045 * a; root.scale.setScalar(1 + Math.sin(t * 61) * 0.012 * a);
    if (wob === 0) { root.rotation.set(0, 0, 0); root.position.set(0, 0, 0); root.scale.setScalar(1); }
  }
  if (flashT > 0) { flashT = Math.max(0, flashT - dt * 2.2); flashKeys.forEach(k => { const m = mats[k]; if (m.emissive) { m.emissive.set('#ffffff'); m.emissiveIntensity = flashT * 0.25; } }); }
  controls.update(); renderer.render(scene, camera);
});
window.__dbg = { camera, controls, THREE, root, scene, mats, ZONES, snap, renderer, pulse, getWob: () => wob };
window.__ready = true;
