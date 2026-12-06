// Daily B&W sensory #33 (THEMES #34): Kitchen Friends – white kitchen figures with happy faces on black:
// a round teapot with a dotted band tipping gently while steam curls rise from its spout, a mixing bowl with a whisk swirling the
// batter, a toaster that pops up two smiling slices of toast now and then, an egg in an egg cup wearing a striped knitted cosy with a
// bobbing pompom, a rolling pin rolling over a sheet of dough with star cut-outs, salt + pepper shakers hopping in turn and sprinkling
// a few grains, a jam jar with a checked cloth lid and a strawberry label, a cupcake with swirly frosting, sprinkles and a bobbing
// cherry, an oven mitt with little hearts waving hello, and a saucepan whose lid lifts and lets out puffs of steam.
// Background: twinkling sparkles at the sides, a countertop line with a row of little tiles along the bottom.
// Outro: the teapot and the cupcake asleep side by side under a crescent moon, z z z.
// All figures are new drawings for this video (own design, no existing characters). Everything periodic in P = 240 s.
const C = require('../lib/common'), L = require('../lib/bwlong');
const { x } = C;
const { per, TAU, WH, BK, dot, ell, line, eye, smile, hash } = L;
const P = L.P;

const sleepyEye = (cx, cy, r, lw = 5, col = BK) => { x.beginPath(); x.arc(cx, cy, r, .2, Math.PI - .2); line(lw, col); };
const cheek = (cx, cy, r = 7) => { x.save(); x.globalAlpha *= .45; dot(cx, cy, r, BK); x.restore(); };
const cyc = (t, n) => (((t * n / P) % 1) + 1) % 1;
const fill = (col = WH) => { x.fillStyle = col; x.fill(); };
const outline = (lw = 5, col = BK) => { x.lineWidth = lw; x.strokeStyle = col; x.lineJoin = 'round'; x.stroke(); };
const oval = (cx, cy, rx, ry, rot = 0, lw = 5) => { ell(cx, cy, rx, ry, WH, rot); x.beginPath(); x.ellipse(cx, cy, rx, ry, rot, 0, TAU); outline(lw); };
const disc = (cx, cy, r, lw = 5) => { dot(cx, cy, r); x.beginPath(); x.arc(cx, cy, r, 0, TAU); outline(lw); };
const rrect = (x0, y0, w, h, r) => { x.beginPath(); x.roundRect(x0, y0, w, h, r); };
const box = (x0, y0, w, h, r = 8, lw = 5) => { rrect(x0, y0, w, h, r); fill(); outline(lw); };
const face = (cx, cy, s, t, ph) => { eye(cx - 14 * s, cy - 4 * s, 6 * s, t, ph); eye(cx + 14 * s, cy - 4 * s, 6 * s, t, ph + .25);
  smile(cx, cy + 6 * s, 9 * s, 4 * s); cheek(cx - 26 * s, cy + 8 * s, 5 * s); cheek(cx + 26 * s, cy + 8 * s, 5 * s); };
const zzz = (t, px, py, n = 3) => { for (let i = 0; i < n; i++) { const k = cyc(t + i * 80 / n, 60); x.save(); x.globalAlpha *= Math.sin(Math.PI * k);
  x.font = C.FONT(24 + i * 7); x.fillStyle = WH; x.textAlign = 'center'; x.fillText('z', px + k * 24, py - k * 70); x.restore(); } };
