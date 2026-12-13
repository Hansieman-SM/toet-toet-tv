// Daily B&W sensory #39 (THEMES #41): Desert Friends – white desert friends with gentle faces on black:
// a mother camel with her baby (the baby nods, both blink), a tall cactus with arms and a smiling face whose top flower opens and closes,
// a fennec fox with huge twitching ears and a fluffy tail, a little jerboa hopping up and down on its long feet (tail tuft bouncing),
// a gecko on a round rock flicking its tongue and curling its tail, an oasis palm over a small pond with spreading ripples,
// an armadillo trotting along with a banded shell, a sleepy sun slowly setting between two dunes with turning rays,
// a sand kitten peeking over a dune ridge (ears first), and a quail mum with a topknot leading three chicks.
// Background: twinkling stars at the sides, soft drifting sand sparkles, a gentle rippled sand line.
// Outro: the fennec fox and the baby camel asleep by the palm under a crescent moon, z z z.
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
const shape = (pts, lw = 5) => { x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); fill(); outline(lw); };
const face = (cx, cy, s, t, ph) => { eye(cx - 14 * s, cy - 4 * s, 6 * s, t, ph); eye(cx + 14 * s, cy - 4 * s, 6 * s, t, ph + .25);
  smile(cx, cy + 6 * s, 9 * s, 4 * s); cheek(cx - 26 * s, cy + 8 * s, 5 * s); cheek(cx + 26 * s, cy + 8 * s, 5 * s); };
const zzz = (t, px, py, n = 3) => { for (let i = 0; i < n; i++) { const k = cyc(t + i * 80 / n, 60); x.save(); x.globalAlpha *= Math.sin(Math.PI * k);
  x.font = C.FONT(22 + i * 6); x.fillStyle = WH; x.textAlign = 'center'; x.fillText('z', px + k * 22, py - k * 60); x.restore(); } };
function sparkle(cx, cy, r, col = WH) {
  x.beginPath(); x.moveTo(cx, cy - r); x.quadraticCurveTo(cx, cy, cx + r, cy); x.quadraticCurveTo(cx, cy, cx, cy + r);
  x.quadraticCurveTo(cx, cy, cx - r, cy); x.quadraticCurveTo(cx, cy, cx, cy - r); fill(col);
}
function crescent(cx, cy, r) { x.beginPath(); x.arc(cx, cy, r, .6, TAU - .6 + .001); x.arc(cx + r * .48, cy - r * .22, r * .82, TAU - .9, .9, true); x.closePath(); }
function sandLine(x0, x1, y, lw = 4) { x.beginPath(); x.moveTo(x0, y); for (let a = x0; a <= x1; a += 20) x.quadraticCurveTo(a - 10, y - 5, a, y); line(lw); }

// camel body helper (asleep = folded legs + closed eyes)
function camel(cx, cy, s, t, ph, asleep = false, nod = 0) {
  x.save(); x.translate(cx, cy); x.scale(s, s);
  if (!asleep) { [[-58, 0], [-30, .5], [40, 1], [66, 1.5]].forEach(([a]) => { x.beginPath(); x.roundRect(a - 9, 30, 18, 96, 9); fill(); outline(5); dot(a, 128, 12); x.beginPath(); x.arc(a, 128, 12, 0, TAU); outline(4); }); }
  // body with two humps
  x.beginPath(); x.moveTo(-90, 40); x.quadraticCurveTo(-100, -10, -70, -20); x.quadraticCurveTo(-50, -90, -20, -30); x.quadraticCurveTo(10, -100, 40, -30);
  x.quadraticCurveTo(90, -30, 96, 20); x.quadraticCurveTo(100, 54, 60, 56); x.lineTo(-70, 56); x.quadraticCurveTo(-96, 56, -90, 40); x.closePath(); fill(); outline(6);
  if (asleep) { x.beginPath(); x.ellipse(-30, 66, 44, 12, 0, 0, TAU); fill(); outline(5); x.beginPath(); x.ellipse(50, 66, 44, 12, 0, 0, TAU); fill(); outline(5); }
  // saddle blanket stripes on the humps
  x.beginPath(); x.moveTo(-60, -10); x.quadraticCurveTo(-20, 0, 26, -10); line(4, BK); x.beginPath(); x.moveTo(-58, 2); x.quadraticCurveTo(-20, 12, 30, 2); line(3, BK);
  // tail
  x.beginPath(); x.moveTo(-90, 10); x.quadraticCurveTo(-110, 30, -104, 56); line(5, BK);
  // neck + head
  x.save(); x.translate(80, 0); x.rotate(nod);
  x.beginPath(); x.moveTo(0, 10); x.quadraticCurveTo(40, -10, 30, -90); x.lineTo(60, -100); x.quadraticCurveTo(70, -20, 20, 40); x.closePath(); fill(); outline(5);
  x.beginPath(); x.ellipse(62, -112, 40, 24, .15, 0, TAU); fill(); outline(5);
  x.beginPath(); x.ellipse(32, -128, 9, 14, -.5, 0, TAU); fill(); outline(4);
  if (asleep) sleepyEye(58, -118, 8, 4.5); else eye(58, -118, 7, t, ph);
  dot(96, -110, 3, BK); x.beginPath(); x.arc(86, -100, 9, .3, Math.PI - .6); line(4, BK); cheek(70, -100, 6);
  x.restore();
  x.restore();
}

