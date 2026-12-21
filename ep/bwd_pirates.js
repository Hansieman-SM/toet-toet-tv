// Daily B&W sensory #47 (THEMES #48): Pirate Friends – friendly pirate things with gentle faces, white on black (never scary, no skulls):
// a little pirate ship rocking on the waves with a waving star flag, a parrot bobbing on its perch, a treasure map that slowly unrolls,
// a spyglass with an eye peeking through the lens, an anchor with a smiling crab waving its claws, an island with a swaying palm tree and
// a sleepy sun, a message in a bottle bobbing on the waves, a teddy bear in a pirate hat, a ship's wheel that slowly turns, and a friendly
// octopus waving from a wave. Background: rope corners and gently twinkling stars; soft wave lines at the bottom.
// Outro: the parrot and the teddy asleep under a crescent moon. All figures are new drawings for this video. Periodic in P = 240 s.
const C = require('../lib/common'), L = require('../lib/bwlong');
const { x } = C;
const { TAU, WH, BK, dot, ell, line, eye, smile, hash, per } = L;
const P = L.P;

const cyc = (t, n) => (((t * n / P) % 1) + 1) % 1;
const wv = (t, n) => Math.sin(TAU * n * t / P);
const fill = (col = WH) => { x.fillStyle = col; x.fill(); };
const outline = (lw = 5, col = BK) => { x.lineWidth = lw; x.strokeStyle = col; x.lineJoin = 'round'; x.stroke(); };
const oval = (cx, cy, rx, ry, rot = 0, lw = 5) => { ell(cx, cy, rx, ry, WH, rot); x.beginPath(); x.ellipse(cx, cy, rx, ry, rot, 0, TAU); outline(lw); };
const disc = (cx, cy, r, lw = 5) => { dot(cx, cy, r); x.beginPath(); x.arc(cx, cy, r, 0, TAU); outline(lw); };
const path = (d, lw = 5) => { x.beginPath(); d(); x.closePath(); fill(); outline(lw); };
const box = (a, b, w, h, r = 6, lw = 5) => { C.rr(a, b, w, h, r); fill(); outline(lw); };
const sleepyEye = (cx, cy, r, lw = 5, col = BK) => { x.beginPath(); x.arc(cx, cy, r, .2, Math.PI - .2); line(lw, col); };
const cheek = (cx, cy, r = 7) => { x.save(); x.globalAlpha *= .45; dot(cx, cy, r, BK); x.restore(); };
const face = (cx, cy, s, t, ph = 0) => { eye(cx - 13 * s, cy, 6 * s, t, ph); eye(cx + 13 * s, cy, 6 * s, t, ph + .2); smile(cx, cy + 8 * s, 8 * s, 3.5 * s); cheek(cx - 24 * s, cy + 9 * s, 5 * s); cheek(cx + 24 * s, cy + 9 * s, 5 * s); };
const starP = (cx, cy, r, col = WH, rot = 0, q = .48) => { x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + rot + i * Math.PI / 5, rr = i % 2 ? r * q : r; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.closePath(); fill(col); };
const zzz = (t, px, py, n = 3) => { for (let i = 0; i < n; i++) { const k = cyc(t + i * 80 / n, 60); x.save(); x.globalAlpha *= Math.sin(Math.PI * k);
  x.font = C.FONT(22 + i * 6); x.fillStyle = WH; x.textAlign = 'center'; x.fillText('z', px + k * 22, py - k * 60); x.restore(); } };
function crescent(cx, cy, r) { x.beginPath(); x.arc(cx, cy, r, .6, TAU - .6 + .001); x.arc(cx + r * .48, cy - r * .22, r * .82, TAU - .9, .9, true); x.closePath(); }
// rolling waves (white band with a black scalloped line), periodic
function waves(t, y, w, n = 1, amp = 8) {
  const ph = cyc(t, 20) * TAU;
  x.beginPath(); x.moveTo(-w, y + 34); for (let a = -w; a <= w; a += 6) x.lineTo(a, y + Math.sin(a / 26 + ph * n) * amp); x.lineTo(w, y + 34); x.quadraticCurveTo(w, y + 56, w - 24, y + 56); x.lineTo(-w + 24, y + 56); x.quadraticCurveTo(-w, y + 56, -w, y + 34); x.closePath(); fill(); outline(5);
  for (let r = 0; r < 2; r++) { x.beginPath(); for (let a = -w + 24; a <= w - 24; a += 6) { const yy = y + 20 + r * 18 + Math.sin(a / 22 - ph * n + r * 2) * 4; a === -w + 24 ? x.moveTo(a, yy) : x.lineTo(a, yy); } line(4, BK); }
}

