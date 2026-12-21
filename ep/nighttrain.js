// Calm "Sleepy Night Train" (90-min calm series). Periodic with P seconds (seamless loop).
// A little smiling electric night train (own design: pastel-blue locomotive with a friendly face in the windshield and a soft round
// lantern on its nose – no smoke) rolls slowly from left to right through a snowy winter-night countryside. The train stays in place
// (gentle bob, turning wheels) while the world scrolls past in parallax layers: far snowy hills, a pine forest with a little lit
// cottage, a slowly turning windmill, a frozen pond with a sleeping duck, a tree with an owl, a deer mama + fawn; in front a snowy
// embankment with little posts and now and then a stone bridge over a stream. Lilac-navy sky, sleepy crescent moon, twinkling stars,
// gentle snowfall. In the lit wagon windows sleepy passengers: a bunny in a nightcap (nods off), a lamb (yawns), a bear cub hugging
// a teddy (waves), an owl reading a book (turns a page), a fox curled up asleep (breathing); a conductor mouse waves from the
// locomotive. Every layer scrolls a whole number of tile widths per loop, every motion is periodic in P. Own characters; no text.
const C = require('../lib/common');
const { x, W, H, clamp, lerp, hash } = C;
const P = 240, TAU = Math.PI * 2;
const DUR = +(process.env.DUR || P);
const T0 = +(process.env.T0 || 0);
const TB = !!process.env.THUMBBG;
const ph = (t, m = 1, o = 0) => Math.sin(TAU * m * t / P + o);
const frac = v => v - Math.floor(v);
const sstep = k => { k = clamp(k); return k * k * (3 - 2 * k); };
const INKE = '#3a3450';
const OUTL = 'rgba(58,48,80,.45)';
const edge = (w = 1.4) => { x.strokeStyle = OUTL; x.lineWidth = w; x.lineJoin = 'round'; x.stroke(); };
function glow(cx, cy, r, rgb, a) {
  const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`);
  x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
}
// blink period must divide 240 so the loop stays seamless
function eye(cx, cy, r, t, o = 0, every = 6, col = INKE) {
  const blink = ((t + o * 1.37) % every) < .2;
  if (blink) { x.strokeStyle = col; x.lineWidth = Math.max(1.2, r * .5); x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy, r * .8, .2, Math.PI - .2); x.stroke(); return; }
  C.circ(cx, cy, r, col); C.circ(cx + r * .35, cy - r * .38, r * .4, '#ffffff');
}
const sleepEye = (cx, cy, r, col = INKE) => { x.strokeStyle = col; x.lineWidth = Math.max(1.3, r * .45); x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy - r * .3, r, .35, Math.PI - .35); x.stroke(); };
const smile = (cx, cy, r, w = 2) => { x.strokeStyle = INKE; x.lineWidth = w; x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy, r, .3, Math.PI - .3); x.stroke(); };
const cheek = (cx, cy, r) => C.circ(cx, cy, r, 'rgba(255,120,150,.42)');
const pulse = (t, every, a, len) => { const u = (t % every) - a; return u < 0 || u > len ? 0 : Math.sin(Math.PI * u / len); };
const ell = (cx, cy, rx, ry, col, rot = 0) => { x.fillStyle = col; x.beginPath(); x.ellipse(cx, cy, rx, ry, rot, 0, 7); x.fill(); };
const rrect = (a, b, w, h, r, col) => { C.rr(a, b, w, h, r); x.fillStyle = col; x.fill(); };

// ---------- scrolling layers: offset = frac(m*t/P)*TW  (m whole tiles per loop -> seamless) ----------
const LAY = { far: [960, 3], mid: [2880, 3], near: [1920, 8] };   // speeds: 12, 36, 64 px/s (mid layer: 80 s per pass)
const offOf = (t, L) => frac(LAY[L][1] * t / P) * LAY[L][0];
function wrap(ox, w, off, TW, fn) { for (let k = -1; k <= 1; k++) { const px = ox - off + k * TW; if (px > -w && px < W + w) fn(px); } }

const HZ = 300;   // mid ground line (forest edge)
const RAIL = 446; // top of the rails

// ---------- sky ----------
function sky(t) {
  const g = x.createLinearGradient(0, 0, 0, HZ); g.addColorStop(0, '#34407e'); g.addColorStop(.45, '#6e6aa9'); g.addColorStop(.8, '#b99ccc'); g.addColorStop(1, '#e8bfd2');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 46; i++) {
    const sx = hash(i + 40) * W, sy = 10 + hash(i + 80) * 170, a = .35 + .55 * (.5 + .5 * ph(t, 10 + (i % 7) * 3, i)), r = .8 + hash(i + 7) * 1.3;
    C.circ(sx, sy, r * 2.6, `rgba(255,248,220,${(.12 * a).toFixed(3)})`); C.circ(sx, sy, r, `rgba(255,250,232,${a.toFixed(3)})`);
  }
  // sleepy crescent moon
  const mx = 806, my = 82; glow(mx, my, 90, '255,244,210', .35);
  x.fillStyle = '#fff4cf'; x.beginPath(); x.arc(mx, my, 38, .55 * Math.PI, 1.45 * Math.PI, true); x.arc(mx - 20, my - 4, 32, 1.36 * Math.PI, .64 * Math.PI, false); x.closePath(); x.fill();
  sleepEye(mx + 14, my - 2, 4); smile(mx + 16, my + 14, 5, 1.8); cheek(mx + 26, my + 8, 3.4);
  // a few soft clouds drifting slowly (periodic)
  for (let i = 0; i < 3; i++) { const cx = frac(hash(i + 11) - 2 * t / P) * (W + 360) - 180, cy = 150 + i * 26;
    ell(cx, cy, 90, 13, 'rgba(240,215,235,.28)'); ell(cx + 40, cy - 8, 52, 11, 'rgba(240,215,235,.24)'); }
}
// ---------- far snowy hills (tile 960, sine sums with whole periods) ----------
const hillY = (wx, base, a1, a2, s) => base - a1 * (.5 + .5 * Math.sin(TAU * 2 * wx / 960 + s)) - a2 * (.5 + .5 * Math.sin(TAU * 5 * wx / 960 + s * 2));
function farHills(t) {
  const off = offOf(t, 'far');
  const band = (base, a1, a2, s, col, cap) => {
    x.fillStyle = col; x.beginPath(); x.moveTo(0, H);
    for (let px = 0; px <= W; px += 8) x.lineTo(px, hillY(px + off, base, a1, a2, s)); x.lineTo(W, H); x.closePath(); x.fill();
    x.strokeStyle = cap; x.lineWidth = 3; x.beginPath(); for (let px = 0; px <= W; px += 8) { const y = hillY(px + off, base, a1, a2, s) + 1.5; px ? x.lineTo(px, y) : x.moveTo(px, y); } x.stroke();
  };
  band(262, 50, 14, .7, '#9c95c9', 'rgba(250,245,255,.6)');
  // tiny far pines + a far village light on the second band
  band(286, 30, 10, 2.1, '#aaa3d2', 'rgba(250,245,255,.7)');
  for (let i = 0; i < 14; i++) { const wx = (i + hash(i + 200) * .6) * 960 / 14;
    wrap(wx, 20, off, 960, px => { const y = hillY(wx, 286, 30, 10, 2.1) + 4, s = .5 + hash(i + 210) * .35;
      x.fillStyle = '#8580b8'; x.beginPath(); x.moveTo(px, y - 34 * s); x.lineTo(px - 11 * s, y); x.lineTo(px + 11 * s, y); x.closePath(); x.fill(); }); }
}
// ---------- mid layer: forest edge with cottage, windmill, pond + duck, owl tree, deer (tile 1440) ----------
function pine(px, gy, s) {
  x.fillStyle = '#5f7f8e'; x.beginPath(); x.moveTo(px, gy - 92 * s); x.lineTo(px - 30 * s, gy - 6 * s); x.lineTo(px + 30 * s, gy - 6 * s); x.closePath(); x.fill();
  x.fillStyle = '#6c8f9c'; x.beginPath(); x.moveTo(px, gy - 92 * s); x.lineTo(px - 22 * s, gy - 36 * s); x.lineTo(px + 22 * s, gy - 36 * s); x.closePath(); x.fill();
  x.fillStyle = '#f7f3ff'; x.beginPath(); x.moveTo(px, gy - 92 * s); x.lineTo(px - 12 * s, gy - 62 * s); x.quadraticCurveTo(px, gy - 58 * s, px + 12 * s, gy - 62 * s); x.closePath(); x.fill();
  [[-26, -10], [24, -12]].forEach(([d, e]) => ell(px + d * s, gy + e * s, 8 * s, 3 * s, '#f7f3ff'));
  x.fillStyle = '#7a6070'; x.fillRect(px - 3 * s, gy - 8 * s, 6 * s, 9 * s);
}
function cottage(px, gy, t) {
  ell(px, gy, 70, 7, 'rgba(120,110,170,.25)');
  rrect(px - 46, gy - 54, 92, 54, 4, '#e8b9a4'); C.rr(px - 46, gy - 54, 92, 54, 4); edge();
  x.fillStyle = '#9d6f86'; x.beginPath(); x.moveTo(px - 56, gy - 50); x.lineTo(px, gy - 96); x.lineTo(px + 56, gy - 50); x.closePath(); x.fill(); edge();
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(px - 54, gy - 52); x.lineTo(px, gy - 95); x.lineTo(px + 54, gy - 52); x.quadraticCurveTo(px + 20, gy - 66, px, gy - 74); x.quadraticCurveTo(px - 20, gy - 66, px - 54, gy - 52); x.fill();
  rrect(px + 22, gy - 102, 12, 26, 2, '#b77f8f');
  const lit = .8 + .2 * ph(t, 16);
  glow(px - 20, gy - 30, 34, '255,220,140', .45 * lit);
  rrect(px - 32, gy - 42, 24, 22, 3, '#ffe39a'); x.strokeStyle = '#9d6f86'; x.lineWidth = 2; x.beginPath(); x.moveTo(px - 20, gy - 42); x.lineTo(px - 20, gy - 20); x.moveTo(px - 32, gy - 31); x.lineTo(px - 8, gy - 31); x.stroke();
  rrect(px + 8, gy - 34, 20, 34, 3, '#8a5f74');
  C.circ(px + 23, gy - 17, 1.8, '#ffe39a');
  // little wreath-free lantern by the door
  glow(px + 36, gy - 30, 14, '255,220,140', .5);
}
function windmill(px, gy, t) {
  ell(px, gy, 40, 5, 'rgba(120,110,170,.25)');
  x.fillStyle = '#d6c6e6'; x.beginPath(); x.moveTo(px - 22, gy); x.lineTo(px - 14, gy - 86); x.lineTo(px + 14, gy - 86); x.lineTo(px + 22, gy); x.closePath(); x.fill(); edge();
  x.fillStyle = '#9d86b8'; x.beginPath(); x.moveTo(px - 18, gy - 84); x.quadraticCurveTo(px, gy - 108, px + 18, gy - 84); x.closePath(); x.fill(); edge();
  ell(px, gy - 102, 12, 4, '#ffffff');
  rrect(px - 6, gy - 22, 12, 22, 5, '#8a6d9a'); glow(px, gy - 50, 16, '255,220,140', .45); rrect(px - 5, gy - 58, 10, 12, 3, '#ffe39a');
  const a = TAU * 4 * t / P;   // 4 slow turns per loop
  x.save(); x.translate(px, gy - 84); x.rotate(a);
  for (let k = 0; k < 4; k++) { x.rotate(TAU / 4); x.fillStyle = '#f4ecfb'; x.beginPath(); x.rect(3, -5, 52, 11); x.fill(); edge(1.2);
    x.strokeStyle = 'rgba(120,100,150,.5)'; x.lineWidth = 1; for (let q = 12; q < 54; q += 10) { x.beginPath(); x.moveTo(q, -5); x.lineTo(q, 6); x.stroke(); } }
  x.restore(); C.circ(px, gy - 84, 5, '#9d86b8');
}
function pond(px, gy, t) {
  ell(px, gy - 4, 92, 15, '#bcd3ef'); ell(px, gy - 6, 84, 11, '#d4e3f6');
  x.strokeStyle = 'rgba(255,255,255,.8)'; x.lineWidth = 2; x.beginPath(); x.moveTo(px - 50, gy - 8); x.lineTo(px - 20, gy - 10); x.moveTo(px + 20, gy - 4); x.lineTo(px + 54, gy - 6); x.stroke();
  // sleeping duck on the ice (breathing)
  const br = 1 + .04 * ph(t, 40), dx = px + 14, dy = gy - 12;
  ell(dx, dy + 2, 20, 4, 'rgba(120,130,190,.25)');
  x.save(); x.translate(dx, dy); x.scale(br, br);
  ell(0, -8, 18, 11, '#fff5e6'); x.beginPath(); x.ellipse(0, -8, 18, 11, 0, 0, 7); edge(1.2);
  ell(12, -18, 9, 8, '#fff5e6'); x.beginPath(); x.ellipse(12, -18, 9, 8, 0, 0, 7); edge(1.2);
  x.fillStyle = '#ffb35c'; x.beginPath(); x.moveTo(19, -18); x.quadraticCurveTo(27, -16, 20, -13); x.closePath(); x.fill();
  sleepEye(13, -19, 2.2); cheek(16, -15, 1.8);
  x.strokeStyle = 'rgba(200,180,160,.8)'; x.lineWidth = 1.5; x.beginPath(); x.arc(-4, -9, 8, .4, 2.6); x.stroke();
  x.restore();
}
function owlTree(px, gy, t) {
  ell(px, gy, 36, 5, 'rgba(120,110,170,.25)');
  x.strokeStyle = '#7e6478'; x.lineCap = 'round';
  x.lineWidth = 12; x.beginPath(); x.moveTo(px, gy); x.lineTo(px + 2, gy - 120); x.stroke();
  x.lineWidth = 6; x.beginPath(); x.moveTo(px + 1, gy - 70); x.quadraticCurveTo(px + 30, gy - 86, px + 56, gy - 84); x.moveTo(px + 2, gy - 96); x.quadraticCurveTo(px - 26, gy - 110, px - 44, gy - 124); x.stroke();
  x.lineWidth = 3; x.beginPath(); x.moveTo(px + 2, gy - 118); x.lineTo(px + 14, gy - 140); x.moveTo(px - 30, gy - 114); x.lineTo(px - 34, gy - 134); x.stroke();
  ell(px + 30, gy - 88, 26, 4, '#ffffff'); ell(px - 26, gy - 116, 18, 3.5, '#ffffff');
  // owl on the branch: blinks, turns its head now and then
  const ox = px + 30, oy = gy - 90, turn = pulse(t, 30, 8, 6) * 4;
  ell(ox, oy - 18, 15, 19, '#c7a98f'); x.beginPath(); x.ellipse(ox, oy - 18, 15, 19, 0, 0, 7); edge(1.2);
  ell(ox, oy - 12, 9, 11, '#f1e3d3');
  x.save(); x.translate(ox + turn, oy - 34);
  ell(0, 0, 15, 12, '#c7a98f'); x.beginPath(); x.ellipse(0, 0, 15, 12, 0, 0, 7); edge(1.2);
  [[-9, -9], [9, -9]].forEach(([a, b], i) => { x.fillStyle = '#c7a98f'; x.beginPath(); x.moveTo(a - 5, b + 4); x.lineTo(a + (i ? 4 : -4), b - 7); x.lineTo(a + 5, b + 3); x.closePath(); x.fill(); });
  C.circ(-6, 0, 6, '#ffffff'); C.circ(6, 0, 6, '#ffffff'); eye(-6, 0, 3, t, 3, 8); eye(6, 0, 3, t, 3.0, 8);
  x.fillStyle = '#f2a541'; x.beginPath(); x.moveTo(-2.5, 5); x.lineTo(2.5, 5); x.lineTo(0, 9); x.closePath(); x.fill();
  x.restore();
  x.strokeStyle = '#f2a541'; x.lineWidth = 2; [-5, 5].forEach(d => { x.beginPath(); x.moveTo(ox + d, oy); x.lineTo(ox + d, oy + 3); x.stroke(); });
}
function deer(px, gy, s, t, o, fawn) {
  const graze = sstep(pulse(t, 40, o, 14) * 1.5), tail = ph(t, 60, o) * .2;
  x.save(); x.translate(px, gy); x.scale(s, s);
  ell(0, 2, 40, 5, 'rgba(120,110,170,.25)');
  x.fillStyle = '#c9956e'; [-26, -16, 18, 28].forEach(lx => x.fillRect(lx - 3, -34, 6, 34));
  ell(0, -42, 38, 17, '#d8a57c'); x.beginPath(); x.ellipse(0, -42, 38, 17, 0, 0, 7); edge(1.4);
  if (fawn) [[-14, -46], [-2, -40], [10, -47], [-8, -36], [20, -40]].forEach(([a, b]) => C.circ(a, b, 2.6, '#fff4e6'));
  ell(-36, -48, 6, 5, '#fff4e6', tail);
  // neck + head (bends down to sniff the snow when grazing)
  x.save(); x.translate(28, -52); x.rotate(-.35 + graze * 1.15);
  x.fillStyle = '#d8a57c'; x.beginPath(); x.moveTo(-6, 4); x.lineTo(-2, -26); x.lineTo(10, -26); x.lineTo(10, 6); x.closePath(); x.fill();
  x.translate(6, -30); x.rotate(.35 - graze * .6);
  ell(0, 0, 13, 11, '#d8a57c'); x.beginPath(); x.ellipse(0, 0, 13, 11, 0, 0, 7); edge(1.2);
  ell(13, 4, 8, 6, '#e4b892'); C.circ(19, 2, 2.4, INKE);
  ell(-9, -12, 4, 9, '#d8a57c', -.5); ell(7, -13, 4, 9, '#d8a57c', .5); ell(-9, -12, 2, 6, '#f5c6c6', -.5);
  if (!fawn) { x.strokeStyle = '#a57c5c'; x.lineWidth = 2.5; x.lineCap = 'round'; x.beginPath(); x.moveTo(-3, -10); x.lineTo(-8, -26); x.lineTo(-14, -30); x.moveTo(-7, -22); x.lineTo(-1, -28); x.moveTo(3, -10); x.lineTo(6, -26); x.lineTo(12, -30); x.stroke(); }
  if (graze > .5) sleepEye(4, -1, 2.6); else eye(4, -2, 2.6, t, o, 6);
  cheek(8, 4, 2.2);
  x.restore();
  x.restore();
}
function snowman(px, gy, t) {
  ell(px, gy, 36, 5, 'rgba(120,110,170,.25)');
  x.strokeStyle = '#8a6d7a'; x.lineWidth = 3; x.lineCap = 'round'; const wv = pulse(t, 48, 10, 5) * .5 * Math.sin(t * 8);
  x.beginPath(); x.moveTo(px + 16, gy - 52); x.lineTo(px + 40, gy - 66 - wv * 20); x.moveTo(px - 16, gy - 52); x.lineTo(px - 36, gy - 64); x.stroke();
  C.circ(px, gy - 24, 26, '#fbf9ff'); x.beginPath(); x.arc(px, gy - 24, 26, 0, 7); edge(1.2);
  C.circ(px, gy - 64, 19, '#fbf9ff'); x.beginPath(); x.arc(px, gy - 64, 19, 0, 7); edge(1.2);
  rrect(px - 18, gy - 50, 36, 8, 4, '#f29ab0'); rrect(px + 6, gy - 46, 8, 20, 3, '#f29ab0');
  eye(px - 6, gy - 68, 2.6, t, 13, 8); eye(px + 6, gy - 68, 2.6, t, 13.01, 8);
  x.fillStyle = '#ffa95c'; x.beginPath(); x.moveTo(px, gy - 63); x.lineTo(px + 15, gy - 60); x.lineTo(px, gy - 58); x.closePath(); x.fill();
  smile(px, gy - 58, 5, 1.6); cheek(px - 11, gy - 60, 2.6); cheek(px + 11, gy - 60, 2.6);
  rrect(px - 16, gy - 86, 32, 8, 3, '#8fa8e8'); rrect(px - 10, gy - 102, 20, 18, 3, '#8fa8e8');
  [-1, 0, 1].forEach(k => C.circ(px, gy - 30 + k * 10, 2.2, '#9d86b8'));
}
function hares(px, gy, t) {
  ell(px, gy, 64, 12, '#ffffff'); ell(px, gy - 2, 24, 7, '#cfc6e6'); ell(px + 46, gy - 2, 18, 6, '#cfc6e6');
  [[0, 0, 1], [46, 1, .8]].forEach(([d, o, s]) => {
    const up = sstep(pulse(t, 40, 4 + o * 16, 14) * 1.5);
    x.save(); x.beginPath(); x.rect(px + d - 30, gy - 80, 60, 78); x.clip();
    x.translate(px + d, gy + 4 - 30 * up * s); x.scale(s, s);
    ell(-6, -32, 4.5, 14, '#e9dccf', -.15); ell(6, -32, 4.5, 14, '#e9dccf', .15); ell(-6, -32, 2, 10, '#f7c3d1', -.15); ell(6, -32, 2, 10, '#f7c3d1', .15);
    C.circ(0, -12, 13, '#e9dccf'); x.beginPath(); x.arc(0, -12, 13, 0, 7); edge(1);
    eye(-5, -13, 2.2, t, 15 + o, 6); eye(5, -13, 2.2, t, 15.01 + o, 6); C.circ(0, -8, 1.6, '#f08fa8'); cheek(-8, -7, 2); cheek(8, -7, 2);
    x.restore();
  });
  ell(px, gy + 2, 26, 5, '#ffffff'); ell(px + 46, gy + 2, 20, 4, '#ffffff');
}
function benchLamp(px, gy, t) {
  ell(px, gy, 60, 5, 'rgba(120,110,170,.25)');
  // lamp post with a warm glow
  x.fillStyle = '#7e6a92'; x.fillRect(px + 40, gy - 96, 5, 96); rrect(px + 33, gy - 112, 19, 18, 4, '#7e6a92');
  glow(px + 42, gy - 102, 40, '255,220,140', .5 + .08 * ph(t, 20)); rrect(px + 36, gy - 109, 13, 12, 3, '#fff1b8'); ell(px + 42, gy - 114, 12, 4, '#ffffff');
  // bench with snow and a sleeping kitten
  x.fillStyle = '#b07f92'; x.fillRect(px - 44, gy - 30, 70, 6); x.fillRect(px - 44, gy - 44, 70, 5); x.fillRect(px - 40, gy - 30, 5, 30); x.fillRect(px + 17, gy - 30, 5, 30);
  ell(px - 34, gy - 32, 10, 3, '#ffffff');
  const br = 1 + .05 * ph(t, 48);
  x.save(); x.translate(px, gy - 30); x.scale(br, br);
  ell(0, -8, 16, 9, '#c9c0d6'); C.circ(-12, -10, 8, '#c9c0d6'); x.fillStyle = '#c9c0d6';
  [[-18, -14, -18, -22, -12, -16], [-10, -17, -6, -24, -5, -14]].forEach(([a, b, c, d, e, f]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.lineTo(e, f); x.closePath(); x.fill(); });
  sleepEye(-15, -10, 1.8); sleepEye(-9, -10, 1.8); cheek(-12, -6, 1.6);
  x.strokeStyle = '#c9c0d6'; x.lineWidth = 4; x.lineCap = 'round'; x.beginPath(); x.moveTo(14, -6); x.quadraticCurveTo(22, 0, 6, 0); x.stroke();
  x.restore();
}
const MID = { cottage: 220, windmill: 560, pond: 840, owl: 1080, deer: 1290, snowman: 1700, hares: 2020, bench: 2440 };
function midLayer(t) {
  const off = offOf(t, 'mid'), TW = 2880;
  // snowy ground behind the track
  const g = x.createLinearGradient(0, HZ - 20, 0, RAIL); g.addColorStop(0, '#e4ddf3'); g.addColorStop(1, '#f2eefb');
  x.fillStyle = g; x.beginPath(); x.moveTo(0, H);
  const gyAt = wx => HZ + 4 * Math.sin(TAU * 3 * wx / TW) + 3 * Math.sin(TAU * 7 * wx / TW + 1);
  for (let px = 0; px <= W; px += 8) x.lineTo(px, gyAt(px + off)); x.lineTo(W, H); x.closePath(); x.fill();
  // back row of pines
  for (let i = 0; i < 44; i++) { const wx = (i + hash(i + 300) * .7) * TW / 44; if ([MID.pond, MID.cottage, MID.hares, MID.bench].some(v => Math.abs(wx - v) < 110)) continue;
    wrap(wx, 40, off, TW, px => pine(px, gyAt(wx) - 4, .55 + hash(i + 320) * .35)); }
  wrap(MID.cottage, 90, off, TW, px => cottage(px, gyAt(MID.cottage) + 4, t));
  wrap(MID.windmill, 70, off, TW, px => windmill(px, gyAt(MID.windmill) + 2, t));
  wrap(MID.pond, 110, off, TW, px => pond(px, gyAt(MID.pond) + 8, t));
  wrap(MID.owl, 70, off, TW, px => owlTree(px, gyAt(MID.owl) + 4, t));
  wrap(MID.deer, 90, off, TW, px => { deer(px - 40, gyAt(MID.deer) + 6, .78, t, 0, false); deer(px + 34, gyAt(MID.deer) + 8, .52, t, 13, true); });
  wrap(MID.snowman, 60, off, TW, px => snowman(px, gyAt(MID.snowman) + 6, t));
  wrap(MID.hares, 80, off, TW, px => hares(px, gyAt(MID.hares) + 6, t));
  wrap(MID.bench, 80, off, TW, px => benchLamp(px, gyAt(MID.bench) + 6, t));
  // a few front pines
  for (let i = 0; i < 14; i++) { const wx = (i + .5 + hash(i + 400) * .3) * TW / 14; if (Object.values(MID).some(v => Math.abs(wx - v) < 110)) continue;
    wrap(wx, 50, off, TW, px => pine(px, gyAt(wx) + 10, .9 + hash(i + 410) * .3)); }
}
// ---------- near layer: track, embankment, posts, bridge over a stream (tile 1920) ----------
const BR = [1240, 1480];   // bridge span in tile coordinates
function nearLayer(t) {
  const off = offOf(t, 'near'), TW = 1920;
  // embankment
  const g = x.createLinearGradient(0, RAIL, 0, H + 100); g.addColorStop(0, '#ece6f8'); g.addColorStop(1, '#ddd5f0');
  x.fillStyle = g; x.fillRect(0, RAIL + 8, W, H - RAIL + 100);
  // stream + stone bridge
  wrap(BR[0], 260, off, TW, px => {
    const a = px, b = px + (BR[1] - BR[0]), mid = (a + b) / 2;
    x.fillStyle = '#a9c3e6'; x.beginPath(); x.moveTo(a - 30, H); x.quadraticCurveTo(a + 10, RAIL + 40, a + 30, RAIL + 28); x.lineTo(b - 30, RAIL + 28); x.quadraticCurveTo(b - 10, RAIL + 40, b + 30, H); x.lineTo(b + 44, H + 100); x.lineTo(a - 44, H + 100); x.closePath(); x.fill();
    for (let i = 0; i < 6; i++) { const rx = a + 40 + i * 30 + 10 * ph(t, 30, i), ry = RAIL + 60 + (i % 3) * 18;
      x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 1.8; x.beginPath(); x.moveTo(rx - 9, ry); x.lineTo(rx + 9, ry); x.stroke(); }
    // stone arch
    x.fillStyle = '#c3b6d9'; x.beginPath(); x.moveTo(a, RAIL + 8); x.lineTo(b, RAIL + 8); x.lineTo(b, RAIL + 30); x.quadraticCurveTo(mid, RAIL - 2, a, RAIL + 30); x.closePath(); x.fill(); edge(1.3);
    x.strokeStyle = 'rgba(120,100,150,.35)'; x.lineWidth = 1.2; for (let k = 1; k < 8; k++) { const sx = lerp(a, b, k / 8); x.beginPath(); x.moveTo(sx, RAIL + 8); x.lineTo(sx, RAIL + 15); x.stroke(); }
    ell(a + 6, RAIL + 34, 22, 8, '#ffffff'); ell(b - 6, RAIL + 34, 22, 8, '#ffffff');
  });
  // gravel bed + ties + rails
  x.fillStyle = '#b5abcf'; x.fillRect(0, RAIL + 2, W, 8);
  const to = off % 32;
  x.fillStyle = '#8f7a8f'; for (let px = -to - 32; px < W + 32; px += 32) x.fillRect(px, RAIL + 3, 18, 6);
  x.fillStyle = '#7d7aa0'; x.fillRect(0, RAIL - 2, W, 5); x.fillStyle = 'rgba(255,255,255,.5)'; x.fillRect(0, RAIL - 2, W, 1.5);
  // snow tufts + little posts with snow caps (skip the bridge)
  for (let i = 0; i < 16; i++) { const wx = i * TW / 16 + 40; if (wx > BR[0] - 60 && wx < BR[1] + 40) continue;
    wrap(wx, 30, off, TW, px => { rrect(px - 4, RAIL + 52, 8, 36, 3, '#9f86a6'); ell(px, RAIL + 52, 7, 3.5, '#ffffff'); }); }
  for (let i = 0; i < 12; i++) { const wx = hash(i + 700) * TW; if (wx > BR[0] - 80 && wx < BR[1] + 60) continue;
    wrap(wx, 60, off, TW, px => { ell(px, RAIL + 74 + hash(i + 710) * 14, 34 + hash(i) * 20, 9, 'rgba(255,255,255,.9)'); }); }
}

// ---------- the train ----------
const WAG = [{ x: 96, w: 166, col: '#f3c6d6', roof: '#c98fb0' }, { x: 278, w: 166, col: '#ffe3a8', roof: '#d9a76a' }, { x: 460, w: 166, col: '#c4e7d4', roof: '#7fb79c' }];
const ENG = 642, ENGW = 222;
const bobOf = (t, o) => 1.2 * Math.sin(TAU * 60 * t / P + o);   // gentle clickety bob
function wheel(cx, cy, r, t) {
  C.circ(cx, cy, r, '#e57373'); x.beginPath(); x.arc(cx, cy, r, 0, 7); edge(1.3);
  const a = TAU * 175 * t / P;   // ~ matches the 64 px/s ground speed for r = 14
  x.strokeStyle = '#fff0f0'; x.lineWidth = 2; for (let k = 0; k < 3; k++) { const q = a + k * TAU / 3; x.beginPath(); x.moveTo(cx - Math.cos(q) * (r - 3), cy - Math.sin(q) * (r - 3)); x.lineTo(cx + Math.cos(q) * (r - 3), cy + Math.sin(q) * (r - 3)); x.stroke(); }
  C.circ(cx, cy, 3.5, '#fff0f0');
}
function window_(wx, wy, ww, wh, t, o, fn) {
  glow(wx + ww / 2, wy + wh / 2, ww * .9, '255,220,140', .22 + .04 * ph(t, 12, o));
  const g = x.createLinearGradient(0, wy, 0, wy + wh); g.addColorStop(0, '#fff2c4'); g.addColorStop(1, '#ffd98a');
  C.rr(wx, wy, ww, wh, 9); x.fillStyle = g; x.fill();
  x.save(); C.rr(wx, wy, ww, wh, 9); x.clip(); fn(wx + ww / 2, wy + wh); x.restore();
  C.rr(wx, wy, ww, wh, 9); x.strokeStyle = '#ffffff'; x.lineWidth = 3.5; x.stroke(); C.rr(wx - 1.5, wy - 1.5, ww + 3, wh + 3, 10); edge(1.2);
}
// passengers (cx = window centre, by = window bottom)
function bunny(cx, by, t) {
  const nod = sstep(pulse(t, 40, 6, 22) * 1.4), awake = nod < .3;
  x.save(); x.translate(cx, by + 4); x.rotate(nod * .22);
  ell(0, -6, 22, 14, '#f4f0fa'); ell(0, -26, 18, 16, '#ffffff'); x.beginPath(); x.ellipse(0, -26, 18, 16, 0, 0, 7); edge(1.2);
  ell(-6, -44, 5, 13, '#ffffff', -.2); ell(-6, -44, 2.5, 9, '#f7c3d1', -.2);
  // nightcap with a swinging tassel (covers the right ear)
  x.fillStyle = '#6f8fe0'; x.beginPath(); x.moveTo(-17, -32); x.quadraticCurveTo(2, -56, 22, -50 + 3 * ph(t, 24)); x.quadraticCurveTo(14, -40, 17, -32); x.closePath(); x.fill(); edge(1.1);
  x.strokeStyle = '#dbe4ff'; x.lineWidth = 3; x.beginPath(); x.moveTo(-15, -34); x.quadraticCurveTo(0, -38, 17, -33); x.stroke();
  C.circ(23, -49 + 3 * ph(t, 24), 5, '#ffffff');
  if (awake) { eye(-6, -26, 2.6, t, 1, 6); eye(7, -26, 2.6, t, 1.01, 6); } else { sleepEye(-6, -25, 3); sleepEye(7, -25, 3); }
  C.circ(.5, -20, 2, '#f08fa8'); cheek(-12, -19, 2.8); cheek(13, -19, 2.8);
  x.restore();
}
function lamb(cx, by, t) {
  const yawn = sstep(pulse(t, 30, 12, 5) * 1.3);
  x.save(); x.translate(cx, by + 2);
  [[-14, -10], [0, -14], [14, -10]].forEach(([a, b]) => C.circ(a, b, 12, '#fbf6ee'));
  [[-13, -36], [-16, -24], [13, -36], [16, -24], [0, -44], [-7, -42], [7, -42]].forEach(([a, b]) => C.circ(a, b, 8, '#fbf6ee'));
  ell(0, -28, 13, 14, '#f3dccb'); x.beginPath(); x.ellipse(0, -28, 13, 14, 0, 0, 7); edge(1.1);
  ell(-16, -30, 7, 4, '#e8c8b6', .4); ell(16, -30, 7, 4, '#e8c8b6', -.4);
  [-1, 1].forEach(d => C.circ(d * 6, -46, 6, '#fbf6ee'));
  if (yawn > .25) { sleepEye(-5, -30, 2.6); sleepEye(5, -30, 2.6); } else { eye(-5, -31, 2.4, t, 4, 6); eye(5, -31, 2.4, t, 4.01, 6); }
  if (yawn > .05) ell(0, -19, 3 + yawn * 2, 1.5 + yawn * 5, '#a8506a'); else smile(0, -22, 3, 1.4);
  cheek(-9, -22, 2.4); cheek(9, -22, 2.4);
  x.restore();
}
function bearCub(cx, by, t) {
  const wave = pulse(t, 48, 20, 6);
  x.save(); x.translate(cx, by + 4);
  ell(0, -10, 22, 16, '#b88563');
  // teddy in the arms
  ell(-2, -14, 9, 10, '#e8c79c'); C.circ(-2, -27, 7, '#e8c79c'); C.circ(-7, -33, 3, '#e8c79c'); C.circ(3, -33, 3, '#e8c79c');
  C.circ(-4.5, -28, 1.1, INKE); C.circ(.5, -28, 1.1, INKE); C.circ(-2, -25, 1.2, '#a0705a');
  ell(-12, -14, 6, 10, '#a8775a', .6);
  // waving paw
  x.save(); x.translate(16, -18); x.rotate(-.4 - wave * 1.6 + wave * .25 * Math.sin(t * 9)); ell(0, -8, 6, 11, '#a8775a'); x.restore();
  C.circ(0, -36, 15, '#b88563'); x.beginPath(); x.arc(0, -36, 15, 0, 7); edge(1.1);
  C.circ(-12, -48, 6, '#b88563'); C.circ(12, -48, 6, '#b88563'); C.circ(-12, -48, 3, '#e8b9a0'); C.circ(12, -48, 3, '#e8b9a0');
  ell(0, -31, 7, 5, '#e3c0a3'); C.circ(0, -33, 2.2, INKE);
  eye(-6, -39, 2.4, t, 6, 8); eye(6, -39, 2.4, t, 6.01, 8); cheek(-10, -31, 2.4); cheek(10, -31, 2.4); smile(0, -30, 2.6, 1.3);
  x.restore();
}
function owlReader(cx, by, t) {
  const turn = pulse(t, 20, 9, 1.6);
  x.save(); x.translate(cx, by + 4);
  ell(0, -22, 20, 24, '#b9a3cf'); x.beginPath(); x.ellipse(0, -22, 20, 24, 0, 0, 7); edge(1.1);
  [[-12, -42], [12, -42]].forEach(([a, b], i) => { x.fillStyle = '#b9a3cf'; x.beginPath(); x.moveTo(a - 6, b + 6); x.lineTo(a + (i ? 5 : -5), b - 8); x.lineTo(a + 6, b + 5); x.closePath(); x.fill(); });
  C.circ(-7, -30, 7, '#ffffff'); C.circ(7, -30, 7, '#ffffff');
  eye(-7, -29, 3, t, 7, 6); eye(7, -29, 3, t, 7.01, 6);
  x.strokeStyle = INKE; x.lineWidth = 1.4; x.beginPath(); x.arc(-7, -30, 8, 0, 7); x.moveTo(15, -30); x.arc(7, -30, 8, 0, 7); x.moveTo(-1, -30); x.lineTo(1, -30); x.stroke();
  x.fillStyle = '#f2a541'; x.beginPath(); x.moveTo(-2.5, -22); x.lineTo(2.5, -22); x.lineTo(0, -17); x.closePath(); x.fill();
  // open book; one page lifts and turns over
  const bk = by + 4;
  x.fillStyle = '#7d9fd6'; x.beginPath(); x.moveTo(-24, -4); x.lineTo(0, -1); x.lineTo(24, -4); x.lineTo(24, 4); x.lineTo(-24, 4); x.closePath(); x.fill();
  x.fillStyle = '#fffdf6'; x.beginPath(); x.moveTo(-22, -12); x.quadraticCurveTo(-10, -15, 0, -9); x.lineTo(0, 0); x.quadraticCurveTo(-10, -5, -22, -2); x.closePath(); x.fill(); edge(.9);
  x.beginPath(); x.moveTo(22, -12); x.quadraticCurveTo(10, -15, 0, -9); x.lineTo(0, 0); x.quadraticCurveTo(10, -5, 22, -2); x.closePath(); x.fill(); edge(.9);
  if (turn > 0) { const k = (t % 20 - 9) / 1.6, cxp = Math.cos(Math.PI * clamp(k)) * 20; x.fillStyle = '#fff8e6'; x.beginPath(); x.moveTo(0, -9); x.quadraticCurveTo(cxp * .5, -16 - turn * 6, cxp, -12 - turn * 4); x.lineTo(cxp, -2); x.lineTo(0, 0); x.closePath(); x.fill(); edge(.9); }
  x.strokeStyle = 'rgba(120,120,160,.45)'; x.lineWidth = 1; [-8, -5].forEach(yy => { x.beginPath(); x.moveTo(-18, yy); x.lineTo(-5, yy + 1); x.moveTo(5, yy + 1); x.lineTo(18, yy); x.stroke(); });
  void bk; x.restore();
}
function foxAsleep(cx, by, t) {
  const br = 1 + .035 * ph(t, 48);
  x.save(); x.translate(cx, by - 2);
  rrect(-62, -10, 124, 14, 6, '#c9a3d6');
  x.scale(br, br);
  ell(0, -22, 40, 20, '#f2a36b'); x.beginPath(); x.ellipse(0, -22, 40, 20, 0, 0, 7); edge(1.1);
  // big tail wrapped around the front with a white tip
  x.fillStyle = '#f2a36b'; x.beginPath(); x.moveTo(-36, -14); x.quadraticCurveTo(-20, 2, 18, -4); x.quadraticCurveTo(34, -8, 30, -16); x.quadraticCurveTo(6, -8, -30, -22); x.closePath(); x.fill(); edge(1.1);
  ell(26, -10, 9, 7, '#fff7ef', -.3);
  // head resting on the tail
  ell(24, -30, 15, 12, '#f2a36b'); x.beginPath(); x.ellipse(24, -30, 15, 12, 0, 0, 7); edge(1.1);
  x.fillStyle = '#f2a36b'; [[16, -40, 12, -54, 22, -42], [28, -42, 30, -56, 36, -38]].forEach(([a, b, c, d, e, f]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.lineTo(e, f); x.closePath(); x.fill(); edge(1); });
  ell(32, -25, 8, 5, '#fff7ef'); C.circ(39, -26, 2, INKE);
  sleepEye(20, -30, 2.6); sleepEye(29, -30, 2.4); cheek(23, -24, 2.4);
  x.restore();
}
function wagon(w, t, i, people) {
  const b = bobOf(t, i * .9), top = RAIL - 120 + b, bot = RAIL - 20 + b;
  // shadow + wheels
  wheel(w.x + 30, RAIL - 13, 13, t); wheel(w.x + w.w - 30, RAIL - 13, 13, t);
  rrect(w.x + 6, bot - 4, w.w - 12, 10, 4, '#8b7fa8');
  rrect(w.x, top, w.w, bot - top, 14, w.col); C.rr(w.x, top, w.w, bot - top, 14); edge(1.5);
  x.fillStyle = 'rgba(255,255,255,.4)'; x.fillRect(w.x + 8, bot - 26, w.w - 16, 4);
  // roof with a snow cap
  rrect(w.x - 6, top - 12, w.w + 12, 18, 9, w.roof); C.rr(w.x - 6, top - 12, w.w + 12, 18, 9); edge(1.3);
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(w.x - 2, top - 8); for (let k = 0; k <= 8; k++) x.quadraticCurveTo(w.x + (k - .5) * w.w / 8, top - 20 - (k % 2) * 3, w.x + k * w.w / 8, top - 10); x.lineTo(w.x + w.w + 2, top - 6); x.closePath(); x.fill();
  if (people.length === 2) { window_(w.x + 12, top + 14, 66, 62, t, i, people[0]); window_(w.x + w.w - 78, top + 14, 66, 62, t, i + .5, people[1]); }
  else window_(w.x + 14, top + 14, w.w - 28, 62, t, i, people[0]);
}
function mouse(cx, by, t) {
  const wave = pulse(t, 24, 4, 7);
  x.save(); x.translate(cx, by);
  ell(0, -8, 14, 12, '#8fa8e8');                                         // blue conductor jacket
  C.circ(0, -26, 12, '#c9c0d6'); x.beginPath(); x.arc(0, -26, 12, 0, 7); edge(1);
  C.circ(-11, -36, 7, '#c9c0d6'); C.circ(11, -36, 7, '#c9c0d6'); C.circ(-11, -36, 4, '#f7c3d1'); C.circ(11, -36, 4, '#f7c3d1');
  rrect(-10, -43, 20, 8, 3, '#5b6fb8'); rrect(-13, -37, 26, 4, 2, '#3f4f94'); C.circ(0, -39, 1.8, '#ffd76a');
  eye(-4.5, -27, 2, t, 9, 6); eye(4.5, -27, 2, t, 9.01, 6); C.circ(0, -22, 2, '#f08fa8'); cheek(-8, -21, 2); cheek(8, -21, 2);
  x.strokeStyle = 'rgba(90,80,110,.6)'; x.lineWidth = .9; [[-1, -1], [1, -1]].forEach(([d]) => { x.beginPath(); x.moveTo(d * 4, -22); x.lineTo(d * 14, -24); x.moveTo(d * 4, -21); x.lineTo(d * 14, -19); x.stroke(); });
  x.save(); x.translate(12, -10); x.rotate(-.5 - wave * 1.5 + wave * .3 * Math.sin(t * 10)); ell(0, -8, 4, 9, '#8fa8e8'); C.circ(0, -17, 3.6, '#c9c0d6'); x.restore();
  x.restore();
}
function engine(t) {
  const b = bobOf(t, 3), L = ENG, R = ENG + ENGW, top = RAIL - 136 + b, bot = RAIL - 20 + b;
  [L + 34, L + 92, L + 160].forEach(wx => wheel(wx, RAIL - 13, 13, t));
  rrect(L + 6, bot - 4, ENGW - 30, 10, 4, '#8b7fa8');
  // body with a rounded, sloping nose towards the right
  x.fillStyle = '#9cc7ee'; x.beginPath(); x.moveTo(L + 14, bot); x.lineTo(L + 14, top + 14); x.quadraticCurveTo(L + 14, top, L + 30, top);
  x.lineTo(R - 74, top); x.quadraticCurveTo(R - 40, top + 2, R - 20, top + 46); x.quadraticCurveTo(R + 4, bot - 10, R - 12, bot); x.closePath(); x.fill(); edge(1.6);
  x.fillStyle = '#7fb0de'; x.fillRect(L + 14, bot - 30, ENGW - 40, 10);
  x.fillStyle = '#f29ab0'; x.beginPath(); x.moveTo(L + 14, bot - 44); x.lineTo(R - 6, bot - 44); x.lineTo(R - 4, bot - 36); x.lineTo(L + 14, bot - 36); x.closePath(); x.fill();
  // roof snow
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(L + 18, top + 2); for (let k = 0; k <= 6; k++) x.quadraticCurveTo(L + 26 + (k - .5) * 20, top - 12 - (k % 2) * 3, L + 26 + k * 20, top - 2); x.lineTo(R - 74, top); x.closePath(); x.fill();
  // side window with the conductor mouse
  window_(L + 30, top + 16, 58, 56, t, 5, mouse);
  // windshield with the friendly face
  const wx0 = R - 78, wy0 = top + 12;
  x.fillStyle = '#e8f6ff'; x.beginPath(); x.moveTo(wx0, wy0); x.lineTo(R - 54, wy0); x.quadraticCurveTo(R - 36, wy0 + 6, R - 26, wy0 + 40); x.lineTo(wx0, wy0 + 40); x.closePath(); x.fill(); edge(1.3);
  eye(wx0 + 18, wy0 + 21, 6, t, 11, 8); eye(wx0 + 40, wy0 + 21, 5.4, t, 11.01, 8);
  smile(R - 34, bot - 54, 9, 2.4); cheek(R - 18, bot - 60, 5); cheek(R - 52, bot - 58, 4.5);
  // soft round lantern on the nose + gentle beam on the snow ahead
  const lx = R - 8, ly = bot - 22, lg = .85 + .15 * ph(t, 20);
  x.fillStyle = `rgba(255,236,170,${(.16 * lg).toFixed(3)})`; x.beginPath(); x.moveTo(lx, ly - 6); x.lineTo(W + 20, RAIL - 40); x.lineTo(W + 20, RAIL + 40); x.lineTo(lx, ly + 6); x.closePath(); x.fill();
  glow(lx, ly, 34, '255,236,170', .55 * lg); C.circ(lx, ly, 9, '#fff6cf'); x.beginPath(); x.arc(lx, ly, 9, 0, 7); edge(1.2);
  // little bell + buffer
  rrect(L + 2, bot - 22, 14, 10, 3, '#8b7fa8');
}
function couplings(t) {
  x.fillStyle = '#7d6e98';
  [[WAG[0].x + WAG[0].w, WAG[1].x], [WAG[1].x + WAG[1].w, WAG[2].x], [WAG[2].x + WAG[2].w, ENG + 14]].forEach(([a, b]) => x.fillRect(a - 2, RAIL - 34, b - a + 4, 6));
}
function train(t) {
  ell(480, RAIL + 4, 420, 7, 'rgba(90,80,140,.22)');
  couplings(t);
  wagon(WAG[0], t, 0, [foxAsleep]);
  wagon(WAG[1], t, 1, [bearCub, owlReader]);
  wagon(WAG[2], t, 2, [bunny, lamb]);
  engine(t);
}
// ---------- snowfall (periodic) ----------
function snow(t, front) {
  const n = front ? 24 : 44;
  for (let i = 0; i < n; i++) { const sp = (front ? 5 : 3) + (i % 3), r = front ? 2.2 + hash(i + 9) * 1.6 : 1 + hash(i + 19) * 1.1;
    const py = frac(hash(i + (front ? 500 : 600)) + sp * t / P) * (H + 20) - 10;
    const px = frac(hash(i + (front ? 520 : 620)) - (front ? 6 : 3) * t / P) * (W + 40) - 20 + 10 * ph(t, 12 + (i % 4) * 4, i);
    C.circ(px, py, r, `rgba(255,255,255,${front ? .85 : .6})`); }
}

function draw(t0) {
  const lt = t0, t = TB ? +(process.env.STILL || 0) % P : (t0 + T0) % P;
  const lift = process.env.SUBSCRIBE ? 96 * sstep((lt - (DUR - 9.5)) / 3) : 0;
  x.save();
  sky(t);   // sky + moon stay put during the subscribe lift
  x.save(); if (lift) x.translate(0, -lift);
  farHills(t); snow(t, false); midLayer(t); nearLayer(t);
  train(t);
  snow(t, true);
  x.restore();
  x.restore();
  const fin = process.env.FADE || process.env.FADEIN, fout = process.env.FADE || process.env.FADEOUT;
  const f = Math.max(fin ? clamp(1 - lt / 3) : 0, fout ? clamp((lt - (DUR - 6)) / 6) : 0);
  if (f > 0) { x.fillStyle = `rgba(0,0,0,${f})`; x.fillRect(0, 0, W, H); }
}
if (require.main === module) C.run(draw, DUR, {});
