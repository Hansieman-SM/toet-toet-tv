// Calm "Savanna Sunset" (90-min calm series). Everything is periodic with P seconds (seamless loop).
// A pastel savanna at golden-pink sunset: the big soft sun slowly sinks behind the far hills (sky turns pink-lilac, a sleepy crescent
// moon, first stars and fireflies appear) and rises again within the loop. The Big Four (Leo the Lion, Ella the Elephant, Nico the Rhino,
// Boris the Buffalo) stand together in the warm grass, breathe slowly, blink and take turns to yawn and doze off for a moment (z z z);
// an acacia tree with a nest of three baby birds bobbing their heads; a giraffe mama + baby walking slowly across the far plain and
// back; birds flying home in a V; three meerkats popping up from their burrow and blinking; a zebra by the little waterhole swishing its
// tail and dipping its head to drink (ripple rings); long grass swaying in the front; Little Truck Toet (electric, no exhaust) rolls
// slowly along the far track once per loop.
const C = require('../lib/common'), S = require('../lib/safari'), T = require('../lib/toet');
const { x, W, H, clamp, lerp, hash, mix } = C;
const P = 240, TAU = Math.PI * 2;
const DUR = +(process.env.DUR || P);
const T0 = +(process.env.T0 || 0);
const TB = !!process.env.THUMBBG;
const ph = (t, m = 1, o = 0) => Math.sin(TAU * m * t / P + o);
const frac = v => v - Math.floor(v);
const sstep = k => { k = clamp(k); return k * k * (3 - 2 * k); };
const INKE = '#4a3550';
// lib/safari.js animates tails/ears with sin(t*3) and sin(t*2.2): feed it a scaled time so both are periodic in P (15 and 11 cycles x3)
const KLIB = TAU * 45 / 720;
function eye(cx, cy, r, t, o = 0, every = 6) {
  const blink = ((t + o * 1.37) % every) < .17;
  if (blink) { x.strokeStyle = INKE; x.lineWidth = r * .5; x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy, r * .8, .2, Math.PI - .2); x.stroke(); return; }
  C.circ(cx, cy, r, INKE); C.circ(cx + r * .35, cy - r * .38, r * .4, '#ffffff');
}
const smile = (cx, cy, r, w = 2) => { x.strokeStyle = INKE; x.lineWidth = w; x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy, r, .3, Math.PI - .3); x.stroke(); };
const cheek = (cx, cy, r) => C.circ(cx, cy, r, 'rgba(255,120,150,.4)');
const ell = (cx, cy, rx, ry, col, rot = 0) => { x.fillStyle = col; x.beginPath(); x.ellipse(cx, cy, Math.max(.1, rx), Math.max(.1, ry), rot, 0, 7); x.fill(); };
function glow(cx, cy, r, col, a) {
  const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, col.replace('A', a)); g.addColorStop(1, col.replace('A', 0));
  x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
}
// dusk amount: 0 golden afternoon light (t=0) → 1 pink-lilac dusk (t=120) → 0
const dusk = t => TB ? .35 : .5 - .5 * Math.cos(TAU * t / P);
const HOR = 300;