// 1. mother camel and her baby
function camelFamily(t) {
  sandLine(-220, 220, 160);
  camel(-50, -20, 1, t, .3, false, per(t, 12) * .04);
  camel(110, 70, .55, t, 1.7, false, per(t + 20, 24) * .12);
}

// 2. tall cactus with arms, a smiling face and a top flower that opens and closes
function cactus(t) {
  const op = .5 + .5 * per(t, 20);
  sandLine(-200, 200, 196);
  [[-1, 20, 80], [1, -40, 70]].forEach(([d, y0, h]) => { x.beginPath(); x.moveTo(0, y0); x.lineTo(d * 84, y0); x.quadraticCurveTo(d * 112, y0, d * 112, y0 - 28); x.lineTo(d * 112, y0 - h);
    x.lineCap = 'round'; x.lineJoin = 'round'; x.lineWidth = 52; x.strokeStyle = BK; x.stroke(); x.lineWidth = 42; x.strokeStyle = WH; x.stroke();
    x.beginPath(); x.moveTo(d * 50, y0); x.lineTo(d * 84, y0); x.quadraticCurveTo(d * 112, y0, d * 112, y0 - 28); x.lineTo(d * 112, y0 - h + 6); line(3, BK); });
  x.beginPath(); x.roundRect(-46, -170, 92, 366, 46); fill(); outline(6);
  for (let i = -1; i <= 1; i++) { x.beginPath(); x.moveTo(i * 20, -130); x.lineTo(i * 20, 180); line(3, BK); }
  for (let i = 0; i < 9; i++) { const a = -30 + (i % 3) * 30, b = -100 + Math.floor(i / 3) * 90 + (i % 2) * 20; dot(a + 10, b, 2.5, BK); }
  face(0, -70, 1.3, t, .8);
  // flower on top
  x.save(); x.translate(0, -172);
  for (let k = 0; k < 6; k++) { x.save(); x.rotate(k * TAU / 6 + per(t, 4) * .1); x.beginPath(); x.ellipse(0, -14 - op * 12, 10, 14 + op * 6, 0, 0, TAU); fill(); outline(4); x.restore(); }
  disc(0, 0, 11, 4); dot(0, 0, 5, BK);
  x.restore();
}

