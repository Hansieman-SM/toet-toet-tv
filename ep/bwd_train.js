// Daily B&W sensory #31 (THEMES #32): Toy Train Ride – white wooden-toy railway figures with happy faces on black:
// a little toy steam engine with a round face on its front puffing slow smoke rings while its wheels turn, an open carriage with a
// bunny waving one paw, a carriage with a giraffe whose long neck sways out of the top, a round tunnel in a hill where a tiny train
// slowly comes out and goes back in, a railway signal whose arm goes up and down while its lamp switches between open and filled,
// a little station with a pointed roof and a clock face whose hand slowly turns, an arched bridge with a mini train crossing over it,
// a round wooden track loop with a mini train going round and round, a conductor bear in a cap blowing a whistle with sound arcs,
// and a water tower with a face letting slow drops fall into a bucket.
// Background: tiny twinkling stars, two soft hill lines and a wooden track with sleepers gliding slowly along the bottom.
// Outro: the little engine asleep inside the station under a crescent moon, z z z.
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
// spoked wheel (white disc, black rim, rotating spokes)
function wheel(cx, cy, r, rot) {
  disc(cx, cy, r, 5);
  x.save(); x.translate(cx, cy); x.rotate(rot);
  for (let i = 0; i < 4; i++) { x.rotate(TAU / 8); x.beginPath(); x.moveTo(-r * .75, 0); x.lineTo(r * .75, 0); line(3.5, BK); }
  x.restore(); dot(cx, cy, r * .22, BK);
}
// a short piece of track under a figure
function rails(y0, w) {
  x.beginPath(); x.moveTo(-w, y0); x.lineTo(w, y0); line(5);
  for (let k = -w + 12; k < w; k += 28) { x.beginPath(); x.moveTo(k, y0 + 2); x.lineTo(k, y0 + 12); line(6); }
}
// mini train (engine + two little cars), centred on (0,0), facing right
function miniTrain(s, t) {
  x.save(); x.scale(s, s);
  box(-92, -26, 48, 30, 6, 4); box(-40, -26, 48, 30, 6, 4);
  box(14, -34, 42, 38, 6, 4); box(52, -18, 30, 22, 8, 4); rrect(22, -50, 14, 18, 3); fill(); outline(4);
  dot(68, -8, 3.5, BK);
  [-80, -56, -28, -4, 24, 46, 70].forEach((wx, i) => disc(wx, 8, 7, 3));
  x.beginPath(); x.moveTo(-44, -10); x.lineTo(-40, -10); x.moveTo(8, -10); x.lineTo(14, -10); line(4);
  // tiny puff
  const k = cyc(t, 40); x.save(); x.globalAlpha *= Math.sin(Math.PI * k); disc(29 - k * 20, -60 - k * 36, 8 + k * 8, 3); x.restore();
  x.restore();
}

