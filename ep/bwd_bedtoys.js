// Daily B&W sensory #40: Under the Bed Toys – friendly white toys with gentle faces on black, found under the bed:
// a striped sock puppet that opens and closes its mouth, three stacking blocks (dot / star / heart) whose top block wobbles,
// a spinning top with turning stripes and a gentle lean, a puzzle piece that waits while its friend slides in and clicks,
// a jack-in-the-box whose crank turns until a round smiling friend in a pointed cap slowly rises on its spring,
// a wooden pull-along dog on wheels (ears flopping, tail wagging), a ring-stacking tower whose rings bob in turn,
// a yo-yo rolling down and up its string, a toy race car with a turning wind-up key, and a friendly wind-up robot waving.
// Background: the scalloped edge of the bed blanket at the top, floor boards, soft dust sparkles twinkling.
// Outro: the sock puppet and the pull-along dog asleep on the floor under a crescent moon, z z z.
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
const box = (bx, by, w, h, r = 10, lw = 5) => { x.beginPath(); x.roundRect(bx, by, w, h, r); fill(); outline(lw); };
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
function starPath(cx, cy, r) { x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.closePath(); }
function heartPath(cx, cy, s) { x.beginPath(); x.moveTo(cx, cy + s * .9); x.bezierCurveTo(cx - s * 1.3, cy, cx - s * .8, cy - s, cx, cy - s * .4); x.bezierCurveTo(cx + s * .8, cy - s, cx + s * 1.3, cy, cx, cy + s * .9); x.closePath(); }
const floor = (x0, x1, y) => { x.beginPath(); x.moveTo(x0, y); x.lineTo(x1, y); line(4); };

// sock puppet body (used in the slot and in the outro)
function sock(t, open, asleep = false) {
  // leg of the sock with stripes
  x.beginPath(); x.moveTo(-60, 150); x.lineTo(-60, -20); x.quadraticCurveTo(-60, -100, 10, -100); x.lineTo(70, -100); x.quadraticCurveTo(110, -100, 110, -60); x.lineTo(110, -40);
  x.lineTo(40, -40 + open * 0); x.quadraticCurveTo(50, 10, 60, 150); x.closePath(); fill(); outline(6);
  for (let i = 0; i < 4; i++) { const y = 40 + i * 28; x.save(); x.beginPath(); x.moveTo(-60, y); x.lineTo(56, y); x.lineTo(58, y + 14); x.lineTo(-60, y + 14); x.closePath(); fill(BK); x.restore(); }
  // ribbed cuff
  x.beginPath(); x.roundRect(-66, 140, 132, 22, 6); fill(); outline(5); for (let i = -2; i <= 2; i++) { x.beginPath(); x.moveTo(i * 22, 144); x.lineTo(i * 22, 158); line(3, BK); }
  // mouth (lower jaw opens)
  x.save(); x.translate(40, -40); x.rotate(open * .35);
  x.beginPath(); x.moveTo(0, 0); x.lineTo(70, 0); x.quadraticCurveTo(76, 18, 56, 22); x.lineTo(0, 20); x.closePath(); fill(); outline(5);
  x.restore();
  if (open > .05) { x.save(); x.beginPath(); x.moveTo(42, -38); x.lineTo(108, -38); x.lineTo(108 - open * 4, -38 + open * 30); x.lineTo(42, -36 + open * 10); x.closePath(); fill(BK); x.restore(); }
  // button eyes + tuft of hair
  if (asleep) { sleepyEye(20, -72, 9, 4.5); sleepyEye(58, -72, 9, 4.5); }
  else { disc(20, -72, 13, 4); disc(58, -72, 13, 4); eye(20, -72, 7, t, .4); eye(58, -72, 7, t, .65); }
  for (let i = -1; i <= 1; i++) { x.beginPath(); x.moveTo(10 + i * 10, -100); x.quadraticCurveTo(4 + i * 14, -128, 14 + i * 18, -132); line(4); x.beginPath(); x.moveTo(10 + i * 10, -100); x.quadraticCurveTo(4 + i * 14, -128, 14 + i * 18, -132); line(1.5, BK); }
  cheek(84, -58, 6);
}
// 1. striped sock puppet that opens and closes its mouth (says hello)
function sockPuppet(t) {
  const k = cyc(t, 40), open = k > .55 ? Math.max(0, Math.sin((k - .55) / .45 * Math.PI * 3)) : 0;
  x.save(); x.translate(-20, -10); x.rotate(per(t, 12) * .04); sock(t, open); x.restore();
}