function sparkle(cx, cy, r, col = WH) {
  x.beginPath(); x.moveTo(cx, cy - r); x.quadraticCurveTo(cx, cy, cx + r, cy); x.quadraticCurveTo(cx, cy, cx, cy + r);
  x.quadraticCurveTo(cx, cy, cx - r, cy); x.quadraticCurveTo(cx, cy, cx, cy - r); fill(col);
}
function heart(cx, cy, s, col = BK) {
  x.beginPath(); x.moveTo(cx, cy + 10 * s); x.bezierCurveTo(cx - 14 * s, cy, cx - 10 * s, cy - 12 * s, cx, cy - 5 * s); x.bezierCurveTo(cx + 10 * s, cy - 12 * s, cx + 14 * s, cy, cx, cy + 10 * s); fill(col);
}
function star(cx, cy, r, lw = 3.5) { x.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr2 = k % 2 ? r * .45 : r; x.lineTo(cx + Math.cos(a) * rr2, cy + Math.sin(a) * rr2); } x.closePath(); line(lw, BK); }
// rising steam curl (white line on black) at (px, py), phase k in 0..1
function steam(px, py, k, s = 1) {
  x.save(); x.globalAlpha *= Math.sin(Math.PI * k); x.beginPath();
  for (let j = 0; j <= 12; j++) { const v = j / 12; x.lineTo(px + Math.sin(v * TAU * 1.2 + k * 4) * 12 * s, py - k * 70 * s - v * 60 * s); }
  line(5 * s); x.restore();
}