// 1. little toy steam engine with a face, puffing smoke rings, wheels turning
function engine(t) {
  const rot = cyc(t, 60) * TAU * 6;
  rails(92, 170);
  // cab
  box(30, -70, 104, 132, 10); rrect(50, -50, 64, 44, 8); fill(BK);
  x.beginPath(); x.moveTo(20, -76); x.lineTo(144, -76); line(10);
  // boiler
  box(-130, -22, 166, 84, 30);
  [-80, -30].forEach(bx => { x.beginPath(); x.moveTo(bx, -20); x.lineTo(bx, 60); line(4, BK); });
  // chimney
  rrect(-108, -84, 34, 64, 6); fill(); outline(5); rrect(-118, -96, 54, 16, 6); fill(); outline(5);
  // dome
  x.beginPath(); x.arc(-38, -22, 20, Math.PI, 0); fill(); outline(5);
  // face on the round front
  disc(-136, 20, 44, 5); face(-136, 20, 1.1, t, .3);
  // cow catcher + wheels + rod
  x.beginPath(); x.moveTo(-170, 82); x.lineTo(-140, 58); x.lineTo(-120, 82); fill(); outline(4);
  wheel(-88, 66, 26, rot); wheel(-20, 66, 26, rot); wheel(84, 58, 34, rot);
  const rx = Math.cos(rot) * 12, ry = Math.sin(rot) * 12;
  x.beginPath(); x.moveTo(-88 + rx, 66 + ry); x.lineTo(84 + rx, 58 + ry); line(6, BK); x.beginPath(); x.moveTo(-88 + rx, 66 + ry); x.lineTo(84 + rx, 58 + ry); line(2.5);
  // smoke rings rising
  for (let i = 0; i < 3; i++) { const k = cyc(t + i * 80 / 3 * 0 + i * 16, 15); x.save(); x.globalAlpha *= Math.sin(Math.PI * k);
    x.beginPath(); x.ellipse(-91 + k * 60, -110 - k * 90, 14 + k * 22, 9 + k * 12, 0, 0, TAU); line(6); x.restore(); }
}
// 2. open carriage with a bunny waving one paw
function bunnyCar(t) {
  const rot = cyc(t, 60) * TAU * 6;
  rails(92, 160);
  // bunny behind the side wall
  x.save(); x.translate(0, -30 + per(t, 40) * 3);
  [-1, 1].forEach(d => { x.save(); x.translate(d * 20, -70); x.rotate(d * (.15 + per(t, 24) * .06)); oval(0, -40, 15, 46, 0, 5); ell(0, -40, 6, 30, BK); x.restore(); });
  oval(0, -26, 54, 48, 0, 5); face(0, -24, 1.1, t, 1.1);
  dot(0, -12, 5, BK);
  // waving paw
  x.save(); x.translate(56, 0); x.rotate(-1.2 + per(t, 48) * .4); oval(0, -26, 13, 26, 0, 5); x.restore();
  x.restore();
  // carriage
  box(-140, 0, 280, 70, 12);
  [-90, 0, 90].forEach(px => { rrect(px - 30, 14, 60, 40, 8); outline(4); });
  x.beginPath(); x.moveTo(-160, 46); x.lineTo(-140, 46); x.moveTo(140, 46); x.lineTo(160, 46); line(6);
  wheel(-90, 80, 22, rot); wheel(90, 80, 22, rot);
}
// 3. carriage with a giraffe whose long neck sways out of the top
function giraffeCar(t) {
  const rot = cyc(t, 60) * TAU * 6, sw = per(t, 16) * .16;
  rails(102, 160);
  x.save(); x.translate(10, 10); x.rotate(sw);
  // neck
  x.beginPath(); x.moveTo(-18, 0); x.lineTo(-14, -150); x.lineTo(14, -150); x.lineTo(18, 0); x.closePath(); fill(); outline(5);
  [[-2, -40, 9], [4, -86, 8], [-4, -124, 7], [6, -16, 6]].forEach(([a, b, r]) => dot(a, b, r, BK));
  // head
  x.save(); x.translate(0, -170);
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(d * 12, -22); x.lineTo(d * 14, -44); line(5); dot(d * 14, -46, 7, WH); x.beginPath(); x.arc(d * 14, -46, 7, 0, TAU); outline(4); });
  [-1, 1].forEach(d => oval(d * 40, -14, 16, 8, d * .4, 4));
  oval(0, 0, 38, 30, 0, 5); oval(0, 22, 28, 18, 0, 5);
  eye(-14, -6, 6, t, 2.2); eye(14, -6, 6, t, 2.45); dot(-8, 24, 3, BK); dot(8, 24, 3, BK); cheek(-28, 10, 5); cheek(28, 10, 5);
  x.restore();
  x.restore();
  // carriage with a striped awning edge
  box(-130, 10, 260, 72, 12);
  for (let k = -110; k <= 110; k += 44) { x.beginPath(); x.arc(k, 10, 22, 0, Math.PI); outline(4); }
  wheel(-80, 92, 22, rot); wheel(80, 92, 22, rot);
}
// 4. tunnel in a hill: a tiny train slowly comes out and goes back in
function tunnel(t) {
  // hill
  x.beginPath(); x.moveTo(-170, 100); x.quadraticCurveTo(-150, -130, 0, -136); x.quadraticCurveTo(150, -130, 170, 100); x.closePath(); fill(); outline(5);
  // tunnel mouth (black) with bricks
  x.beginPath(); x.moveTo(-70, 100); x.lineTo(-70, 10); x.arc(0, 10, 70, Math.PI, 0); x.lineTo(70, 100); x.closePath(); fill(BK);
  for (let i = 0; i < 9; i++) { const a = Math.PI + i * Math.PI / 8; x.beginPath(); x.moveTo(Math.cos(a) * 72, 10 + Math.sin(a) * 72); x.lineTo(Math.cos(a) * 92, 10 + Math.sin(a) * 92); line(4, BK); }
  x.beginPath(); x.arc(0, 10, 92, Math.PI, 0); line(4, BK);
  // face on the hill above the tunnel
  face(0, -102, .8, t, 3.1);
  // little flowers on the hill
  [[-120, 20], [128, 30], [-100, -60], [110, -50]].forEach(([a, b]) => { for (let k = 0; k < 5; k++) { const an = k * TAU / 5; dot(a + Math.cos(an) * 7, b + Math.sin(an) * 7, 4.5, BK); } dot(a, b, 4, BK); });
  // the train: peeks out (front moves forward) and goes back (periodic)
  const k = .5 - .5 * Math.cos(cyc(t, 12) * TAU);
  x.save(); x.beginPath(); x.rect(-70, -70, 260, 170); x.clip();
  x.save(); x.translate(-60 + k * 130, 74);
  box(-110, -50, 70, 46, 6, 4);
  box(-30, -66, 64, 62, 8, 4); box(30, -40, 40, 36, 10, 4); disc(52, -22, 14, 3); eye(46, -24, 3.4, t, 1.7); eye(58, -24, 3.4, t, 1.9);
  rrect(-20, -88, 18, 24, 4); fill(); outline(4);
  [-96, -54, -14, 20, 52].forEach(wx => disc(wx, 4, 10, 3));
  x.restore(); x.restore();
  rails(104, 170);
}
// 5. railway signal: arm goes up and down, the lamp switches
function signal(t) {
  const k = .5 - .5 * Math.cos(cyc(t, 10) * TAU), ang = -.6 * k;
  rails(130, 120);
  rrect(-12, -120, 24, 248, 6); fill(); outline(5);
  for (let y = -90; y < 120; y += 34) { x.beginPath(); x.moveTo(-12, y); x.lineTo(12, y + 14); line(3, BK); }
  box(-50, 116, 100, 18, 6, 4);
  // lamp box with two lamps
  box(-44, -150, 48, 96, 10);
  disc(-20, -126, 15, 4); disc(-20, -78, 15, 4);
  dot(-20, k > .5 ? -126 : -78, 9, BK);
  // arm with stripes and a face at its end
  x.save(); x.translate(12, -100); x.rotate(ang);
  box(0, -14, 150, 28, 8);
  for (let s = 30; s < 140; s += 36) { rrect(s, -14, 16, 28, 2); fill(BK); }
  x.restore();
  // round face on top
  disc(0, -176, 30, 5); face(0, -176, .78, t, .9);
}
// 6. little station with a pointed roof and a clock whose hand slowly turns
function station(t) {
  // platform
  box(-170, 96, 340, 24, 6);
  // building
  box(-110, -40, 220, 140, 8);
  // roof
  x.beginPath(); x.moveTo(-150, -36); x.lineTo(0, -140); x.lineTo(150, -36); x.closePath(); fill(); outline(5);
  [[-100, -50], [-60, -76], [-20, -100], [20, -100], [60, -76], [100, -50]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b + 6, 12, 0, Math.PI); line(3, BK); });
  // clock in the gable
  disc(0, -70, 30, 5);
  const h1 = cyc(t, 2) * TAU, h2 = cyc(t, 24) * TAU;
  x.beginPath(); x.moveTo(0, -70); x.lineTo(Math.sin(h1) * 14, -70 - Math.cos(h1) * 14); line(4, BK);
  x.beginPath(); x.moveTo(0, -70); x.lineTo(Math.sin(h2) * 22, -70 - Math.cos(h2) * 22); line(3, BK); dot(0, -70, 3.5, BK);
  // door with a face, two windows
  rrect(-30, 20, 60, 80, 26); fill(BK); outline(5);
  rrect(-22, 30, 44, 50, 18); fill();
  face(0, 54, .7, t, 2.6);
  [-74, 74].forEach(wx => { rrect(wx - 20, -8, 40, 40, 6); fill(); outline(4); x.beginPath(); x.moveTo(wx, -8); x.lineTo(wx, 32); x.moveTo(wx - 20, 12); x.lineTo(wx + 20, 12); line(3, BK); });
  // bell under the roof edge, swinging
  x.save(); x.translate(124, -34); x.rotate(per(t, 30) * .3); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 16); line(3);
  x.beginPath(); x.moveTo(-12, 40); x.quadraticCurveTo(-12, 16, 0, 16); x.quadraticCurveTo(12, 16, 12, 40); x.closePath(); fill(); outline(3.5); dot(0, 42, 4); x.restore();
}
// 7. arched bridge with a mini train crossing over it
function bridge(t) {
  // water lines below
  for (let i = 0; i < 3; i++) { x.beginPath(); for (let k = -150; k <= 150; k += 10) x.lineTo(k, 112 + i * 18 + Math.sin(k * .05 + cyc(t, 20) * TAU + i) * 4); line(3.5); }
  // deck
  box(-170, -10, 340, 26, 4);
  rails(-12, 170);
  // arches
  x.beginPath(); x.moveTo(-170, 16); x.lineTo(-170, 100); x.lineTo(-120, 100); x.quadraticCurveTo(-120, 30, -60, 30); x.lineTo(60, 30); x.quadraticCurveTo(120, 30, 120, 100); x.lineTo(170, 100); x.lineTo(170, 16); x.closePath(); fill(); outline(5);
  x.beginPath(); x.moveTo(-100, 100); x.quadraticCurveTo(-100, 46, -40, 46); x.lineTo(40, 46); x.quadraticCurveTo(100, 46, 100, 100); line(4, BK);
  face(0, 70, .75, t, 1.4);
  // mini train crossing (left -> right, clipped to the bridge width)
  const k = cyc(t, 12);
  x.save(); x.beginPath(); x.rect(-175, -150, 350, 140); x.clip();
  x.save(); x.translate(-320 + k * 640, -26); miniTrain(1.05, t); x.restore();
  x.restore();
}
// 8. round wooden track loop with a mini train going round
function loop(t) {
  x.beginPath(); x.ellipse(0, 10, 160, 104, 0, 0, TAU); line(26); x.beginPath(); x.ellipse(0, 10, 160, 104, 0, 0, TAU); line(16, BK);
  for (let i = 0; i < 28; i++) { const a = i / 28 * TAU; x.beginPath(); x.moveTo(Math.cos(a) * 146, 10 + Math.sin(a) * 92); x.lineTo(Math.cos(a) * 174, 10 + Math.sin(a) * 116); line(4); }
  // tree + little house in the middle
  x.beginPath(); x.moveTo(-50, 30); x.lineTo(-20, -30); x.lineTo(10, 30); x.closePath(); fill(); outline(4); rrect(-24, 30, 8, 14, 2); fill();
  box(18, -2, 50, 40, 4, 4); x.beginPath(); x.moveTo(12, 0); x.lineTo(43, -26); x.lineTo(74, 0); x.closePath(); fill(); outline(4); rrect(36, 14, 14, 24, 4); fill(BK);
  face(-20, 6, .45, t, 3.6);
  // the train: three dots-and-box cars following each other round the ellipse
  const k = cyc(t, 16) * TAU;
  for (let c = 2; c >= 0; c--) { const a = k - c * .34, px = Math.cos(a) * 160, py = 10 + Math.sin(a) * 104, ang = Math.atan2(Math.cos(a) * 104, -Math.sin(a) * 160);
    x.save(); x.translate(px, py); x.rotate(ang);
    if (c === 0) { box(-22, -18, 44, 36, 10, 4); disc(14, 0, 11, 3); eye(16, -4, 2.6, t, .4); eye(16, 4, 2.6, t, .6); }
    else { box(-20, -15, 40, 30, 6, 4); }
    x.restore(); }
}
// 9. conductor bear in a cap blowing a whistle, sound arcs
function bear(t) {
  x.translate(0, 10);
  // body with buttons
  [-1, 1].forEach(d => oval(d * 74, 96, 20, 34, d * -.5, 5));
  oval(0, 100, 80, 70, 0, 5); oval(0, 116, 46, 40, 0, 3);
  [84, 108].forEach(by => dot(0, by, 5, BK));
  // bow tie
  x.beginPath(); x.moveTo(0, 52); x.lineTo(-24, 40); x.lineTo(-24, 64); x.closePath(); x.moveTo(0, 52); x.lineTo(24, 40); x.lineTo(24, 64); x.closePath(); fill(BK); dot(0, 52, 6, BK);
  // head + ears
  [-1, 1].forEach(d => { disc(d * 64, -72, 24, 5); dot(d * 64, -72, 11, BK); });
  disc(0, -20, 74, 5);
  oval(0, 4, 32, 24, 0, 4); dot(0, -6, 7, BK);
  const blow = .5 + .5 * per(t, 20);
  eye(-26, -30, 7, t, 3.3); eye(26, -30, 7, t, 3.55);
  cheek(-46, -8, 9 + blow * 3); cheek(46, -8, 9 + blow * 3);
  // cap
  x.beginPath(); x.moveTo(-46, -66); x.quadraticCurveTo(-42, -116, 0, -118); x.quadraticCurveTo(42, -116, 46, -66); x.closePath(); fill(); outline(5);
  x.beginPath(); x.moveTo(-54, -64); x.quadraticCurveTo(0, -50, 54, -64); line(9); x.beginPath(); x.moveTo(-54, -64); x.quadraticCurveTo(0, -50, 54, -64); line(3, BK);
  rrect(-12, -102, 24, 16, 4); fill(BK);
  // whistle at the mouth + paw
  x.save(); x.translate(26, 16); x.rotate(-.2); box(0, -8, 52, 16, 6, 4); disc(56, 0, 13, 4); x.restore();
  oval(66, 36, 20, 16, 0, 4);
  // sound arcs
  for (let i = 0; i < 3; i++) { const k = cyc(t + i * 3, 40); x.save(); x.globalAlpha *= Math.sin(Math.PI * k) * blow;
    x.beginPath(); x.arc(100, 14, 20 + k * 60, -.6, .6); line(5); x.restore(); }
}
// 10. water tower with a face letting slow drops fall into a bucket
function waterTower(t) {
  // legs
  [[-70, 150, -50, -10], [70, 150, 50, -10], [-26, 150, -18, -10], [26, 150, 18, -10]].forEach(([a, b, c, d]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); line(8); });
  x.beginPath(); x.moveTo(-62, 70); x.lineTo(62, 70); x.moveTo(-58, 40); x.lineTo(56, 100); line(5);
  // tank
  box(-90, -120, 180, 120, 20);
  [-40, 0, 40].forEach(bx => { x.beginPath(); x.moveTo(bx, -116); x.lineTo(bx, -4); line(3, BK); });
  rrect(-50, -86, 100, 60, 26); fill(); outline(4); face(0, -58, 1, t, 1.9);
  // cone roof
  x.beginPath(); x.moveTo(-100, -118); x.lineTo(0, -176); x.lineTo(100, -118); x.closePath(); fill(); outline(5);
  // spout
  x.beginPath(); x.moveTo(90, -30); x.lineTo(126, -30); x.lineTo(126, -14); line(10); x.beginPath(); x.moveTo(90, -30); x.lineTo(126, -30); x.lineTo(126, -14); line(3, BK);
  // drops into a bucket
  for (let i = 0; i < 3; i++) { const k = cyc(t + i * 80 / 3 * 0 + i * 8, 30); const yy = -6 + k * 120;
    x.save(); x.globalAlpha *= Math.min(1, (1 - k) * 6); x.beginPath(); x.moveTo(126, yy - 10); x.quadraticCurveTo(134, yy + 4, 126, yy + 6); x.quadraticCurveTo(118, yy + 4, 126, yy - 10); fill(); x.restore(); }
  x.beginPath(); x.moveTo(98, 118); x.lineTo(154, 118); x.lineTo(148, 160); x.lineTo(104, 160); x.closePath(); fill(); outline(4);
  x.beginPath(); x.arc(126, 118, 28, Math.PI, 0); line(3);
}