// ---------- sky ----------
function sky(t) {
  const d = dusk(t);
  const g = x.createLinearGradient(0, 0, 0, HOR + 20);
  g.addColorStop(0, mix('#f7c08f', '#9d8fd0', d)); g.addColorStop(.55, mix('#ffd9a0', '#e9a7c4', d)); g.addColorStop(1, mix('#fff0bf', '#ffc6a8', d));
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  // stars + moon fade in at dusk
  const sa = clamp((d - .45) / .4);
  if (sa > 0) {
    for (let i = 0; i < 40; i++) {
      const sx = hash(i + 10) * W, sy = 12 + hash(i + 40) * 170;
      x.globalAlpha = sa * (.45 + .45 * ph(t, 8 + (i % 5) * 4, i));
      C.circ(sx, sy, 1.1 + hash(i + 70) * 1.3, '#fffbe6');
    }
    x.globalAlpha = sa;
    glow(170, 70, 50, 'rgba(255,250,220,A)', .45);
    // crescent: inside the moon disc but outside the offset disc (even-odd fill, clipped to the moon)
    x.save(); x.beginPath(); x.arc(170, 70, 20, 0, 7); x.clip();
    x.fillStyle = '#fff6d2'; x.beginPath(); x.arc(170, 70, 21, 0, 7); x.arc(180, 63, 17, 0, 7); x.fill('evenodd');
    x.restore();
    eye(160, 70, 2, t, 3, 8); smile(163, 77, 3.5, 1.4);
    x.globalAlpha = 1;
  }
}
// big soft sun: sinks behind the far hills and rises again
function sun(t) {
  const d = dusk(t), sy = lerp(150, 345, d), sx = 640;
  glow(sx, sy, 190, 'rgba(255,214,150,A)', .55 * (1 - d * .5));
  C.circ(sx, sy, 50, mix('#ffe28a', '#ff9f80', d));
  // sleepy face while visible
  if (sy < HOR - 20) {
    const closed = d > .3;
    if (closed) { [-16, 16].forEach(o => { x.strokeStyle = '#d9785a'; x.lineWidth = 3; x.lineCap = 'round'; x.beginPath(); x.arc(sx + o, sy - 6, 6, .2, Math.PI - .2); x.stroke(); }); }
    else { eye(sx - 16, sy - 6, 4.5, t, 1, 8); eye(sx + 16, sy - 6, 4.5, t, 1.01, 8); }
    x.strokeStyle = '#d9785a'; x.lineWidth = 3; x.beginPath(); x.arc(sx, sy + 8, 10, .3, Math.PI - .3); x.stroke();
    cheek(sx - 28, sy + 6, 6); cheek(sx + 28, sy + 6, 6);
  }
}
function clouds(t) {
  const d = dusk(t);
  [[0, 60, .9], [.4, 120, .7], [.7, 40, .6]].forEach(([o, cy, s]) => {
    const cx = -170 + frac(t / P + o) * (W + 340);
    x.fillStyle = mix('#fff5e6', '#f6c9dc', d);
    x.globalAlpha = .85;
    [[0, 0, 30], [32, -9, 22], [-30, -4, 20], [56, 4, 15], [-52, 6, 14]].forEach(([a, b, r]) => { x.beginPath(); x.arc(cx + a * s, cy + b * s, r * s, 0, 7); x.fill(); });
    x.globalAlpha = 1;
  });
}
function farHills(t) {
  const d = dusk(t);
  x.fillStyle = mix('#e4b98f', '#b98fb0', d); x.beginPath(); x.moveTo(0, HOR + 10);
  for (let px = 0; px <= W; px += 16) x.lineTo(px, HOR - 18 - Math.sin(px / 150 + .4) * 18 - Math.sin(px / 53) * 5);
  x.lineTo(W, HOR + 40); x.lineTo(0, HOR + 40); x.fill();
}
function plain(t) {
  const d = dusk(t);
  const g = x.createLinearGradient(0, HOR - 6, 0, H);
  g.addColorStop(0, mix('#f1d197', '#d9a9a6', d)); g.addColorStop(.4, mix('#e8c27e', '#cf9b8f', d)); g.addColorStop(1, mix('#d9ad66', '#b98a7e', d));
  x.fillStyle = g; x.beginPath(); x.moveTo(0, HOR);
  for (let px = 0; px <= W; px += 16) x.lineTo(px, HOR - 4 + Math.sin(px / 90) * 3);
  x.lineTo(W, H + 160); x.lineTo(0, H + 160); x.fill();   // extends below the frame for the outro lift
  // far track (Toet drives here)
  x.fillStyle = mix('#f5dfb3', '#e1b9b0', d); x.fillRect(0, 336, W, 9);
  // tufts of dry grass on the plain
  for (let i = 0; i < 26; i++) {
    const gx = hash(i + 200) * W, gy = 318 + hash(i + 230) * 30;
    x.strokeStyle = mix('#c99a55', '#a77a78', d); x.lineWidth = 1.4;
    for (let j = -2; j <= 2; j++) { x.beginPath(); x.moveTo(gx + j * 2, gy); x.lineTo(gx + j * 3.5 + ph(t, 12, i) * 1.5, gy - 7 - Math.abs(j) * -1); x.stroke(); }
  }
}
// far-away acacias (flat tops)
function farTrees(t) {
  const d = dusk(t);
  [[800, 312, .5], [880, 318, .38], [470, 310, .35]].forEach(([px, py, s]) => {
    x.fillStyle = mix('#a98a70', '#8a7088', d); x.fillRect(px - 2 * s, py - 50 * s, 4 * s + 1, 50 * s);
    x.fillStyle = mix('#9fb27a', '#8b8a9a', d);
    ell(px, py - 56 * s, 60 * s, 13 * s); ell(px - 26 * s, py - 62 * s, 30 * s, 9 * s); ell(px + 24 * s, py - 64 * s, 32 * s, 9 * s);
  });
}
// ---------- giraffe mama + baby walk across the far plain (right → left, then back) ----------
function giraffe(px, py, s, flip, t, o, baby) {
  const step = TAU * 40 * t / P + o, bob = Math.abs(Math.sin(step)) * 1.5;
  const Y = '#f7d27e', SP = '#d99a55', L = '#ecc06c';
  x.save(); x.translate(px, py - bob); x.scale(flip ? -s : s, s);
  // legs (back pair darker)
  [[-22, 1, L], [18, -1, L], [-14, -1, Y], [26, 1, Y]].forEach(([lx, sg, c]) => {
    x.save(); x.translate(lx, -50); x.rotate(Math.sin(step) * .25 * sg);
    x.fillStyle = c; x.fillRect(-3.5, 0, 7, 52); x.fillStyle = '#8a5a3a'; x.fillRect(-3.5, 46, 7, 6); x.restore();
  });
  // body
  ell(0, -60, 38, 20, Y);
  // tail
  x.strokeStyle = Y; x.lineWidth = 3; x.lineCap = 'round'; x.beginPath(); x.moveTo(36, -64); x.quadraticCurveTo(46, -50, 44 + Math.sin(step * .5) * 3, -36); x.stroke();
  C.circ(44 + Math.sin(step * .5) * 3, -34, 3.5, '#8a5a3a');
  // neck
  const nod = Math.sin(TAU * 8 * t / P + o) * .05;
  x.save(); x.translate(-26, -68); x.rotate(-.35 + nod);
  x.fillStyle = Y; x.beginPath(); x.moveTo(-9, 4); x.lineTo(-7, -80); x.lineTo(9, -80); x.lineTo(13, 6); x.fill();
  // mane
  x.strokeStyle = '#c98a4a'; x.lineWidth = 4; x.beginPath(); x.moveTo(11, 0); x.lineTo(9, -76); x.stroke();
  [[0, -20, 5], [2, -46, 4.5], [-1, -64, 4]].forEach(([a, b, r]) => ell(a, b, r, r * 1.2, SP));
  // head
  x.save(); x.translate(0, -86); x.rotate(.35 - nod);
  ell(-8, 0, 17, 10, Y); ell(-22, 3, 8, 7, '#f9e0a6');
  // ossicones + ears
  x.strokeStyle = Y; x.lineWidth = 3; x.beginPath(); x.moveTo(-2, -8); x.lineTo(-3, -18); x.moveTo(5, -7); x.lineTo(6, -17); x.stroke();
  C.circ(-3, -19, 3, '#8a5a3a'); C.circ(6, -18, 3, '#8a5a3a');
  ell(9, -5, 7, 3.5, Y, -.5);
  eye(-9, -3, baby ? 2.6 : 2.4, t, o * 3 + 2, 6); cheek(-15, 3, 2.4);
  x.strokeStyle = INKE; x.lineWidth = 1.6; x.beginPath(); x.arc(-22, 4, 4, .2, 1.6); x.stroke();
  x.restore(); x.restore();
  // body spots
  [[-18, -64, 7], [-2, -58, 8], [14, -66, 7], [26, -56, 5], [-8, -70, 5]].forEach(([a, b, r]) => ell(a, b, r, r * .8, SP));
  x.restore();
}
function giraffes(t) {
  const half = (t % 120) / 120, back = t >= 120;
  const u = sstep(half) * .15 + half * .85;
  const px = back ? lerp(-120, W + 140, u) : lerp(W + 140, -120, u);
  const flip = back;   // drawn facing left; flip when walking right
  const dir = back ? -1 : 1;
  giraffe(px + dir * 70, 334, .62, flip, t, 1.3, true);   // baby walks behind mama
  giraffe(px, 336, .95, flip, t, 0, false);
}
// ---------- birds flying home in a V (every 60 s) ----------
function birdsV(t) {
  const k = (t % 60) / 60; if (k > .7) return;
  const u = k / .7, cx = lerp(W + 60, -120, u), cy = 110 + Math.sin(u * 3) * 14;
  x.strokeStyle = 'rgba(110,70,110,.75)'; x.lineWidth = 2.2; x.lineCap = 'round';
  [[0, 0], [22, -12], [22, 12], [44, -24], [44, 24]].forEach(([a, b], i) => {
    const f = Math.sin(TAU * t / 1.2 + i) * 5, bx = cx + a, by = cy + b * .7;
    x.beginPath(); x.moveTo(bx - 8, by - f * .6); x.quadraticCurveTo(bx - 3, by - 3, bx, by); x.quadraticCurveTo(bx + 3, by - 3, bx + 8, by - f * .6); x.stroke();
  });
}
// ---------- Little Truck Toet rolls along the far track (once per loop, right → left at dusk-free time) ----------
function toet(t) {
  const Sx = .15, LEN = 300 * Sx;
  let px, dist;
  if (TB) return;
  const k = ((t + 200) % P) / 80; if (k > 1) return;   // t=40..120 → 80 s to cross
  px = lerp(-LEN - 80, W + 80, k); dist = k * 22 * TAU * 8;
  x.save(); x.translate(px, 344); x.scale(Sx, Sx); x.translate(-310 - 74, -(T.ROAD + 20) - 46);
  T.truck({ t, dist, moving: false, bx: 310, happy: true });
  x.restore();
}
// ---------- acacia tree with a nest of three baby birds ----------
function acacia(t) {
  const d = dusk(t), tx = 120, ty = 470;
  x.fillStyle = mix('#a77a5a', '#8a6578', d);
  x.beginPath(); x.moveTo(tx - 12, ty); x.quadraticCurveTo(tx - 6, ty - 120, tx - 40, ty - 200); x.lineTo(tx - 28, ty - 206);
  x.quadraticCurveTo(tx + 2, ty - 150, tx + 30, ty - 210); x.lineTo(tx + 42, ty - 204); x.quadraticCurveTo(tx + 10, ty - 120, tx + 14, ty); x.fill();
  const sw = ph(t, 6) * 2;
  const leaf = mix('#a9c07a', '#8f95a8', d), leaf2 = mix('#bcd18c', '#a3a6ba', d);
  [[-70, -214, 70, 20], [10, -232, 92, 22], [80, -214, 62, 18], [-20, -206, 60, 16]].forEach(([a, b, rx, ry], i) => ell(tx + a + sw * (i % 2 ? 1 : -.7), ty + b, rx, ry, i % 2 ? leaf2 : leaf));
  // nest on the right branch
  const nx = tx + 40, ny = ty - 196;
  [0, 1, 2].forEach(i => {
    const up = Math.max(0, Math.sin(TAU * t / 8 + i * 2.1)) * 6;
    const bx = nx - 14 + i * 14, by = ny - 8 - up;
    C.circ(bx, by, 7, ['#f6a6a0', '#f9cf7a', '#9fc9ef'][i]);
    eye(bx - 2, by - 2, 1.5, t, 5 + i, 6); eye(bx + 3, by - 2, 1.5, t, 5.01 + i, 6);
    x.fillStyle = '#f29a3a'; x.beginPath(); x.moveTo(bx - 2, by + 2); x.lineTo(bx + 3, by + 2); x.lineTo(bx + .5, by + 2 + (up > 2 ? 5 : 3)); x.fill();
  });
  x.fillStyle = mix('#b88a5a', '#9a7480', d); x.beginPath(); x.ellipse(nx, ny, 26, 10, 0, 0, Math.PI); x.fill();
  x.strokeStyle = mix('#946a40', '#7d5a68', d); x.lineWidth = 1.4; for (let i = -3; i <= 3; i++) { x.beginPath(); x.moveTo(nx + i * 7 - 6, ny + 2); x.lineTo(nx + i * 7 + 6, ny + 6); x.stroke(); }
}
// ---------- waterhole with a zebra ----------
const WX = 868, WY = 466;
function waterhole(t) {
  const d = dusk(t);
  ell(WX, WY + 3, 92, 24, mix('#c99d62', '#a8807e', d));
  const g = x.createLinearGradient(0, WY - 24, 0, WY + 24); g.addColorStop(0, mix('#ffe2b0', '#f2b6c9', d)); g.addColorStop(1, mix('#9fd3e0', '#9a9bd0', d));
  x.fillStyle = g; x.beginPath(); x.ellipse(WX, WY, 84, 19, 0, 0, 7); x.fill();
  // sun reflection
  x.globalAlpha = .5 * (1 - d); ell(WX - 30, WY - 4, 30, 4, '#fff3c0'); x.globalAlpha = 1;
  for (let i = 0; i < 6; i++) { x.globalAlpha = .3 + .3 * ph(t, 10, i); x.fillStyle = '#ffffff'; x.fillRect(WX - 66 + hash(i + 800) * 120, WY - 10 + hash(i + 820) * 20, 14, 1.4); }
  x.globalAlpha = 1;
}
function zebra(t) {
  const zx = 846, zy = 446;
  // drink cycle: every 30 s the head dips for ~6 s (8 per loop)
  const c = t % 30, dip = c > 20 && c < 28 ? Math.sin(Math.PI * (c - 20) / 8) : 0;
  const swish = Math.sin(TAU * 30 * t / P) * .35;
  x.save(); x.translate(zx, zy); x.scale(-1, 1);   // faces right, towards the water
  const legs = [[-24, '#e9e3ee'], [22, '#e9e3ee'], [-16, '#ffffff'], [30, '#ffffff']];
  legs.forEach(([lx, c2]) => { x.fillStyle = c2; x.fillRect(lx - 3.5, -30, 7, 32); x.fillStyle = '#4a4458'; x.fillRect(lx - 3.5, -2, 7, 4); for (let j = 0; j < 3; j++) x.fillRect(lx - 3.5, -24 + j * 8, 7, 2.5); });
  // tail
  x.save(); x.translate(38, -46); x.rotate(.3 + swish);
  x.strokeStyle = '#ffffff'; x.lineWidth = 3; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 24); x.stroke(); ell(0, 28, 3.5, 6, '#4a4458'); x.restore();
  ell(4, -44, 38, 18, '#ffffff');
  x.save(); x.beginPath(); x.ellipse(4, -44, 38, 18, 0, 0, 7); x.clip();
  x.strokeStyle = '#4a4458'; x.lineWidth = 3.5; for (let j = -4; j <= 4; j++) { x.beginPath(); x.moveTo(4 + j * 9 - 5, -64); x.quadraticCurveTo(4 + j * 9 + 4, -46, 4 + j * 9 - 3, -26); x.stroke(); }
  x.restore();
  // neck + head (dips down to the water)
  x.save(); x.translate(-26, -52); x.rotate(-.5 - dip * 1.9);
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(-8, 6); x.lineTo(-10, -30); x.lineTo(8, -32); x.lineTo(12, 8); x.fill();
  x.strokeStyle = '#4a4458'; x.lineWidth = 3; for (let j = 0; j < 3; j++) { x.beginPath(); x.moveTo(-9, -4 - j * 9); x.lineTo(10, -2 - j * 9); x.stroke(); }
  // mane
  x.strokeStyle = '#4a4458'; x.lineWidth = 4; x.beginPath(); x.moveTo(10, 4); x.lineTo(8, -32); x.stroke();
  x.save(); x.translate(-4, -34); x.rotate(.5 + dip * 1.2);
  ell(-8, 0, 15, 10, '#ffffff'); ell(-20, 3, 7, 7, '#5a5468');
  ell(4, -10, 4, 8, '#ffffff', .3); ell(4, -10, 2, 4.5, '#f2b6c9', .3);
  eye(-8, -3, 2.6, t, 9, 6); cheek(-13, 3, 2.4);
  x.restore(); x.restore();
  x.restore();
  // ripple rings when drinking
  if (dip > .5) for (let i = 0; i < 2; i++) { const k = frac((c - 22) / 2 + i / 2); x.strokeStyle = `rgba(255,255,255,${.7 * (1 - k)})`; x.lineWidth = 1.3; x.beginPath(); x.ellipse(zx + 64, 454, 6 + k * 26, 2 + k * 6, 0, 0, 7); x.stroke(); }
}
// ---------- meerkats popping up from their burrow (front left) ----------
function meerkats(t) {
  const d = dusk(t), mx = 196, my = 518;
  ell(mx, my + 4, 64, 15, mix('#c99a5c', '#a7807e', d));
  [0, 1, 2].forEach(i => {
    const c = (t + i * 7) % 40;
    const up = c < 3 ? sstep(c / 3) : c < 26 ? 1 : c < 29 ? 1 - sstep((c - 26) / 3) : 0;
    if (up <= 0) return;
    const bx = mx - 32 + i * 32, h = 46 * up;
    x.save(); x.beginPath(); x.rect(bx - 30, my - 120, 60, 120 + (my - my)); x.clip();
    x.save(); x.translate(bx, my - h + 46);
    const look = Math.sin(TAU * 4 * t / P + i * 2) * .12;
    ell(0, -22, 10, 22, '#e8c38a'); ell(0, -16, 6, 15, '#f7e2b8');
    x.save(); x.translate(0, -46); x.rotate(look);
    ell(0, 0, 10, 10, '#e8c38a'); ell(-5, 3, 5, 4, '#f7e2b8'); C.circ(-9, 2, 1.8, '#5a4440');
    ell(-4, -2, 3.6, 3.2, '#6a5248'); ell(4, -2, 3.6, 3.2, '#6a5248');
    eye(-4, -2, 1.8, t, 21 + i, 5); eye(4, -2, 1.8, t, 21.01 + i, 5);
    C.circ(-9, -7, 2.6, '#c9a06a'); C.circ(9, -7, 2.6, '#c9a06a');
    x.restore();
    // little paws held in front
    ell(-4, -30, 3, 2.4, '#d9b07a'); ell(4, -30, 3, 2.4, '#d9b07a');
    x.restore(); x.restore();
  });
  // burrow holes (front edge over the bodies)
  [0, 1, 2].forEach(i => { ell(mx - 32 + i * 32, my, 13, 5, '#7a5a48'); });
  ell(mx, my + 10, 66, 8, mix('#d9ad66', '#b98a7e', d));
}
// ---------- The Big Four: stand together, breathe slowly, blink, yawn and doze off in turn ----------
const FRIENDS = [
  { fn: S.lion, px: 285, s: .6, flip: true, o: 0 },
  { fn: S.elephant, px: 452, s: .56, flip: true, o: 60 },
  { fn: S.buffalo, px: 642, s: .56, flip: false, o: 120 },
  { fn: S.rhino, px: 792, s: .54, flip: false, o: 180 },
];
// each friend: yawn at o+0..4 s, dozes (eyes closed, z z z) o+4..22 s; plus a normal blink every 5 s
function friend(f, i, t, gy) {
  const c = ((t - f.o) % P + P) % P;
  const yawn = c < 4 ? Math.sin(Math.PI * c / 4) : 0;
  const doze = c >= 4 && c < 22;
  const bl = doze || ((t + i * 1.3) % 5) < .18;
  const breathe = 1 + Math.sin(TAU * 40 * t / P + i) * .012;
  S.setT(t * KLIB + i);
  x.save(); x.translate(f.px, gy);
  x.fillStyle = 'rgba(90,50,40,.2)'; x.beginPath(); x.ellipse(0, 2, 92 * f.s, 9 * f.s, 0, 0, 7); x.fill();
  x.scale((f.flip ? -1 : 1) * f.s, f.s * breathe);
  f.fn(0, false, yawn * .85, bl);
  x.restore();
  if (doze) {
    const u = (c - 4) / 18;
    // z z z float up from the head
    const hx = f.px + (f.flip ? 1 : -1) * 70 * f.s * 1.2, hy = gy - 150 * f.s;
    x.font = C.FONT(14); x.textAlign = 'center'; x.fillStyle = '#7a5a9a';
    [0, 1, 2].forEach(j => {
      const v = frac(u * 3 + j / 3), a = Math.min(1, v * 4, (1 - v) * 3) * Math.min(1, (c - 4) / 1.5, (22 - c) / 1.5);
      x.globalAlpha = Math.max(0, a); x.font = C.FONT(12 + v * 10);
      x.fillText('z', hx + (f.flip ? 1 : -1) * (8 + v * 26), hy - v * 46);
    });
    x.globalAlpha = 1;
  }
}
function friends(t) {
  [0, 1, 2, 3].forEach(i => friend(FRIENDS[i], i, t, 494));
}
// ---------- fireflies at dusk ----------
function fireflies(t) {
  const d = dusk(t), a = clamp((d - .4) / .4); if (a <= 0) return;
  for (let i = 0; i < 16; i++) {
    const fx = hash(i + 900) * W + Math.sin(TAU * 4 * t / P + i) * 30, fy = 360 + hash(i + 930) * 150 + Math.sin(TAU * 6 * t / P + i * 2) * 14;
    const tw = .5 + .5 * Math.sin(TAU * 20 * t / P + i * 3);
    glow(fx, fy, 10, 'rgba(255,240,150,A)', a * tw * .7); C.circ(fx, fy, 1.8, `rgba(255,250,200,${a * tw})`);
  }
}
// ---------- long grass in the front ----------
function frontGrass(t) {
  const d = dusk(t);
  for (let i = 0; i < 70; i++) {
    const gx = (i / 70) * (W + 20) - 10 + hash(i + 1000) * 10, h = 22 + hash(i + 1030) * 26;
    const sw = ph(t, 12, gx / 80) * 5;
    x.strokeStyle = mix(i % 3 ? '#d6a75a' : '#e7bd6c', i % 3 ? '#b88a86' : '#c69c96', d); x.lineWidth = 2.2; x.lineCap = 'round';
    x.beginPath(); x.moveTo(gx, H + 2); x.quadraticCurveTo(gx + sw * .4, H - h * .5, gx + sw, H - h); x.stroke();
  }
}
function duskVeil(t) {
  const d = dusk(t); if (d <= 0) return;
  x.fillStyle = `rgba(110,70,140,${.12 * d})`; x.fillRect(0, HOR - 20, W, H);
}