// 1. little pirate ship rocking on the waves, star flag waving
function ship(t) {
  x.save(); x.translate(0, wv(t, 30) * 6); x.rotate(wv(t, 20) * .07);
  // mast + sails
  x.beginPath(); x.moveTo(0, 40); x.lineTo(0, -150); line(10);
  path(() => { x.moveTo(-6, -128); x.quadraticCurveTo(-70 + wv(t, 40) * 6, -88, -96, -36); x.lineTo(-6, -36); }, 5);
  path(() => { x.moveTo(8, -136); x.quadraticCurveTo(84 + wv(t, 40) * 8, -90, 96, -24); x.lineTo(8, -24); }, 5);
  for (let k = 0; k < 3; k++) { x.beginPath(); x.moveTo(-60 + k * 18, -50 - k * 20); x.lineTo(-12, -50 - k * 20); line(3.5, BK); }
  face(50, -64, .95, t, .4);
  // flag with a smiling star
  x.save(); x.translate(0, -150); const fw = wv(t, 60);
  path(() => { x.moveTo(0, 0); x.quadraticCurveTo(22, -8 + fw * 6, 48, -2); x.quadraticCurveTo(46, 14, 50, 30 + fw * 4); x.quadraticCurveTo(24, 24 - fw * 5, 0, 32); }, 4);
  starP(25, 14, 10, BK); x.restore(); dot(0, -152, 7);
  // hull
  path(() => { x.moveTo(-138, 30); x.lineTo(138, 30); x.quadraticCurveTo(126, 92, 92, 100); x.lineTo(-92, 100); x.quadraticCurveTo(-126, 92, -138, 30); });
  x.beginPath(); x.moveTo(-128, 52); x.lineTo(128, 52); line(5, BK);
  [-80, -40, 0, 40, 80].forEach(a => { dot(a, 76, 10, BK); dot(a, 76, 5); });
  x.restore();
  waves(t, 96, 150, 1, 7);
}
// 2. parrot on a perch, bobbing (sleepy = for the outro)
function parrot(t, sleepy = false) {
  if (!sleepy) { x.beginPath(); x.moveTo(-110, 80); x.lineTo(110, 80); line(16); x.beginPath(); x.moveTo(-110, 80); x.lineTo(110, 80); line(4, BK);
    x.beginPath(); x.moveTo(0, 88); x.lineTo(0, 150); line(10); box(-40, 140, 80, 14, 7, 4); }
  const bob = sleepy ? 0 : Math.abs(wv(t, 24)) * 8;
  x.save(); x.translate(0, -bob);
  // tail feathers
  [-.15, 0, .15].forEach((a, i) => { x.save(); x.translate(-14, 60); x.rotate(a + .5 + (sleepy ? 0 : wv(t + i, 30) * .04)); path(() => { x.moveTo(-10, 0); x.lineTo(-6, 78); x.quadraticCurveTo(0, 88, 6, 78); x.lineTo(10, 0); }, 4); x.beginPath(); x.moveTo(0, 10); x.lineTo(0, 70); line(3, BK); x.restore(); });
  // body
  path(() => { x.moveTo(-46, -40); x.bezierCurveTo(-60, 20, -34, 84, 0, 86); x.bezierCurveTo(40, 84, 52, 20, 40, -40); x.bezierCurveTo(30, -80, -36, -80, -46, -40); });
  for (let k = 0; k < 3; k++) { x.beginPath(); x.arc(0, 20 + k * 18, 22 - k * 3, .4, Math.PI - .4); line(4, BK); }
  // wing
  x.save(); x.translate(-30, -6); x.rotate(sleepy ? .1 : .1 + Math.max(0, wv(t, 30)) * .25);
  path(() => { x.moveTo(0, 0); x.quadraticCurveTo(-30, 30, -16, 84); x.quadraticCurveTo(6, 60, 12, 10); }, 5);
  [26, 44, 62].forEach(y => { x.beginPath(); x.moveTo(-16, y); x.lineTo(2, y - 8); line(3.5, BK); }); x.restore();
  // head + crest
  [-.5, -.2, .1].forEach((a, i) => { x.save(); x.translate(0, -78); x.rotate(a + (sleepy ? 0 : wv(t + i * 2, 20) * .05)); path(() => { x.moveTo(-6, 0); x.quadraticCurveTo(-10, -36, 0, -46); x.quadraticCurveTo(10, -36, 6, 0); }, 4); x.restore(); });
  disc(0, -58, 40);
  if (sleepy) { sleepyEye(-14, -64, 7, 4); sleepyEye(16, -64, 7, 4); } else { dot(-14, -64, 13); x.beginPath(); x.arc(-14, -64, 13, 0, TAU); line(3, BK); eye(-14, -64, 7, t, .3); dot(16, -64, 13); x.beginPath(); x.arc(16, -64, 13, 0, TAU); line(3, BK); eye(16, -64, 7, t, .5); }
  // curved beak
  path(() => { x.moveTo(-12, -46); x.quadraticCurveTo(0, -52, 14, -46); x.quadraticCurveTo(16, -20, 2, -14); x.quadraticCurveTo(6, -30, -12, -46); }, 4);
  cheek(-30, -44, 6); cheek(32, -44, 6);
  // feet on the perch
  [-16, 16].forEach(a => { x.beginPath(); x.moveTo(a, 84); x.lineTo(a, 90); line(6); for (let k = -1; k <= 1; k++) { x.beginPath(); x.moveTo(a, 88); x.lineTo(a + k * 8, 96); line(5); } });
  x.restore();
}
// 3. treasure map that slowly unrolls (dotted path to a big star)
function map(t) {
  const u = cyc(t, 20), op = .3 + .7 * Math.min(1, 1.4 * (.5 - .5 * Math.cos(TAU * u)));
  const hw = 18 + 112 * op;
  x.save(); x.rotate(-.04);
  x.save(); C.rr(-hw, -86, hw * 2, 172, 4); x.clip();
  C.rr(-130, -86, 260, 172, 4); fill();
  // little island, dotted path, star
  path(() => { x.moveTo(-108, 40); x.quadraticCurveTo(-90, 8, -60, 22); x.quadraticCurveTo(-46, 46, -70, 58); x.quadraticCurveTo(-104, 62, -108, 40); }, 4);
  x.save(); x.setLineDash([2, 12]); x.beginPath(); x.moveTo(-70, 34); x.bezierCurveTo(-20, -40, 30, 60, 74, -14); line(6, BK); x.restore();
  starP(84, -26, 22, BK); starP(84, -26, 9, WH);
  for (let k = 0; k < 3; k++) { x.beginPath(); x.moveTo(-20 + k * 30, 64); x.quadraticCurveTo(-12 + k * 30, 58, -4 + k * 30, 64); line(3.5, BK); }
  // compass rose
  x.save(); x.translate(-86, -50); for (let k = 0; k < 4; k++) { x.save(); x.rotate(k * Math.PI / 2); x.beginPath(); x.moveTo(0, -20); x.lineTo(5, 0); x.lineTo(-5, 0); x.closePath(); fill(BK); x.restore(); } x.restore();
  face(16, -54, .8, t, 2.2);
  x.restore();
  C.rr(-hw, -86, hw * 2, 172, 4); outline(5);
  // the two rolls
  [-1, 1].forEach(d => { box(d * hw - 16, -100, 32, 200, 16); x.beginPath(); x.ellipse(d * hw, -100 + 6, 12, 5, 0, 0, TAU); line(3, BK); });
  x.restore();
}
// 4. spyglass with an eye peeking through the lens
function spyglass(t) {
  x.save(); x.rotate(-.18 + wv(t, 12) * .05);
  box(-150, -20, 80, 40, 10); box(-74, -28, 90, 56, 10); box(12, -36, 70, 72, 10);
  [-110, -30, 50].forEach(a => { x.beginPath(); x.moveTo(a, -36); x.lineTo(a, 36); line(4, BK); });
  [-74, 12].forEach(a => { x.beginPath(); x.moveTo(a + 2, -26); x.lineTo(a + 2, 26); line(6, BK); });
  // big lens
  disc(110, 0, 66, 6); x.beginPath(); x.arc(110, 0, 52, 0, TAU); line(4, BK);
  const lx = wv(t, 24) * 14, ly = wv(t, 18) * 8;
  dot(110 + lx, ly, 30, BK); dot(110 + lx, ly, 18); const bl = ((t + 1.1) % 6) > 5.82;
  if (bl) { x.beginPath(); x.moveTo(84 + lx, ly); x.lineTo(136 + lx, ly); line(8, BK); } else { dot(110 + lx * 1.3, ly, 10, BK); dot(105 + lx * 1.3, ly - 5, 4); }
  x.beginPath(); x.arc(110, 0, 58, 3.7, 4.5); line(5, BK);
  x.restore();
  // tiny sparkle
  const k = .5 + .5 * per(t, 20); x.save(); x.globalAlpha *= k; starP(70, -110, 10 + 4 * k); x.restore();
}
// 5. anchor with a smiling crab sitting on it
function anchor(t) {
  disc(0, -112, 24, 6); dot(0, -112, 11, BK);
  box(-14, -92, 28, 190, 8); box(-70, -64, 140, 22, 10); disc(-74, -53, 12, 4); disc(74, -53, 12, 4);
  path(() => { x.moveTo(-14, 86); x.quadraticCurveTo(-90, 92, -112, 20); x.lineTo(-136, 30); x.lineTo(-114, -6); x.lineTo(-84, 22); x.lineTo(-100, 26); x.quadraticCurveTo(-74, 64, -14, 62); });
  path(() => { x.moveTo(14, 86); x.quadraticCurveTo(90, 92, 112, 20); x.lineTo(136, 30); x.lineTo(114, -6); x.lineTo(84, 22); x.lineTo(100, 26); x.quadraticCurveTo(74, 64, 14, 62); });
  x.beginPath(); x.moveTo(0, 74); x.lineTo(0, 100); line(5, BK);
  // crab on the stock
  x.save(); x.translate(0, -90 + Math.abs(wv(t, 30)) * -4);
  [-1, 1].forEach(d => { for (let k = 0; k < 3; k++) { x.beginPath(); x.moveTo(d * 22, 4 + k * 5); x.quadraticCurveTo(d * 46, 0 + k * 8, d * 50, 26 + k * 4); line(6); }
    x.save(); x.translate(d * 36, -16); x.rotate(d * (-.5 + wv(t + d * 3, 40) * .35)); x.beginPath(); x.moveTo(0, 0); x.lineTo(d * 18, -28); line(8);
    path(() => { x.moveTo(d * 18, -28); x.quadraticCurveTo(d * 40, -52, d * 22, -64); x.lineTo(d * 18, -46); x.lineTo(d * 8, -60); x.quadraticCurveTo(d * 0, -44, d * 18, -28); }, 4); x.restore(); });
  oval(0, -6, 42, 26);
  [-12, 12].forEach(a => { x.beginPath(); x.moveTo(a, -24); x.lineTo(a, -40); line(5); disc(a, -44, 8, 3); eye(a, -44, 4.2, t, 3 + a * .01); });
  smile(0, -4, 10, 4); cheek(-24, -2, 5); cheek(24, -2, 5);
  x.restore();
}
// 6. island with a swaying palm tree and a sleepy sun
function island(t) {
  const sk = .5 + .5 * per(t, 10);
  x.save(); x.translate(84, -80); x.rotate(cyc(t, 4) * TAU);
  for (let k = 0; k < 10; k++) { x.save(); x.rotate(k * TAU / 10); x.beginPath(); x.moveTo(0, -42); x.lineTo(0, -54 - 4 * sk); line(6); x.restore(); }
  x.restore(); disc(84, -80, 34); face(84, -82, .9, t, 2.9);
  path(() => { x.moveTo(-150, 96); x.quadraticCurveTo(-90, 30, 0, 36); x.quadraticCurveTo(90, 30, 150, 96); });
  dot(-70, 70, 4, BK); dot(-20, 58, 4, BK); dot(40, 66, 4, BK); dot(96, 80, 4, BK);
  // palm trunk + fronds
  const sw = wv(t, 16) * .06;
  x.save(); x.translate(-30, 44); x.rotate(sw);
  x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(-20, -70, 10, -134); line(22); for (let k = 1; k < 7; k++) { const q = k / 7; x.beginPath(); x.moveTo(-10 - 6 * Math.sin(q * 3), -q * 130); x.lineTo(12 - 6 * Math.sin(q * 3), -q * 130 - 4); line(3.5, BK); }
  x.translate(10, -136);
  [-2.7, -2.1, -1.3, -.6, 0.0].forEach((a, i) => { x.save(); x.rotate(a + wv(t + i * 2, 24) * .05); path(() => { x.moveTo(0, -6); x.quadraticCurveTo(44, -26, 82, 8); x.quadraticCurveTo(44, 2, 0, 6); }, 4); x.beginPath(); x.moveTo(6, 0); x.quadraticCurveTo(44, -12, 76, 6); line(3, BK); x.restore(); });
  [[-8, 10], [8, 14], [0, 22]].forEach(([a, b]) => disc(a, b, 9, 4));
  x.restore();
  waves(t, 92, 150, 1, 5);
}
// 7. message in a bottle bobbing on the waves
function bottle(t) {
  x.save(); x.translate(0, wv(t, 30) * 10 - 10); x.rotate(-.35 + wv(t, 20) * .12);
  path(() => { x.moveTo(-110, -40); x.quadraticCurveTo(-130, 0, -110, 40); x.lineTo(30, 40); x.quadraticCurveTo(58, 36, 70, 16); x.lineTo(104, 14); x.lineTo(104, -14); x.lineTo(70, -16); x.quadraticCurveTo(58, -36, 30, -40); });
  box(100, -20, 30, 40, 6, 4); for (let k = 0; k < 3; k++) { x.beginPath(); x.moveTo(108 + k * 7, -16); x.lineTo(108 + k * 7, 16); line(2.5, BK); }
  // rolled letter inside with a ribbon
  box(-92, -20, 104, 40, 18, 4); x.beginPath(); x.ellipse(-82, 0, 7, 18, 0, 0, TAU); line(3.5, BK);
  x.beginPath(); x.moveTo(-40, -20); x.lineTo(-40, 20); line(6, BK); x.beginPath(); x.moveTo(-40, 20); x.quadraticCurveTo(-30, 30, -24, 26); line(4, BK);
  [-10, 0, 10].forEach(y => { x.beginPath(); x.moveTo(-22, y); x.lineTo(4, y); line(2.5, BK); });
  x.beginPath(); x.moveTo(-100, -30); x.quadraticCurveTo(-60, -38, 10, -34); line(5, BK);
  face(40, -4, .75, t, 1.9);
  x.restore();
  waves(t, 52, 150, 1.5, 8);
}
// 8. teddy bear in a pirate hat (sleepy = for the outro)
function teddy(t, sleepy = false) {
  const wave = sleepy ? 0 : Math.max(0, wv(t, 20));
  // legs
  [-1, 1].forEach(d => { oval(d * 40, 112, 30, 22); oval(d * 40, 116, 15, 11); });
  // arms (right one waves)
  oval(-66, 32, 22, 40, .5);
  x.save(); x.translate(56, 6); x.rotate(-.5 - wave * 1.4); oval(12, 32, 22, 40, -.3); x.restore();
  // striped shirt body
  path(() => { x.moveTo(-58, 0); x.quadraticCurveTo(-70, 100, 0, 108); x.quadraticCurveTo(70, 100, 58, 0); x.quadraticCurveTo(0, -20, -58, 0); });
  x.save(); x.beginPath(); x.moveTo(-58, 0); x.quadraticCurveTo(-70, 100, 0, 108); x.quadraticCurveTo(70, 100, 58, 0); x.quadraticCurveTo(0, -20, -58, 0); x.clip();
  [22, 48, 74].forEach(y => { x.fillStyle = BK; x.fillRect(-80, y, 160, 10); }); x.restore();
  // head + ears
  [-1, 1].forEach(d => { disc(d * 46, -86, 20); dot(d * 46, -86, 9, BK); });
  disc(0, -52, 58); oval(0, -32, 26, 19);
  dot(0, -40, 7, BK); smile(0, -32, 9, 4);
  if (sleepy) { sleepyEye(-20, -62, 7, 4); sleepyEye(20, -62, 7, 4); } else { eye(-20, -62, 7, t, 3.7); eye(20, -62, 7, t, 3.9); }
  cheek(-36, -40, 7); cheek(36, -40, 7);
  // tricorn hat with a star
  path(() => { x.moveTo(-86, -98); x.quadraticCurveTo(-60, -118, -40, -112); x.quadraticCurveTo(-30, -160, 0, -160); x.quadraticCurveTo(30, -160, 40, -112); x.quadraticCurveTo(60, -118, 86, -98); x.quadraticCurveTo(0, -84, -86, -98); });
  x.beginPath(); x.moveTo(-74, -100); x.quadraticCurveTo(0, -92, 74, -100); line(4, BK); starP(0, -128, 15, BK);
}
// 9. ship's wheel that slowly turns, smiling hub
function wheel(t) {
  x.save(); x.rotate(wv(t, 6) * .9);
  for (let k = 0; k < 8; k++) { x.save(); x.rotate(k * TAU / 8); x.beginPath(); x.moveTo(0, -30); x.lineTo(0, -128); line(14); x.beginPath(); x.moveTo(0, -30); x.lineTo(0, -126); line(3.5, BK);
    path(() => { x.moveTo(-9, -110); x.quadraticCurveTo(-13, -134, 0, -142); x.quadraticCurveTo(13, -134, 9, -110); }, 4); x.restore(); }
  x.beginPath(); x.arc(0, 0, 92, 0, TAU); line(24); x.beginPath(); x.arc(0, 0, 92, 0, TAU); line(4, BK); x.beginPath(); x.arc(0, 0, 80, 0, TAU); line(3, BK); x.beginPath(); x.arc(0, 0, 104, 0, TAU); line(3, BK);
  x.restore();
  disc(0, 0, 40); face(0, -4, 1.05, t, 4.6);
}
// 10. friendly octopus waving from a wave
function octopus(t) {
  const bob = wv(t, 24) * 6;
  x.save(); x.translate(0, bob);
  // four arms down in the water, two arms waving above the wave
  [-48, -16, 16, 48].forEach((a, k) => { x.beginPath(); x.moveTo(a, 30); x.quadraticCurveTo(a * 1.3 + wv(t + k * 4, 24) * 6, 70, a * 1.1, 100); line(30, BK); x.stroke(); line(22); dot(a * 1.15, 52, 3.5, BK); });
  [-1, 1].forEach(d => { const w = wv(t + d * 5, 20), ex = d * (124 + w * 8), ey = -10 - w * 34;
    const arm = () => { x.beginPath(); x.moveTo(d * 52, 24); x.bezierCurveTo(d * 96, 60, d * 120, 50, ex, ey); };
    arm(); line(26); arm(); line(4, BK); x.beginPath(); x.arc(ex - d * 2, ey - 4, 10, 0, TAU); fill(); outline(4);
    for (let q = 1; q < 4; q++) { const s = q / 4, u = 1 - s, bx = u * u * u * d * 52 + 3 * u * u * s * d * 96 + 3 * u * s * s * d * 120 + s * s * s * ex, by = u * u * u * 24 + 3 * u * u * s * 60 + 3 * u * s * s * 50 + s * s * s * ey; dot(bx, by + 6, 3.5, BK); } });
  path(() => { x.moveTo(-70, 40); x.bezierCurveTo(-90, -70, -50, -120, 0, -120); x.bezierCurveTo(50, -120, 90, -70, 70, 40); x.quadraticCurveTo(0, 56, -70, 40); });
  // bandana with dots
  path(() => { x.moveTo(-78, -50); x.quadraticCurveTo(0, -96, 78, -50); x.quadraticCurveTo(0, -78, -78, -50); }, 4);
  x.save(); x.beginPath(); x.moveTo(-78, -50); x.quadraticCurveTo(0, -96, 78, -50); x.quadraticCurveTo(0, -78, -78, -50); x.clip(); [-40, -10, 20, 50].forEach(a => dot(a, -72, 5, BK)); x.restore();
  path(() => { x.moveTo(74, -52); x.lineTo(100, -66 + wv(t, 40) * 4); x.lineTo(96, -40); }, 4);
  eye(-24, -24, 10, t, 4.9); eye(24, -24, 10, t, 5.1); smile(0, 0, 14, 5); cheek(-44, -2, 8); cheek(44, -2, 8);
  x.restore();
  waves(t, 96, 150, 1, 6);
}

