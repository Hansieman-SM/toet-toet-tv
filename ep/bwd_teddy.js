// Daily B&W sensory #27: Teddy Bear Picnic – friendly white picnic figures with happy faces on black:
// a teddy bear sitting on a checked picnic blanket waving one paw, a wicker basket whose lid slowly lifts so a little apple peeks out,
// a round apple rocking on its stem with a fluttering leaf, a teacup on a saucer with soft steam curls rising,
// a sandwich triangle with a bite that slowly "grows back", a diamond kite with a bow tail swaying in the breeze,
// a balloon bobbing on its curly string, a striped ball bouncing with squash and stretch, a smiling sun with slowly turning rays,
// and a little honey pot with a dripping lid and a bee circling around it.
// Background: grass tufts with tiny daisies along the bottom, twinkling stars, drifting dandelion dots.
// Outro: the teddy bear asleep on the picnic blanket, tucked under a little blanket, under a crescent moon, z z z.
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
const face = (cx, cy, s, t, ph) => { eye(cx - 14 * s, cy - 4 * s, 6 * s, t, ph); eye(cx + 14 * s, cy - 4 * s, 6 * s, t, ph + .25);
  smile(cx, cy + 6 * s, 9 * s, 4 * s); cheek(cx - 26 * s, cy + 8 * s, 5 * s); cheek(cx + 26 * s, cy + 8 * s, 5 * s); };
const zzz = (t, px, py, n = 3) => { for (let i = 0; i < n; i++) { const k = cyc(t + i * 80 / n, 60); x.save(); x.globalAlpha *= Math.sin(Math.PI * k);
  x.font = C.FONT(24 + i * 7); x.fillStyle = WH; x.textAlign = 'center'; x.fillText('z', px + k * 24, py - k * 70); x.restore(); } };

// checked picnic blanket (trapezoid in perspective) with a black check pattern
function blanket(cx, cy, w, h) {
  const tl = [cx - w * .38, cy - h / 2], tr = [cx + w * .38, cy - h / 2], br = [cx + w / 2, cy + h / 2], bl = [cx - w / 2, cy + h / 2];
  const pt = (u, v) => [lerp(lerp(tl[0], tr[0], u), lerp(bl[0], br[0], u), v), lerp(tl[1], bl[1], v)];
  x.beginPath(); x.moveTo(...tl); x.lineTo(...tr); x.lineTo(...br); x.lineTo(...bl); x.closePath(); fill();
  const n = 6, m = 3;
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) if ((i + j) % 2 === 0) {
    const a = pt(i / n, j / m), b = pt((i + 1) / n, j / m), c = pt((i + 1) / n, (j + 1) / m), d = pt(i / n, (j + 1) / m);
    x.beginPath(); x.moveTo(...a); x.lineTo(...b); x.lineTo(...c); x.lineTo(...d); x.closePath(); fill(BK); }
  x.beginPath(); x.moveTo(...tl); x.lineTo(...tr); x.lineTo(...br); x.lineTo(...bl); x.closePath(); line(4);
}
const lerp = (a, b, k) => a + (b - a) * k;