// 3. fennec fox with huge twitching ears and a fluffy tail
function fennec(t) {
  const tw = cyc(t, 30), twitch = tw > .9 ? Math.sin((tw - .9) * 10 * Math.PI * 3) * .12 : 0, tail = per(t, 16) * .12;
  sandLine(-200, 200, 150);
  x.save(); x.translate(70, 110); x.rotate(tail); x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(110, 10, 100, -70); x.quadraticCurveTo(60, -40, 0, -26); x.closePath(); fill(); outline(5);
  x.beginPath(); x.moveTo(82, -36); x.quadraticCurveTo(100, -46, 98, -68); line(10, BK); x.restore();
  x.beginPath(); x.ellipse(10, 70, 76, 70, 0, 0, TAU); fill(); outline(6);
  [-28, 30].forEach(a => { x.beginPath(); x.roundRect(a - 13, 90, 26, 54, 12); fill(); outline(4); });
  x.beginPath(); x.ellipse(10, 90, 36, 40, 0, 0, TAU); line(3, BK);
  x.save(); x.translate(0, -40);
  [-1, 1].forEach(d => { x.save(); x.translate(d * 40, -36); x.rotate(d * (.45 + (d > 0 ? twitch : 0))); shape([[-30, 10], [0, -128], [30, 10]], 5);
    x.beginPath(); x.moveTo(-14, 0); x.lineTo(0, -92); x.lineTo(14, 0); line(3.5, BK); x.restore(); });
  x.beginPath(); x.ellipse(0, 0, 66, 54, 0, 0, TAU); fill(); outline(6);
  eye(-24, -6, 8, t, 2.1); eye(24, -6, 8, t, 2.3); dot(0, 16, 6, BK); x.beginPath(); x.arc(-7, 22, 7, .3, Math.PI - .5); line(3.5, BK); x.beginPath(); x.arc(7, 22, 7, .5, Math.PI - .3); line(3.5, BK);
  cheek(-44, 18, 7); cheek(44, 18, 7);
  x.restore();
}

// 4. little jerboa hopping on its long feet, tail tuft bouncing
function jerboa(t) {
  const k = cyc(t, 48), hop = Math.abs(Math.sin(k * Math.PI)) * 70, sq = 1 - Math.max(0, .15 - Math.abs(Math.sin(k * Math.PI))) * 1.2;
  sandLine(-200, 200, 170);
  x.save(); x.globalAlpha *= .6; x.beginPath(); x.ellipse(0, 172, 50 - hop * .3, 7, 0, 0, TAU); fill(); x.restore();
  x.save(); x.translate(0, 70 - hop); x.scale(1, sq);
  // tail with tuft
  x.beginPath(); x.moveTo(-40, 30); x.bezierCurveTo(-120, 40, -150, -20, -170, -40 + Math.sin(k * TAU) * 14); line(6); x.beginPath(); x.moveTo(-40, 30); x.bezierCurveTo(-120, 40, -150, -20, -170, -40 + Math.sin(k * TAU) * 14); line(2, BK);
  x.save(); x.translate(-176, -44 + Math.sin(k * TAU) * 14); x.beginPath(); x.ellipse(0, 0, 20, 12, -.6, 0, TAU); fill(); outline(4); x.beginPath(); x.ellipse(-4, 2, 10, 6, -.6, 0, TAU); fill(BK); x.restore();
  // long feet
  [-6, 18].forEach(a => { x.beginPath(); x.moveTo(a, 30); x.lineTo(a + 6, 90); x.lineTo(a + 40, 96); line(12); x.beginPath(); x.moveTo(a, 30); x.lineTo(a + 6, 90); x.lineTo(a + 40, 96); line(4, BK); });
  oval(0, 0, 56, 52, 0, 6);
  x.save(); x.translate(40, -50);
  [-1, 1].forEach(d => { x.save(); x.translate(d * 18, -40); x.rotate(d * .25); oval(0, -20, 16, 34, 0, 4.5); x.beginPath(); x.ellipse(0, -18, 7, 22, 0, 0, TAU); line(3, BK); x.restore(); });
  oval(0, 0, 44, 38, 0, 5);
  eye(-6, -6, 8, t, 3.3); eye(26, -6, 8, t, 3.5); dot(40, 10, 4, BK); x.beginPath(); x.arc(30, 12, 8, .3, Math.PI - .4); line(3.5, BK); cheek(6, 12, 6);
  x.restore();
  x.beginPath(); x.ellipse(40, 30, 10, 16, -.4, 0, TAU); fill(); outline(4);
  x.restore();
}