// 2. three stacking blocks (dot / star / heart), the top one wobbles
function blocks(t) {
  floor(-200, 200, 160);
  const w = per(t, 30) * .08;
  const blk = (bx, by, s, sym, ph, rot = 0) => { x.save(); x.translate(bx, by); x.rotate(rot); box(-s / 2, -s / 2, s, s, 10, 6);
    x.beginPath(); x.roundRect(-s / 2 + 10, -s / 2 + 10, s - 20, s - 20, 6); line(3, BK);
    if (sym === 'dot') { for (let r = -1; r <= 1; r += 2) for (let c = -1; c <= 1; c += 2) dot(c * 20, r * 20 - 6, 9, BK); smile(0, 14, 14, 4); }
    if (sym === 'star') { starPath(0, -6, 30); fill(BK); }
    if (sym === 'heart') { heartPath(0, 0, 28); fill(BK); }
    x.restore(); };
  blk(-60, 100, 110, 'dot', 0); blk(60, 104, 104, 'star', .5);
  // top block with face
  x.save(); x.translate(0, 46); x.rotate(w); x.translate(0, -56);
  box(-54, -54, 108, 108, 12, 6); x.beginPath(); x.roundRect(-44, -44, 88, 88, 8); line(3, BK);
  face(0, -6, 1.6, t, 1.1); heartPath(0, 32, 8); fill(BK);
  x.restore();
}

// 3. spinning top with turning stripes and a gentle lean
function spinTop(t) {
  floor(-200, 200, 150);
  const lean = per(t, 10) * .1, sh = cyc(t, 240);
  x.save(); x.globalAlpha *= .5; x.beginPath(); x.ellipse(per(t, 10) * 20, 152, 60, 8, 0, 0, TAU); fill(); x.restore();
  x.save(); x.translate(0, 148); x.rotate(lean); x.translate(0, -148);
  // handle
  x.beginPath(); x.roundRect(-10, -150, 20, 50, 8); fill(); outline(5); disc(0, -152, 14, 4);
  // body: wide lens shape
  x.save(); x.beginPath(); x.moveTo(0, 148); x.bezierCurveTo(-60, 100, -170, 40, -150, -40); x.quadraticCurveTo(0, -120, 150, -40); x.bezierCurveTo(170, 40, 60, 100, 0, 148); x.closePath(); fill(); outline(6);
  x.clip();
  // moving vertical stripes (illusion of spinning)
  for (let i = -6; i <= 6; i++) { const u = ((i / 6 + sh * 2) % 2 + 3) % 2 - 1, px = Math.sin(u * Math.PI / 2) * 160; if (Math.cos(u * Math.PI / 2) < .1) continue;
    x.beginPath(); x.moveTo(px * .3, 148); x.quadraticCurveTo(px * 1.1, 20, px, -100); line(10 * Math.cos(u * Math.PI / 2) + 2, BK); }
  x.restore();
  // face band
  x.beginPath(); x.ellipse(0, -10, 74, 44, 0, 0, TAU); fill(); outline(4);
  face(0, -12, 1.5, t, 1.7);
  x.restore();
  // little motion swirls
  for (let i = 0; i < 2; i++) { const d = i ? 1 : -1; x.save(); x.globalAlpha *= .5 + .5 * per(t + i * 3, 30); x.beginPath(); x.arc(d * 190, 20, 20, d > 0 ? -1.2 : 1.9, d > 0 ? 1.2 : 4.3); line(4); x.restore(); }
}

