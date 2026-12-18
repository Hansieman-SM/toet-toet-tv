// Daily B&W sensory #44 (THEMES #45): Fairy Tale Friends – friendly fairy-tale things with gentle faces, white on black (never scary):
// a smiling castle with waving flags and a drawbridge, a baby dragon flapping its little wings and puffing hearts, a unicorn with a
// wavy mane, a crown on a tasselled cushion, a star wand drawing a glittering arc, a knight bear whose visor opens, a treasure chest
// that opens so stars float up, a magic beanstalk with leaves that open one by one, a pointed magic hat with hopping stars, a fairy
// with round wings. Background: twinkling stars, a hill line with two tiny far-away towers with a light on.
// Outro: the castle asleep under a crescent moon with the baby dragon curled up asleep in front, z z z.
// All figures are new drawings for this video (own design, no existing characters). Everything periodic in P = 240 s.
const C = require('../lib/common'), L = require('../lib/bwlong');
const { x } = C;
const { per, TAU, WH, BK, dot, ell, line, eye, smile, hash } = L;
const P = L.P;

const cyc = (t, n) => (((t * n / P) % 1) + 1) % 1;
const wv = (t, n) => Math.sin(TAU * n * t / P);        // periodic wave, n whole cycles per loop
const fill = (col = WH) => { x.fillStyle = col; x.fill(); };
const outline = (lw = 5, col = BK) => { x.lineWidth = lw; x.strokeStyle = col; x.lineJoin = 'round'; x.stroke(); };
const oval = (cx, cy, rx, ry, rot = 0, lw = 5) => { ell(cx, cy, rx, ry, WH, rot); x.beginPath(); x.ellipse(cx, cy, rx, ry, rot, 0, TAU); outline(lw); };
const disc = (cx, cy, r, lw = 5) => { dot(cx, cy, r); x.beginPath(); x.arc(cx, cy, r, 0, TAU); outline(lw); };
const shape = (pts, lw = 5) => { x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); fill(); outline(lw); };
const sleepyEye = (cx, cy, r, lw = 5, col = BK) => { x.beginPath(); x.arc(cx, cy, r, .2, Math.PI - .2); line(lw, col); };
const cheek = (cx, cy, r = 7) => { x.save(); x.globalAlpha *= .45; dot(cx, cy, r, BK); x.restore(); };
const face = (cx, cy, s, t, ph = 0) => { eye(cx - 13 * s, cy, 6 * s, t, ph); eye(cx + 13 * s, cy, 6 * s, t, ph + .2); smile(cx, cy + 8 * s, 8 * s, 3.5 * s); cheek(cx - 24 * s, cy + 9 * s, 5 * s); cheek(cx + 24 * s, cy + 9 * s, 5 * s); };
const zzz = (t, px, py, n = 3) => { for (let i = 0; i < n; i++) { const k = cyc(t + i * 80 / n, 60); x.save(); x.globalAlpha *= Math.sin(Math.PI * k);
  x.font = C.FONT(22 + i * 6); x.fillStyle = WH; x.textAlign = 'center'; x.fillText('z', px + k * 22, py - k * 60); x.restore(); } };
function sparkle(cx, cy, r, col = WH) {
  x.beginPath(); x.moveTo(cx, cy - r); x.quadraticCurveTo(cx, cy, cx + r, cy); x.quadraticCurveTo(cx, cy, cx, cy + r);
  x.quadraticCurveTo(cx, cy, cx - r, cy); x.quadraticCurveTo(cx, cy, cx, cy - r); fill(col);
}
function crescent(cx, cy, r) { x.beginPath(); x.arc(cx, cy, r, .6, TAU - .6 + .001); x.arc(cx + r * .48, cy - r * .22, r * .82, TAU - .9, .9, true); x.closePath(); }

const path = (d, lw = 5) => { x.beginPath(); d(); x.closePath(); fill(); outline(lw); };
const ring = (cx, cy, r, lw, col = WH) => { x.beginPath(); x.arc(cx, cy, r, 0, TAU); line(lw, col); };
const starP = (cx, cy, r, col = WH, rot = 0, q = .48) => { x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + rot + i * Math.PI / 5, rr = i % 2 ? r * q : r; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.closePath(); fill(col); };
const heartP = (cx, cy, s, col = WH) => { x.beginPath(); x.moveTo(cx, cy + s); x.bezierCurveTo(cx - s * 1.9, cy - s * .2, cx - s * .9, cy - s * 1.4, cx, cy - s * .45); x.bezierCurveTo(cx + s * .9, cy - s * 1.4, cx + s * 1.9, cy - s * .2, cx, cy + s); x.closePath(); fill(col); };
const box = (a, b, w, h, r = 6, lw = 5) => { C.rr(a, b, w, h, r); fill(); outline(lw); };
const ho = wv;

