// Calm "Cozy Winter Greenhouse" (90-min calm series, 2027-01-01). Periodic with P seconds (seamless loop).
// A warm little glass greenhouse on a snowy winter afternoon: outside the panes a soft lilac-peach sky, falling snow, snowy hills
// and a quiet road; inside everything is green and cosy. Warm string lights twinkle along the roof beam. On the potting bench:
// a big leafy plant where a ladybird walks slowly up and down a leaf, a cactus with a little pink flower, a snail gliding along the
// bench edge (one slow trip per loop), and seedling trays. A mouse rocks gently in a hanging basket. On the floor: a hedgehog
// gardener with a watering can waters a long trough of tulips (the tulips open after the water, close again slowly), a bunny
// sleeps curled up in a big terracotta pot (ears twitch, z's), a little frog sits in a stone basin with a dripping fountain
// (ripples, throat puff). Two butterflies drift in slow loops and a bumblebee hums a lazy figure-eight. Outside, a robin hops on
// the snowy sill and peeks in; twice per loop Little Truck Toet (electric, no exhaust) drives up the snowy road with a flower pot
// in his box, stops to say hello (a heart floats up) and drives on. Every motion is periodic in P. Own characters; no text.
const C = require('../lib/common');
const T = require('../lib/toet');
const { x, W, H, clamp, lerp, hash } = C;
const P = 240, TAU = Math.PI * 2;
const DUR = +(process.env.DUR || P);
const T0 = +(process.env.T0 || 0);
const TB = !!process.env.THUMBBG;
const ph = (t, m = 1, o = 0) => Math.sin(TAU * m * t / P + o);
const frac = v => v - Math.floor(v);
const sstep = k => { k = clamp(k); return k * k * (3 - 2 * k); };
const INKE = '#3a3a48';
const OUTL = 'rgba(50,70,60,.4)';
const edge = (w = 1.4, col = OUTL) => { x.strokeStyle = col; x.lineWidth = w; x.lineJoin = 'round'; x.stroke(); };
function glow(cx, cy, r, rgb, a) {
  const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`);
  x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
}
function eye(cx, cy, r, t, o = 0, every = 6, col = INKE) {
  const blink = ((t + o * 1.37) % every) < .2;
  if (blink) { x.strokeStyle = col; x.lineWidth = Math.max(1.2, r * .5); x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy, r * .8, .2, Math.PI - .2); x.stroke(); return; }
  C.circ(cx, cy, r, col); C.circ(cx + r * .35, cy - r * .38, r * .4, '#ffffff');
}
const sleepEye = (cx, cy, r, col = INKE) => { x.strokeStyle = col; x.lineWidth = Math.max(1.3, r * .45); x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy - r * .3, r, .35, Math.PI - .35); x.stroke(); };
const smile = (cx, cy, r, w = 2, col = INKE) => { x.strokeStyle = col; x.lineWidth = w; x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy, r, .3, Math.PI - .3); x.stroke(); };
const cheek = (cx, cy, r) => C.circ(cx, cy, r, 'rgba(255,120,150,.45)');
const pulse = (t, every, a, len) => { const u = (t % every) - a; return u < 0 || u > len ? 0 : Math.sin(Math.PI * u / len); };
const ell = (cx, cy, rx, ry, col, rot = 0) => { x.fillStyle = col; x.beginPath(); x.ellipse(cx, cy, rx, ry, rot, 0, 7); x.fill(); };
const rrect = (a, b, w, h, r, col) => { C.rr(a, b, w, h, r); x.fillStyle = col; x.fill(); };
function heart(hx, hy, s, col, a = 1) { x.save(); x.globalAlpha *= a; x.fillStyle = col; x.beginPath(); x.moveTo(hx, hy + 6 * s); x.bezierCurveTo(hx - 12 * s, hy - 4 * s, hx - 6 * s, hy - 12 * s, hx, hy - 5 * s); x.bezierCurveTo(hx + 6 * s, hy - 12 * s, hx + 12 * s, hy - 4 * s, hx, hy + 6 * s); x.fill(); x.restore(); }
const zs = (t, cx, cy, n = 3) => { for (let i = 0; i < n; i++) { const k = frac(t / 4 + i / n); x.save(); x.globalAlpha *= Math.sin(k * Math.PI) * .9; x.font = C.FONT(12 + i * 4); x.fillStyle = '#7d6bb8'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('z', cx + k * 18 + i * 4, cy - k * 34); x.restore(); } };
function leafShape(len, wid, col, vein = 'rgba(255,255,255,.45)') {
  x.fillStyle = col; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(wid, -len * .45, 0, -len); x.quadraticCurveTo(-wid, -len * .45, 0, 0); x.fill();
  x.strokeStyle = vein; x.lineWidth = 1.3; x.beginPath(); x.moveTo(0, -2); x.lineTo(0, -len * .9); x.stroke();
}

// ---------- outside: sky, hills, snow, road ----------
const SILL = 300;          // outside sill / bottom of the big panes
function outside(t) {
  const g = x.createLinearGradient(0, 0, 0, SILL); g.addColorStop(0, '#b9c6ee'); g.addColorStop(.6, '#dcd3f0'); g.addColorStop(1, '#ffe2d2');
  x.fillStyle = g; x.fillRect(0, 0, W, SILL + 30);
  glow(760, 120, 120, '255,236,200', .5); C.circ(760, 120, 26, 'rgba(255,240,210,.9)');
  for (let i = 0; i < 3; i++) { const cx = frac(hash(i + 51) + t / P) * (W + 300) - 150, cy = 60 + i * 38;
    ell(cx, cy, 60, 12, 'rgba(255,255,255,.55)'); ell(cx + 28, cy - 8, 34, 11, 'rgba(255,255,255,.5)'); }
  x.fillStyle = '#e9e6f8'; x.beginPath(); x.moveTo(0, SILL); for (let px = 0; px <= W; px += 12) x.lineTo(px, 214 - 22 * Math.sin(px / 170 + 1) - 8 * Math.sin(px / 53)); x.lineTo(W, SILL); x.closePath(); x.fill();
  for (let i = 0; i < 14; i++) { const px = (i + hash(i + 90) * .8) * W / 14, y = 236 - 22 * Math.sin(px / 170 + 1) + hash(i + 4) * 10; tree(px, y, .45 + hash(i + 7) * .25); }
  x.fillStyle = '#f7f5ff'; x.fillRect(0, 262, W, SILL - 262 + 30);
  x.fillStyle = '#d9d3ec'; x.fillRect(0, 270, W, 18);
}
function tree(px, y, s) {
  x.fillStyle = '#a9b6d6'; x.beginPath(); x.moveTo(px, y - 58 * s); x.lineTo(px - 22 * s, y); x.lineTo(px + 22 * s, y); x.closePath(); x.fill();
  x.fillStyle = 'rgba(255,255,255,.9)'; x.beginPath(); x.moveTo(px, y - 58 * s); x.lineTo(px - 9 * s, y - 34 * s); x.lineTo(px + 9 * s, y - 34 * s); x.closePath(); x.fill();
}
function snow(t, n, sp, r0, a) {
  for (let i = 0; i < n; i++) { const r = r0 + hash(i + 19) * 1.2;
    const py = frac(hash(i + 800) + (sp + i % 3) * t / P) * (SILL + 20) - 10;
    const px = frac(hash(i + 820)) * W + 10 * ph(t, 12 + (i % 4) * 4, i);
    C.circ(px, py, r, `rgba(255,255,255,${a})`); }
}
// Little Truck Toet outside on the road: twice per loop, drives in, stops to say hello, drives on
const S = .34, ROADY = 284;
function toet(t) {
  const u = t % 120; if (u > 60) return;
  let px, moving;
  if (u < 24) { px = lerp(-140, 790, sstep(u / 24)); moving = u < 22.5; }
  else if (u < 34) { px = 790; moving = false; }
  else { px = lerp(790, W + 160, sstep((u - 34) / 24)); moving = u > 34.5; }
  ell(px, ROADY + 2, 56, 4, 'rgba(90,70,130,.2)');
  x.save(); x.translate(px - 75 * S, ROADY - 24 * S); x.scale(S, S); x.translate(-310, -(T.ROAD + 20));
  T.truck({ t: t % 3.6, dist: px / S, moving, bx: 310, box: '#9fe0b8', happy: true, mouth: pulse(u, 1000, 26, 1.2) });
  x.restore();
  // a little flower pot rides in his cargo box
  const bx = px - 6, by = ROADY - 62;
  rrect(bx - 9, by, 18, 14, 3, '#d9825f'); ell(bx, by - 6, 10, 8, '#6cc38a'); C.circ(bx, by - 13, 5, '#ff8fab'); C.circ(bx, by - 13, 2, '#ffe066');
  const hk = (u - 26) / 5; if (hk > 0 && hk < 1) heart(px + 30 + 5 * Math.sin(hk * 6), ROADY - 80 - hk * 40, 1, '#ef6f86', Math.sin(Math.PI * hk));
}
function robin(t) {
  // hops along the outside sill, peeks in, hops back (period 60 s)
  const c = t % 60; let px;
  if (c < 20) px = 160; else if (c < 22) px = lerp(160, 210, sstep((c - 20) / 2)); else if (c < 48) px = 210; else if (c < 50) px = lerp(210, 160, sstep((c - 48) / 2)); else px = 160;
  const hopY = (c > 20 && c < 22) || (c > 48 && c < 50) ? -Math.sin(Math.PI * frac(c)) * 8 : 0;
  const dir = c >= 20 && c < 48 ? 1 : -1, py = SILL - 4 + hopY;
  x.save(); x.translate(px, py); x.scale(dir, 1);
  ell(-14, -10, 10, 4, '#8a6a5a', .4);
  ell(0, -12, 14, 12, '#9a7a62'); ell(4, -9, 9, 8, '#f2795c'); C.circ(9, -24, 8, '#9a7a62'); ell(12, -21, 5, 5, '#f2795c');
  x.fillStyle = '#e8a640'; x.beginPath(); x.moveTo(16, -25); x.lineTo(23, -23); x.lineTo(16, -21); x.closePath(); x.fill();
  eye(11, -26, 1.8, t, 4); x.strokeStyle = '#8a6a5a'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(-2, 0); x.lineTo(-2, 4); x.moveTo(4, 0); x.lineTo(4, 4); x.stroke();
  x.restore();
}

// ---------- the greenhouse frame (in front of the outside) ----------
function frame(t) {
  // warm glass tint
  x.fillStyle = 'rgba(240,250,235,.16)'; x.fillRect(0, 0, W, SILL);
  // inner wall below the panes (low brick wall)
  x.fillStyle = '#e8b796'; x.fillRect(0, SILL, W, 60);
  x.strokeStyle = 'rgba(160,90,60,.28)'; x.lineWidth = 1.5;
  for (let r = 0; r < 4; r++) { const yy = SILL + r * 15; x.beginPath(); x.moveTo(0, yy); x.lineTo(W, yy); x.stroke(); for (let i = 0; i < 25; i++) { const px = i * 40 + (r % 2) * 20; x.beginPath(); x.moveTo(px, yy); x.lineTo(px, yy + 15); x.stroke(); } }
  // mullions + roof bars (white painted wood)
  x.fillStyle = '#fbfaf5';
  for (let i = 0; i <= 8; i++) { const px = i * 120 - 4; x.fillRect(px, 30, 8, SILL - 30); }
  x.fillRect(0, SILL - 8, W, 12); x.fillRect(0, 150, W, 6);
  // roof: arched top bar + condensation
  x.fillStyle = '#fbfaf5'; x.beginPath(); x.moveTo(0, 0); x.lineTo(W, 0); x.lineTo(W, 36); x.quadraticCurveTo(W / 2, 12, 0, 36); x.closePath(); x.fill();
  // snow lying on the outside of the sill
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(0, SILL - 8); for (let px = 0; px <= W; px += 30) x.quadraticCurveTo(px + 15, SILL - 14 - 3 * Math.sin(px), px + 30, SILL - 8); x.lineTo(W, SILL - 4); x.lineTo(0, SILL - 4); x.closePath(); x.fill();
  // soft frost in the top corners of each pane
  for (let i = 0; i < 8; i++) { glow(i * 120 + 12, 40, 26, '255,255,255', .45); glow(i * 120 + 108, 160, 18, '255,255,255', .3); }
  // string lights along the roof
  x.strokeStyle = '#7a8a70'; x.lineWidth = 1.5; x.beginPath(); for (let px = 0; px <= W; px += 8) x.lineTo(px, 40 + 14 * Math.abs(Math.sin(px / 120 * Math.PI))); x.stroke();
  const cols = ['255,214,120', '255,160,170', '160,220,190', '190,180,255'];
  for (let i = 0; i < 24; i++) { const px = 20 + i * 40, py = 42 + 14 * Math.abs(Math.sin(px / 120 * Math.PI)) + 4, k = .55 + .45 * Math.sin(TAU * (i % 3 + 4) * t / P + i);
    glow(px, py, 14, cols[i % 4], .35 * k); C.circ(px, py, 3.6, `rgba(${cols[i % 4]},${(.6 + .4 * k).toFixed(2)})`); }
}
// ---------- hanging basket with a rocking mouse ----------
function basket(cx, t, mouse) {
  const sw = mouse ? .08 * Math.sin(TAU * 20 * t / P) : .03 * Math.sin(TAU * 12 * t / P + 1);
  x.save(); x.translate(cx, 36); x.rotate(sw);
  x.strokeStyle = '#8a7a60'; x.lineWidth = 1.4; [-30, 0, 30].forEach(d => { x.beginPath(); x.moveTo(0, 0); x.lineTo(d, 104); x.stroke(); });
  // trailing ivy
  for (let i = 0; i < 5; i++) { const lx = -34 + i * 17; for (let j = 0; j < 4; j++) { x.save(); x.translate(lx + 3 * Math.sin(j + i), 116 + j * 12); x.rotate(Math.PI + (j % 2 ? .5 : -.5)); leafShape(12, 7, j % 2 ? '#78c48c' : '#5fae78'); x.restore(); } }
  ell(0, 108, 40, 14, '#c9935e'); x.beginPath(); x.ellipse(0, 108, 40, 14, 0, 0, 7); edge(1.2);
  if (mouse) {
    ell(0, 98, 14, 11, '#b8b2c8'); C.circ(-8, 88, 6, '#b8b2c8'); C.circ(8, 88, 6, '#b8b2c8'); C.circ(-8, 88, 3, '#f6b8c8'); C.circ(8, 88, 3, '#f6b8c8');
    C.circ(0, 96, 10, '#c8c2d8'); eye(-4, 94, 1.8, t, 2); eye(4, 94, 1.8, t, 2.01); C.circ(0, 99, 1.6, '#e8789a'); cheek(-7, 99, 2); cheek(7, 99, 2);
    x.strokeStyle = '#b8b2c8'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(12, 104); x.quadraticCurveTo(28, 112 + 4 * Math.sin(t * 1.4), 30, 98); x.stroke();
  } else { [-18, 0, 18].forEach((d, i) => { C.circ(d, 96, 8, ['#ff8fab', '#ffd166', '#c3a6ff'][i]); C.circ(d, 96, 3, '#fff3c4'); }); }
  rrect(-40, 104, 80, 6, 3, 'rgba(0,0,0,.08)');
  x.restore();
}
// ---------- potting bench ----------
const BY = 334;   // bench top
function bench(t) {
  rrect(180, BY, 600, 14, 4, '#b98a5e'); x.fillStyle = '#a07450'; [196, 760].forEach(px => x.fillRect(px, BY + 14, 12, 96));
  rrect(190, BY + 74, 580, 10, 3, '#a8805a');
  // seedling trays on the lower shelf
  for (let i = 0; i < 3; i++) { const tx = 260 + i * 180; rrect(tx, BY + 60, 120, 14, 3, '#7a5a44');
    for (let j = 0; j < 6; j++) { const sx = tx + 10 + j * 19, sw = .15 * Math.sin(TAU * 8 * t / P + j + i); x.save(); x.translate(sx, BY + 60); x.rotate(sw); x.strokeStyle = '#5fae78'; x.lineWidth = 2; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -12); x.stroke();
      x.save(); x.translate(0, -12); x.rotate(-.9); leafShape(9, 5, '#7fd09a'); x.restore(); x.save(); x.translate(0, -12); x.rotate(.9); leafShape(9, 5, '#7fd09a'); x.restore(); x.restore(); } }
}
function pot(cx, by, w, h, col = '#d9825f') {
  x.fillStyle = col; x.beginPath(); x.moveTo(cx - w / 2, by - h); x.lineTo(cx + w / 2, by - h); x.lineTo(cx + w * .38, by); x.lineTo(cx - w * .38, by); x.closePath(); x.fill();
  rrect(cx - w / 2 - 4, by - h - 6, w + 8, 12, 4, col); x.fillStyle = 'rgba(255,255,255,.18)'; x.fillRect(cx - w / 2 + 6, by - h + 10, 6, h - 16);
}
function bigPlant(t) {
  const cx = 300; pot(cx, BY, 66, 52, '#cf7a58');
  const L = [[-1.1, 92, 34], [-.55, 112, 40], [0, 120, 42], [.55, 108, 40], [1.1, 88, 34], [-.25, 80, 30], [.3, 84, 30]];
  L.forEach(([a, len, wid], i) => { x.save(); x.translate(cx, BY - 54); x.rotate(a + .04 * Math.sin(TAU * 6 * t / P + i)); x.strokeStyle = '#4f9a68'; x.lineWidth = 3; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -len * .3); x.stroke();
    x.translate(0, -len * .3); leafShape(len * .7, wid, i % 2 ? '#5fb37b' : '#4fa36d'); x.restore(); });
  // the ladybird walks slowly up and down the middle leaf (one round trip per 60 s)
  const k = sstep(Math.abs(((t % 60) / 30) - 1)), a = 0 + .04 * Math.sin(TAU * 6 * t / P + 2);
  x.save(); x.translate(cx, BY - 54); x.rotate(a); x.translate(0, -36 - k * 70);
  const up = (t % 60) < 30 ? 1 : -1; x.rotate(up > 0 ? 0 : Math.PI);
  ell(0, 0, 8, 10, '#e8453c'); x.strokeStyle = INKE; x.lineWidth = 1; x.beginPath(); x.moveTo(0, -9); x.lineTo(0, 9); x.stroke();
  [[-4, -2], [4, 3], [-3, 5], [4, -4]].forEach(([a2, b]) => C.circ(a2, b, 1.6, INKE)); C.circ(0, -11, 5, '#3a3a48'); C.circ(-2, -12, 1.2, '#fff'); C.circ(2, -12, 1.2, '#fff');
  x.restore();
}
function cactus(t) {
  const cx = 452; pot(cx, BY, 44, 34, '#7fb6e0');
  ell(cx, BY - 60, 16, 30, '#7ec49a'); x.beginPath(); x.ellipse(cx, BY - 60, 16, 30, 0, 0, 7); edge(1.2);
  ell(cx - 20, BY - 56, 7, 12, '#7ec49a', -.4); ell(cx + 20, BY - 64, 7, 12, '#7ec49a', .4);
  eye(cx - 6, BY - 62, 2.4, t, 3); eye(cx + 6, BY - 62, 2.4, t, 3.01); smile(cx, BY - 56, 4, 1.5); cheek(cx - 10, BY - 56, 2.6); cheek(cx + 10, BY - 56, 2.6);
  const op = .7 + .3 * Math.sin(TAU * 4 * t / P);
  for (let i = 0; i < 5; i++) { x.save(); x.translate(cx, BY - 92); x.rotate(i / 5 * TAU); ell(0, -5 * op, 3.4, 6 * op, '#ff8fb1'); x.restore(); } C.circ(cx, BY - 92, 3, '#ffe066');
}
function shelfPots(t) {
  // a row of small herb pots + a teapot-shaped watering can on the right side of the bench
  [[560, '#e7b35c', '#7fd09a'], [610, '#cf7a58', '#9ad67a'], [660, '#c3a6ff', '#6cc38a']].forEach(([cx, pc, lc], i) => { pot(cx, BY, 34, 26, pc);
    for (let j = 0; j < 5; j++) { x.save(); x.translate(cx, BY - 30); x.rotate(-1 + j * .5 + .06 * Math.sin(TAU * 10 * t / P + j + i)); leafShape(22 + (j % 2) * 6, 7, lc); x.restore(); } });
  // a little plant stick with a heart
  x.fillStyle = '#fff8e8'; x.fillRect(716, BY - 34, 4, 34); heart(718, BY - 40, .9, '#ff8fab');
}
// the snail glides along the bench edge: one slow trip per loop (out on the left, back in on the right)
function snail(t) {
  const k = t / P, px = lerp(830, 140, k), py = BY + 2;
  if (px < 186 || px > 780) return;
  x.save(); x.translate(px, py);
  ell(0, -4, 22, 5, '#d7c8a8'); x.beginPath(); x.ellipse(0, -4, 22, 5, 0, 0, 7); edge(1);
  C.circ(4, -16, 12, '#c9a0e0'); x.strokeStyle = '#8a6ab0'; x.lineWidth = 2; x.beginPath(); for (let a = 0; a < 10; a += .2) x.lineTo(4 + Math.cos(a) * (12 - a), -16 + Math.sin(a) * (12 - a)); x.stroke();
  C.circ(-18, -10, 6, '#e3d6b8'); x.strokeStyle = '#c8b896'; x.lineWidth = 1.6; [-1, 1].forEach(d => { x.beginPath(); x.moveTo(-20, -14); x.lineTo(-24 + d * 4, -24 + 1.5 * Math.sin(t * 2 + d)); x.stroke(); C.circ(-24 + d * 4, -24 + 1.5 * Math.sin(t * 2 + d), 2, '#c8b896'); });
  eye(-20, -11, 1.5, t, 6); smile(-18, -8, 2, 1);
  x.restore();
}
// ---------- floor ----------
const FY = 430;
function floor() {
  x.fillStyle = '#efd8c0'; x.fillRect(0, SILL + 60, W, FY - SILL - 60);
  x.fillStyle = '#e2b998'; x.fillRect(0, FY, W, H - FY);
  x.strokeStyle = 'rgba(150,90,60,.22)'; x.lineWidth = 1.5;
  for (let r = 0; r < 4; r++) { const yy = FY + r * 28; x.beginPath(); x.moveTo(0, yy); x.lineTo(W, yy); x.stroke(); for (let i = 0; i < 17; i++) { const px = i * 60 + (r % 2) * 30; x.beginPath(); x.moveTo(px, yy); x.lineTo(px, yy + 28); x.stroke(); } }
}
// stone basin with a dripping spout and a little frog
function basin(t) {
  const cx = 110, cy = 470;
  rrect(cx - 4, cy - 110, 8, 90, 3, '#b8b6c4'); rrect(cx - 4, cy - 112, 34, 8, 4, '#b8b6c4');
  for (let i = 0; i < 2; i++) { const k = frac(t / 2 + i / 2); C.circ(cx + 26, cy - 100 + k * 80, 3, `rgba(120,190,240,${(.9 * (1 - k * .3)).toFixed(2)})`); }
  ell(cx, cy, 74, 22, '#c9c6d6'); ell(cx, cy - 4, 62, 15, '#9fd3ee');
  for (let i = 0; i < 2; i++) { const k = frac(t / 2 + i / 2 + .5); x.strokeStyle = `rgba(255,255,255,${(.8 * (1 - k)).toFixed(2)})`; x.lineWidth = 1.5; x.beginPath(); x.ellipse(cx + 26, cy - 6, 8 + k * 26, 3 + k * 7, 0, 0, 7); x.stroke(); }
  ell(cx - 26, cy - 6, 16, 6, '#6cc38a'); ell(cx - 26, cy - 6, 3, 6, '#9fd3ee', .5);
  // frog on the lily pad, throat puffs every 12 s
  const fx = cx - 26, fy = cy - 14, puff = pulse(t, 12, 3, 1.6);
  ell(fx, fy, 14, 10, '#7cc66e'); ell(fx, fy + 4, 6 + puff * 4, 4 + puff * 3, '#e9f5c8');
  C.circ(fx - 7, fy - 9, 5, '#7cc66e'); C.circ(fx + 7, fy - 9, 5, '#7cc66e'); eye(fx - 7, fy - 9, 2.4, t, 1); eye(fx + 7, fy - 9, 2.4, t, 1.01); smile(fx, fy - 2, 5, 1.4); cheek(fx - 10, fy - 2, 2.4); cheek(fx + 10, fy - 2, 2.4);
}
// big terracotta pot with a sleeping bunny curled up in it
function bunnyPot(t) {
  const cx = 300, by = 520;
  ell(cx, by + 2, 70, 8, 'rgba(120,70,50,.18)');
  x.fillStyle = '#d9825f'; x.beginPath(); x.moveTo(cx - 60, by - 64); x.lineTo(cx + 60, by - 64); x.lineTo(cx + 46, by); x.lineTo(cx - 46, by); x.closePath(); x.fill();
  // the bunny (in the pot, above the rim)
  const br = 1 + .03 * Math.sin(TAU * 60 * t / P);
  x.save(); x.translate(cx, by - 70); x.scale(br, br);
  ell(0, 0, 40, 22, '#fbf8ff'); x.beginPath(); x.ellipse(0, 0, 40, 22, 0, 0, 7); edge(1.1);
  const tw = pulse(t, 30, 10, 1.2) * .4;
  ell(-34, -16, 6, 16, '#fbf8ff', -1.2 - tw); ell(-34, -16, 3, 11, '#ffc8d6', -1.2 - tw); ell(-24, -22, 6, 16, '#fbf8ff', -.9); ell(-24, -22, 3, 11, '#ffc8d6', -.9);
  C.circ(-14, -6, 14, '#fbf8ff'); sleepEye(-18, -6, 3); sleepEye(-8, -6, 3); C.circ(-13, 0, 1.6, '#f08aa6'); cheek(-22, 0, 2.6); cheek(-4, 0, 2.6); C.circ(36, -2, 7, '#ffffff');
  x.restore();
  rrect(cx - 66, by - 72, 132, 14, 5, '#cf7a58'); x.fillStyle = 'rgba(255,255,255,.18)'; x.fillRect(cx - 44, by - 52, 8, 44);
  zs(t, cx + 52, by - 84);
}
// hedgehog gardener + tulip trough: watering every 40 s, the tulips open after the water and close again slowly
const TR = [600, 900];
function trough(t) {
  const c = t % 40, open = c < 8 ? .2 : c < 14 ? lerp(.2, 1, sstep((c - 8) / 6)) : c < 32 ? 1 : lerp(1, .2, sstep((c - 32) / 8));
  const cols = ['#ff8fab', '#ffd166', '#ff9f6b', '#c3a6ff', '#ff6f91', '#8fd3ff', '#ffd166', '#ff8fab'];
  for (let i = 0; i < 8; i++) { const tx = TR[0] + 30 + i * 36, sw = .06 * Math.sin(TAU * 10 * t / P + i), hgt = 56 + (i % 3) * 10;
    x.save(); x.translate(tx, 478); x.rotate(sw);
    x.strokeStyle = '#4f9a68'; x.lineWidth = 3; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -hgt); x.stroke();
    x.save(); x.translate(0, -16); x.rotate(-.5); leafShape(28, 8, '#5fb37b'); x.restore();
    x.translate(0, -hgt); const o = open * .55;
    x.fillStyle = cols[i]; [-1, 0, 1].forEach(d => { x.save(); x.rotate(d * o); x.beginPath(); x.ellipse(d * 3, -8, 7, 13, 0, 0, 7); x.fill(); x.restore(); });
    if (open > .7) C.circ(0, -6, 2.4, 'rgba(255,240,170,.9)');
    x.restore(); }
  rrect(TR[0], 470, TR[1] - TR[0], 46, 8, '#b98a5e'); x.fillStyle = '#a07450'; x.fillRect(TR[0] + 8, 480, TR[1] - TR[0] - 16, 4); x.fillRect(TR[0] + 8, 498, TR[1] - TR[0] - 16, 4);
}
function hedgehog(t) {
  const c = t % 40, pour = c < 2 ? sstep(c / 2) : c < 10 ? 1 : c < 12 ? 1 - sstep((c - 10) / 2) : 0;
  const hx = 520, hy = 470;
  ell(hx, 520, 60, 6, 'rgba(120,70,50,.18)'); rrect(hx - 50, hy, 100, 48, 6, '#c99a6a'); x.fillStyle = '#b3845a'; x.fillRect(hx - 42, hy + 14, 84, 4); x.fillRect(hx - 42, hy + 30, 84, 4);
  x.save(); x.translate(hx, hy);
  // spines
  x.fillStyle = '#8a6a52'; x.beginPath(); for (let i = 0; i <= 14; i++) { const a = Math.PI + i / 14 * Math.PI, r = i % 2 ? 40 : 50; x.lineTo(-6 + Math.cos(a) * r, -30 + Math.sin(a) * r * .9); } x.closePath(); x.fill();
  ell(-6, -24, 38, 28, '#a98466');
  ell(18, -26, 22, 20, '#f1d6b8'); x.beginPath(); x.ellipse(18, -26, 22, 20, 0, 0, 7); edge(1);
  ell(38, -22, 8, 6, '#f1d6b8'); C.circ(45, -23, 3.2, '#3a3a48');
  eye(22, -32, 2.6, t, 8); cheek(24, -20, 3); smile(30, -20, 4, 1.4);
  C.circ(4, -48, 5, '#f1d6b8');
  // little gardening hat
  ell(10, -48, 22, 6, '#ffd166'); ell(10, -54, 13, 9, '#ffd166'); rrect(-2, -56, 24, 4, 2, '#ff8fab');
  ell(-14, 0, 9, 5, '#8a6a52'); ell(10, 0, 9, 5, '#8a6a52');
  // watering can, tilts to pour into the trough
  x.save(); x.translate(44, -28); x.rotate(-.1 + pour * .55);
  rrect(0, -14, 34, 28, 8, '#8fc8e8'); x.strokeStyle = '#6aa8cc'; x.lineWidth = 3; x.beginPath(); x.arc(17, -14, 11, Math.PI, 0); x.stroke();
  x.fillStyle = '#8fc8e8'; x.beginPath(); x.moveTo(30, 4); x.lineTo(58, -10); x.lineTo(60, -6); x.lineTo(32, 10); x.closePath(); x.fill(); rrect(56, -14, 8, 10, 3, '#6aa8cc');
  x.restore(); ell(48, -20, 6, 5, '#f1d6b8');
  x.restore();
  if (pour > .5) for (let i = 0; i < 7; i++) { const k = frac(t * 1.4 + i / 7); C.circ(hx + 103 + k * 14 + (i % 3) * 4, hy - 8 + k * 18, 2.2, 'rgba(110,180,240,.85)'); }
}
// ---------- butterflies + bee ----------
function butterfly(px, py, t, c1, c2, o) {
  const f = Math.abs(Math.sin(t * 5 + o));
  x.save(); x.translate(px, py);
  [-1, 1].forEach(d => { x.save(); x.scale(d * (.3 + .7 * f), 1); ell(8, -6, 10, 9, c1, -.4); ell(7, 6, 7, 6, c2, .3); C.circ(9, -6, 3, 'rgba(255,255,255,.6)'); x.restore(); });
  ell(0, 0, 2.4, 9, '#5a4a6a'); x.strokeStyle = '#5a4a6a'; x.lineWidth = 1; x.beginPath(); x.moveTo(-1, -8); x.lineTo(-4, -14); x.moveTo(1, -8); x.lineTo(4, -14); x.stroke();
  x.restore();
}
function flyers(t) {
  const a = TAU * t / P;
  butterfly(480 + 170 * Math.sin(a * 2), 210 + 50 * Math.sin(a * 6 + 1), t, '#ffb3c8', '#ffd6e2', 0);
  butterfly(380 + 200 * Math.sin(a * 3 + 2), 160 + 60 * Math.sin(a * 4 + .5), t, '#a8d8ff', '#d6ecff', 1.3);
  // bumblebee: lazy figure-eight over the tulips
  const bx = 750 + 120 * Math.sin(a * 4), by = 380 + 26 * Math.sin(a * 8);
  x.save(); x.translate(bx, by); x.scale(Math.cos(a * 4) >= 0 ? 1 : -1, 1);
  const wf = .6 + .4 * Math.abs(Math.sin(t * 20));
  ell(-3, -10, 7, 9 * wf, 'rgba(220,240,255,.85)', -.4); ell(4, -10, 7, 9 * wf, 'rgba(220,240,255,.85)', .4);
  ell(0, 0, 13, 9, '#ffd166'); x.fillStyle = '#4a3a3a'; [-4, 3].forEach(d => x.fillRect(d, -8, 3.5, 16));
  C.circ(11, -1, 6, '#4a3a3a'); C.circ(13, -2, 1.5, '#fff'); x.restore();
}

function draw(t0) {
  const lt = t0, t = TB ? +(process.env.STILL || 0) % P : (t0 + T0) % P;
  const lift = process.env.SUBSCRIBE ? 96 * sstep((lt - (DUR - 9.5)) / 3) : 0;
  x.save();
  outside(t); snow(t, 40, 3, 1, .7); toet(t); robin(t);
  frame(t);
  x.save(); if (lift) x.translate(0, -lift);
  basket(150, t, false); basket(840, t, true);
  floor(); bench(t); bigPlant(t); cactus(t); shelfPots(t); snail(t);
  basin(t); bunnyPot(t); trough(t); hedgehog(t); flyers(t);
  x.restore();
  x.restore();
  const fin = process.env.FADE || process.env.FADEIN, fout = process.env.FADE || process.env.FADEOUT;
  const f = Math.max(fin ? clamp(1 - lt / 3) : 0, fout ? clamp((lt - (DUR - 6)) / 6) : 0);
  if (f > 0) { x.fillStyle = `rgba(0,0,0,${f})`; x.fillRect(0, 0, W, H); }
}
if (require.main === module) C.run(draw, DUR, {});
