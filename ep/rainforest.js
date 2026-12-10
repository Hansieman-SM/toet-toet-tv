// Calm "Rainforest at Dusk" (90-min calm series). Periodic with P seconds (seamless loop).
// A soft pastel rainforest at dusk: peach-lilac sky with a sleepy crescent moon and the first stars, layered misty jungle hills with
// drifting mist bands; a gentle waterfall tumbles over mossy rocks into a calm pool with ripple rings and lily pads. A little green
// tree frog sits on a lily pad and puffs its throat now and then; a sloth hangs from a big branch, blinks slowly and waves one arm
// every minute; a toucan on a branch tilts its head; a baby monkey swings slowly on a vine; a jaguar cub sleeps on a mossy log
// (breathing, tail tip twitching); a hummingbird hovers at the flowers and darts from one to the other; blue butterflies flutter in
// lazy loops, fireflies twinkle, and now and then a soft drizzle falls and stops again. Big leaves sway in the corners.
// Everything moves slowly; eyes blink; no text. Own characters and drawings.
const C = require('../lib/common');
const { x, W, H, clamp, lerp, hash, mix } = C;
const P = 240, TAU = Math.PI * 2;
const DUR = +(process.env.DUR || P);
const T0 = +(process.env.T0 || 0);
const TB = !!process.env.THUMBBG;
const ph = (t, m = 1, o = 0) => Math.sin(TAU * m * t / P + o);
const frac = v => v - Math.floor(v);
const sstep = k => { k = clamp(k); return k * k * (3 - 2 * k); };
const INKE = '#3e3550';
const OUTL = 'rgba(60,45,80,.35)';
const edge = (w = 1.4) => { x.strokeStyle = OUTL; x.lineWidth = w; x.stroke(); };
function glow(cx, cy, r, rgb, a) {
  const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`);
  x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
}
// blink period must divide 240 so the loop stays seamless
function eye(cx, cy, r, t, o = 0, every = 6) {
  const blink = ((t + o * 1.37) % every) < .2;
  if (blink) { x.strokeStyle = INKE; x.lineWidth = Math.max(1.2, r * .5); x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy, r * .8, .2, Math.PI - .2); x.stroke(); return; }
  C.circ(cx, cy, r, INKE); C.circ(cx + r * .35, cy - r * .38, r * .4, '#ffffff');
}
const sleepEye = (cx, cy, r) => { x.strokeStyle = INKE; x.lineWidth = Math.max(1.3, r * .45); x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy - r * .3, r, .35, Math.PI - .35); x.stroke(); };
const smile = (cx, cy, r, w = 2) => { x.strokeStyle = INKE; x.lineWidth = w; x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy, r, .3, Math.PI - .3); x.stroke(); };
const cheek = (cx, cy, r) => C.circ(cx, cy, r, 'rgba(255,120,150,.4)');
const pulse = (t, every, a, len) => { const u = (t % every) - a; return u < 0 || u > len ? 0 : Math.sin(Math.PI * u / len); };
const leaf = (cx, cy, len, wid, ang, col, vein = 'rgba(255,255,255,.35)') => {
  x.save(); x.translate(cx, cy); x.rotate(ang); x.fillStyle = col; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(len * .5, -wid, len, 0); x.quadraticCurveTo(len * .5, wid, 0, 0); x.fill();
  x.strokeStyle = vein; x.lineWidth = 1.4; x.beginPath(); x.moveTo(2, 0); x.lineTo(len * .92, 0); x.stroke(); x.restore(); };

// ---------- sky + far jungle ----------
function sky(t) {
  const g = x.createLinearGradient(0, 0, 0, 330); g.addColorStop(0, '#8d86c9'); g.addColorStop(.5, '#d6a8c8'); g.addColorStop(1, '#ffd2b0');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 16; i++) { const sx = hash(i + 10) * W, sy = 14 + hash(i + 40) * 110; C.circ(sx, sy, .9 + hash(i) * .9, `rgba(255,250,230,${(.3 + .4 * (.5 + .5 * ph(t, 16 + i * 4, i))).toFixed(3)})`); }
  // sleepy crescent moon
  const mx = 640, my = 66; glow(mx, my, 60, '255,245,210', .35);
  C.circ(mx, my, 24, '#fff6d6'); C.circ(mx + 11, my - 7, 21, '#a99acb');
  sleepEye(mx - 11, my - 1, 3); smile(mx - 10, my + 8, 3.6, 1.5);
  // drifting soft clouds
  for (let i = 0; i < 3; i++) { const cx = frac(hash(i + 3) + t * (1 + i) / P) * (W + 240) - 120, cy = 92 + i * 34;
    x.fillStyle = 'rgba(255,230,235,.55)'; x.beginPath(); [[0, 0, 16], [20, -8, 22], [42, 0, 16], [62, 3, 10]].forEach(([a, b, r]) => { x.moveTo(cx + a + r, cy + b); x.arc(cx + a, cy + b, r, 0, 7); }); x.fill(); }
  // layered jungle hills with bumpy tree tops
  [[236, '#a9bfcf', 30, 22, 7], [266, '#90b3b6', 40, 28, 21], [300, '#79a59f', 52, 34, 33]].forEach(([y, col, bw, bh, seed]) => {
    x.fillStyle = col; x.beginPath(); x.moveTo(0, H); x.lineTo(0, y);
    for (let a = 0; a <= W + bw; a += bw) { const h = bh * (.6 + .5 * hash(seed + a)); x.quadraticCurveTo(a + bw / 2, y - h * 1.6, a + bw, y + (hash(seed + a + 1) - .5) * 8); }
    x.lineTo(W, H); x.fill(); });
  // two tall jungle trees with leaf crowns (mid distance)
  [[44, 330, 1], [900, 330, -1]].forEach(([tx, ty, d], j) => {
    x.strokeStyle = '#8b7a6a'; x.lineWidth = 12; x.lineCap = 'round'; x.beginPath(); x.moveTo(tx, ty + 80); x.quadraticCurveTo(tx + d * 10, ty - 60, tx + d * 4, ty - 150); x.stroke();
    for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + (i - 3.5) * .42 + .04 * ph(t, 4 + i % 3, i + j); leaf(tx + d * 4, ty - 150, 70 + (i % 3) * 14, 16, a, i % 2 ? '#6c9f7c' : '#7fb08b', 'rgba(255,255,255,.25)'); } });
  // mist bands drifting
  for (let i = 0; i < 3; i++) { const off = frac(t * (2 + i) / P + i * .3) * W;
    x.fillStyle = `rgba(255,240,245,${.1 + i * .03})`;
    [-W, 0].forEach(o => { x.beginPath(); x.ellipse(off + o + W / 2, 262 + i * 24, W * .4, 9, 0, 0, 7); x.fill(); }); }
}
// ---------- waterfall + pool ----------
const POOL = 430;
function waterfall(t) {
  // mossy rock cliff
  x.fillStyle = '#7d8a87'; x.beginPath(); x.moveTo(250, POOL); x.lineTo(262, 250); x.quadraticCurveTo(300, 214, 350, 222); x.quadraticCurveTo(400, 214, 440, 248); x.lineTo(452, POOL); x.fill();
  x.fillStyle = '#8fa29a'; [[268, 300, 30], [430, 320, 28], [282, 380, 34], [424, 392, 30]].forEach(([a, b, r]) => { x.beginPath(); x.ellipse(a, b, r, r * .8, 0, 0, 7); x.fill(); });
  x.fillStyle = '#9ccf9a'; [[300, 222, 30], [400, 224, 34], [262, 262, 16], [440, 262, 14]].forEach(([a, b, r]) => { x.beginPath(); x.ellipse(a, b, r, 8, 0, 0, 7); x.fill(); });
  // falling water with moving streaks
  const X0 = 316, X1 = 390;
  const wg = x.createLinearGradient(0, 230, 0, POOL); wg.addColorStop(0, '#cdeef5'); wg.addColorStop(1, '#a8dcec');
  x.fillStyle = wg; x.beginPath(); x.moveTo(X0, 232); x.quadraticCurveTo(X0 - 6, 330, X0 - 12, POOL); x.lineTo(X1 + 12, POOL); x.quadraticCurveTo(X1 + 6, 330, X1, 232); x.fill();
  x.save(); x.beginPath(); x.moveTo(X0, 232); x.quadraticCurveTo(X0 - 6, 330, X0 - 12, POOL); x.lineTo(X1 + 12, POOL); x.quadraticCurveTo(X1 + 6, 330, X1, 232); x.clip();
  x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = 2.4; x.lineCap = 'round';
  for (let i = 0; i < 14; i++) { const sx = X0 + 4 + (i / 13) * (X1 - X0 - 8), k = frac(hash(i + 7) + t * 60 / P), sy = 232 + k * 220;
    x.beginPath(); x.moveTo(sx + (sy - 232) * (sx - 353) / 900, sy); x.lineTo(sx + (sy + 26 - 232) * (sx - 353) / 900, sy + 26); x.stroke(); }
  x.restore();
  // little smiling rock at the top of the fall
  C.circ(352, 226, 13, '#8fa29a'); eye(347, 224, 1.8, t, 2, 8); eye(357, 224, 1.8, t, 2.02, 8); smile(352, 229, 3, 1.2);
}
function pool(t) {
  const pg = x.createLinearGradient(0, POOL - 10, 0, H); pg.addColorStop(0, '#9bd3e0'); pg.addColorStop(1, '#7cbcd0');
  x.fillStyle = '#6e9a74'; x.fillRect(0, POOL - 16, W, H);   // river bank
  x.fillStyle = pg; x.beginPath(); x.ellipse(430, POOL + 64, 470, 74, 0, 0, 7); x.fill();
  // foam where the water lands
  for (let i = 0; i < 8; i++) { const a = 300 + i * 14, b = POOL + 4 + Math.sin(TAU * t / 3 + i) * 2; C.circ(a, b, 6 + (i % 3) * 2, 'rgba(255,255,255,.85)'); }
  // ripple rings
  for (let i = 0; i < 3; i++) { const k = frac(t * 20 / P + i / 3), r = 30 + k * 160;
    x.strokeStyle = `rgba(255,255,255,${(.45 * (1 - k)).toFixed(3)})`; x.lineWidth = 2; x.beginPath(); x.ellipse(352, POOL + 22, r, r * .16, 0, 0, 7); x.stroke(); }
  // sparkle lines
  for (let i = 0; i < 10; i++) { const a = 120 + hash(i + 81) * 640, b = POOL + 40 + hash(i + 91) * 70, s = .5 + .5 * ph(t, 30 + i * 6, i);
    x.strokeStyle = `rgba(255,255,255,${(.25 + .35 * s).toFixed(3)})`; x.lineWidth = 2; x.beginPath(); x.moveTo(a - 10, b); x.lineTo(a + 10, b); x.stroke(); }
}
function lilyPad(cx, cy, r, ang = .3) {
  x.fillStyle = '#7cc47f'; x.beginPath(); x.moveTo(cx, cy); x.ellipse(cx, cy, r, r * .36, 0, ang, TAU - .2 + ang); x.closePath(); x.fill(); edge(1.2);
  x.strokeStyle = 'rgba(255,255,255,.3)'; x.lineWidth = 1.2; for (let k = 0; k < 5; k++) { const a = ang + .5 + k * 1.1; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(a) * r * .9, cy + Math.sin(a) * r * .32); x.stroke(); }
}
function lotus(cx, cy, t) {
  const o = .5 + .5 * ph(t, 4);
  [[-1, .9], [1, .9], [-.5, 1], [.5, 1], [0, 1.1]].forEach(([d, h]) => { x.save(); x.translate(cx, cy); x.rotate(d * (.5 + o * .1)); x.fillStyle = '#ffc6dc'; x.beginPath(); x.ellipse(0, -11 * h, 5.5, 12 * h, 0, 0, 7); x.fill(); x.restore(); });
  C.circ(cx, cy - 3, 3.4, '#ffe28a');
}
// ---------- frog on a lily pad ----------
function frog(t) {
  const cx = 610, cy = POOL + 58, bob = ph(t, 12) * 1.5;
  lilyPad(cx, cy + 6, 46);
  const puff = pulse(t, 20, 8, 2.2);
  x.save(); x.translate(cx, cy + bob);
  // back legs
  x.fillStyle = '#86d27a'; x.beginPath(); x.ellipse(-20, -2, 14, 8, -.3, 0, 7); x.ellipse(20, -2, 14, 8, .3, 0, 7); x.fill();
  // throat puff
  if (puff > 0) { C.circ(0, -10, 10 + puff * 9, 'rgba(255,236,190,.95)'); }
  x.fillStyle = '#9ade8a'; x.beginPath(); x.ellipse(0, -18, 24, 18, 0, 0, 7); x.fill(); edge(1.2);
  x.fillStyle = '#c9f2b8'; x.beginPath(); x.ellipse(0, -12, 14, 9, 0, 0, 7); x.fill();
  // eyes on top
  C.circ(-12, -34, 9, '#9ade8a'); C.circ(12, -34, 9, '#9ade8a');
  eye(-12, -34, 4.6, t, 1, 6); eye(12, -34, 4.6, t, 1.02, 6);
  smile(0, -20, 9, 1.8); cheek(-16, -18, 3.4); cheek(16, -18, 3.4);
  x.fillStyle = '#86d27a'; [-1, 1].forEach(d => { x.beginPath(); x.ellipse(d * 12, -2, 6, 4, 0, 0, 7); x.fill(); });
  x.restore();
}
// ---------- big branch with a sloth (top right) ----------
function branchRight(t) {
  x.strokeStyle = '#8a6a55'; x.lineWidth = 22; x.lineCap = 'round'; x.beginPath(); x.moveTo(W + 20, 86); x.quadraticCurveTo(820, 70, 640, 112); x.stroke();
  x.strokeStyle = '#a07e66'; x.lineWidth = 8; x.beginPath(); x.moveTo(W + 20, 80); x.quadraticCurveTo(820, 64, 650, 106); x.stroke();
  for (let i = 0; i < 9; i++) leaf(680 + i * 32, 92 - i * 1.6 + (i % 2) * 10, 40 + (i % 3) * 8, 13, (i % 2 ? .9 : 2.2) + .06 * ph(t, 6, i), i % 2 ? '#6fae7e' : '#82be8b');
  // hanging vines
  [[700, 110], [860, 82]].forEach(([vx, vy], i) => { const sw = 8 * ph(t, 4 + i * 2, i); x.strokeStyle = '#6f9c6c'; x.lineWidth = 3; x.beginPath(); x.moveTo(vx, vy); x.quadraticCurveTo(vx + sw * .5, vy + 70, vx + sw, vy + 130); x.stroke();
    for (let k = 1; k < 5; k++) leaf(vx + sw * k / 5, vy + k * 26, 14, 6, 1.2 + (k % 2) * .8, '#86c08a'); });
}
function sloth(t) {
  const cx = 790, top = 82, sw = .04 * ph(t, 6);
  const wave = pulse(t, 60, 40, 5);
  x.save(); x.translate(cx, top); x.rotate(sw);
  // arms/legs hooked over the branch
  x.strokeStyle = '#b39c86'; x.lineWidth = 12; x.lineCap = 'round';
  x.beginPath(); x.moveTo(-26, 4); x.lineTo(-30, 50); x.moveTo(26, 4); x.lineTo(28, 52); x.moveTo(-14, 2); x.lineTo(-18, 60); x.stroke();
  // waving arm
  x.save(); x.translate(18, 4); x.rotate(-.1 - wave * .9 + wave * .25 * Math.sin(TAU * t)); x.beginPath(); x.moveTo(0, 0); x.lineTo(4, 58); x.stroke(); x.restore();
  // body
  x.fillStyle = '#c8b29b'; x.beginPath(); x.ellipse(0, 70, 32, 40, 0, 0, 7); x.fill(); edge(1.2);
  // head (upside-down hang: head at the bottom, looking at us)
  C.circ(0, 112, 26, '#c8b29b'); x.fillStyle = '#f2e6d4'; x.beginPath(); x.ellipse(0, 114, 20, 16, 0, 0, 7); x.fill();
  x.fillStyle = '#8a7360'; x.beginPath(); x.ellipse(-9, 112, 8, 5, -.4, 0, 7); x.ellipse(9, 112, 8, 5, .4, 0, 7); x.fill();
  eye(-9, 112, 2.8, t, 3, 12); eye(9, 112, 2.8, t, 3.02, 12);
  C.circ(0, 120, 3, INKE); smile(0, 122, 5, 1.6); cheek(-15, 121, 3); cheek(15, 121, 3);
  x.restore();
}
// ---------- toucan on a branch (top left) ----------
function branchLeft(t) {
  x.strokeStyle = '#8a6a55'; x.lineWidth = 18; x.lineCap = 'round'; x.beginPath(); x.moveTo(-20, 150); x.quadraticCurveTo(110, 130, 214, 160); x.stroke();
  for (let i = 0; i < 7; i++) leaf(40 + i * 26, 146 + (i % 2) * 8, 36, 12, (i % 2 ? 1.0 : 2.3) + .06 * ph(t, 6, i + 3), i % 2 ? '#6fae7e' : '#82be8b');
}
function toucan(t) {
  const cx = 150, cy = 140, tilt = .12 * ph(t, 12) + .18 * pulse(t, 30, 10, 4);
  x.save(); x.translate(cx, cy);
  x.fillStyle = '#4e4a6e'; x.beginPath(); x.moveTo(-6, -4); x.lineTo(-18, 30); x.lineTo(2, 30); x.closePath(); x.fill();
  x.fillStyle = '#56527a'; x.beginPath(); x.ellipse(0, -26, 18, 26, 0, 0, 7); x.fill();
  x.fillStyle = '#fff3c8'; x.beginPath(); x.ellipse(6, -34, 11, 14, 0, 0, 7); x.fill();
  x.fillStyle = '#ffb27a'; C.rr(-10, -4, 6, 6, 2); x.fill(); C.rr(4, -4, 6, 6, 2); x.fill();
  x.save(); x.translate(4, -48); x.rotate(tilt);
  C.circ(0, 0, 14, '#56527a');
  x.fillStyle = '#ffb36b'; x.beginPath(); x.moveTo(8, -6); x.quadraticCurveTo(46, -10, 50, 6); x.quadraticCurveTo(36, 8, 8, 6); x.closePath(); x.fill(); edge(1);
  x.fillStyle = '#ff8fa8'; x.beginPath(); x.moveTo(40, -6); x.quadraticCurveTo(50, -4, 50, 6); x.quadraticCurveTo(44, 6, 40, 4); x.closePath(); x.fill();
  C.circ(2, -3, 6, '#bfe8ff'); eye(2, -3, 2.8, t, 5, 8); cheek(-2, 5, 2.6);
  x.restore(); x.restore();
}
// ---------- baby monkey swinging on a vine ----------
function monkey(t) {
  const px = 520, py = 0, L = 150, a = .28 * Math.sin(TAU * t / 8);
  const ex = px + Math.sin(a) * L, ey = py + Math.cos(a) * L;
  x.strokeStyle = '#6f9c6c'; x.lineWidth = 3.5; x.beginPath(); x.moveTo(px, py); x.lineTo(ex, ey); x.stroke();
  for (let k = 1; k < 6; k++) leaf(px + Math.sin(a) * L * k / 6, py + Math.cos(a) * L * k / 6, 13, 6, (k % 2 ? 0 : Math.PI) + a, '#86c08a');
  x.save(); x.translate(ex, ey); x.rotate(-a * .6);
  // tail curl
  x.strokeStyle = '#a5785c'; x.lineWidth = 4; x.beginPath(); x.moveTo(-4, 34); x.quadraticCurveTo(-26, 44, -22, 26); x.quadraticCurveTo(-18, 18, -12, 24); x.stroke();
  // arm up to the vine
  x.lineWidth = 6; x.lineCap = 'round'; x.beginPath(); x.moveTo(6, 16); x.lineTo(0, -2); x.stroke();
  x.fillStyle = '#b8896a'; x.beginPath(); x.ellipse(0, 28, 13, 16, 0, 0, 7); x.fill();
  x.fillStyle = '#f0d3b5'; x.beginPath(); x.ellipse(0, 32, 8, 10, 0, 0, 7); x.fill();
  C.circ(-14, 4, 6, '#b8896a'); C.circ(14, 4, 6, '#b8896a'); C.circ(-14, 4, 3.2, '#f0d3b5'); C.circ(14, 4, 3.2, '#f0d3b5');
  C.circ(0, 6, 13, '#b8896a'); x.fillStyle = '#f0d3b5'; x.beginPath(); x.ellipse(0, 9, 10, 8, 0, 0, 7); x.fill();
  eye(-4, 5, 2.3, t, 7, 6); eye(4, 5, 2.3, t, 7.02, 6); smile(0, 10, 3.4, 1.4); cheek(-8, 11, 2.4); cheek(8, 11, 2.4);
  x.restore();
}
// ---------- jaguar cub asleep on a mossy log ----------
function cub(t) {
  const cx = 160, cy = POOL + 20, br = 1 + .03 * ph(t, 60);
  x.fillStyle = 'rgba(40,60,50,.2)'; x.beginPath(); x.ellipse(cx, cy + 22, 110, 9, 0, 0, 7); x.fill();
  x.fillStyle = '#a07e66'; C.rr(cx - 104, cy - 6, 208, 28, 14); x.fill(); edge(1.2);
  C.circ(cx + 96, cy + 8, 13, '#c9a689'); x.strokeStyle = 'rgba(120,80,60,.6)'; x.lineWidth = 1.5; x.beginPath(); x.arc(cx + 96, cy + 8, 7, 0, 7); x.stroke();
  x.fillStyle = '#9ccf9a'; [[-70, -6, 30], [-10, -8, 26], [50, -6, 22]].forEach(([a, b, r]) => { x.beginPath(); x.ellipse(cx + a, cy + b, r, 6, 0, 0, 7); x.fill(); });
  x.save(); x.translate(cx - 6, cy - 22); x.scale(br, br);
  // tail with twitching tip
  const tw = .35 * pulse(t, 15, 6, 1.2);
  x.strokeStyle = '#f4c98a'; x.lineWidth = 8; x.lineCap = 'round'; x.beginPath(); x.moveTo(40, 6); x.quadraticCurveTo(66, 14, 70 + tw * 6, -4 - tw * 10); x.stroke();
  C.circ(70 + tw * 6, -4 - tw * 10, 4.4, '#6e5644');
  x.fillStyle = '#f4c98a'; x.beginPath(); x.ellipse(10, 4, 46, 17, 0, 0, 7); x.fill(); edge(1.2);
  // rosette spots
  [[0, -4], [18, 2], [34, -2], [-10, 8], [24, 12]].forEach(([a, b]) => { x.strokeStyle = '#8a6a50'; x.lineWidth = 2; x.beginPath(); x.arc(a, b, 4, .3, 5.6); x.stroke(); });
  // paws + head resting on them
  x.fillStyle = '#f7d7a6'; x.beginPath(); x.ellipse(-30, 16, 14, 6, 0, 0, 7); x.fill();
  C.circ(-34, -2, 20, '#f4c98a');
  C.circ(-48, -18, 6.5, '#f4c98a'); C.circ(-22, -20, 6.5, '#f4c98a'); C.circ(-48, -18, 3.2, '#ffcfa0'); C.circ(-22, -20, 3.2, '#ffcfa0');
  x.fillStyle = '#fff1dc'; x.beginPath(); x.ellipse(-34, 4, 11, 8, 0, 0, 7); x.fill();
  sleepEye(-41, -3, 3); sleepEye(-27, -3, 3); C.circ(-34, 1, 2.2, '#c46a6a'); cheek(-46, 4, 3); cheek(-22, 4, 3);
  x.restore();
  for (let i = 0; i < 3; i++) { const k = frac(t / 4 + i / 3); x.globalAlpha = Math.sin(k * Math.PI) * .7; x.fillStyle = '#ffffff'; x.font = C.FONT(10 + k * 6); x.fillText('z', cx - 50 - k * 10, cy - 54 - k * 30); }
  x.globalAlpha = 1;
}
// ---------- flowers + hummingbird ----------
const FL = [[690, 300], [780, 330]];
function flowers(t) {
  x.strokeStyle = '#5f9a6a'; x.lineWidth = 4; x.beginPath(); x.moveTo(740, POOL - 10); x.quadraticCurveTo(720, 360, FL[0][0], FL[0][1] + 6); x.moveTo(752, POOL - 10); x.quadraticCurveTo(770, 370, FL[1][0], FL[1][1] + 6); x.stroke();
  for (let i = 0; i < 4; i++) leaf(744, POOL - 20 - i * 18, 34, 10, i % 2 ? -.5 : Math.PI + .5, '#79b583');
  FL.forEach(([fx, fy], i) => { const s = 1 + .04 * ph(t, 8, i);
    x.save(); x.translate(fx, fy); x.scale(s, s); x.rotate(i ? .5 : -.5);
    x.fillStyle = i ? '#ff9fb3' : '#ffb36b'; x.beginPath(); x.moveTo(0, 8); x.quadraticCurveTo(-16, -6, -10, -26); x.quadraticCurveTo(-4, -14, 0, -28); x.quadraticCurveTo(4, -14, 10, -26); x.quadraticCurveTo(16, -6, 0, 8); x.fill(); edge(1);
    x.restore(); });
}
function hummingbird(t) {
  // hovers at flower 0 for 15 s, darts to flower 1, hovers 15 s, darts back (period 30 s)
  const u = t % 30, k = u < 13 ? 0 : u < 15 ? sstep((u - 13) / 2) : u < 28 ? 1 : 1 - sstep((u - 28) / 2);
  const hx = lerp(FL[0][0] + 30, FL[1][0] + 30, k), hy = lerp(FL[0][1] - 22, FL[1][1] - 22, k) - Math.sin(k * Math.PI) * 30 + 3 * Math.sin(TAU * t / 2);
  x.save(); x.translate(hx, hy); x.scale(-1, 1);
  const wf = Math.sin(TAU * t * 6);
  x.fillStyle = 'rgba(200,240,255,.6)'; x.beginPath(); x.ellipse(4, -8, 6, 16 * Math.abs(wf) + 3, -.4, 0, 7); x.fill();
  x.fillStyle = '#5fc3a5'; x.beginPath(); x.ellipse(0, 0, 11, 7, -.3, 0, 7); x.fill();
  x.fillStyle = '#4fa58c'; x.beginPath(); x.moveTo(-9, 3); x.lineTo(-20, 8); x.lineTo(-16, 0); x.closePath(); x.fill();
  C.circ(9, -5, 6, '#5fc3a5'); C.circ(10, -2, 3, '#ff8fa8');
  x.strokeStyle = INKE; x.lineWidth = 1.4; x.beginPath(); x.moveTo(14, -5); x.lineTo(28, -3); x.stroke();
  eye(10, -6, 1.6, t, 2, 6);
  x.restore();
}
// ---------- butterflies, fireflies, drizzle, corner leaves ----------
function butterflies(t) {
  [[440, 200, 70, 30, 0, '#9fc8ff'], [250, 330, 60, 26, 2, '#c3b4ff'], [860, 250, 50, 34, 4, '#9fe0ff']].forEach(([bx, by, rx, ry, o, col], i) => {
    const a = TAU * t * (4 + i) / P + o, px = bx + Math.sin(a) * rx, py = by + Math.sin(a * 2) * ry, f = Math.abs(Math.sin(TAU * t + i));
    x.save(); x.translate(px, py); x.rotate(Math.cos(a) * .3); x.scale(1.5, 1.5);
    x.fillStyle = col; [-1, 1].forEach(d => { x.save(); x.scale(d * (.3 + .7 * f), 1); x.beginPath(); x.ellipse(7, -5, 8, 7, -.4, 0, 7); x.ellipse(6, 5, 6, 5, .4, 0, 7); x.fill(); x.restore(); });
    x.fillStyle = INKE; x.beginPath(); x.ellipse(0, 0, 1.6, 7, 0, 0, 7); x.fill();
    x.restore(); });
}
function fireflies(t) {
  for (let i = 0; i < 16; i++) { const k = .5 + .5 * ph(t, 24 + (i % 5) * 6, i * 1.9), fx = hash(i + 500) * W + 14 * ph(t, 4 + i % 3, i), fy = 180 + hash(i + 530) * 240 + 10 * ph(t, 6, i);
    if (k < .35) continue; glow(fx, fy, 10, '255,240,150', .5 * k); C.circ(fx, fy, 1.8, `rgba(255,250,200,${k.toFixed(3)})`); }
}
function drizzle(t) {
  const d = sstep(pulse(t, 120, 50, 40) * 1.5);
  if (d <= 0) return;
  x.strokeStyle = `rgba(255,255,255,${(.45 * d).toFixed(3)})`; x.lineWidth = 1.3;
  for (let i = 0; i < 60; i++) { const k = frac(hash(i + 900) + t * 80 / P * (1 + (i % 3) * .2)), rx = hash(i + 950) * W, ry = -20 + k * (H + 40);
    x.beginPath(); x.moveTo(rx, ry); x.lineTo(rx - 2, ry + 10); x.stroke(); }
  for (let i = 0; i < 6; i++) { const k = frac(t / 1.5 + i / 6), rx = 120 + hash(i + 980) * 700, ry = POOL + 30 + hash(i + 990) * 70;
    x.strokeStyle = `rgba(255,255,255,${(.5 * d * (1 - k)).toFixed(3)})`; x.beginPath(); x.ellipse(rx, ry, 4 + k * 14, 1.5 + k * 3, 0, 0, 7); x.stroke(); }
}
function cornerLeaves(t) {
  [[0, H, -.6, 1], [W, H, Math.PI + .6, -1]].forEach(([cx, cy, base, d], j) => {
    for (let i = 0; i < 6; i++) { const ang = base - d * (i * .22) + .05 * ph(t, 4 + i % 3, i + j * 3);
      leaf(cx, cy + 6, 120 + (i % 3) * 30, 30 + (i % 2) * 8, ang, ['#4f8a66', '#5f9d74', '#6aaa7d'][i % 3], 'rgba(255,255,255,.22)'); } });
}

function draw(t0) {
  const lt = t0, t = TB ? +(process.env.STILL || 0) % P : (t0 + T0) % P;
  const lift = process.env.SUBSCRIBE ? 96 * sstep((lt - (DUR - 9.5)) / 3) : 0;
  x.save(); if (lift) x.translate(0, -lift);
  if (TB) { x.fillStyle = '#8d86c9'; x.fillRect(0, 0, W, 100); x.translate(0, 70); }
  sky(t); waterfall(t); pool(t);
  lilyPad(470, POOL + 92, 30, 1.2); lilyPad(760, POOL + 96, 34, 2.4); lotus(470, POOL + 88, t); lotus(770, POOL + 92, t);
  // things that hang from the top (branches, toucan, sloth, monkey) stay put during the subscribe lift so nothing is cut at the top
  x.save(); if (lift) x.translate(0, lift); branchLeft(t); toucan(t); branchRight(t); sloth(t); monkey(t); flowers(t); hummingbird(t); x.restore();
  cub(t); frog(t);
  butterflies(t); fireflies(t); drizzle(t); cornerLeaves(t);
  x.restore();
  const fin = process.env.FADE || process.env.FADEIN, fout = process.env.FADE || process.env.FADEOUT;
  const f = Math.max(fin ? clamp(1 - lt / 3) : 0, fout ? clamp((lt - (DUR - 6)) / 6) : 0);
  if (f > 0) { x.fillStyle = `rgba(0,0,0,${f})`; x.fillRect(0, 0, W, H); }
}
if (require.main === module) C.run(draw, DUR, {});