function draw(t0) {
  const lt = t0, t = TB ? +(process.env.STILL || 0) % P : (t0 + T0) % P;
  // SUBSCRIBE outro: the subscribe pill + badge fade in at DUR-6.5 s over the lower part of the frame (top ≈ y 430). From DUR-9.5 s the
  // whole scene eases up by 110 px so The Big Four, the meerkats and the zebra stand fully above the pill; the front grass stays at the bottom.
  const lift = process.env.SUBSCRIBE ? 110 * sstep((lt - (DUR - 9.5)) / 3) : 0;
  x.save(); if (lift) x.translate(0, -lift);
  sky(t);
  sun(t);
  clouds(t);
  birdsV(t);
  farHills(t);
  plain(t);
  farTrees(t);
  toet(t);
  giraffes(t);
  waterhole(t);
  zebra(t);
  acacia(t);
  friends(t);
  meerkats(t);
  duskVeil(t);
  fireflies(t);
  x.restore();
  frontGrass(t);
  const fin = process.env.FADE || process.env.FADEIN, fout = process.env.FADE || process.env.FADEOUT;
  const f = Math.max(fin ? clamp(1 - lt / 3) : 0, fout ? clamp((lt - (DUR - 6)) / 6) : 0);
  if (f > 0) { x.fillStyle = `rgba(0,0,0,${f})`; x.fillRect(0, 0, W, H); }
}
if (require.main === module) C.run(draw, DUR, {});