// teddy bear head (used by fig 1 and the outro)
function teddyHead(t, sleepy = false) {
  disc(-40, -38, 20, 5); disc(40, -38, 20, 5); dot(-40, -38, 9, BK); dot(40, -38, 9, BK); dot(-40, -38, 5); dot(40, -38, 5);
  disc(0, 0, 52);
  oval(0, 18, 24, 18, 0, 4);
  ell(0, 10, 9, 7, BK);
  x.beginPath(); x.moveTo(0, 16); x.lineTo(0, 22); line(3, BK); smile(0, 20, 8, 3.5);
  if (sleepy) { sleepyEye(-18, -8, 7, 4); sleepyEye(18, -8, 7, 4); } else { eye(-18, -10, 7, t, .3); eye(18, -10, 7, t, .55); }
  cheek(-32, 12, 6); cheek(32, 12, 6);
}
// 1. teddy bear sitting on a checked blanket, waving one paw
function teddyWave(t) {
  blanket(0, 120, 340, 70);
  // legs
  oval(-44, 102, 30, 22, -.3, 5); oval(44, 102, 30, 22, .3, 5);
  disc(-58, 104, 12, 3.5); disc(58, 104, 12, 3.5);
  // body
  oval(0, 40, 62, 70);
  oval(0, 52, 34, 40, 0, 3.5);
  // left arm resting
  oval(-62, 46, 18, 34, .35, 5);
  // right arm waving
  x.save(); x.translate(52, 12); x.rotate(-2.1 + per(t, 40) * .35);
  oval(0, 30, 18, 34, 0, 5); x.restore();
  // bow tie
  x.save(); x.translate(0, -18);
  x.beginPath(); x.moveTo(0, 0); x.lineTo(-24, -12); x.lineTo(-24, 12); x.closePath(); fill(); outline(3.5);
  x.beginPath(); x.moveTo(0, 0); x.lineTo(24, -12); x.lineTo(24, 12); x.closePath(); fill(); outline(3.5);
  disc(0, 0, 6, 3); x.restore();
  x.save(); x.translate(0, -70); x.rotate(per(t, 20) * .06); teddyHead(t); x.restore();
}
// apple (used by figs 2 and 3)
function apple(t, r = 60, ph = 0) {
  // stem + leaf
  x.beginPath(); x.moveTo(0, -r * .8); x.quadraticCurveTo(4, -r * 1.1, 10, -r * 1.25); line(6); x.beginPath(); x.moveTo(0, -r * .8); x.quadraticCurveTo(4, -r * 1.1, 10, -r * 1.25); line(2, BK);
  x.save(); x.translate(8, -r * 1.08); x.rotate(-.5 + per(t + ph, 30) * .3);
  x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(r * .35, -r * .3, r * .7, 0); x.quadraticCurveTo(r * .35, r * .25, 0, 0); fill(); outline(3.5);
  x.beginPath(); x.moveTo(4, 0); x.lineTo(r * .6, 0); line(2.5, BK); x.restore();
  // body (two lobes)
  x.beginPath(); x.moveTo(0, -r * .75);
  x.bezierCurveTo(r * .6, -r * 1.15, r * 1.25, -r * .5, r * .95, r * .35);
  x.bezierCurveTo(r * .75, r * .95, r * .25, r * 1.05, 0, r * .85);
  x.bezierCurveTo(-r * .25, r * 1.05, -r * .75, r * .95, -r * .95, r * .35);
  x.bezierCurveTo(-r * 1.25, -r * .5, -r * .6, -r * 1.15, 0, -r * .75); x.closePath(); fill(); outline(5);
  x.beginPath(); x.arc(-r * .55, -r * .2, r * .22, Math.PI * 1.1, Math.PI * 1.6); line(3, BK);
  face(0, r * .1, r / 60, t, ph);
}
// 2. wicker basket, the lid slowly lifts and an apple peeks out
function basket(t) {
  const open = Math.max(0, per(t, 20));             // 0..1 lid opening
  // apple inside (rises when the lid is open)
  x.save(); x.beginPath(); x.rect(-150, -220, 300, 236); x.clip();
  x.save(); x.translate(0, 40 - open * 74); apple(t, 46, 2); x.restore(); x.restore();
  // handle
  x.beginPath(); x.moveTo(-104, 0); x.bezierCurveTo(-104, -150, 104, -150, 104, 0); line(18); x.beginPath(); x.moveTo(-104, 0); x.bezierCurveTo(-104, -150, 104, -150, 104, 0); line(4, BK);
  // basket body
  x.beginPath(); x.moveTo(-132, 10); x.lineTo(132, 10); x.lineTo(108, 128); x.lineTo(-108, 128); x.closePath(); fill(); outline(5);
  x.save(); x.beginPath(); x.moveTo(-132, 10); x.lineTo(132, 10); x.lineTo(108, 128); x.lineTo(-108, 128); x.closePath(); x.clip();
  for (let r = 0; r < 4; r++) for (let c = -6; c <= 6; c++) { const off = r % 2 ? 11 : 0;
    x.beginPath(); x.ellipse(c * 22 + off, 26 + r * 28, 9, 11, 0, 0, TAU); line(3, BK); }
  x.restore();
  x.beginPath(); x.roundRect(-140, 2, 280, 20, 10); fill(); x.beginPath(); x.roundRect(-140, 2, 280, 20, 10); outline(4);
  // face on the basket front
  x.beginPath(); x.roundRect(-46, 52, 92, 56, 20); fill(); x.beginPath(); x.roundRect(-46, 52, 92, 56, 20); outline(3);
  face(0, 78, .9, t, 1.1);
  // lid: two flaps hinged at the sides, lifting up
  [-1, 1].forEach(sd => { x.save(); x.translate(sd * 136, 4); x.rotate(-sd * open * .55);
    x.beginPath(); x.moveTo(0, 0); x.lineTo(-sd * 132, 0); x.lineTo(-sd * 132, -14); x.quadraticCurveTo(-sd * 66, -30, 0, -14); x.closePath(); fill(); outline(4);
    for (let k = 1; k < 6; k++) { x.beginPath(); x.moveTo(-sd * k * 22, -2); x.lineTo(-sd * k * 22, -16); line(2.5, BK); }
    x.restore(); });
}
// 3. a round apple rocking on its stem
function appleRock(t) {
  x.beginPath(); x.ellipse(0, 112, 80 - per(t, 24) * 6, 10, 0, 0, TAU); x.save(); x.globalAlpha *= .5; line(3); x.restore();
  x.save(); x.translate(0, 100); x.rotate(per(t, 24) * .14); x.translate(0, -100);
  x.translate(0, 10); apple(t, 92, .7); x.restore();
}
// 4. teacup on a saucer with steam curls
function teacup(t) {
  // steam
  for (let i = 0; i < 3; i++) { const k = cyc(t + i * 8, 30); x.save(); x.globalAlpha *= Math.sin(Math.PI * k) * .95;
    x.translate(-30 + i * 30, -40 - k * 90);
    x.beginPath(); for (let s = 0; s <= 40; s += 2) { const px = Math.sin(s * .16 + i) * 10, py = -s; s ? x.lineTo(px, py) : x.moveTo(px, py); } line(6);
    x.restore(); }
  // saucer
  oval(0, 110, 150, 26, 0, 5); oval(0, 104, 90, 14, 0, 3);
  // handle
  x.beginPath(); x.ellipse(104, 34, 34, 30, 0, -1.4, 1.4); line(20); x.beginPath(); x.ellipse(104, 34, 34, 30, 0, -1.4, 1.4); line(5, BK);
  x.beginPath(); x.ellipse(104, 34, 18, 14, 0, -1.4, 1.4); line(4, BK);
  // cup
  x.beginPath(); x.moveTo(-108, -26); x.lineTo(108, -26); x.bezierCurveTo(108, 70, 60, 104, 0, 104); x.bezierCurveTo(-60, 104, -108, 70, -108, -26); x.closePath(); fill(); outline(5);
  oval(0, -26, 108, 18, 0, 5); ell(0, -24, 92, 11, BK); ell(0, -22, 84, 7, WH); ell(0, -21, 80, 5, BK);
  // dots pattern
  [[-70, 10], [70, 10], [-52, 70], [52, 70]].forEach(([a, b]) => dot(a, b, 6, BK));
  face(0, 36, 1.1, t, 2.3);
}
// 5. sandwich triangle with a bite that grows back
function sandwich(t) {
  const bite = Math.max(0, per(t, 20)) * 34;
  x.save(); x.translate(0, 12); x.rotate(per(t, 30) * .04);
  const tri = () => { x.beginPath(); x.moveTo(-150, 100); x.lineTo(150, 100); x.lineTo(0, -120); x.closePath(); };
  // layered: bread / filling / bread seen as stripes
  x.save(); tri(); x.clip();
  fill();
  x.fillStyle = WH; x.fillRect(-160, -130, 320, 240);
  // bite (round cut-outs at the top corner)
  if (bite > 1) { [[-16, -116], [14, -112], [0, -96]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, bite, 0, TAU); fill(BK); }); }
  x.restore();
  tri(); outline(6);
  // crust line + lettuce wave + crumbs
  x.save(); tri(); x.clip();
  x.beginPath(); x.moveTo(-160, 84); x.lineTo(160, 84); line(4, BK);
  x.beginPath(); for (let px = -140; px <= 140; px += 4) { const py = 64 + Math.sin(px * .12) * 6; px === -140 ? x.moveTo(px, py) : x.lineTo(px, py); } line(4, BK);
  if (bite > 1) [[-16, -116], [14, -112], [0, -96]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, bite, 0, TAU); line(4, BK); });
  x.restore();
  face(0, 12, 1.15, t, 3.1);
  // crumbs falling while biting
  if (bite > 8) for (let i = 0; i < 3; i++) { const k = cyc(t + i * 2, 120); x.save(); x.globalAlpha *= Math.sin(Math.PI * k);
    dot(-30 + i * 30, -80 + k * 150, 4); x.restore(); }
  x.restore();
}
// 6. diamond kite with a bow tail swaying
function kite(t) {
  x.save(); x.translate(-20, -40); x.rotate(-.2 + per(t, 20) * .12);
  // tail with bows
  x.beginPath(); x.moveTo(0, 110);
  for (let s = 0; s <= 150; s += 5) { const px = Math.sin(s * .04 + TAU * 20 * t / P) * 22, py = 110 + s; x.lineTo(px, py); } line(3.5);
  [40, 85, 130].forEach((s, i) => { const px = Math.sin(s * .04 + TAU * 20 * t / P) * 22, py = 110 + s;
    x.save(); x.translate(px, py); x.rotate(per(t + i, 30) * .3);
    x.beginPath(); x.moveTo(0, 0); x.lineTo(-18, -10); x.lineTo(-18, 10); x.closePath(); fill(); outline(3);
    x.beginPath(); x.moveTo(0, 0); x.lineTo(18, -10); x.lineTo(18, 10); x.closePath(); fill(); outline(3); x.restore(); });
  // kite body
  x.beginPath(); x.moveTo(0, -120); x.lineTo(84, -10); x.lineTo(0, 110); x.lineTo(-84, -10); x.closePath(); fill(); outline(5);
  x.save(); x.beginPath(); x.moveTo(0, -120); x.lineTo(84, -10); x.lineTo(0, 110); x.lineTo(-84, -10); x.closePath(); x.clip();
  x.beginPath(); x.moveTo(0, -120); x.lineTo(84, -10); x.lineTo(0, -10); x.closePath(); fill(BK);
  x.beginPath(); x.moveTo(0, 110); x.lineTo(-84, -10); x.lineTo(0, -10); x.closePath(); fill(BK);
  x.restore();
  x.beginPath(); x.moveTo(0, -120); x.lineTo(84, -10); x.lineTo(0, 110); x.lineTo(-84, -10); x.closePath(); line(4);
  disc(0, -6, 34, 4); face(0, -4, .85, t, 3.7);
  x.restore();
  // string down to the right
  x.beginPath(); x.moveTo(-20, 30); x.quadraticCurveTo(80, 120, 150, 170); line(2.5);
}
// 7. balloon bobbing on a curly string
function balloon(t) {
  x.save(); x.translate(0, per(t, 30) * 12); x.rotate(per(t, 20) * .06);
  x.beginPath(); x.moveTo(0, 90);
  for (let s = 0; s <= 100; s += 3) x.lineTo(Math.sin(s * .12 + TAU * 15 * t / P) * 12, 90 + s); line(3);
  x.beginPath(); x.moveTo(0, -120); x.bezierCurveTo(90, -120, 100, 10, 0, 80); x.bezierCurveTo(-100, 10, -90, -120, 0, -120); x.closePath(); fill(); outline(5);
  x.beginPath(); x.moveTo(-10, 92); x.lineTo(10, 92); x.lineTo(0, 78); x.closePath(); fill(); outline(3);
  x.beginPath(); x.ellipse(-38, -66, 10, 22, .5, 0, TAU); line(3, BK);
  face(0, -12, 1.2, t, 4.1);
  x.restore();
}
// 8. striped ball bouncing with squash and stretch
function ball(t) {
  const k = cyc(t, 40), h = Math.abs(Math.sin(Math.PI * k));       // 0 on the ground, 1 at the top
  const y = 90 - h * 150, sq = h < .12 ? 1 - (.12 - h) * 1.1 : 1 + (h - .12) * .05;
  const sh = .4 + .6 * (1 - h);
  x.save(); x.globalAlpha *= .5; x.beginPath(); x.ellipse(0, 150, 70 * sh, 10 * sh, 0, 0, TAU); line(3); x.restore();
  x.save(); x.translate(0, y + 60 * (1 - sq)); x.scale(1 / sq, sq);
  dot(0, 0, 64);
  x.save(); x.beginPath(); x.arc(0, 0, 60, 0, TAU); x.clip(); x.rotate(per(t, 10) * .5);
  [-1, 1].forEach(sd => { x.beginPath(); x.ellipse(sd * 74, 0, 40, 70, 0, 0, TAU); line(9, BK); });
  x.beginPath(); x.moveTo(-70, 0); x.lineTo(-38, 0); x.moveTo(38, 0); x.lineTo(70, 0); line(7, BK);
  x.restore();
  x.beginPath(); x.arc(0, 0, 60, 0, TAU); line(3, BK);
  eye(-12, -8, 6, t, 4.4); eye(12, -8, 6, t, 4.6); smile(0, 6, 9, 3.5); cheek(-22, 8, 5); cheek(22, 8, 5);
  x.restore();
}
// 9. smiling sun with slowly turning rays
function sun(t) {
  x.save(); x.rotate(TAU * 2 * t / P);
  for (let i = 0; i < 12; i++) { x.save(); x.rotate(i * TAU / 12); const l = 36 + (i % 2 ? 0 : 14) + per(t + i * 3, 30) * 6;
    x.beginPath(); x.moveTo(-10, -84); x.lineTo(0, -84 - l); x.lineTo(10, -84); x.closePath(); fill(); x.restore(); }
  x.restore();
  disc(0, 0, 76, 5);
  x.beginPath(); x.arc(0, 0, 62, 0, TAU); line(3, BK);
  eye(-24, -12, 8, t, 5.1); eye(24, -12, 8, t, 5.3); smile(0, 8, 22, 5); cheek(-40, 16, 8); cheek(40, 16, 8);
}
// 10. little honey pot with a dripping lid and a bee circling
function honey(t) {
  // pot
  x.beginPath(); x.moveTo(-70, -40); x.bezierCurveTo(-130, -10, -120, 110, -60, 120); x.lineTo(60, 120); x.bezierCurveTo(120, 110, 130, -10, 70, -40); x.closePath(); fill(); outline(5);
  x.beginPath(); x.moveTo(-100, 30); x.lineTo(100, 30); line(3.5, BK);
  x.beginPath(); x.roundRect(-80, -62, 160, 26, 10); fill(); x.beginPath(); x.roundRect(-80, -62, 160, 26, 10); outline(4);
  // drips on the rim
  const dr = per(t, 20);
  [[-50, 10], [0, 18 + dr * 8], [44, 12]].forEach(([a, l]) => { x.beginPath(); x.moveTo(a - 9, -36); x.lineTo(a - 9, -36 + l); x.arc(a, -36 + l, 9, Math.PI, 0, true); x.lineTo(a + 9, -36); fill(BK); });
  // honey dipper on top
  x.save(); x.translate(20, -64); x.rotate(.35 + per(t, 24) * .08);
  x.beginPath(); x.roundRect(-4, -110, 8, 100, 4); fill(); x.beginPath(); x.roundRect(-4, -110, 8, 100, 4); outline(3);
  for (let k = 0; k < 3; k++) oval(0, -120 - k * 14, 18 - k * 2, 7, 0, 3);
  x.restore();
  face(0, 72, 1.15, t, 5.6);
  // bee circling (orbit, wings flap)
  const a = TAU * 15 * t / P, bx = Math.cos(a) * 150, by = -20 + Math.sin(a) * 50, front = Math.sin(a) > 0;
  const bee = () => { x.save(); x.translate(bx, by); x.scale(Math.cos(a + Math.PI / 2) < 0 ? -1 : 1, 1);
    const fl = Math.abs(Math.sin(TAU * 180 * t / P));
    x.save(); x.globalAlpha *= .9; oval(-4, -22, 12, 20 * (.6 + .4 * fl), -.4, 3); oval(8, -22, 12, 20 * (.6 + .4 * fl), .4, 3); x.restore();
    oval(0, 0, 30, 20, 0, 4);
    x.save(); x.beginPath(); x.ellipse(0, 0, 28, 18, 0, 0, TAU); x.clip(); [-12, 4].forEach(c => { x.fillStyle = BK; x.fillRect(c, -20, 8, 40); }); x.restore();
    disc(28, -2, 14, 3.5); eye(32, -5, 3.5, t, 6); x.beginPath(); x.arc(31, 2, 5, .3, Math.PI - .3); line(2, BK);
    x.restore(); };
  // only draw when in front – when behind the pot, draw before? keep it simple: always in front but smaller behind
  bee();
}