// 4. puzzle piece waits; its friend slides in and clicks into place, then slides out again
function piece(px, py, s, t, ph, tabRight) {
  x.save(); x.translate(px, py); x.scale(s, s);
  x.beginPath(); x.moveTo(-70, -70); x.lineTo(-18, -70); x.arc(0, -78, 20, Math.PI * .8, Math.PI * .2, false); x.lineTo(70, -70); x.lineTo(70, -18);
  if (tabRight) x.arc(86, 0, 20, -Math.PI * .7, Math.PI * .7, false); else x.arc(70, 0, 20, -Math.PI / 2, Math.PI / 2, true);
  x.lineTo(70, 70); x.lineTo(-70, 70); x.lineTo(-70, 18);
  if (tabRight) x.arc(-70, 0, 20, Math.PI / 2, -Math.PI / 2, true); else x.arc(-86, 0, 20, Math.PI * .3, -Math.PI * .3 + TAU, false);
  x.closePath(); fill(); outline(6);
  face(0, 6, 1.5, t, ph);
  x.restore();
}
function puzzle(t) {
  const k = cyc(t, 20), sl = k < .4 ? 1 : k < .6 ? 1 - Math.sin((k - .4) / .2 * Math.PI / 2) : k < .9 ? 0 : Math.sin((k - .9) / .1 * Math.PI / 2);
  piece(-58, 0, 1, t, .9, true);
  // the left piece has its tab on the right; the right piece has a hole (tabRight=false) on its left side? draw mirrored friend
  x.save(); x.translate(100 + sl * 90, -sl * 30); x.rotate(sl * .3);
  x.scale(-1, 1); piece(0, 0, 1, t, 1.3, false); x.restore();
  if (k > .6 && k < .7) { const a = Math.sin((k - .6) / .1 * Math.PI); x.save(); x.globalAlpha *= a; for (let i = 0; i < 3; i++) sparkle(20 + i * 18, -120 - (i % 2) * 16, 10); x.restore(); }
}

// 5. jack-in-the-box: crank turns, lid opens, a round smiling friend in a pointed cap rises slowly on its spring
function jackBox(t) {
  floor(-200, 200, 160);
  const k = cyc(t, 20), up = k < .3 ? 0 : k < .5 ? Math.sin((k - .3) / .2 * Math.PI / 2) : k < .85 ? 1 : Math.cos((k - .85) / .15 * Math.PI / 2);
  const crank = cyc(t, 240) * TAU * 3;
  // spring + friend (behind the box front)
  const top = 110 - up * 230;
  x.save(); x.beginPath(); x.rect(-200, -400, 400, 400); x.clip();
  for (let i = 0; i < 6; i++) { const y0 = top + 40 + i * Math.max(8, (4 - top - 40) / 5); x.beginPath(); x.ellipse(0, y0, 22, 6, 0, 0, TAU); line(6); x.beginPath(); x.ellipse(0, y0, 22, 6, 0, 0, TAU); line(2, BK); }
  x.save(); x.translate(0, top + 6); x.rotate(per(t, 24) * .08 * up);
  disc(0, 0, 46, 6); face(0, 2, 1.3, t, 2.1);
  shape([[-34, -32], [0, -100], [34, -32]], 5); for (let i = 0; i < 3; i++) dot(-10 + i * 10, -50 - (i % 2) * 18, 5, BK); disc(0, -104, 9, 4);
  x.restore(); x.restore();
  // box with dots + stars
  box(-90, 0, 180, 158, 10, 6);
  starPath(-40, 60, 22); fill(BK); heartPath(40, 62, 22); fill(BK); dot(-40, 120, 8, BK); dot(0, 120, 8, BK); dot(40, 120, 8, BK);
  // lid hinged on the left
  x.save(); x.translate(-90, 0); x.rotate(-up * 1.9); box(0, -14, 186, 16, 6, 5); x.restore();
  // crank on the right side
  x.save(); x.translate(92, 70); x.beginPath(); x.moveTo(0, 0); x.lineTo(14, 0); line(8); x.translate(14, 0); x.rotate(crank);
  x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -32); line(7); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -32); line(2, BK); disc(0, -34, 9, 3.5); x.restore();
}