// 1. smiling castle: two towers with waving flags, a drawbridge that goes slowly down and up
function castle(t, sleepy = false) {
  [-1, 1].forEach(d => {
    box(d * 104 - 34, -70, 68, 190, 4); for (let k = 0; k < 3; k++) box(d * 104 - 40 + k * 28, -88, 24, 24, 3, 4);
    shape([[d * 104 - 44, -88], [d * 104, -160], [d * 104 + 44, -88]]); for (let k = 0; k < 3; k++) { x.beginPath(); x.moveTo(d * 104 - 10 - k * 9, -128 + k * 16); x.lineTo(d * 104 + 10 + k * 9, -128 + k * 16); line(5, BK); }
    x.beginPath(); x.moveTo(d * 104, -160); x.lineTo(d * 104, -196); line(5); const w = wv(t + d * 5, 48) * 5;
    x.beginPath(); x.moveTo(d * 104, -196); x.quadraticCurveTo(d * 104 + 20, -202 + w, d * 104 + 40, -188 + w); x.lineTo(d * 104, -174); x.closePath(); fill();
    x.beginPath(); x.arc(d * 104, -26, 13, Math.PI, 0); x.lineTo(d * 104 + 13, 0); x.lineTo(d * 104 - 13, 0); x.closePath(); fill(BK); [40, 74].forEach((y, i) => { x.beginPath(); x.moveTo(d * 104 - 22 + i * 14, y); x.lineTo(d * 104 - 2 + i * 14, y); line(4, BK); }); });
  box(-74, -24, 148, 144, 4); for (let k = 0; k < 5; k++) box(-74 + k * 31, -44, 22, 26, 3, 4);
  if (sleepy) { sleepyEye(-24, 2, 9, 4.5); sleepyEye(24, 2, 9, 4.5); x.beginPath(); x.arc(0, 14, 7, .3, Math.PI - .3); line(4, BK); } else face(0, 0, 1.6, t, .3);
  // gate + drawbridge
  x.beginPath(); x.arc(0, 76, 32, Math.PI, 0); x.lineTo(32, 120); x.lineTo(-32, 120); x.closePath(); fill(BK);
  const k = sleepy ? 0 : .5 - .5 * Math.cos(TAU * cyc(t, 20)), hh = 72 * (1 - k) + 2, yy = 120;
  x.beginPath(); x.moveTo(-28, yy); x.lineTo(28, yy); x.lineTo(28 + 14 * k, yy - hh + k * 34 + 2); x.lineTo(-28 - 14 * k, yy - hh + k * 34 + 2); x.closePath(); fill(); outline(4);
  for (let j = 1; j < 4; j++) { const q = j / 4; x.beginPath(); x.moveTo(-28 - 14 * k * q, yy + (-hh + k * 34) * q); x.lineTo(28 + 14 * k * q, yy + (-hh + k * 34) * q); line(3, BK); }
  if (k > .6) for (let j = 0; j < 3; j++) { x.save(); x.globalAlpha *= (k - .6) / .4; heartP(0, 100 - j * 0, 8 + 2 * wv(t, 40)); x.restore(); }
}
// 2. baby dragon: little wings flap, round puffs turn into hearts
function dragon(t) {
  const fl = wv(t, 80) * .22;
  [-1, 1].forEach(d => { x.save(); x.translate(d * 44, -10); x.rotate(d * (-.25 + fl)); x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(d * 40, -80, d * 108, -70); x.quadraticCurveTo(d * 92, -46, d * 104, -26); x.quadraticCurveTo(d * 78, -22, d * 76, 2); x.quadraticCurveTo(d * 50, -6, d * 34, 18); x.closePath(); fill(); outline(5); [[90, -58], [84, -24]].forEach(([a, b]) => { x.beginPath(); x.moveTo(d * 14, -6); x.lineTo(d * a, b); line(3.5, BK); }); x.restore(); });
  // tail
  x.beginPath(); x.moveTo(40, 96); x.quadraticCurveTo(110, 120, 124, 66 + wv(t, 40) * 8); line(26); shape([[108, 66 + wv(t, 40) * 8], [128, 34 + wv(t, 40) * 8], [146, 64 + wv(t, 40) * 8]], 4);
  oval(0, 60, 62, 66); x.beginPath(); x.ellipse(0, 72, 38, 44, 0, 0, TAU); line(5, BK); for (let k = 0; k < 3; k++) { x.beginPath(); x.arc(0, 36 + k * 20, 34 - Math.abs(k - 1) * 4, .5, Math.PI - .5); line(5, BK); }
  [-1, 1].forEach(d => { oval(d * 34, 126, 28, 15); for (let k = -1; k <= 1; k++) dot(d * 34 + k * 12, 130, 3, BK); x.save(); x.translate(d * 56, 42); x.rotate(d * -.5); oval(0, 12, 12, 22, 0, 4); x.restore(); });
  x.save(); x.translate(0, -46); x.rotate(wv(t, 24) * .06);
  [-1, 1].forEach(d => { shape([[d * 24, -50], [d * 40, -86], [d * 52, -42]], 4); oval(d * 72, -20, 22, 11, d * -.5, 4); });
  for (let k = -1; k <= 1; k++) shape([[k * 18 - 9, -54], [k * 18, -72 - (k ? 0 : 8)], [k * 18 + 9, -54]], 3.5);
  oval(0, -10, 66, 54); eye(-24, -22, 11, t, .5); eye(24, -22, 11, t, .7); oval(0, 16, 40, 24, 0, 4); dot(-12, 8, 4, BK); dot(12, 8, 4, BK); smile(0, 18, 12, 4); cheek(-46, 4, 8); cheek(46, 4, 8); x.restore();
  const u = cyc(t, 30); if (u < .7) { const q = u / .7; x.save(); x.globalAlpha *= Math.sin(Math.PI * q); heartP(-104 - q * 30, -50 - q * 66, 10 + q * 12); ring(-92 - q * 14, -18 - q * 30, 5 + q * 5, 4); x.restore(); }
}
// 3. unicorn head with a spiral horn and a wavy mane
function unicorn(t) {
  for (let k = 0; k < 7; k++) { const a = -1.9 + k * .42, bx = 34 + Math.cos(a) * 74, by = -14 + Math.sin(a) * 92 + 16, w = wv(t + k * 9, 36) * 7; x.beginPath(); x.moveTo(bx - 26, by - 10); x.bezierCurveTo(bx + 20, by - 30 + w, bx + 52, by + 10 - w, bx + 34 + w, by + 46); line(24); x.beginPath(); x.moveTo(bx - 20, by - 6); x.bezierCurveTo(bx + 18, by - 24 + w, bx + 46, by + 10 - w, bx + 32 + w, by + 40); line(4, BK); }
  path(() => { x.moveTo(72, 150); x.quadraticCurveTo(86, 40, 56, -50); x.lineTo(-30, -20); x.quadraticCurveTo(6, 70, -26, 150); });
  path(() => { x.moveTo(60, -60); x.quadraticCurveTo(30, -104, -16, -88); x.quadraticCurveTo(-66, -60, -112, 0); x.quadraticCurveTo(-134, 34, -104, 48); x.quadraticCurveTo(-74, 58, -46, 36); x.quadraticCurveTo(20, 30, 58, 10); });
  shape([[18, -92], [44, -142], [56, -76]]); shape([[30, -92], [42, -120], [48, -84]], 1); x.beginPath(); x.moveTo(34, -92); x.lineTo(43, -122); line(5, BK);
  // horn
  x.save(); x.translate(-16, -88); x.rotate(-.5); shape([[-14, 4], [0, -96], [14, 4]]); for (let k = 0; k < 4; k++) { x.beginPath(); x.moveTo(-11 + k * 2.4, -6 - k * 20); x.lineTo(10 - k * 2, -18 - k * 20); line(4, BK); } x.restore();
  sparkle(-66, -178, 12 + 8 * (.5 + .5 * wv(t, 40)));
  eye(-20, -36, 11, t, 1.2); x.beginPath(); x.moveTo(-8, -50); x.lineTo(2, -58); x.moveTo(-18, -54); x.lineTo(-14, -64); line(4, BK); dot(-106, 14, 5, BK); x.beginPath(); x.arc(-84, 24, 16, .5, Math.PI - .7); line(5, BK); cheek(-40, 4, 10); [[30, 60], [44, 100], [16, 110]].forEach(([a, b]) => starP(a, b, 11, BK));
}
// 4. crown with a smiling face on a tasselled cushion, gems twinkle in turn
function crown(t) {
  const b = wv(t, 30) * 6; path(() => { x.moveTo(-140, 70); x.quadraticCurveTo(0, 40, 140, 70); x.quadraticCurveTo(124, 100, 140, 134); x.quadraticCurveTo(0, 158, -140, 134); x.quadraticCurveTo(-124, 100, -140, 70); });
  [[-140, 70], [140, 70], [-140, 134], [140, 134]].forEach(([a, c]) => { disc(a, c, 11, 4); for (let k = -1; k <= 1; k++) { x.beginPath(); x.moveTo(a, c + 8); x.lineTo(a + k * 8, c + 26); line(4); } }); for (let k = -2; k <= 2; k++) starP(k * 46, 104, 10, BK);
  x.save(); x.translate(0, b - 4); path(() => { x.moveTo(-96, 64); x.lineTo(-112, -52); x.lineTo(-58, 2); x.lineTo(0, -88); x.lineTo(58, 2); x.lineTo(112, -52); x.lineTo(96, 64); x.quadraticCurveTo(0, 82, -96, 64); });
  x.beginPath(); x.moveTo(-92, 40); x.quadraticCurveTo(0, 58, 92, 40); line(5, BK); for (let k = -3; k <= 3; k++) dot(k * 26, 60 - Math.abs(k) * 2.4, 5, BK); face(0, 4, 1.5, t, 1.6);
  [[-112, -62], [0, -100], [112, -62]].forEach(([a, c], i) => { disc(a, c, 15, 4); const q = Math.max(0, Math.sin(TAU * (cyc(t, 30) - i / 3))); x.save(); x.globalAlpha *= q; sparkle(a, c - 34, 18 * q + 1); x.restore(); }); x.restore();
}
// 5. magic wand drawing a glittering arc
function wand(t) {
  const a = wv(t, 30) * .42;
  for (let k = 0; k < 12; k++) { const u = cyc(t + k * 3.1, 24), an = -Math.PI / 2 - .95 + k * .17; x.save(); x.globalAlpha *= .25 + .75 * Math.abs(Math.sin(Math.PI * u)); (k % 3 ? sparkle : starP)(Math.cos(an) * 190, 120 + Math.sin(an) * 280 + Math.sin(TAU * u) * 4, 8 + 6 * Math.sin(Math.PI * u)); x.restore(); }
  x.save(); x.translate(0, 150); x.rotate(a); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -150); line(18); for (let k = 0; k < 5; k++) { x.beginPath(); x.moveTo(-8, -10 - k * 26); x.lineTo(8, -20 - k * 26); line(6, BK); }
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(0, -128); x.quadraticCurveTo(d * 40, -112 + wv(t, 48) * 6, d * 48, -66); line(9); });
  starP(0, -206, 84, BK, 0, .56); starP(0, -206, 76, WH, 0, .56); face(0, -208, 1.15, t, 2.1); x.restore();
}
// 6. knight bear with a visor helmet that opens, a plume and a star shield
function knight(t) {
  const op = .5 - .5 * Math.cos(TAU * cyc(t, 20)), w = wv(t, 40) * 6;
  for (let k = 0; k < 4; k++) { x.beginPath(); x.moveTo(8, -118); x.quadraticCurveTo(30 + k * 10, -176 + k * 8, 60 + k * 12 + w, -138 + k * 18); line(14); }
  [-1, 1].forEach(d => { oval(d * 30, 136, 28, 14); box(d * 30 - 16, 88, 32, 40, 8); });
  box(-58, 4, 116, 96, 30); x.beginPath(); x.moveTo(-54, 66); x.lineTo(54, 66); line(6, BK); starP(8, 38, 17, BK);
  x.save(); x.translate(64, 24); x.rotate(-.55 + wv(t, 30) * .1); oval(0, 20, 15, 28, 0, 4); oval(0, 52, 15, 14, 0, 4); x.restore();
  [-1, 1].forEach(d => { disc(d * 52, -98, 22); dot(d * 52, -98, 9, BK); });
  disc(0, -54, 66); oval(0, -32, 24, 17, 0, 4); ell(0, -40, 8, 6, BK); smile(0, -32, 9, 4); eye(-24, -58, 8, t, 2.6); eye(24, -58, 8, t, 2.8);
  // helmet + visor
  path(() => { x.arc(0, -62, 70, Math.PI * 1.04, -Math.PI * .04); x.quadraticCurveTo(0, -96, -70, -70); }); x.beginPath(); x.moveTo(0, -130); x.lineTo(0, -90); line(5, BK);
  const vy = -88 - op * 34 + 26 * (1 - op); C.rr(-60, vy - 13, 120, 26, 12); fill(); outline(5); for (let k = -3; k <= 3; k++) { x.beginPath(); x.moveTo(k * 15, vy - 5); x.lineTo(k * 15, vy + 5); line(5, BK); } [-1, 1].forEach(d => dot(d * 64, -78, 7, BK));
  // shield
  x.save(); x.translate(-74, 46); x.rotate(wv(t, 24) * .06); path(() => { x.moveTo(-44, -46); x.quadraticCurveTo(0, -58, 44, -46); x.quadraticCurveTo(48, 26, 0, 58); x.quadraticCurveTo(-48, 26, -44, -46); }, 6); x.beginPath(); x.moveTo(-32, -35); x.quadraticCurveTo(0, -44, 32, -35); x.quadraticCurveTo(34, 18, 0, 42); x.quadraticCurveTo(-34, 18, -32, -35); x.closePath(); line(5, BK); heartP(0, -2, 17, BK); x.restore();
}
// 7. treasure chest: the lid opens, stars float up
function chest(t) {
  const op = Math.pow(.5 - .5 * Math.cos(TAU * cyc(t, 20)), .8);
  for (let k = 0; k < 6; k++) { const u = cyc(t + k * 6.7, 20); x.save(); x.globalAlpha *= Math.sin(Math.PI * u) * op; (k % 2 ? sparkle : starP)(-84 + k * 34 + Math.sin(TAU * u) * 8, -10 - u * 120, 12 + (k % 3) * 4); x.restore(); }
  // lid (rises behind the box)
  x.save(); x.translate(0, 6 - op * 24); x.scale(1, 1 - op * .25); path(() => { x.moveTo(-126, 0); x.quadraticCurveTo(-126, -84, -60, -88); x.lineTo(60, -88); x.quadraticCurveTo(126, -84, 126, 0); }); [-78, 78].forEach(a => { x.beginPath(); x.moveTo(a, -4); x.lineTo(a * .95, -82); line(10, BK); }); for (let k = -1; k <= 1; k++) dot(k * 34, -44, 6, BK); x.restore();
  if (op > .05) { x.fillStyle = BK; x.fillRect(-116, 8 - op * 24, 232, op * 24); for (let k = 0; k < 7; k++) disc(-90 + k * 30, 12 - op * 14 * (k % 2 ? 1 : .6), 17, 4); }
  box(-126, 6, 252, 118, 12); [-92, 92].forEach(a => { x.beginPath(); x.moveTo(a, 10); x.lineTo(a, 120); line(10, BK); }); face(0, 48, 1.7, t, 3.1); C.rr(-15, -4, 30, 26, 7); fill(); outline(5); dot(0, 8, 5, BK);
  [-1, 1].forEach(d => oval(d * 94, 130, 22, 10, 0, 4));
}
// 8. magic beanstalk swaying, leaves open one by one, a smiling bean at the top
function beanstalk(t) {
  const X = y => Math.sin((130 - y) / 46) * 30 + wv(t, 24) * 10 * (130 - y) / 260;
  x.beginPath(); for (let y = 140; y >= -90; y -= 6) x.lineTo(X(y), y); line(18); x.beginPath(); for (let y = 140; y >= -90; y -= 6) x.lineTo(X(y) - 3, y); line(3, BK);
  [96, 58, 20, -18, -54].forEach((y, i) => { const d = i % 2 ? 1 : -1, g = .65 + .35 * Math.sin(TAU * (cyc(t, 20) - i / 5)); x.save(); x.translate(X(y), y); x.rotate(d * (-.35 + wv(t + i * 7, 40) * .08)); x.scale(d * g, g); path(() => { x.moveTo(0, 0); x.bezierCurveTo(20, -46, 84, -48, 112, -8); x.bezierCurveTo(80, 22, 28, 24, 0, 0); }); x.beginPath(); x.moveTo(12, -2); x.lineTo(92, -9); line(4, BK); for (let k = 0; k < 3; k++) { x.beginPath(); x.moveTo(34 + k * 20, -5); x.lineTo(44 + k * 20, -22); x.moveTo(34 + k * 20, -5); x.lineTo(46 + k * 20, 7); line(3.5, BK); } x.restore(); });
  x.save(); x.translate(X(-110), -116); x.rotate(wv(t, 24) * .1); oval(0, 0, 50, 40); face(0, -4, 1.2, t, 3.6); x.beginPath(); x.arc(10, -50, 14, Math.PI * .8, Math.PI * 2.1); line(6); x.restore();
  path(() => { x.moveTo(-70, 150); x.quadraticCurveTo(-50, 118, 0, 122); x.quadraticCurveTo(50, 118, 70, 150); });
}
// 9. pointed magic hat with a face; stars hop out of the brim
function magicHat(t) {
  for (let k = 0; k < 4; k++) { const u = cyc(t + k * 10, 24), d = k % 2 ? 1 : -1, h = Math.sin(Math.PI * u); x.save(); x.globalAlpha *= Math.min(1, h * 2); starP(d * (60 + u * 80), 70 - h * (90 + k * 14), 13 + k * 2, WH, u * TAU); x.restore(); }
  const w = wv(t, 30) * 8; path(() => { x.moveTo(-88, 84); x.quadraticCurveTo(-46, -40, -22 + w * .4, -110); x.quadraticCurveTo(-4 + w, -158, 48 + w, -150); x.quadraticCurveTo(84 + w, -146, 92 + w, -116); x.quadraticCurveTo(62 + w, -128, 40 + w * .6, -104); x.quadraticCurveTo(52, -30, 88, 84); });
  disc(96 + w, -108, 13, 4); [[-20, -60, 13], [26, -84, 10], [34, -34, 14]].forEach(([a, b, r], i) => i % 2 ? dot(a, b, r * .7, BK) : starP(a, b, r, BK));
  face(0, 18, 1.5, t, 4.2); oval(0, 92, 146, 28, 0, 6); x.beginPath(); x.ellipse(0, 80, 92, 15, 0, .12, Math.PI - .12); line(12, BK); C.rr(-15, 80, 30, 26, 5); fill(); outline(5);
}
// 10. little fairy with round wings, flying up and down with a trail of glitter
function fairy(t) {
  const b = wv(t, 30) * 14, f = wv(t, 120) * .12;
  for (let k = 0; k < 7; k++) { const u = cyc(t + k * 5, 20); x.save(); x.globalAlpha *= Math.sin(Math.PI * u); sparkle(-60 + k * 20 + Math.sin(k * 5) * 16, 90 + u * 66, 6 + (k % 3) * 3); x.restore(); }
  x.save(); x.translate(0, b); [-1, 1].forEach(d => { [[84, -34, 62, 36, -.55], [72, 30, 44, 26, .45]].forEach(([a, c, rx, ry, r]) => { x.save(); x.rotate(d * f); oval(d * a, c, rx, ry, d * r); ell(d * (a + 6), c, rx * .55, ry * .5, BK, d * r); dot(d * (a + 6), c, 7); x.restore(); }); });
  [-12, 12].forEach((a, i) => { x.beginPath(); x.moveTo(a, 70); x.lineTo(a + wv(t + i * 9, 40) * 6, 112); line(10); oval(a + wv(t + i * 9, 40) * 6 + 3, 116, 12, 8, 0, 3); });
  path(() => { x.moveTo(-16, -4); x.lineTo(16, -4); x.lineTo(54, 72); for (let k = 0; k < 4; k++) x.quadraticCurveTo(54 - k * 27 - 13, 92, 54 - k * 27 - 27, 72); }); [[-18, 54], [18, 54], [0, 30]].forEach(([a, c]) => dot(a, c, 6, BK));
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(d * 16, 6); x.quadraticCurveTo(d * 44, 14, d * 58, -8 + d * wv(t, 40) * 8); line(10); });
  disc(0, -56, 50); disc(0, -114, 20); for (let k = -2; k <= 2; k++) { x.beginPath(); x.arc(k * 18, -92 + Math.abs(k) * 5, 12, 0, Math.PI); line(5, BK); } face(0, -56, 1.35, t, 4.8);
  [[-34, -88], [34, -88]].forEach(([a, c]) => { for (let k = 0; k < 5; k++) { const an = k * TAU / 5; disc(a + Math.cos(an) * 8, c + Math.sin(an) * 8, 6, 2.5); } dot(a, c, 4, BK); }); x.restore();
}

