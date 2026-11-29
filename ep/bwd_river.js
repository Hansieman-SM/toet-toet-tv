// Daily B&W sensory #26: River and Pond – friendly white pond figures with happy faces on black:
// a mama duck paddling with three ducklings in a row, an otter floating on its back holding a pebble on its tummy (tail flicks),
// a beaver nibbling a stick with its two big teeth while its flat tail taps, a pond frog on a lily pad puffing its throat
// (ripple rings spread out), a little fish jumping out of the water in an arc (splash drops), a heron standing on one leg and
// slowly dipping its long beak, a turtle on a floating log that pokes its head out of its shell, a water lily that slowly opens
// and closes its petals around a smiling centre, a small reed bird singing on swaying cattails (notes float up),
// and a bunny rowing a little boat across the pond with dipping oars.
// Background: gentle water lines along the bottom, reeds at the edges, twinkling stars.
// Outro: two otters asleep on their backs holding paws, floating under a crescent moon, z z z.
// All figures are new drawings for this video (own design, no existing characters). Everything periodic in P = 240 s.
const C = require('../lib/common'), L = require('../lib/bwlong');
const { x } = C;
const { per, TAU, WH, BK, dot, ell, line, eye, smile, hash } = L;
const P = L.P;

const sleepyEye = (cx, cy, r, lw = 5) => { x.beginPath(); x.arc(cx, cy, r, .2, Math.PI - .2); line(lw, BK); };
const cheek = (cx, cy, r = 7) => { x.save(); x.globalAlpha *= .45; dot(cx, cy, r, BK); x.restore(); };
const cyc = (t, n) => (((t * n / P) % 1) + 1) % 1;
const fill = (col = WH) => { x.fillStyle = col; x.fill(); };
const outline = (lw = 5) => { x.lineWidth = lw; x.strokeStyle = BK; x.lineJoin = 'round'; x.stroke(); };
const oval = (cx, cy, rx, ry, rot = 0, lw = 5) => { ell(cx, cy, rx, ry, WH, rot); x.beginPath(); x.ellipse(cx, cy, rx, ry, rot, 0, TAU); outline(lw); };
const disc = (cx, cy, r, lw = 5) => { dot(cx, cy, r); x.beginPath(); x.arc(cx, cy, r, 0, TAU); outline(lw); };
// wavy white water line from x0 to x1 at height y
function water(t, x0, x1, y, amp = 5, n = 12, lw = 4) {
  x.beginPath();
  for (let px = x0; px <= x1; px += 6) { const py = y + Math.sin(px * .045 + TAU * n * t / P) * amp; px === x0 ? x.moveTo(px, py) : x.lineTo(px, py); }
  line(lw);
}
// ripple rings spreading out (ellipses), periodic
function ripples(t, cx, cy, n = 3, sp = 30, maxR = 120) {
  for (let i = 0; i < n; i++) { const k = cyc(t + i * (P / sp) / n, sp); x.save(); x.globalAlpha *= Math.sin(Math.PI * k) * .9;
    x.beginPath(); x.ellipse(cx, cy, 20 + k * maxR, (20 + k * maxR) * .22, 0, 0, TAU); line(3.5); x.restore(); }
}
const zzz = (t, px, py, n = 3) => { for (let i = 0; i < n; i++) { const k = cyc(t + i * 80 / n, 60); x.save(); x.globalAlpha *= Math.sin(Math.PI * k);
  x.font = C.FONT(24 + i * 7); x.fillStyle = WH; x.textAlign = 'center'; x.fillText('z', px + k * 24, py - k * 70); x.restore(); } };