function bg(t) {
  for (let i = 0; i < 16; i++) { const tw = .5 + .5 * per(t + i * 13, 10 + (i % 4) * 4), side = i % 2 ? 1 : -1;
    const sx = 480 + side * (300 + hash(i + 91) * 160), sy = 24 + hash(i + 57) * 240;
    x.save(); x.globalAlpha *= tw; if (i % 5 === 0) { x.beginPath(); x.moveTo(sx, sy - 7); x.lineTo(sx + 2, sy - 2); x.lineTo(sx + 7, sy); x.lineTo(sx + 2, sy + 2); x.lineTo(sx, sy + 7); x.lineTo(sx - 2, sy + 2); x.lineTo(sx - 7, sy); x.lineTo(sx - 2, sy - 2); x.closePath(); fill(); } else dot(sx, sy, 2.2); x.restore(); }
  // drifting dandelion dots rising slowly at the sides
  for (let i = 0; i < 8; i++) { const k = cyc(t + i * 7.5, 4), side = i % 2 ? 1 : -1;
    const sx = 480 + side * (330 + hash(i + 5) * 110) + Math.sin(k * TAU * 2 + i) * 14, sy = 470 - k * 430;
    x.save(); x.globalAlpha *= Math.sin(Math.PI * k) * .8; dot(sx, sy, 3);
    for (let r = 0; r < 6; r++) { const an = r * TAU / 6; x.beginPath(); x.moveTo(sx, sy); x.lineTo(sx + Math.cos(an) * 8, sy + Math.sin(an) * 8); line(1.5); }
    x.restore(); }
  // grass line + tufts + daisies along the bottom
  x.beginPath(); x.moveTo(0, 505); for (let px = 0; px <= 960; px += 8) x.lineTo(px, 505 + Math.sin(px * .03) * 3); line(3);
  for (let i = 0; i < 26; i++) { const gx = 18 + i * 37 + hash(i + 3) * 10, sw = per(t + i * 5, 6) * 3;
    x.beginPath(); x.moveTo(gx - 8, 505); x.quadraticCurveTo(gx - 9 + sw, 492, gx - 12 + sw, 482); x.moveTo(gx, 505); x.quadraticCurveTo(gx + sw, 488, gx + 2 + sw, 474);
    x.moveTo(gx + 8, 505); x.quadraticCurveTo(gx + 9 + sw, 494, gx + 13 + sw, 486); line(2.5); }
  [[60, 0], [140, 7], [820, 3], [905, 11]].forEach(([fx, ph]) => { x.save(); x.translate(fx, 470); x.rotate(per(t + ph, 6) * .06);
    x.beginPath(); x.moveTo(0, 35); x.lineTo(0, 0); line(3);
    for (let p = 0; p < 8; p++) { x.save(); x.rotate(p * TAU / 8); ell(0, -12, 5, 10); x.restore(); }
    dot(0, 0, 6, BK); dot(0, 0, 3); x.restore(); });
}