function bg(t) {
  for (let i = 0; i < 18; i++) { const side = i % 2 ? 1 : -1, sx = 480 + side * (350 + hash(i + 301) * 110), sy = 50 + hash(i + 277) * 380, tw = .5 + .5 * per(t + i * 13, 8 + (i % 4) * 4);
    x.save(); x.globalAlpha *= .25 + .75 * tw; if (i % 3 === 0) starP(sx, sy, 8 + tw * 4); else if (i % 3 === 1) sparkle(sx, sy, 7 + tw * 5); else dot(sx, sy, 3 + tw * 2); x.restore(); }
  // rolling hills with tiny far-away towers
  x.beginPath(); for (let i = 0; i <= 960; i += 12) x.lineTo(i, 500 + Math.sin(i * .012) * 8); line(3);
  [90, 860].forEach((a, i) => { const y = 500 + Math.sin(a * .012) * 8; x.beginPath(); x.rect(a - 12, y - 34, 24, 34); line(3); x.beginPath(); x.moveTo(a - 16, y - 34); x.lineTo(a, y - 58); x.lineTo(a + 16, y - 34); line(3); x.save(); x.globalAlpha *= .4 + .6 * (.5 + .5 * per(t + i * 40, 12)); dot(a, y - 18, 4); x.restore(); });
}
// outro: the castle asleep under a crescent moon, the baby dragon curled up asleep in front
function sleepyEnd(t) {
  x.save(); x.translate(250, -150); dot(0, 0, 44); dot(22, -10, 36, BK); sleepyEye(-24, 2, 7, 3.5); x.restore();
  [[-260, -130], [-200, -190], [200, -40], [70, -200]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 19, 14 + i * 2); x.save(); x.globalAlpha *= k; starP(a, b, 8 + k * 5); x.restore(); });
  x.save(); x.translate(-70, 10); x.scale(.85, .85); castle(t, true); x.restore();
  const br = 1 + wv(t, 48) * .02; x.save(); x.translate(130, 104); x.scale(br, br);
  x.beginPath(); x.moveTo(60, 14); x.bezierCurveTo(118, 20, 110, 52, 40, 44); line(22); oval(0, 4, 78, 42); for (let k = 0; k < 4; k++) shape([[-16 + k * 22, -36 + k * 4], [-4 + k * 22, -58 + k * 5], [8 + k * 22, -34 + k * 5]], 3.5);
  x.save(); x.translate(26, -6); x.rotate(.35); path(() => { x.moveTo(-26, 6); x.quadraticCurveTo(0, -34, 44, -22); x.quadraticCurveTo(30, 0, 34, 16); x.quadraticCurveTo(0, 8, -26, 6); }, 4); x.restore();
  x.save(); x.translate(-66, 16); [-1, 1].forEach(d => shape([[d * 14 - 6, -28], [d * 22, -52], [d * 14 + 10, -24]], 3.5)); oval(0, 0, 44, 34); oval(-14, 12, 26, 16, 0, 3.5); sleepyEye(-18, -8, 7, 3.5); sleepyEye(12, -8, 7, 3.5); dot(-22, 8, 3, BK); dot(-10, 8, 3, BK); x.beginPath(); x.arc(-16, 15, 6, .3, Math.PI - .3); line(3, BK); x.restore(); x.restore();
  zzz(t, 60, 10); zzz(t + 30, -60, -60, 2);
}
const TDY = +(process.env.THUMBDY || 0);   // thumbnail only: move the figure down below the title
const up = f => t => { x.translate(0, -30 + TDY); f(t); };
L.scene({
  seed: 4545,
  figs: [[up(t => { x.translate(0, 26); castle(t); }), .72, 'sway'], [up(dragon), .82, 'sway'], [up(unicorn), .8, 'sway'], [up(crown), .84, 'sway'], [up(wand), .74, 'sway'],
         [up(knight), .82, 'sway'], [up(chest), .82, 'sway'], [up(beanstalk), .82, 'sway'], [up(magicHat), .82, 'sway'], [up(fairy), .86, 'sway']],
  bg, end: up(sleepyEnd), scale: 1.3,
});