// 1. round teapot tipping gently, steam curls from the spout
function teapot(t) {
  const tip = per(t, 20) * .06;
  x.save(); x.rotate(tip);
  // handle
  x.beginPath(); x.arc(-112, 6, 52, Math.PI * .45, Math.PI * 1.55); x.lineWidth = 26; x.strokeStyle = BK; x.lineCap = 'round'; x.stroke(); x.lineWidth = 16; x.strokeStyle = WH; x.stroke();
  // spout
  x.beginPath(); x.moveTo(84, 40); x.quadraticCurveTo(130, 30, 160, -46); x.lineTo(180, -40); x.quadraticCurveTo(150, 50, 90, 76); x.closePath(); fill(); outline(5);
  oval(0, 26, 116, 94, 0, 5);
  // dotted band
  x.save(); x.beginPath(); x.ellipse(0, 26, 113, 91, 0, 0, TAU); x.clip(); x.fillStyle = BK; x.fillRect(-120, -34, 240, 8); x.fillRect(-120, -6, 240, 4); x.restore();
  for (let k = -4; k <= 4; k++) dot(k * 24, -18, 4.5, BK);
  // lid + knob
  x.beginPath(); x.ellipse(0, -66, 62, 26, 0, Math.PI, 0); x.closePath(); fill(); outline(5); disc(0, -96, 13, 5);
  face(0, 38, 1.7, t, .3);
  x.restore();
  for (let i = 0; i < 3; i++) steam(176, -56, cyc(t + i * 40 / 3, 18), .9);
}
// 2. mixing bowl with a whisk swirling the batter
function whiskBowl(t) {
  const sw = per(t, 24), rot = t * TAU * 10 / P;
  // batter surface (black opening with a white swirl)
  oval(0, -10, 150, 40, 0, 5); ell(0, -10, 138, 30, BK);
  x.save(); x.beginPath(); x.ellipse(0, -10, 136, 28, 0, 0, TAU); x.clip(); x.beginPath();
  for (let a = 0; a < 12; a += .15) { const r = 4 + a * 10; x.lineTo(Math.cos(a + rot) * r, -10 + Math.sin(a + rot) * r * .22); } line(4); x.restore();
  // whisk (behind the bowl front)
  x.save(); x.translate(sw * 50, -16); x.rotate(.35 + sw * .15);
  x.beginPath(); x.moveTo(0, -60); x.lineTo(0, -126); x.lineWidth = 26; x.strokeStyle = BK; x.lineCap = 'round'; x.stroke(); x.lineWidth = 17; x.strokeStyle = WH; x.stroke();
  for (let k = 0; k < 4; k++) { const w = 12 + k * 9; x.beginPath(); x.ellipse(0, -14, w, 56, 0, 0, TAU); x.lineWidth = 9; x.strokeStyle = BK; x.stroke(); x.lineWidth = 4; x.strokeStyle = WH; x.stroke(); }
  x.restore();
  // bowl front
  x.beginPath(); x.moveTo(-150, -10); x.bezierCurveTo(-146, 110, 146, 110, 150, -10); x.quadraticCurveTo(0, 30, -150, -10); fill(); outline(5);
  x.save(); x.beginPath(); x.moveTo(-150, -10); x.bezierCurveTo(-146, 110, 146, 110, 150, -10); x.quadraticCurveTo(0, 30, -150, -10); x.clip(); x.fillStyle = BK; x.fillRect(-160, 66, 320, 10); x.restore();
  box(-60, 84, 120, 18, 9, 5);
  face(0, 44, 1.4, t, 1.1);
}
// 3. toaster popping up two smiling slices of toast now and then
function toaster(t) {
  const up = Math.max(0, per(t, 20)) ** 2 * 86, lev = 1 - up / 86;
  [[-50, 0], [50, .6]].forEach(([a, ph], i) => { x.save(); x.translate(a, -38 - up + i * 6 * Math.max(0, per(t, 40))); x.rotate((i ? .05 : -.05) * up / 86);
    x.beginPath(); x.moveTo(-36, 40); x.lineTo(-36, -36); x.bezierCurveTo(-52, -52, -40, -78, -14, -70); x.quadraticCurveTo(0, -84, 14, -70); x.bezierCurveTo(40, -78, 52, -52, 36, -36); x.lineTo(36, 40); x.closePath(); fill(); outline(5);
    x.beginPath(); x.moveTo(-26, 36); x.lineTo(-26, -32); x.bezierCurveTo(-36, -44, -30, -62, -12, -58); x.quadraticCurveTo(0, -68, 12, -58); x.bezierCurveTo(30, -62, 36, -44, 26, -32); x.lineTo(26, 36); line(3);
    face(0, -26, .8, t, 2 + ph); x.restore(); });
  box(-136, -50, 272, 156, 46, 5);
  [-50, 50].forEach(a => { x.beginPath(); x.roundRect(a - 42, -50, 84, 14, 7); fill(BK); });
  x.fillStyle = BK; x.fillRect(-120, 60, 240, 6);
  // lever on the side + little dial
  box(136, -10 + lev * 50, 34, 16, 8, 4); x.beginPath(); x.moveTo(136, -30); x.lineTo(136, 70); line(3);
  disc(-104, 30, 12, 4); x.beginPath(); x.moveTo(-104, 30); x.lineTo(-104 + Math.cos(t * TAU * 4 / P) * 9, 30 + Math.sin(t * TAU * 4 / P) * 9); line(3, BK);
  [-90, 90].forEach(a => box(a - 18, 104, 36, 14, 6, 4));
  face(0, 18, 1.6, t, .7);
}
// 4. egg in an egg cup wearing a striped knitted cosy with a bobbing pompom
function eggCup(t) {
  const wb = per(t, 16) * .06, pb = per(t, 32) * .3;
  x.save(); x.translate(0, 120); x.rotate(wb); x.translate(0, -120);
  // cup
  box(-70, 104, 140, 22, 11, 5); box(-20, 60, 40, 50, 8, 5);
  x.beginPath(); x.moveTo(-96, -10); x.bezierCurveTo(-96, 70, 96, 70, 96, -10); x.closePath(); fill(); outline(5);
  for (let k = -3; k <= 3; k++) dot(k * 22, 20, 5, BK);
  // egg
  x.beginPath(); x.moveTo(-74, -10); x.bezierCurveTo(-80, -90, -40, -150, 0, -150); x.bezierCurveTo(40, -150, 80, -90, 74, -10); x.closePath(); fill(); outline(5);
  face(0, -46, 1.3, t, 1.6);
  // cosy hat
  x.save(); x.beginPath(); x.moveTo(-62, -100); x.bezierCurveTo(-60, -170, 60, -170, 62, -100); x.closePath(); fill(); outline(5); x.clip();
  for (let k = 0; k < 4; k++) { x.fillStyle = BK; x.fillRect(-70, -154 + k * 16, 140, 7); } x.restore();
  x.beginPath(); x.moveTo(-62, -100); x.bezierCurveTo(-60, -170, 60, -170, 62, -100); x.closePath(); outline(5);
  box(-68, -108, 136, 20, 10, 5);
  for (let k = -5; k <= 5; k++) { x.beginPath(); x.moveTo(k * 11, -104); x.lineTo(k * 11, -92); line(2.5, BK); }
  x.save(); x.translate(0, -152); x.rotate(pb); disc(0, -18, 18, 5); [[-6, -24], [6, -14], [-4, -10], [7, -26]].forEach(([a, b]) => dot(a, b, 2.5, BK)); x.restore();
  x.restore();
}
// 5. rolling pin rolling over a sheet of dough with star cut-outs
function rollingPin(t) {
  const dx = per(t, 16) * 70, spin = dx / 30;
  x.beginPath(); x.moveTo(-170, 80); x.bezierCurveTo(-180, 40, -120, 30, -40, 32); x.bezierCurveTo(60, 26, 170, 30, 176, 70); x.bezierCurveTo(180, 100, 60, 110, -40, 108); x.bezierCurveTo(-120, 108, -168, 104, -170, 80); fill(); outline(5);
  [[-110, 70, 16], [-40, 84, 13], [110, 76, 15], [40, 60, 11]].forEach(([a, b, r]) => star(a, b, r));
  x.save(); x.translate(dx, -14);
  [-1, 1].forEach(d => box(d * 120 - (d > 0 ? 0 : 56), -14, 56, 28, 14, 5));
  box(-120, -42, 240, 84, 42, 5);
  x.save(); x.beginPath(); x.roundRect(-118, -40, 236, 80, 40); x.clip();
  for (let k = -6; k <= 6; k++) { const yy = ((k * 22 + spin * 22) % 88 + 132) % 88 - 44; x.beginPath(); x.moveTo(-90, yy); x.lineTo(90, yy); x.globalAlpha = .25; line(3, BK); x.globalAlpha = 1; } x.restore();
  face(0, -2, 1.3, t, 2.4);
  x.restore();
}
// 6. salt + pepper shakers hopping in turn and sprinkling a few grains
function shakers(t) {
  [[-80, 0, false], [80, .5, true]].forEach(([a, ph, pep], i) => {
    const k = cyc(t + ph * P / 20, 20), hop = Math.max(0, Math.sin(k * TAU)) ** 2 * 50, tilt = Math.max(0, Math.sin(k * TAU)) * (i ? -.35 : .35);
    x.save(); x.translate(a, 70 - hop); x.rotate(tilt);
    x.beginPath(); x.moveTo(-50, 50); x.lineTo(-56, -60); x.bezierCurveTo(-56, -116, 56, -116, 56, -60); x.lineTo(50, 50); x.quadraticCurveTo(0, 60, -50, 50); fill(); outline(5);
    if (pep) { x.save(); x.clip(); for (let s = 0; s < 4; s++) { x.fillStyle = BK; x.fillRect(-60, -40 + s * 26, 120, 10); } x.restore(); x.beginPath(); x.moveTo(-50, 50); x.lineTo(-56, -60); x.bezierCurveTo(-56, -116, 56, -116, 56, -60); x.lineTo(50, 50); x.quadraticCurveTo(0, 60, -50, 50); outline(5); }
    [[-14, -96], [0, -100], [14, -96], [-7, -86], [7, -86]].forEach(([p, q]) => dot(p, q, 3.5, BK));
    if (pep) { box(-34, -32, 68, 44, 20, 4); face(0, -10, .9, t, 3.1 + i); } else face(0, -14, 1.1, t, 3.1 + i);
    x.restore();
    if (hop > 8) for (let j = 0; j < 5; j++) { const fk = (k * 5 + j * .2) % 1; x.save(); x.globalAlpha *= (1 - fk) * .9; dot(a + (i ? -1 : 1) * (40 + j * 7), -30 + fk * 90, 3); x.restore(); }
  });
}
// 7. jam jar with a checked cloth lid and a strawberry label
function jamJar(t) {
  const b = per(t, 20) * 6;
  x.save(); x.translate(0, b);
  box(-100, -60, 200, 190, 40, 5);
  x.save(); x.beginPath(); x.roundRect(-97, -57, 194, 184, 38); x.clip(); x.fillStyle = BK; x.fillRect(-100, 86, 200, 8); x.restore();
  // cloth lid with a checked pattern and a string bow
  x.save(); x.beginPath(); x.moveTo(-120, -60); x.quadraticCurveTo(-130, -110, -80, -116); x.lineTo(80, -116); x.quadraticCurveTo(130, -110, 120, -60);
  for (let k = 0; k <= 6; k++) x.lineTo(120 - k * 40, -60 + (k % 2 ? 16 : 0)); x.closePath(); fill(); outline(5); x.clip();
  for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) if ((r + c) % 2) { x.fillStyle = BK; x.fillRect(-120 + c * 30, -118 + r * 22, 30, 22); } x.restore();
  x.beginPath(); x.moveTo(-104, -66); x.quadraticCurveTo(0, -56, 104, -66); line(6, BK);
  [-1, 1].forEach(d => { x.save(); x.translate(10, -64); x.rotate(d * .5 + per(t, 24) * .1); oval(d * 18, 0, 16, 9, 0, 4); x.restore(); }); disc(10, -64, 6, 3);
  // label with a strawberry
  box(-74, 4, 148, 76, 16, 4);
  x.beginPath(); x.moveTo(-36, 22); x.bezierCurveTo(-30, 10, -10, 10, -4, 22); x.bezierCurveTo(4, 50, -24, 72, -20, 72); x.bezierCurveTo(-24, 72, -46, 50, -36, 22); fill(BK);
  [[-26, 32], [-14, 40], [-22, 52], [-12, 28]].forEach(([p, q]) => dot(p, q, 2.2, WH));
  [-.6, 0, .6].forEach(r => { x.save(); x.translate(-20, 16); x.rotate(r); x.beginPath(); x.ellipse(0, -6, 4, 9, 0, 0, TAU); fill(BK); x.restore(); });
  heart(36, 44, 1.6);
  face(0, -22, 1.2, t, .9);
  x.restore();
  for (let i = 0; i < 3; i++) { const k = .5 + .5 * per(t + i * 13, 12 + i * 4); x.save(); x.globalAlpha *= k; sparkle(-140 + i * 140, -140 + (i % 2) * 30, 6 + k * 6); x.restore(); }
}
// 8. cupcake with swirly frosting, sprinkles and a bobbing cherry
function cupcake(t) {
  const cb = per(t, 24) * 8;
  // wrapper
  x.beginPath(); x.moveTo(-104, -6); x.lineTo(104, -6); x.lineTo(78, 124); x.lineTo(-78, 124); x.closePath(); fill(); outline(5);
  for (let k = -4; k <= 4; k++) { x.beginPath(); x.moveTo(k * 22, -2); x.lineTo(k * 16.5, 120); line(3, BK); }
  box(-64, 34, 128, 60, 26, 4); face(0, 62, 1.1, t, 1.4);
  // frosting swirl
  [[0, -18, 120, 34], [0, -54, 94, 30], [0, -86, 64, 26], [0, -112, 34, 20]].forEach(([a, b, w, h]) => { x.beginPath(); x.ellipse(a, b, w, h, 0, 0, TAU); fill(); outline(5); });
  for (let i = 0; i < 12; i++) { const a = -100 + hash(i + 3) * 200, b = -110 + hash(i + 9) * 100, k = .5 + .5 * per(t + i * 7, 16);
    if (Math.abs(a) > 90 - (b + 110) * .1) continue; x.save(); x.translate(a, b); x.rotate(hash(i) * 3); x.globalAlpha *= .5 + .5 * k; x.beginPath(); x.moveTo(-6, 0); x.lineTo(6, 0); line(4, BK); x.restore(); }
  // cherry
  x.save(); x.translate(0, -136 + cb * .4); x.rotate(per(t, 24) * .12);
  x.beginPath(); x.moveTo(4, -20); x.quadraticCurveTo(10, -50, 34, -60); line(8); x.beginPath(); x.moveTo(4, -20); x.quadraticCurveTo(10, -50, 34, -60); line(3.5, BK);
  disc(0, 0, 24, 5); dot(-8, -8, 5, BK);
  x.restore();
}
// 9. oven mitt with little hearts waving hello
function ovenMitt(t) {
  const wv = per(t, 30) * .28;
  x.save(); x.translate(0, 120); x.rotate(wv); x.translate(0, -120);
  // thumb
  x.save(); x.translate(-70, -10); x.rotate(-.5 + per(t, 60) * .1); x.beginPath(); x.ellipse(0, -40, 32, 58, 0, 0, TAU); fill(); outline(5); x.restore();
  x.beginPath(); x.moveTo(-74, 110); x.lineTo(-80, -40); x.bezierCurveTo(-84, -150, 84, -150, 80, -40); x.lineTo(74, 110); x.closePath(); fill(); outline(5);
  x.save(); x.clip(); [[-40, -80], [30, -96], [-10, -30], [50, -40]].forEach(([a, b]) => heart(a, b, 1.2)); x.restore();
  box(-88, 98, 176, 40, 14, 5);
  for (let k = -7; k <= 7; k++) { x.beginPath(); x.moveTo(k * 11, 104); x.lineTo(k * 11, 132); line(2.5, BK); }
  // hanging loop
  x.beginPath(); x.ellipse(0, 160, 14, 20, 0, 0, TAU); line(9, BK); x.beginPath(); x.ellipse(0, 160, 14, 20, 0, 0, TAU); line(4);
  face(0, 30, 1.5, t, 2.2);
  x.restore();
}
// 10. saucepan whose lid lifts and lets out puffs of steam
function saucepan(t) {
  const k = cyc(t, 20), lift = Math.max(0, Math.sin(k * TAU)) ** 3 * 34, jig = lift > 4 ? Math.sin(t * 30) * 2 : 0;
  // handle
  box(118, -2, 96, 26, 13, 5);
  box(-130, -30, 260, 150, 30, 5);
  x.save(); x.beginPath(); x.roundRect(-127, -27, 254, 144, 28); x.clip(); x.fillStyle = BK; x.fillRect(-130, 92, 260, 8); x.restore();
  // lid
  x.save(); x.translate(jig, -30 - lift); x.rotate(lift * .004);
  x.beginPath(); x.ellipse(0, 0, 146, 30, 0, Math.PI, 0); x.closePath(); fill(); outline(5);
  box(-24, -46, 48, 22, 11, 5);
  x.restore();
  if (lift > 2) for (let i = 0; i < 4; i++) { const pk = (k * 6 + i * .25) % 1; x.save(); x.globalAlpha *= Math.sin(Math.PI * pk) * Math.min(1, lift / 20); x.beginPath(); x.arc(-90 + i * 60 + Math.sin(pk * 6) * 8, -50 - pk * 110, 10 + pk * 16, 0, TAU); line(5); x.restore(); }
  face(0, 42, 1.6, t, 3.4);
}