// pull-along dog body (also used in the outro)
function dog(t, asleep = false, roll = 0) {
  // wheels
  if (!asleep) [-56, 56].forEach(a => { x.save(); x.translate(a, 70); disc(0, 0, 26, 5); x.rotate(roll); for (let s = 0; s < 4; s++) { x.rotate(TAU / 4); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 18); line(4, BK); } dot(0, 0, 6, BK); x.restore(); });
  // tail wag
  const wag = asleep ? 0 : per(t, 60) * .4;
  x.save(); x.translate(-88, -4); x.rotate(-.8 + wag); x.beginPath(); x.roundRect(-8, -50, 16, 52, 8); fill(); outline(4); x.restore();
  // block body with spots
  box(-96, -30, 172, 92, 22, 6);
  dot(-50, 4, 14, BK); dot(10, 30, 10, BK); dot(40, -4, 8, BK);
  // head
  x.save(); x.translate(80, -50); x.rotate(asleep ? .25 : per(t, 24) * .05);
  x.beginPath(); x.roundRect(-46, -46, 92, 84, 30); fill(); outline(6);
  x.beginPath(); x.ellipse(52, 12, 26, 20, 0, 0, TAU); fill(); outline(5); dot(72, 6, 8, BK);
  const flop = asleep ? 0 : per(t, 48) * .25;
  x.save(); x.translate(-22, -36); x.rotate(.3 + flop); x.beginPath(); x.ellipse(-6, 34, 18, 40, .2, 0, TAU); fill(BK); x.beginPath(); x.ellipse(-6, 34, 18, 40, .2, 0, TAU); outline(3, WH); x.restore();
  if (asleep) sleepyEye(16, -6, 9, 4.5); else eye(16, -8, 8, t, 2.6);
  x.beginPath(); x.arc(50, 24, 10, .3, Math.PI - .6); line(3.5, BK); cheek(26, 16, 6);
  x.restore();
}
// 6. wooden pull-along dog rolling along on its string
function pullDog(t) {
  floor(-220, 220, 130);
  const k = cyc(t, 20), sx = Math.sin(k * TAU) * 40, roll = sx / 26;
  x.save(); x.translate(sx - 20, 34);
  // string
  x.beginPath(); x.moveTo(150, -40); x.quadraticCurveTo(200, 0, 230, -80 + per(t, 20) * 10); line(4);
  dog(t, false, roll);
  x.restore();
}

// 7. ring-stacking tower: five rings bob in turn, a smiling ball on top
function rings(t) {
  floor(-200, 200, 160);
  box(-110, 136, 220, 24, 10, 5);
  x.beginPath(); x.roundRect(-10, -100, 20, 240, 8); fill(); outline(4);
  const W = [96, 82, 68, 54, 42];
  W.forEach((w, i) => { const y = 112 - i * 46 - Math.max(0, Math.sin(TAU * (cyc(t, 30) - i * .07))) * 10 * (i % 2 ? 1 : .6);
    x.beginPath(); x.ellipse(0, y, w, 24, 0, 0, TAU); fill(i % 2 ? BK : WH); x.beginPath(); x.ellipse(0, y, w, 24, 0, 0, TAU); outline(5, i % 2 ? WH : BK);
    if (i % 2 === 0) { for (let d = 0; d < 4; d++) dot(-w * .6 + d * w * .4, y, 4, BK); } });
  x.save(); x.translate(0, -140 + per(t, 30) * 4); disc(0, 0, 44, 6); face(0, 0, 1.3, t, 3.1); x.restore();
}

// 8. yo-yo rolling down and up its string, hanging from the blanket fringe
function yoyo(t) {
  const k = cyc(t, 40), d = (1 - Math.cos(k * TAU)) / 2, y = -40 + d * 150, spin = cyc(t, 400) * TAU * 6 * (k < .5 ? 1 : -1);
  x.beginPath(); x.moveTo(0, -200); x.lineTo(0, y); line(4);
  x.save(); x.translate(0, y);
  disc(0, 0, 66, 6);
  x.save(); x.rotate(spin); for (let s = 0; s < 6; s++) { x.rotate(TAU / 6); x.beginPath(); x.moveTo(0, 48); x.lineTo(0, 60); line(5, BK); } x.restore();
  x.beginPath(); x.arc(0, 0, 44, 0, TAU); line(4, BK);
  face(0, 2, 1.3, t, 3.6);
  x.restore();
}