// 5. gecko on a round rock: tongue flick + curling tail
function gecko(t) {
  const fl = cyc(t, 40), tongue = fl > .85 ? Math.sin((fl - .85) / .15 * Math.PI) * 30 : 0, curl = per(t, 20) * .5;
  x.beginPath(); x.moveTo(-180, 150); x.quadraticCurveTo(-170, 20, 0, 10); x.quadraticCurveTo(170, 20, 180, 150); x.closePath(); fill(); outline(6);
  for (let i = 0; i < 4; i++) dot(-90 + i * 56, 80 + (i % 2) * 30, 8, BK);
  x.save(); x.translate(0, -24);
  // tail
  x.beginPath(); x.moveTo(-70, 0); x.bezierCurveTo(-140, 0, -170, -40 - curl * 30, -130, -70 - curl * 20); line(18); x.beginPath(); x.moveTo(-70, 0); x.bezierCurveTo(-140, 0, -170, -40 - curl * 30, -130, -70 - curl * 20); line(8, BK);
  x.beginPath(); x.moveTo(-70, 0); x.bezierCurveTo(-140, 0, -170, -40 - curl * 30, -130, -70 - curl * 20); line(3);
  // legs with round toes
  [[-56, -1], [-36, 1], [36, -1], [56, 1]].forEach(([a, d]) => { x.beginPath(); x.moveTo(a, 10); x.lineTo(a + d * 14, 32); line(12); x.beginPath(); x.moveTo(a, 10); x.lineTo(a + d * 14, 32); line(3, BK);
    for (let k = -1; k <= 1; k++) { dot(a + d * 14 + k * 8, 34, 5.5); x.beginPath(); x.arc(a + d * 14 + k * 8, 34, 5.5, 0, TAU); line(2, BK); } });
  oval(0, 0, 82, 28, 0, 5);
  for (let i = 0; i < 4; i++) dot(-50 + i * 30, -4, 5, BK);
  x.save(); x.translate(92, -8);
  if (tongue > 0) { x.beginPath(); x.moveTo(30, 6); x.lineTo(30 + tongue, 6); line(5); x.beginPath(); x.moveTo(30, 6); x.lineTo(30 + tongue, 6); line(2, BK); }
  oval(0, 0, 40, 26, .1, 5); eye(6, -8, 8, t, 1.2); x.beginPath(); x.arc(14, 4, 12, .2, Math.PI * .6); line(3.5, BK); cheek(-8, 8, 5);
  x.restore();
  x.restore();
}

// 6. oasis palm over a little pond with spreading ripples
function oasis(t) {
  const sw = per(t, 12) * .05;
  x.translate(0, 60);
  // pond
  x.beginPath(); x.ellipse(30, 150, 170, 34, 0, 0, TAU); fill(); outline(6);
  for (let i = 0; i < 3; i++) { const k = cyc(t + i * 80 / 3, 24); x.save(); x.globalAlpha *= 1 - k; x.beginPath(); x.ellipse(60, 150, 20 + k * 120, 4 + k * 22, 0, 0, TAU); line(3, BK); x.restore(); }
  // trunk (curved, banded)
  x.save(); x.translate(-60, 140); x.rotate(sw);
  x.beginPath(); x.moveTo(-14, 0); x.quadraticCurveTo(-30, -150, 30, -280); x.lineTo(52, -276); x.quadraticCurveTo(0, -150, 14, 0); x.closePath(); fill(); outline(5);
  for (let i = 1; i < 9; i++) { const k = i / 9, ax = -14 + (-30 + 14) * 2 * k * (1 - k) + (30 + 14) * k * k, ay = -280 * k; x.beginPath(); x.moveTo(ax - 2, ay); x.lineTo(ax + 26, ay + 4 * (1 - k)); line(3, BK); }
  // leaves
  x.save(); x.translate(40, -280);
  for (let k = 0; k < 6; k++) { const a = -Math.PI + k * Math.PI / 5 + per(t + k * 7, 20) * .06; x.save(); x.rotate(a);
    x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(60, -36, 120, 12); x.quadraticCurveTo(60, -6, 0, 0); fill(); outline(4.5);
    for (let j = 1; j < 5; j++) { x.beginPath(); x.moveTo(j * 24, -10 + j * 1.5); x.lineTo(j * 24 + 6, 4); line(2.5, BK); } x.restore(); }
  [[-12, 14], [10, 18], [0, 30]].forEach(([a, b]) => disc(a, b, 13, 4));
  face(0, 20, .5, t, 2.6);
  x.restore();
  x.restore();
}