// outro: teddy asleep on the picnic blanket under a crescent moon
function sleepyEnd(t) {
  const br = per(t, 8);
  x.save(); x.translate(210, -170); x.beginPath(); x.arc(0, 0, 46, .6, TAU - .6 + .001); x.arc(22, -10, 38, TAU - .9, .9, true); x.closePath(); fill(); sleepyEye(-18, 0, 7, 3.5); x.restore();
  blanket(0, 110, 440, 90);
  // teddy lying on its side
  x.save(); x.translate(0, 50);
  oval(40, 30, 110, 46 + br * 2, 0, 5);
  // little cover blanket over the body (stripes)
  x.save(); x.beginPath(); x.ellipse(60, 34, 94, 44 + br * 2, 0, 0, TAU); x.clip();
  x.fillStyle = WH; x.fillRect(-60, -20, 260, 120);
  for (let k = 0; k < 6; k++) { x.fillStyle = BK; x.fillRect(-20 + k * 34, -20, 14, 120); }
  x.restore();
  x.beginPath(); x.ellipse(60, 34, 94, 44 + br * 2, 0, 0, TAU); line(5, BK);
  x.beginPath(); x.moveTo(-30, -8); x.quadraticCurveTo(60, -20, 150, 10); line(6, BK);
  x.save(); x.translate(-100, 4); x.rotate(-.25); teddyHead(t, true); x.restore();
  // paw on the cover
  oval(-30, 20, 18, 14, 0, 4);
  x.restore();
  zzz(t, -150, -60);
}

const TDY = +(process.env.THUMBDY || 0);   // thumbnail only: move the figure down below the title
const up = f => t => { x.translate(0, -24 + TDY); f(t); };
L.scene({
  seed: 272,
  figs: [[up(teddyWave), .8, 'sway'], [up(basket), .8, 'sway'], [up(appleRock), .8, 'sway'], [up(teacup), .8, 'sway'], [up(sandwich), .8, 'sway'],
         [up(kite), .8, 'fly'], [up(balloon), .82, 'float'], [up(ball), .8, 'sway'], [up(sun), .85, 'sway'], [up(honey), .78, 'sway']],
  bg, end: up(sleepyEnd), scale: 1.3,
});