// 9. toy race car with a turning wind-up key, wheels spinning
function raceCar(t) {
  floor(-220, 220, 122);
  const key = cyc(t, 240) * TAU * 8, roll = cyc(t, 240) * TAU * 30, bump = Math.abs(Math.sin(t * 3)) * 3;
  x.save(); x.translate(0, -bump);
  // wind-up key on the back
  x.save(); x.translate(-150, -10); x.beginPath(); x.moveTo(0, 0); x.lineTo(-24, 0); line(8); x.translate(-30, 0); x.scale(Math.cos(key), 1);
  x.beginPath(); x.ellipse(0, -24, 14, 22, 0, 0, TAU); fill(); outline(4); x.beginPath(); x.ellipse(0, 24, 14, 22, 0, 0, TAU); fill(); outline(4); x.restore();
  // body
  x.beginPath(); x.moveTo(-150, 60); x.lineTo(-150, 0); x.quadraticCurveTo(-140, -20, -100, -24); x.lineTo(-60, -24); x.quadraticCurveTo(-30, -90, 30, -84); x.quadraticCurveTo(70, -80, 90, -30);
  x.quadraticCurveTo(160, -20, 170, 20); x.lineTo(170, 60); x.closePath(); fill(); outline(6);
  // window with face
  x.beginPath(); x.moveTo(-40, -30); x.quadraticCurveTo(-20, -74, 26, -72); x.quadraticCurveTo(60, -68, 70, -30); x.closePath(); fill(); outline(4);
  eye(4, -52, 7, t, 4.1); eye(38, -52, 7, t, 4.3); smile(21, -44, 9, 4); cheek(-12, -40, 5);
  // race number + stripe
  x.beginPath(); x.moveTo(-150, 20); x.lineTo(170, 20); line(10, BK); disc(-80, 24, 22, 4); x.font = C.FONT(30); x.fillStyle = BK; x.textAlign = 'center'; x.fillText('1', -80, 35);
  dot(160, 0, 8, BK);
  // wheels
  [-90, 110].forEach(a => { x.save(); x.translate(a, 64); disc(0, 0, 34, 6); x.rotate(roll); for (let s = 0; s < 5; s++) { x.rotate(TAU / 5); x.beginPath(); x.moveTo(0, 6); x.lineTo(0, 24); line(5, BK); } dot(0, 0, 8, BK); x.restore(); });
  x.restore();
  // speed lines
  for (let i = 0; i < 3; i++) { const k = cyc(t + i * 4, 60); x.save(); x.globalAlpha *= Math.sin(k * Math.PI) * .6; x.beginPath(); x.moveTo(-200 - k * 20, -40 + i * 34); x.lineTo(-240 - k * 20, -40 + i * 34); line(5); x.restore(); }
}

// 10. friendly wind-up robot that waves, antenna light blinking
function robot(t) {
  floor(-200, 200, 160);
  const wave = Math.max(0, per(t, 20)) * .8, step = Math.sin(t * 2.4) * 4, blink = (cyc(t, 60) % .25) < .12;
  x.save(); x.translate(0, step * .3);
  // legs
  [-36, 36].forEach((a, i) => { x.beginPath(); x.roundRect(a - 18, 80, 36, 66 + (i ? step : -step), 8); fill(); outline(5); box(a - 26, 140 + (i ? step : -step), 52, 18, 8, 4); });
  // body
  box(-80, -30, 160, 120, 18, 6);
  x.beginPath(); x.roundRect(-50, 6, 100, 60, 10); line(4, BK);
  dot(-30, 36, 9, BK); dot(30, 36, 9, BK); heartPath(0, 38, 12); fill(BK);
  // arms: left down, right waving
  x.save(); x.translate(-80, 0); x.rotate(.3); box(-14, 0, 28, 80, 12, 5); disc(0, 88, 14, 4); x.restore();
  x.save(); x.translate(80, 0); x.rotate(-.3 - wave * 2.2 + (wave > .1 ? Math.sin(t * 6) * .15 : 0)); box(-14, 0, 28, 80, 12, 5); disc(0, 88, 14, 4); x.restore();
  // head
  box(-62, -124, 124, 92, 20, 6);
  x.beginPath(); x.moveTo(0, -124); x.lineTo(0, -160); line(6); disc(0, -168, 12, 4); if (blink) dot(0, -168, 6, BK);
  disc(-74, -78, 12, 4); disc(74, -78, 12, 4);
  face(0, -78, 1.5, t, 4.7);
  x.restore();
}