// background: rope corners, twinkling stars, gentle wave line at the bottom
function rope(px, py, rot, len) { x.save(); x.translate(px, py); x.rotate(rot); x.beginPath(); x.moveTo(0, 0); x.lineTo(len, 0); line(12); for (let k = 8; k < len; k += 14) { x.beginPath(); x.moveTo(k - 5, -5); x.lineTo(k + 5, 5); line(3, BK); } x.restore(); }
function bg(t) {
  if (!TDY) { rope(20, 20, 0, 140); rope(20, 20, Math.PI / 2, 110); x.save(); x.translate(960, 0); x.scale(-1, 1); rope(20, 20, 0, 140); rope(20, 20, Math.PI / 2, 110); x.restore(); }
  [[70, 200], [120, 300], [46, 380], [890, 200], [840, 300], [914, 380]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 23, 14 + i % 3 * 2); x.save(); x.globalAlpha *= k; starP(a, b, 7 + k * 5); x.restore(); });
  const DUR = +(process.env.DUR || P), wk = TDY ? 0 : process.env.SUBSCRIBE ? Math.max(0, Math.min(1, (DUR - 12 - t) / 2)) : 1;
  const ph = cyc(t, 12) * TAU; x.save(); x.globalAlpha *= .5 * wk; for (let r = 0; r < 2; r++) { x.beginPath(); for (let a = 20; a <= 940; a += 8) { const y = 500 + r * 16 + Math.sin(a / 40 + ph + r * 2) * 5; a === 20 ? x.moveTo(a, y) : x.lineTo(a, y); } line(3); } x.restore();
}
const TDY = +(process.env.THUMBDY || 0);
// outro: parrot and teddy asleep under a crescent moon
function sleepyEnd(t) {
  crescent(230, -150, 44); fill(); sleepyEye(208, -150, 7, 3.5);
  [[-250, -150], [-170, -196], [40, -200], [250, -40]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 19, 14 + i * 2); x.save(); x.globalAlpha *= k; starP(a, b, 8 + k * 5); x.restore(); });
  const br = 1 + wv(t, 48) * .02;
  x.save(); x.translate(-110, 40); x.scale(.82, .82 * br); teddy(t, true); x.restore();
  x.save(); x.translate(100, 40); x.scale(.82, .82 * br); parrot(t, true); x.restore();
  zzz(t, -40, -110, 2); zzz(t + 30, 160, -90, 2);
}
const up = f => t => { x.translate(0, -16 + TDY); f(t); };
L.scene({
  seed: 4848,
  figs: [[up(ship), .84, 'sway'], [up(t => { x.translate(0, -6); parrot(t); }), .9, 'sway'], [up(map), .9, 'sway'], [up(spyglass), .84, 'sway'], [up(anchor), .88, 'sway'],
         [up(island), .86, 'sway'], [up(bottle), .9, 'sway'], [up(t => { x.translate(0, 8); teddy(t); }), .9, 'sway'], [up(wheel), .86, 'sway'], [up(octopus), .86, 'sway']],
  bg, end: up(sleepyEnd), scale: 1.3,
});