function bg(t) {
  // twinkling sparkles at the sides
  for (let i = 0; i < 16; i++) { const tw = .5 + .5 * per(t + i * 11, 8 + (i % 4) * 4), side = i % 2 ? 1 : -1;
    const sx = 480 + side * (300 + hash(i + 61) * 160), sy = 30 + hash(i + 97) * 330;
    x.save(); x.globalAlpha *= .3 + .7 * tw; if (i % 3 === 0) sparkle(sx, sy, 5 + tw * 3); else dot(sx, sy, 2); x.restore(); }
  // a few little hearts drifting up at the sides (periodic)
  for (let i = 0; i < 6; i++) { const k = cyc(t + hash(i + 3) * P, 6 + (i % 3)), side = i % 2 ? 1 : -1;
    const hx = 480 + side * (330 + hash(i + 23) * 110) + Math.sin(k * TAU + i) * 12, hy = 460 - k * 420;
    x.save(); x.globalAlpha *= Math.sin(Math.PI * k) * .6; heart(hx, hy, .9, WH); x.restore(); }
  // countertop line + a row of little tiles
  x.beginPath(); x.moveTo(0, 488); x.lineTo(960, 488); line(3);
  for (let i = 0; i < 24; i++) { x.beginPath(); x.rect(i * 40 + 4, 498, 32, 32); x.save(); x.globalAlpha *= i % 2 ? .45 : .25; line(2); x.restore(); }
}