// 7. armadillo trotting along with a banded shell
function armadillo(t) {
  const k = cyc(t, 60), step = Math.sin(k * TAU * 2), bob = Math.abs(step) * 4;
  sandLine(-200, 200, 140);
  x.save(); x.translate(0, 40 - bob);
  [[-50, 1], [-20, -1], [40, 1], [66, -1]].forEach(([a, d]) => { x.beginPath(); x.roundRect(a - 10 + d * step * 6, 30, 20, 60, 8); fill(); outline(4.5); });
  x.beginPath(); x.moveTo(-100, 40); x.quadraticCurveTo(-110, -80, 0, -84); x.quadraticCurveTo(110, -80, 100, 40); x.closePath(); fill(); outline(6);
  for (let i = -2; i <= 2; i++) { x.beginPath(); x.moveTo(i * 30, -80 + Math.abs(i) * 6); x.quadraticCurveTo(i * 36, -20, i * 32, 40); line(4, BK); }
  for (let i = -2; i <= 1; i++) for (let j = 0; j < 3; j++) dot(i * 30 + 15, -50 + j * 30, 3, BK);
  x.beginPath(); x.moveTo(-100, 10); x.quadraticCurveTo(-140, 20, -150, 50); line(10); x.beginPath(); x.moveTo(-100, 10); x.quadraticCurveTo(-140, 20, -150, 50); line(3, BK);
  x.save(); x.translate(110, 0); x.rotate(Math.sin(k * TAU * 2) * .05);
  shape([[-20, -26], [76, 6], [-16, 30]], 5);
  x.beginPath(); x.ellipse(-6, -36, 10, 18, -.3, 0, TAU); fill(); outline(4);
  eye(10, -4, 6, t, .9); dot(74, 6, 4, BK); x.beginPath(); x.arc(30, 10, 10, .3, Math.PI - .7); line(3, BK); cheek(-2, 14, 5);
  x.restore();
  x.restore();
}

// 8. sleepy sun slowly setting between two dunes, rays turning
function sunset(t) {
  const sink = 30 + per(t, 4) * 22;
  x.save(); x.beginPath(); x.rect(-260, -260, 520, 336); x.clip();
  x.save(); x.translate(0, -40 + sink); x.rotate(t * TAU / 60);
  for (let i = 0; i < 12; i++) { x.save(); x.rotate(i * TAU / 12); x.beginPath(); x.roundRect(-8, -150 - (i % 2) * 16, 16, 36, 8); fill(); x.restore(); }
  x.restore();
  disc(0, -40 + sink, 100, 6);
  x.save(); x.translate(0, -40 + sink); sleepyEye(-34, -10, 14, 6); sleepyEye(34, -10, 14, 6); smile(0, 18, 16, 6); cheek(-56, 14, 9); cheek(56, 14, 9); x.restore();
  x.restore();
  // dunes in front
  x.beginPath(); x.moveTo(-240, 170); x.quadraticCurveTo(-140, 20, -20, 90); x.quadraticCurveTo(60, 130, 80, 170); x.closePath(); fill(); outline(6);
  x.beginPath(); x.moveTo(-40, 170); x.quadraticCurveTo(100, 30, 240, 120); x.lineTo(240, 170); x.closePath(); fill(); outline(6);
  for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(-170 + i * 40, 150 - i * 20); x.quadraticCurveTo(-130 + i * 40, 130 - i * 22, -100 + i * 40, 146 - i * 20); line(3, BK); }
  for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(60 + i * 50, 150 - i * 12); x.quadraticCurveTo(90 + i * 50, 134 - i * 12, 120 + i * 50, 148 - i * 12); line(3, BK); }
}