function bg(t) {
  // scalloped edge of the bed blanket at the top with a little fringe
  x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 22); for (let a = 0; a < 960; a += 48) x.quadraticCurveTo(a + 24, 46, a + 48, 22); x.lineTo(960, 0); x.closePath(); fill();
  for (let a = 24; a < 960; a += 48) { x.save(); x.translate(a, 36); x.rotate(per(t + a, 8) * .15); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 12); line(3); dot(0, 15, 4); x.restore(); }
  for (let a = 0; a < 960; a += 96) dot(a + 48, 12, 5, BK);
  // twinkling dust sparkles under the bed (at the sides)
  for (let i = 0; i < 12; i++) { const tw = .5 + .5 * per(t + i * 13, 8 + (i % 4) * 4), side = i % 2 ? 1 : -1;
    const sx = 480 + side * (320 + hash(i + 71) * 140), sy = 80 + hash(i + 107) * 300;
    x.save(); x.globalAlpha *= .3 + .7 * tw; sparkle(sx, sy, 4 + tw * 3); x.restore(); }
  // floor boards
  x.beginPath(); x.moveTo(0, 500); x.lineTo(960, 500); line(3);
  for (let i = 0; i < 7; i++) { x.save(); x.globalAlpha *= .45; const a = 40 + i * 140 + (i % 2) * 40; x.beginPath(); x.moveTo(a, 506); x.lineTo(a, 540); line(2); x.restore(); }
  // a few marbles resting on the floor at the sides
  [[70, 488], [110, 492], [860, 489], [900, 492]].forEach(([a, b], i) => { disc(a, b, 9, 2.5); x.beginPath(); x.arc(a, b, 5, -.4 + i, 1.6 + i); line(2, BK); });
}

// outro: the sock puppet and the pull-along dog asleep on the floor under a crescent moon
function sleepyEnd(t) {
  x.save(); x.translate(240, -150); crescent(0, 0, 44); fill(); sleepyEye(-18, 0, 7, 3.5); x.restore();
  [[-240, -150], [-170, -90], [150, -60], [40, -170]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 19, 14 + i * 2); x.save(); x.globalAlpha *= k; sparkle(a, b, 6 + k * 6); x.restore(); });
  floor(-260, 260, 150);
  // sock lying down
  x.save(); x.translate(-110, 110); x.rotate(-Math.PI / 2 + .05); x.scale(.55, .55); sock(t, 0, true); x.restore();
  x.save(); x.translate(110, 96); x.scale(.62, .62); x.translate(0, -30);
  [-56, 56].forEach(a => { x.save(); x.translate(a, 70); disc(0, 0, 26, 5); dot(0, 0, 6, BK); x.restore(); });
  dog(t, true); x.restore();
  zzz(t, 40, -10);
}

const TDY = +(process.env.THUMBDY || 0);   // thumbnail only: move the figure down below the title
const up = (f, dy = 0) => t => { x.translate(0, -20 + dy + TDY); f(t); };
L.scene({
  seed: 4040,
  figs: [[up(sockPuppet), .74, 'sway'], [up(blocks), .80, 'sway'], [up(spinTop, 30), .74, 'sway'], [up(puzzle), .84, 'sway'], [up(jackBox, 40), .70, 'sway'],
         [up(pullDog), .80, 'sway'], [up(rings, 30), .70, 'sway'], [up(yoyo), .90, 'sway'], [up(raceCar), .74, 'sway'], [up(robot, 20), .72, 'sway']],
  bg, end: up(sleepyEnd), scale: 1.6,
});