// outro: the teapot and the cupcake asleep side by side under a crescent moon
function sleepyEnd(t) {
  x.save(); x.translate(240, -170); x.beginPath(); x.arc(0, 0, 46, .6, TAU - .6 + .001); x.arc(22, -10, 38, TAU - .9, .9, true); x.closePath(); fill(); sleepyEye(-18, 0, 7, 3.5); x.restore();
  [[-230, -160], [-170, -100], [160, -60]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 19, 14 + i * 2); x.save(); x.globalAlpha *= k; sparkle(a, b, 6 + k * 6); x.restore(); });
  const br = per(t, 20) * 2;
  // sleeping teapot (left)
  x.save(); x.translate(-80, 40); x.scale(.8, .8 + br * .004);
  x.beginPath(); x.arc(-112, 6, 52, Math.PI * .45, Math.PI * 1.55); x.lineWidth = 26; x.strokeStyle = BK; x.lineCap = 'round'; x.stroke(); x.lineWidth = 16; x.strokeStyle = WH; x.stroke();
  x.beginPath(); x.moveTo(84, 40); x.quadraticCurveTo(120, 50, 150, 20); x.lineTo(166, 30); x.quadraticCurveTo(140, 70, 90, 76); x.closePath(); fill(); outline(5);
  oval(0, 26, 116, 94, 0, 5); for (let k = -4; k <= 4; k++) dot(k * 24, -18, 4.5, BK);
  x.beginPath(); x.ellipse(0, -66, 62, 26, 0, Math.PI, 0); x.closePath(); fill(); outline(5); disc(0, -96, 13, 5);
  sleepyEye(-24, 34, 10, 5); sleepyEye(24, 34, 10, 5); smile(0, 52, 10, 4); cheek(-44, 52, 8); cheek(44, 52, 8);
  x.restore();
  // sleeping cupcake (right)
  x.save(); x.translate(130, 70); x.scale(.62, .62 + br * .004);
  x.beginPath(); x.moveTo(-104, -6); x.lineTo(104, -6); x.lineTo(78, 124); x.lineTo(-78, 124); x.closePath(); fill(); outline(5);
  for (let k = -4; k <= 4; k++) { x.beginPath(); x.moveTo(k * 22, -2); x.lineTo(k * 16.5, 120); line(3, BK); }
  box(-64, 34, 128, 60, 26, 4); sleepyEye(-18, 58, 9, 5); sleepyEye(18, 58, 9, 5); smile(0, 72, 8, 4);
  [[0, -18, 120, 34], [0, -54, 94, 30], [0, -86, 64, 26]].forEach(([a, b, w, h]) => { x.beginPath(); x.ellipse(a, b, w, h, 0, 0, TAU); fill(); outline(5); });
  disc(0, -118, 22, 5);
  x.restore();
  x.beginPath(); x.moveTo(-260, 160); x.lineTo(260, 160); line(5);
  zzz(t, 200, -20);
}

const TDY = +(process.env.THUMBDY || 0);   // thumbnail only: move the figure down below the title
const up = f => t => { x.translate(0, -24 + TDY); f(t); };
L.scene({
  seed: 3434,
  figs: [[up(teapot), .86, 'sway'], [up(whiskBowl), .9, 'sway'], [up(toaster), .9, 'sway'], [up(eggCup), .86, 'sway'], [up(rollingPin), .92, 'sway'],
         [up(shakers), .92, 'sway'], [up(jamJar), .88, 'sway'], [up(cupcake), .86, 'sway'], [up(ovenMitt), .84, 'sway'], [up(saucepan), .9, 'sway']],
  bg, end: up(sleepyEnd), scale: 1.3,
});