// 9. sand kitten peeking over a dune ridge (ears first, then eyes), ducking back down
function sandKitten(t) {
  const k = cyc(t, 24), up = k < .15 ? 0 : k < .35 ? Math.sin((k - .15) / .2 * Math.PI / 2) : k < .8 ? 1 : k < .95 ? Math.cos((k - .8) / .15 * Math.PI / 2) : 0;
  const tilt = up > .9 ? per(t, 30) * .1 : 0;
  x.save(); x.beginPath(); x.moveTo(-260, 40); x.quadraticCurveTo(0, -70, 260, 40); x.lineTo(260, -400); x.lineTo(-260, -400); x.closePath(); x.clip();
  x.save(); x.translate(0, 90 - up * 120); x.rotate(tilt);
  [-1, 1].forEach(d => { x.save(); x.translate(d * 50, -60); x.rotate(d * .3); shape([[-28, 16], [0, -50], [28, 16]], 5); shape([[-12, 6], [0, -28], [12, 6]], 0); x.beginPath(); x.moveTo(-12, 6); x.lineTo(0, -28); x.lineTo(12, 6); line(3, BK); x.restore(); });
  oval(0, 0, 84, 72, 0, 6);
  for (let i = -1; i <= 1; i++) { x.beginPath(); x.moveTo(i * 18, -66); x.lineTo(i * 14, -44); line(4, BK); }
  eye(-28, -6, 10, t, 1.6); eye(28, -6, 10, t, 1.8); shape([[-7, 14], [7, 14], [0, 22]], 3); dot(0, 17, 5, BK);
  x.beginPath(); x.arc(-8, 24, 8, .2, Math.PI - .6); line(3.5, BK); x.beginPath(); x.arc(8, 24, 8, .6, Math.PI - .2); line(3.5, BK);
  [-1, 1].forEach(d => { for (let w = 0; w < 2; w++) { x.beginPath(); x.moveTo(d * 40, 18 + w * 10); x.lineTo(d * 96, 10 + w * 18); line(3); x.beginPath(); x.moveTo(d * 40, 18 + w * 10); x.lineTo(d * 96, 10 + w * 18); line(1.5, BK); } });
  cheek(-50, 26, 8); cheek(50, 26, 8);
  x.restore(); x.restore();
  // dune ridge
  x.beginPath(); x.moveTo(-250, 160); x.lineTo(-250, 40); x.quadraticCurveTo(0, -70, 250, 40); x.lineTo(250, 160); x.closePath(); fill(); outline(6);
  for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(-170 + i * 90, 80 + (i % 2) * 30); x.quadraticCurveTo(-140 + i * 90, 64 + (i % 2) * 30, -110 + i * 90, 78 + (i % 2) * 30); line(3, BK); }
  // paw prints in the sand
  [[-150, 130], [-110, 118], [120, 126]].forEach(([a, b]) => { dot(a, b, 6, BK); for (let j = -1; j <= 1; j++) dot(a + j * 7, b - 9, 2.5, BK); });
}

// 10. quail mum with a topknot plume leading three chicks
function quails(t) {
  const step = i => Math.abs(Math.sin(t * 2.2 + i)) * 6;
  sandLine(-220, 220, 130);
  const bird = (bx, by, s, i, mum) => { x.save(); x.translate(bx, by - step(i)); x.scale(s, s);
    [-12, 12].forEach((a, j) => { x.beginPath(); x.moveTo(a, 40); x.lineTo(a + Math.sin(t * 4.4 + i + j * Math.PI) * 6, 76); line(5); x.beginPath(); x.moveTo(a, 40); x.lineTo(a + Math.sin(t * 4.4 + i + j * Math.PI) * 6, 76); line(2, BK); });
    oval(0, 10, 56, 42, 0, 5);
    if (mum) { for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) dot(-24 + c * 20 + r * 10, 6 + r * 16, 4, BK); x.beginPath(); x.ellipse(-16, 4, 30, 18, .2, 0, Math.PI); line(3.5, BK); }
    x.save(); x.translate(40, -30);
    if (mum) { x.save(); x.rotate(-.3 + per(t, 24) * .1); x.beginPath(); x.moveTo(0, -24); x.quadraticCurveTo(-4, -56, 16, -66); line(5); x.beginPath(); x.ellipse(18, -68, 10, 14, .7, 0, TAU); fill(); outline(4); x.restore(); }
    oval(0, 0, 30, 28, 0, 5); shape([[26, -4], [44, 2], [26, 8]], 3.5); eye(10, -6, 5, t, i * .7); cheek(2, 10, 5);
    x.restore(); x.restore(); };
  bird(70, 20, 1.1, 0, true);
  bird(-40, 60, .55, 1.3, false); bird(-110, 62, .5, 2.6, false); bird(-180, 64, .46, 3.9, false);
}