// 1. mama duck paddling with three ducklings in a row
function duckling(px, py, s, t, ph) {
  x.save(); x.translate(px, py + per(t + ph * 9, 24) * 3); x.scale(s, s);
  oval(0, 0, 30, 18);
  x.beginPath(); x.moveTo(-26, -6); x.lineTo(-40, -16); x.lineTo(-30, 4); fill();
  disc(20, -24, 15, 4);
  x.beginPath(); x.moveTo(32, -26); x.quadraticCurveTo(46, -24, 44, -18); x.quadraticCurveTo(38, -16, 32, -18); x.closePath(); fill(); outline(3);
  eye(24, -28, 3.6, t, ph);
  x.beginPath(); x.arc(-2, -2, 12, .2, Math.PI * .9); line(3, BK);
  x.restore();
}
function duckFamily(t) {
  water(t, -190, 190, 40, 4, 16);
  // ducklings behind (left)
  duckling(-150, 36, .9, t, 3); duckling(-102, 34, .95, t, 2); duckling(-54, 32, 1, t, 1);
  // mama duck
  x.save(); x.translate(56, per(t, 20) * 4);
  x.beginPath(); x.moveTo(-58, -2); x.lineTo(-92, -30); x.lineTo(-70, 14); fill(); outline(4);
  oval(0, 0, 70, 36);
  x.beginPath(); x.moveTo(-36, -8); x.quadraticCurveTo(0, -24, 30, -6); x.quadraticCurveTo(0, 10, -36, -8); line(4, BK);   // wing
  x.beginPath(); x.moveTo(-26, -4); x.lineTo(14, -8); line(3, BK);
  x.beginPath(); x.roundRect(28, -70, 28, 60, 14); fill();
  x.save(); x.translate(48, -76); x.rotate(per(t, 12) * .06);
  disc(0, 0, 30);
  x.beginPath(); x.moveTo(24, -2); x.quadraticCurveTo(60, 0, 58, 12); x.quadraticCurveTo(44, 18, 22, 12); x.closePath(); fill(); outline(4);
  x.beginPath(); x.moveTo(26, 6); x.lineTo(52, 7); line(2.5, BK);
  eye(4, -6, 6, t, .5); cheek(-8, 10, 5);
  x.restore();
  x.restore();
  // little paddle ripples behind mama
  ripples(t, 0, 44, 2, 40, 60);
}
// 2. otter floating on its back, a pebble on its tummy, tail flicks
function otter(t) {
  water(t, -190, 190, 52, 5, 12);
  x.save(); x.rotate(per(t, 16) * .05); x.translate(0, per(t, 20) * 4);
  // tail
  x.save(); x.translate(-110, 22); x.rotate(per(t, 30) * .25);
  x.beginPath(); x.moveTo(0, -14); x.quadraticCurveTo(-50, -10, -80, -26); x.quadraticCurveTo(-50, 8, 0, 14); x.closePath(); fill(); outline(4);
  x.restore();
  // feet up
  oval(-86, -16, 12, 18, -.5, 4); oval(-62, -22, 12, 18, -.2, 4);
  // body
  oval(0, 18, 112, 40);
  x.beginPath(); x.ellipse(-4, 12, 70, 20, 0, 0, TAU); line(3, BK);
  // paws holding a pebble
  disc(10, -14, 16, 4); x.beginPath(); x.moveTo(4, -16); x.lineTo(16, -10); line(2.5, BK);
  oval(-12, -10, 11, 8, .4, 4); oval(32, -10, 11, 8, -.4, 4);
  // head
  x.save(); x.translate(108, -6);
  oval(-24, -32, 8, 7, 0, 4); oval(24, -32, 8, 7, 0, 4);
  disc(0, 0, 38);
  oval(0, 14, 20, 14, 0, 3.5);
  dot(0, 6, 6, BK);
  x.beginPath(); x.moveTo(0, 12); x.lineTo(0, 18); line(3, BK); smile(0, 14, 7, 3);
  [-1, 1].forEach(sd => { for (let k = -1; k <= 1; k += 2) { x.beginPath(); x.moveTo(sd * 18, 14 + k * 3); x.lineTo(sd * 40, 12 + k * 8); line(2.5, BK); } });
  eye(-14, -10, 6, t, 1); eye(14, -10, 6, t, 1.3); cheek(-26, 4, 5); cheek(26, 4, 5);
  x.restore();
  x.restore();
}
// 3. beaver nibbling a stick, flat tail taps
function beaver(t) {
  // flat tail (behind, bottom right)
  x.save(); x.translate(60, 96); x.rotate(-.25 + per(t, 20) * .14);
  x.beginPath(); x.ellipse(60, 0, 62, 24, 0, 0, TAU); fill(); x.beginPath(); x.ellipse(60, 0, 62, 24, 0, 0, TAU); outline(5);
  for (let k = 0; k < 4; k++) { x.beginPath(); x.moveTo(24 + k * 22, -16); x.lineTo(36 + k * 22, 16); line(2.5, BK); }
  for (let k = 0; k < 3; k++) { x.beginPath(); x.moveTo(30 + k * 26, 16); x.lineTo(44 + k * 26, -16); line(2.5, BK); }
  x.restore();
  // feet + body
  oval(-34, 120, 26, 12, 0, 4); oval(34, 120, 26, 12, 0, 4);
  oval(0, 40, 72, 86);
  x.beginPath(); x.ellipse(0, 54, 42, 58, 0, 0, TAU); line(3, BK);
  for (let k = 0; k < 3; k++) { x.beginPath(); x.arc(0, 30 + k * 26, 22, .6, Math.PI - .6); line(2.5, BK); }
  // stick in the paws (slides a little while nibbling)
  const sl = per(t, 30) * 10;
  x.save(); x.translate(sl, -40);
  x.beginPath(); x.roundRect(-96, -9, 192, 18, 9); fill(); x.beginPath(); x.roundRect(-96, -9, 192, 18, 9); outline(4);
  x.beginPath(); x.moveTo(-60, -9); x.lineTo(-70, -26); x.moveTo(50, -9); x.lineTo(62, -24); line(4);
  dot(-66, -28, 6); dot(64, -26, 6);
  x.beginPath(); x.arc(-96, 0, 6, 0, TAU); x.moveTo(-60, 3); x.lineTo(-40, 3); x.moveTo(30, -2); x.lineTo(50, -2); line(2.5, BK);
  x.restore();
  oval(-46, -40, 16, 14, 0, 4); oval(46, -40, 16, 14, 0, 4);
  // head
  x.save(); x.translate(0, -104); x.rotate(per(t, 60) * .03);
  disc(-36, -34, 12, 4); disc(36, -34, 12, 4); dot(-36, -34, 5, BK); dot(36, -34, 5, BK);
  disc(0, 0, 50);
  oval(0, 20, 26, 18, 0, 3.5);
  ell(0, 10, 9, 6, BK);
  const nib = Math.max(0, per(t, 120)) * 3;
  x.beginPath(); x.roundRect(-9, 26 + nib, 9, 16, 2); x.roundRect(0, 26 + nib, 9, 16, 2); fill(); x.beginPath(); x.roundRect(-9, 26 + nib, 18, 16, 2); outline(3);
  x.beginPath(); x.moveTo(0, 26 + nib); x.lineTo(0, 42 + nib); line(2.5, BK);
  eye(-18, -12, 7, t, 2); eye(18, -12, 7, t, 2.3); cheek(-34, 10, 6); cheek(34, 10, 6);
  x.restore();
}
// 4. pond frog on a lily pad, throat puffs, ripple rings
function frogPad(t) {
  ripples(t, 0, 92, 3, 20, 140);
  // lily pad with a notch
  x.beginPath(); x.ellipse(0, 86, 160, 40, 0, 0, TAU); fill();
  x.beginPath(); x.moveTo(0, 86); x.lineTo(60, 128); x.lineTo(96, 118); x.closePath(); fill(BK);
  for (let k = 0; k < 5; k++) { const a = Math.PI * (.05 + k * .22); x.beginPath(); x.moveTo(0, 86); x.lineTo(Math.cos(a + Math.PI) * 130, 86 + Math.sin(a + Math.PI) * 32); line(2.5, BK); }
  // back legs
  oval(-70, 64, 34, 20, -.3, 4); oval(70, 64, 34, 20, .3, 4);
  // body
  oval(0, 26, 82, 58);
  // throat puff
  const puff = Math.max(0, per(t, 30)) ** 1.5;
  oval(0, 52, 26 + puff * 16, 14 + puff * 12, 0, 3.5);
  // eye bumps
  disc(-38, -34, 26); disc(38, -34, 26);
  eye(-38, -36, 11, t, 3); eye(38, -36, 11, t, 3.3);
  x.beginPath(); x.arc(0, 4, 40, .25, Math.PI - .25); line(5, BK);
  cheek(-56, 14, 8); cheek(56, 14, 8);
  // front feet
  [-1, 1].forEach(sd => { x.save(); x.translate(sd * 40, 80); for (let k = -1; k <= 1; k++) dot(k * 9, 2 - Math.abs(k) * 2, 6); x.beginPath(); x.ellipse(0, -4, 14, 9, 0, 0, TAU); fill(); x.restore(); });
}
// 5. a little fish jumping out of the water in an arc
function fishShape(t) {
  x.beginPath(); x.moveTo(-40, 0); x.lineTo(-66, -22); x.lineTo(-60, 0); x.lineTo(-66, 22); x.closePath(); fill(); outline(4);
  x.beginPath(); x.moveTo(-6, -22); x.quadraticCurveTo(8, -46, 24, -22); fill(); outline(4);
  oval(0, 0, 46, 26);
  for (let k = 0; k < 3; k++) { x.beginPath(); x.arc(-18 + k * 14, 2, 9, -1, 1); line(2.5, BK); }
  eye(26, -6, 5.5, t, 4); smile(30, 6, 6, 3); cheek(18, 8, 4);
}
function jumpFish(t) {
  water(t, -190, 190, 96, 5, 14);
  const k = cyc(t, 40);                               // one jump every 6 s
  const j = Math.min(1, Math.max(0, (k - .15) / .6));
  if (j > 0 && j < 1) {
    const px = -120 + 240 * j, py = 96 - Math.sin(Math.PI * j) * 190, rot = -Math.atan2(Math.cos(Math.PI * j) * 190 * Math.PI, 240) ;
    x.save(); x.translate(px, py); x.rotate(rot); x.scale(1.1, 1.1); fishShape(t); x.restore();
  } else {
    // only the fin peeks out between jumps
    const q = k < .15 ? k / .15 : (k - .75) / .25, px = k < .15 ? -150 + q * 30 : 120 - q * 270;
    x.save(); x.beginPath(); x.rect(-200, -200, 400, 290); x.clip();
    x.beginPath(); x.moveTo(px - 18, 98); x.quadraticCurveTo(px, 64, px + 18, 98); fill(); outline(4); x.restore();
  }
  // splash drops at take-off and landing
  [[-120, .15], [120, .75]].forEach(([sx, k0]) => { const d = (k - k0 + 1) % 1; if (d > .2) return; const a = Math.sin(Math.PI * d / .2);
    x.save(); x.globalAlpha *= a; for (let i = 0; i < 5; i++) { const an = Math.PI * (.2 + i * .15); dot(sx + Math.cos(an) * 40 * (d / .2 + .3), 90 - Math.sin(an) * 50 * (d / .2 + .3), 5); }
    x.beginPath(); x.ellipse(sx, 100, 30 + d * 200, 8 + d * 30, 0, 0, TAU); line(3); x.restore(); });
}
// 6. heron standing on one leg, slowly dipping its long beak
function heron(t) {
  water(t, -190, 190, 150, 4, 10);
  ripples(t, 4, 152, 2, 20, 70);
  // legs: one straight down, one folded
  x.beginPath(); x.moveTo(0, 30); x.lineTo(4, 150); line(6);
  x.beginPath(); x.moveTo(-6, 30); x.lineTo(-30, 74); x.lineTo(-4, 88); line(6);
  // tail + body
  x.beginPath(); x.moveTo(-70, 10); x.lineTo(-120, 40); x.lineTo(-104, 46); x.lineTo(-124, 58); x.lineTo(-64, 34); x.closePath(); fill(); outline(4);
  oval(-14, 6, 68, 36, -.2);
  x.beginPath(); x.moveTo(-50, 0); x.quadraticCurveTo(-10, -12, 30, 6); line(3, BK); x.beginPath(); x.moveTo(-40, 14); x.quadraticCurveTo(-6, 4, 24, 18); line(3, BK);
  // neck + head (dips slowly)
  const dip = (per(t, 12) + 1) / 2 * .22;
  x.save(); x.translate(40, -12); x.rotate(dip);
  x.beginPath(); x.moveTo(-10, 6); x.bezierCurveTo(30, -10, -20, -60, 14, -96); line(18);
  x.save(); x.translate(18, -108);
  x.beginPath(); x.moveTo(-14, -14); x.quadraticCurveTo(-46, -26, -62, -14); line(4);   // crest feather
  disc(0, 0, 24, 4);
  x.beginPath(); x.moveTo(18, -8); x.lineTo(92, 2); x.lineTo(18, 10); x.closePath(); fill(); outline(3.5);
  x.beginPath(); x.moveTo(22, 1); x.lineTo(80, 2); line(2.5, BK);
  eye(4, -6, 5.5, t, 5); cheek(-6, 8, 4);
  x.restore();
  x.restore();
}
// 7. turtle on a floating log, pokes its head out
function turtleLog(t) {
  water(t, -190, 190, 98, 5, 12);
  x.save(); x.translate(0, per(t, 16) * 4); x.rotate(per(t, 8) * .02);
  // log
  x.beginPath(); x.roundRect(-160, 40, 300, 56, 28); fill(); x.beginPath(); x.roundRect(-160, 40, 300, 56, 28); outline(5);
  oval(140, 68, 20, 28, 0, 4); x.beginPath(); x.ellipse(140, 68, 10, 15, 0, 0, TAU); x.moveTo(144, 68); x.arc(140, 68, 4, 0, TAU); line(2.5, BK);
  x.beginPath(); x.moveTo(-120, 60); x.lineTo(-60, 60); x.moveTo(-30, 78); x.lineTo(40, 78); x.moveTo(60, 56); x.lineTo(100, 56); line(3, BK);
  // turtle
  const out = (per(t, 16) + 1) / 2;
  [-50, 40].forEach(lx => oval(lx, 38, 16, 10, 0, 4));
  x.save(); x.translate(64 + out * 36, -10 + (1 - out) * 10);
  disc(0, 0, 28, 4); eye(6, -6, 5.5, t, 6); smile(8, 6, 7, 3); cheek(-6, 8, 4);
  x.restore();
  x.beginPath(); x.moveTo(-90, 36); x.quadraticCurveTo(-82, -60, 0, -60); x.quadraticCurveTo(82, -60, 90, 36); x.closePath(); fill(); outline(5);
  // shell pattern
  x.beginPath(); x.moveTo(-28, -40); x.lineTo(28, -40); x.lineTo(40, -6); x.lineTo(0, 16); x.lineTo(-40, -6); x.closePath(); line(3.5, BK);
  x.beginPath(); x.moveTo(-28, -40); x.lineTo(-56, -20); x.moveTo(28, -40); x.lineTo(56, -20); x.moveTo(-40, -6); x.lineTo(-74, 10); x.moveTo(40, -6); x.lineTo(74, 10); x.moveTo(0, 16); x.lineTo(0, 34); line(3.5, BK);
  x.beginPath(); x.moveTo(-90, 34); x.lineTo(90, 34); line(4, BK);
  x.restore();
}
// 8. water lily slowly opening and closing around a smiling centre
function lily(t) {
  oval(-110, 90, 80, 22, -.05, 4); oval(110, 96, 70, 20, .05, 4);
  x.beginPath(); x.moveTo(-110, 90); x.lineTo(-60, 106); x.moveTo(110, 96); x.lineTo(66, 108); line(3, BK);
  const o = (per(t, 10) + 1) / 2;
  // back petals, then front petals
  for (const layer of [0, 1]) for (let k = 0; k < 8; k++) {
    const a = (k / 8) * TAU + layer * TAU / 16, spread = 40 + o * 26 + layer * -8, rx = 22 - layer * 3, ry = 50 - layer * 8;
    x.save(); x.translate(Math.cos(a) * spread * .9, 10 + Math.sin(a) * spread * .45); x.rotate(a + Math.PI / 2);
    x.beginPath(); x.ellipse(0, 0, rx, ry, 0, 0, TAU); fill(); x.beginPath(); x.ellipse(0, 0, rx, ry, 0, 0, TAU); outline(4);
    x.beginPath(); x.moveTo(0, -ry * .6); x.lineTo(0, ry * .6); line(2, BK);
    x.restore();
  }
  disc(0, 6, 36, 4);
  for (let k = 0; k < 10; k++) { const a = k / 10 * TAU; dot(Math.cos(a) * 30, 6 + Math.sin(a) * 30, 3, BK); }
  eye(-12, 0, 5.5, t, 7); eye(12, 0, 5.5, t, 7.3); smile(0, 10, 8, 3.5); cheek(-20, 12, 4); cheek(20, 12, 4);
}
// 9. small reed bird singing on swaying cattails
function warbler(t) {
  const sw = per(t, 12) * .06;
  const stem = (bx, h, ph) => { x.save(); x.translate(bx, 160); x.rotate(sw * (1 + ph));
    x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(6, -h / 2, 0, -h); line(5);
    x.beginPath(); x.roundRect(-12, -h - 66, 24, 70, 12); fill(); x.beginPath(); x.roundRect(-12, -h - 66, 24, 70, 12); outline(4);
    x.beginPath(); x.moveTo(0, -h - 66); x.lineTo(0, -h - 86); line(4);
    x.beginPath(); x.moveTo(0, -h * .4); x.quadraticCurveTo(-40, -h * .6, -50, -h * .8); line(4); x.restore(); };
  stem(-90, 180, .4); stem(100, 160, .7);
  // the bird clings to the middle stem
  x.save(); x.rotate(sw); x.translate(0, 160);
  x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(-8, -110, 4, -210); line(5);
  x.translate(2, -120);
  x.beginPath(); x.moveTo(-26, 16); x.lineTo(-62, 50); x.lineTo(-46, 54); x.lineTo(-18, 26); x.closePath(); fill(); outline(4);
  oval(0, 0, 34, 30);
  x.beginPath(); x.moveTo(-18, -4); x.quadraticCurveTo(0, -12, 16, 4); x.quadraticCurveTo(-4, 14, -18, -4); line(3, BK);
  x.beginPath(); x.moveTo(-6, 28); x.lineTo(-10, 40); x.moveTo(8, 28); x.lineTo(6, 40); line(3);
  disc(24, -30, 22, 4);
  const sing = Math.max(0, per(t, 40));
  x.beginPath(); x.moveTo(42, -34); x.lineTo(62, -30 - sing * 6); x.lineTo(44, -28); x.closePath(); fill(); outline(3);
  x.beginPath(); x.moveTo(42, -26); x.lineTo(60, -22 + sing * 6); x.lineTo(44, -22); x.closePath(); fill(); outline(3);
  eye(28, -36, 5, t, 8); cheek(18, -22, 4);
  // notes float up
  for (let i = 0; i < 3; i++) { const k = cyc(t + i * 2, 40); x.save(); x.globalAlpha *= Math.sin(Math.PI * k);
    x.font = C.FONT(30); x.fillStyle = WH; x.textAlign = 'center'; x.fillText('♪', 76 + k * 40 + i * 6, -40 - k * 80); x.restore(); }
  x.restore();
}
// 10. a bunny rowing a little boat (oars dip)
function rowboat(t) {
  water(t, -200, 200, 70, 5, 14);
  const r = per(t, 24);
  x.save(); x.rotate(per(t, 12) * .03);
  // bunny
  x.save(); x.translate(0, -18 + r * 3);
  [-1, 1].forEach(sd => { x.beginPath(); x.ellipse(sd * 16, -74, 11, 34, sd * .15, 0, TAU); fill(); x.beginPath(); x.ellipse(sd * 16, -74, 11, 34, sd * .15, 0, TAU); outline(4);
    x.beginPath(); x.ellipse(sd * 16, -70, 4, 22, sd * .15, 0, TAU); fill(BK); });
  oval(0, 26, 34, 30);
  disc(0, -24, 34);
  eye(-12, -30, 5.5, t, 9); eye(12, -30, 5.5, t, 9.3); dot(0, -18, 4, BK); smile(0, -14, 6, 3); cheek(-22, -16, 5); cheek(22, -16, 5);
  x.restore();
  // oars
  [-1, 1].forEach(sd => { x.save(); x.translate(sd * 30, 10); x.rotate(sd * (.5 + r * .35));
    x.beginPath(); x.moveTo(0, 0); x.lineTo(sd * 120, 50); line(7); x.beginPath(); x.ellipse(sd * 128, 54, 20, 9, sd * .4, 0, TAU); fill(); outline(3);
    x.restore(); });
  // boat hull
  x.beginPath(); x.moveTo(-130, 20); x.lineTo(130, 20); x.quadraticCurveTo(110, 76, 70, 80); x.lineTo(-70, 80); x.quadraticCurveTo(-110, 76, -130, 20); x.closePath(); fill(); outline(5);
  x.beginPath(); x.moveTo(-120, 38); x.lineTo(120, 38); line(3, BK);
  for (let k = -2; k <= 2; k++) dot(k * 40, 58, 5, BK);
  x.restore();
  // oar splashes
  if (r < -.7) [-1, 1].forEach(sd => { for (let i = 0; i < 3; i++) dot(sd * (150 + i * 10), 60 - i * 10, 4); });
}