function bg(t) {
  // tiny twinkling stars at the sides
  for (let i = 0; i < 16; i++) { const tw = .5 + .5 * per(t + i * 11, 8 + (i % 4) * 4), side = i % 2 ? 1 : -1;
    const sx = 480 + side * (300 + hash(i + 41) * 160), sy = 24 + hash(i + 87) * 240;
    x.save(); x.globalAlpha *= .3 + .7 * tw; if (i % 4 === 0) sparkle(sx, sy, 5 + tw * 3); else dot(sx, sy, 2); x.restore(); }
  // two soft hill lines
  x.beginPath(); for (let k = 0; k <= 960; k += 12) x.lineTo(k, 470 - Math.sin(k * .006 + 1) * 16 - Math.sin(k * .015) * 6); line(2.5);
  // wooden track along the bottom, sleepers gliding slowly (4 px/s, spacing 40 -> periodic in P)
  const off = (t * 4) % 40;
  x.beginPath(); x.moveTo(0, 500); x.lineTo(960, 500); x.moveTo(0, 516); x.lineTo(960, 516); line(3.5);
  for (let k = -40; k < 1000; k += 40) { x.beginPath(); x.moveTo(k + off, 494); x.lineTo(k + off - 6, 522); line(5); }
}

// outro: the little engine asleep inside the station under a crescent moon
function sleepyEnd(t) {
  x.save(); x.translate(230, -170); x.beginPath(); x.arc(0, 0, 46, .6, TAU - .6 + .001); x.arc(22, -10, 38, TAU - .9, .9, true); x.closePath(); fill(); sleepyEye(-18, 0, 7, 3.5); x.restore();
  [[-220, -170], [-160, -110], [160, -70]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 19, 14 + i * 2); x.save(); x.globalAlpha *= k; sparkle(a, b, 6 + k * 6); x.restore(); });
  // shed roof
  x.beginPath(); x.moveTo(-190, -40); x.lineTo(0, -130); x.lineTo(190, -40); x.closePath(); fill(); outline(5);
  x.beginPath(); x.moveTo(-170, -40); x.lineTo(-170, 110); x.moveTo(170, -40); x.lineTo(170, 110); line(10); x.beginPath(); x.moveTo(-170, -40); x.lineTo(-170, 110); x.moveTo(170, -40); x.lineTo(170, 110); line(3, BK);
  x.save(); x.translate(10, 34); x.scale(.72, .72);
  const br = per(t, 20) * 2;
  box(30, -70, 104, 132, 10); rrect(50, -50, 64, 44, 8); fill(BK);
  box(-130, -22 - br, 166, 84 + br, 30);
  rrect(-108, -84, 34, 64, 6); fill(); outline(5); rrect(-118, -96, 54, 16, 6); fill(); outline(5);
  disc(-136, 20, 44, 5);
  sleepyEye(-150, 16, 8, 5); sleepyEye(-122, 16, 8, 5); x.beginPath(); x.arc(-136, 32, 6, .2, Math.PI - .2); line(4, BK);
  disc(-88, 66, 26, 5); disc(-20, 66, 26, 5); disc(84, 58, 34, 5);
  rails(92, 190);
  x.restore();
  zzz(t, -100, -10);
}

const TDY = +(process.env.THUMBDY || 0);   // thumbnail only: move the figure down below the title
const up = f => t => { x.translate(0, -24 + TDY); f(t); };
L.scene({
  seed: 3232,
  figs: [[up(engine), .72, 'sway'], [up(bunnyCar), .76, 'sway'], [up(giraffeCar), .72, 'sway'], [up(tunnel), .78, 'sway'], [up(signal), .72, 'sway'],
         [up(station), .78, 'sway'], [up(bridge), .78, 'sway'], [up(loop), .76, 'sway'], [up(bear), .74, 'sway'], [up(waterTower), .72, 'sway']],
  bg, end: up(sleepyEnd), scale: 1.3,
});