function bg(t) {
  // soft sand sparkles drifting sideways near the ground
  for (let i = 0; i < 16; i++) { const k = cyc(t + hash(i + 3) * P, 3 + (i % 3));
    const sx = (k * 1100 - 70 + hash(i + 31) * 300) % 1100 - 70, sy = 380 + hash(i + 51) * 110 + Math.sin(k * TAU * 3 + i) * 8;
    x.save(); x.globalAlpha *= .15 + .25 * Math.sin(k * Math.PI); dot(sx, sy, 1.5 + (i % 3)); x.restore(); }
  for (let i = 0; i < 12; i++) { const tw = .5 + .5 * per(t + i * 13, 8 + (i % 4) * 4), side = i % 2 ? 1 : -1;
    const sx = 480 + side * (310 + hash(i + 171) * 150), sy = 30 + hash(i + 207) * 260;
    x.save(); x.globalAlpha *= .3 + .7 * tw; sparkle(sx, sy, 4 + tw * 3); x.restore(); }
  // rippled sand ground line
  x.beginPath(); x.moveTo(0, 502); for (let i = 0; i <= 960; i += 40) x.quadraticCurveTo(i - 20, 494 + Math.sin(i * .02) * 5, i, 502); line(3);
  for (let i = 0; i < 6; i++) { x.save(); x.globalAlpha *= .45; x.beginPath(); const a = 60 + i * 160; x.moveTo(a, 522); x.quadraticCurveTo(a + 30, 514, a + 60, 522); line(2); x.restore(); }
}

// outro: fennec fox and baby camel asleep by the palm under a crescent moon
function sleepyEnd(t) {
  x.save(); x.translate(240, -150); crescent(0, 0, 44); fill(); sleepyEye(-18, 0, 7, 3.5); x.restore();
  [[-240, -150], [-170, -90], [150, -60], [40, -170]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 19, 14 + i * 2); x.save(); x.globalAlpha *= k; sparkle(a, b, 6 + k * 6); x.restore(); });
  sandLine(-240, 240, 140);
  camel(-90, 40, .62, t, 0, true, .25);
  // curled sleeping fennec
  x.save(); x.translate(110, 104);
  x.beginPath(); x.ellipse(0, 0, 70, 38, 0, 0, TAU); fill(); outline(5);
  x.beginPath(); x.moveTo(60, 10); x.quadraticCurveTo(70, 40, 0, 40); x.quadraticCurveTo(-50, 40, -60, 20); line(4, BK);
  [-1, 1].forEach(d => { x.save(); x.translate(-40 + d * 22, -40); x.rotate(d * .5 - .2); shape([[-16, 10], [0, -56], [16, 10]], 4.5); x.restore(); });
  x.beginPath(); x.ellipse(-40, -12, 36, 28, 0, 0, TAU); fill(); outline(5);
  sleepyEye(-54, -14, 7, 4); sleepyEye(-30, -14, 7, 4); dot(-42, 0, 4, BK); cheek(-62, 0, 5);
  x.restore();
  zzz(t, 40, -10);
}

const TDY = +(process.env.THUMBDY || 0);   // thumbnail only: move the figure down below the title
const up = f => t => { x.translate(0, -30 + TDY); f(t); };
L.scene({
  seed: 4141,
  figs: [[up(camelFamily), .74, 'sway'], [up(cactus), .70, 'sway'], [up(fennec), .78, 'sway'], [up(jerboa), .80, 'sway'], [up(gecko), .80, 'sway'],
         [up(oasis), .58, 'sway'], [up(armadillo), .84, 'sway'], [up(sunset), .76, 'sway'], [up(sandKitten), .80, 'sway'], [up(quails), .80, 'sway']],
  bg, end: up(sleepyEnd), scale: 1.3,
});