// ---------- background: water lines at the bottom, reeds at the edges, stars ----------
function bg(t) {
  for (let i = 0; i < 16; i++) { const tw = .5 + .5 * per(t + i * 13, 10 + (i % 4) * 4), side = i % 2 ? 1 : -1;
    const sx = 480 + side * (300 + hash(i + 71) * 160), sy = 24 + hash(i + 37) * 250;
    x.save(); x.globalAlpha *= tw; if (i % 5 === 0) { x.beginPath(); x.moveTo(sx, sy - 7); x.lineTo(sx + 2, sy - 2); x.lineTo(sx + 7, sy); x.lineTo(sx + 2, sy + 2); x.lineTo(sx, sy + 7); x.lineTo(sx - 2, sy + 2); x.lineTo(sx - 7, sy); x.lineTo(sx - 2, sy - 2); x.closePath(); fill(); } else dot(sx, sy, 2.2); x.restore(); }
  // gentle water lines along the bottom
  x.save(); x.globalAlpha *= .8;
  water(t, 0, 960, 488, 4, 6, 3); x.globalAlpha *= .7; water(t, 0, 960, 510, 3, 8, 2.5); water(t, 0, 960, 530, 3, 10, 2);
  x.restore();
  // reeds at both edges
  const reed = (bx, h, ph) => { x.save(); x.translate(bx, 500); x.rotate(per(t + ph, 6) * .05);
    x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(4, -h / 2, 0, -h); line(3);
    x.beginPath(); x.roundRect(-6, -h - 34, 12, 36, 6); fill(); x.restore(); };
  [[28, 150, 0], [52, 110, 9], [76, 170, 17], [884, 160, 5], [908, 120, 13], [932, 180, 21]].forEach(([a, b, c]) => reed(a, b, c));
  [[100, 60], [860, 60]].forEach(([a, b]) => { x.save(); x.translate(a, 500); x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(-30, -b * .6, -44, -b); x.moveTo(0, 0); x.quadraticCurveTo(26, -b * .5, 40, -b * .9); line(3); x.restore(); });
}

// outro: two otters asleep on their backs holding paws under a crescent moon
function sleepyEnd(t) {
  const br = per(t, 8) * 2;
  x.save(); x.translate(200, -170); x.beginPath(); x.arc(0, 0, 46, .6, TAU - .6 + .001); x.arc(22, -10, 38, TAU - .9, .9, true); x.closePath(); fill(); sleepyEye(-18, 0, 7, 3.5); x.restore();
  water(t, -230, 230, 92, 5, 12);
  const otterSleep = (px, py, ph) => {
    x.save(); x.translate(px, py + per(t + ph, 16) * 4);
    x.beginPath(); x.moveTo(-70, 14); x.quadraticCurveTo(-120, 20, -140, 6); x.quadraticCurveTo(-116, 36, -70, 30); x.closePath(); fill(); outline(4);
    oval(-60, -14, 10, 15, -.4, 4);
    oval(0, 14, 80, 30);
    x.translate(84, -4);
    oval(-20, -26, 7, 6, 0, 3.5); oval(20, -26, 7, 6, 0, 3.5);
    disc(0, 0, 32);
    oval(0, 12, 16, 11, 0, 3); dot(0, 6, 5, BK);
    sleepyEye(-11, -6, 6, 4); sleepyEye(11, -6, 6, 4); cheek(-20, 6, 4); cheek(20, 6, 4);
    x.restore(); };
  otterSleep(0, -26, 0); otterSleep(-30, 40, 3);
  // holding paws between the two
  x.save(); x.translate(26, 12 + br); oval(-8, 0, 12, 9, .3, 4); oval(8, 2, 12, 9, -.3, 4); x.restore();
  zzz(t, -90, -60);
}

const TDY = +(process.env.THUMBDY || 0);   // thumbnail only: move the figure down below the title
const up = f => t => { x.translate(0, -24 + TDY); f(t); };
L.scene({
  seed: 262,
  figs: [[up(duckFamily), .8, 'sway'], [up(otter), .8, 'sway'], [up(beaver), .78, 'sway'], [up(frogPad), .82, 'sway'], [up(jumpFish), .82, 'sway'],
         [up(heron), .8, 'sway'], [up(turtleLog), .82, 'sway'], [up(lily), .85, 'float'], [up(warbler), .78, 'sway'], [up(rowboat), .8, 'swimL']],
  bg, end: up(sleepyEnd), scale: 1.3,
});
