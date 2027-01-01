// Daily B&W sensory #59 (bw/THEMES.md #58): Tea Party Friends – friendly tea-party things, white on black: a round teapot with a
// face that gently tips and pours a curly stream into a cup, a teacup with a face and a heart-shaped steam curl rising, a three-tier
// cake stand with a cupcake whose cherry wobbles, a dotted sugar bowl with sugar-cube bunnies peeking out, a teddy bear in a bow tie
// lifting a tiny cup, a spoon stirring a turning spiral in a cup, a tea bag on a string dipping up and down with ripples, a stripy
// jam jar with a friendly bee on the lid, a bunny in a party hat nibbling a cookie, and a kettle with a whistle puffing little round
// clouds. Background: bunting of little cups along the top + twinkling stars at the sides.
// Outro: the teapot and the teddy asleep under a crescent moon. All figures are new drawings.
// Periodic in P = 240 s.
const C = require('../lib/common'), L = require('../lib/bwlong');
const { x } = C;
const { TAU, WH, BK, dot, line, eye, smile, per } = L;

const P = L.P;
const cyc = (t, n) => (((t * n / P) % 1) + 1) % 1;
const sm = k => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
const seg = (u, a, b) => Math.max(0, Math.min(1, (u - a) / (b - a)));
const fill = (col = WH) => { x.fillStyle = col; x.fill(); };
const outline = (lw = 5, col = BK) => { x.lineWidth = lw; x.strokeStyle = col; x.lineJoin = 'round'; x.stroke(); };
const disc = (cx, cy, r, lw = 5) => { dot(cx, cy, r); x.beginPath(); x.arc(cx, cy, r, 0, TAU); outline(lw); };
const oval = (cx, cy, rx, ry, lw = 5, col = WH, rot = 0) => { x.beginPath(); x.ellipse(cx, cy, rx, ry, rot, 0, TAU); fill(col); outline(lw, col === WH ? BK : WH); };
const box = (a, b, w, h, r = 6, lw = 5, col = WH) => { C.rr(a, b, w, h, r); fill(col); outline(lw, col === WH ? BK : WH); };
const sleepyEye = (cx, cy, r, lw = 5, col = BK) => { x.beginPath(); x.arc(cx, cy, r, .2, Math.PI - .2); line(lw, col); };
const cheek = (cx, cy, r = 7) => { x.save(); x.globalAlpha *= .45; dot(cx, cy, r, BK); x.restore(); };
const face = (cx, cy, s, t, ph = 0, sleepy = false) => {
  if (sleepy) { sleepyEye(cx - 13 * s, cy, 6 * s, 3.5 * s); sleepyEye(cx + 13 * s, cy, 6 * s, 3.5 * s); }
  else { eye(cx - 13 * s, cy, 6 * s, t, ph); eye(cx + 13 * s, cy, 6 * s, t, ph + .2); }
  smile(cx, cy + 8 * s, 8 * s, 3.5 * s); cheek(cx - 24 * s, cy + 9 * s, 5 * s); cheek(cx + 24 * s, cy + 9 * s, 5 * s);
};
const starP = (cx, cy, r, col = WH, rot = 0, q = .48) => { x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + rot + i * Math.PI / 5, rr = i % 2 ? r * q : r; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.closePath(); fill(col); };
const zzz = (t, px, py, n = 3) => { for (let i = 0; i < n; i++) { const k = cyc(t + i * 80 / n, 60); x.save(); x.globalAlpha *= Math.sin(Math.PI * k);
  x.font = C.FONT(22 + i * 6); x.fillStyle = WH; x.textAlign = 'center'; x.fillText('z', px + k * 22, py - k * 60); x.restore(); } };
function crescent(cx, cy, r) { x.beginPath(); x.arc(cx, cy, r, .6, TAU - .6 + .001); x.arc(cx + r * .48, cy - r * .22, r * .82, TAU - .9, .9, true); x.closePath(); }
const ground = (w, y = 130, lw = 5) => { x.beginPath(); x.moveTo(-w, y); x.quadraticCurveTo(0, y - 10, w, y); line(lw); };
// a little heart path (point down) centred at (cx, cy), size s
const heartPath = (cx, cy, s) => { x.beginPath(); x.moveTo(cx, cy + s * .9); x.bezierCurveTo(cx - s * 1.3, cy, cx - s * .8, cy - s * 1.1, cx, cy - s * .45);
  x.bezierCurveTo(cx + s * .8, cy - s * 1.1, cx + s * 1.3, cy, cx, cy + s * .9); x.closePath(); };
// a small cup with saucer standing on (cx, by); w = cup width
function smallCup(cx, by, w, lw = 5, pattern = true) {
  const h = w * .62;
  x.beginPath(); x.ellipse(cx, by, w * .78, w * .12, 0, 0, TAU); fill(); outline(lw);
  x.beginPath(); x.arc(cx + w * .5, by - h * .55, h * .3, -Math.PI / 2, Math.PI / 2); line(lw * 2.2); x.beginPath(); x.arc(cx + w * .5, by - h * .55, h * .3, -Math.PI / 2, Math.PI / 2); line(lw * .8, BK);
  x.beginPath(); x.moveTo(cx - w / 2, by - h); x.lineTo(cx + w / 2, by - h); x.quadraticCurveTo(cx + w * .46, by - 4, cx, by - 4); x.quadraticCurveTo(cx - w * .46, by - 4, cx - w / 2, by - h); x.closePath(); fill(); outline(lw);
  if (pattern) { x.beginPath(); x.moveTo(cx - w * .46, by - h * .72); x.lineTo(cx + w * .46, by - h * .72); line(lw * .8, BK); }
  return by - h;
}

// 1. a round teapot with a face gently tips and pours a curly stream into a cup
function teapotBody(t, sleepy = false) {
  // spout (right)
  x.beginPath(); x.moveTo(30, 40); x.quadraticCurveTo(90, 40, 112, -46); x.lineTo(132, -52); x.quadraticCurveTo(112, 40, 50, 76); x.closePath(); fill(); outline(6);
  // handle (left)
  x.beginPath(); x.moveTo(-100, -20); x.bezierCurveTo(-176, -40, -176, 70, -100, 56); line(20); x.beginPath(); x.moveTo(-100, -20); x.bezierCurveTo(-176, -40, -176, 70, -100, 56); line(7, BK);
  // body
  oval(-10, 12, 100, 84, 6);
  // band of dots around the belly
  x.save(); x.beginPath(); x.ellipse(-10, 12, 97, 81, 0, 0, TAU); x.clip();
  x.beginPath(); x.moveTo(-110, 58); x.quadraticCurveTo(-10, 72, 90, 58); line(5, BK);
  for (let i = -3; i <= 3; i++) dot(-10 + i * 24, 76 + Math.abs(i) * -1.5, 5, BK);
  x.restore();
  // lid + knob
  x.beginPath(); x.ellipse(-10, -66, 56, 14, 0, Math.PI, TAU); fill(); outline(5);
  x.beginPath(); x.moveTo(-66, -66); x.lineTo(46, -66); line(5, BK);
  disc(-10, -88, 13, 5);
  face(-10, 0, 1.5, t, .3, sleepy);
}
function teapot(t) {
  const u = cyc(t, 20), tip = sm(seg(u, .15, .35)) - sm(seg(u, .7, .88)), a = tip * .42;
  ground(200, 130);
  // the cup on the right
  const rim = smallCup(160, 128, 66, 5);
  // pivot at the bottom right of the pot
  const px = 40, py = 96;
  x.save(); x.translate(-50, 0);
  x.save(); x.translate(px, py); x.rotate(a); x.translate(-px, -py); teapotBody(t); x.restore();
  // spout tip in scene coordinates
  const sx = 122 - px, sy = -50 - py, tx = px + sx * Math.cos(a) - sy * Math.sin(a) - 50, ty = py + sx * Math.sin(a) + sy * Math.cos(a);
  x.restore();
  // curly stream from the spout into the cup
  const pour = seg(tip, .75, 1);
  if (pour > 0) {
    const ex = 160, ey = rim + 6, n = 28, L2 = pour;
    x.beginPath();
    for (let i = 0; i <= n * L2; i++) { const s = i / n, wob = Math.sin(s * 3 * Math.PI + TAU * cyc(t, 60)) * 9 * Math.sin(Math.PI * s);
      x.lineTo(tx + (ex - tx) * s + wob, ty + 6 + (ey - ty - 6) * s * s); }
    line(12); x.stroke();
    x.beginPath(); for (let i = 0; i <= n * L2; i++) { const s = i / n, wob = Math.sin(s * 3 * Math.PI + TAU * cyc(t, 60)) * 9 * Math.sin(Math.PI * s);
      x.lineTo(tx + (ex - tx) * s + wob, ty + 6 + (ey - ty - 6) * s * s); } line(3, BK);
    if (pour >= 1) { const k = cyc(t, 120); x.save(); x.globalAlpha *= 1 - k; x.beginPath(); x.ellipse(ex, rim + 2, 14 + k * 18, 3 + k * 3, 0, 0, TAU); line(3); x.restore(); }
  }
}
// 2. a teacup with a face and a heart-shaped steam curl rising
function teacup(t) {
  ground(190, 130);
  x.beginPath(); x.ellipse(0, 118, 170, 24, 0, 0, TAU); fill(); outline(6);
  x.beginPath(); x.ellipse(0, 112, 110, 12, 0, 0, TAU); line(4, BK);
  // handle
  x.beginPath(); x.arc(118, 20, 44, -Math.PI * .55, Math.PI * .55); line(24); x.beginPath(); x.arc(118, 20, 44, -Math.PI * .55, Math.PI * .55); line(8, BK);
  // cup
  x.beginPath(); x.moveTo(-130, -40); x.lineTo(130, -40); x.bezierCurveTo(130, 60, 80, 108, 0, 108); x.bezierCurveTo(-80, 108, -130, 60, -130, -40); x.closePath(); fill(); outline(6);
  x.beginPath(); x.ellipse(0, -40, 130, 20, 0, 0, TAU); fill(); outline(6); x.beginPath(); x.ellipse(0, -38, 112, 13, 0, 0, TAU); fill(BK);
  // scalloped band near the rim
  x.beginPath(); for (let i = 0; i < 9; i++) { const a = -112 + i * 28; x.moveTo(a, -16); x.arc(a + 14, -16, 14, Math.PI, 0, true); } line(4, BK);
  face(0, 30, 1.5, t, .6);
  // steam: a wavy curl that ends in a heart, rising and fading
  for (let j = 0; j < 2; j++) { const k = cyc(t + j * 3, 40), al = Math.sin(Math.PI * k), yy = -60 - k * 90, xx = j ? 40 : -40;
    x.save(); x.globalAlpha *= al;
    x.beginPath(); for (let i = 0; i <= 12; i++) { const s = i / 12; x.lineTo(xx + Math.sin(s * TAU + k * 4) * 10, yy - s * 24 + 30); } line(5);
    heartPath(xx + Math.sin(TAU + k * 4) * 10, yy - 14, 18 + 6 * k); line(5);
    x.restore(); }
}
// 3. a three-tier cake stand with a cupcake on top whose cherry wobbles
function cakeStand(t) {
  ground(200, 136);
  x.beginPath(); x.moveTo(0, 130); x.lineTo(0, -60); line(12); x.beginPath(); x.moveTo(0, 130); x.lineTo(0, -60); line(4, BK);
  x.beginPath(); x.ellipse(0, 130, 46, 9, 0, 0, TAU); fill(); outline(4);
  const tiers = [[104, 170], [36, 130], [-34, 90]];
  tiers.forEach(([y, w], i) => {
    // treats on each plate
    if (i === 0) { [-130, -80, 80, 130].forEach((a, j) => { oval(a, y - 14, 22, 9, 4); oval(a, y - 26, 22, 9, 4); x.beginPath(); x.moveTo(a - 20, y - 20); x.lineTo(a + 20, y - 20); line(5, BK); }); }
    if (i === 1) { [-90, -46, 46, 90].forEach((a, j) => { x.beginPath(); x.moveTo(a - 18, y - 4); x.lineTo(a + 18, y - 4); x.lineTo(a, y - 38); x.closePath(); fill(); outline(4); x.beginPath(); x.moveTo(a - 11, y - 16); x.lineTo(a + 11, y - 16); line(4, BK); dot(a, y - 40, 5); }); }
    x.beginPath(); x.ellipse(0, y, w, 12, 0, 0, TAU); fill(); outline(5);
    x.save(); x.beginPath(); x.ellipse(0, y, w, 12, 0, 0, TAU); x.clip(); for (let s = -8; s <= 8; s++) dot(s * w / 8, y + 6, 3, BK); x.restore();
  });
  // the cupcake on the top plate
  const cy = -40;
  x.beginPath(); x.moveTo(-46, cy - 50); x.lineTo(46, cy - 50); x.lineTo(34, cy); x.lineTo(-34, cy); x.closePath(); fill(); outline(5);
  for (let s = -3; s <= 3; s++) { x.beginPath(); x.moveTo(s * 13, cy - 48); x.lineTo(s * 10, cy - 2); line(3.5, BK); }
  [[0, cy - 62, 56, 18], [0, cy - 82, 44, 16], [0, cy - 100, 28, 13]].forEach(([a, b, rx, ry]) => oval(a, b, rx, ry, 5));
  face(0, cy - 28, .9, t, .8);
  // cherry with a wobbling stem
  const wob = Math.sin(TAU * cyc(t, 40)) * .35 * (.6 + .4 * Math.abs(per(t, 20)));
  x.save(); x.translate(0, cy - 112); x.rotate(wob);
  disc(0, -14, 15, 5); dot(-5, -19, 4, BK);
  x.beginPath(); x.moveTo(2, -28); x.quadraticCurveTo(10, -46, 22, -50); line(4);
  x.restore();
}
// 4. a dotted sugar bowl: sugar-cube bunnies peek out in turn
function cubeBunny(t, h, ph) {
  // long ears
  [-1, 1].forEach(d => { x.save(); x.translate(d * 14, -h); x.rotate(d * (.18 + .06 * per(t + ph, 30))); x.beginPath(); x.ellipse(0, -30, 11, 30, 0, 0, TAU); fill(); outline(4);
    x.beginPath(); x.ellipse(0, -30, 4, 20, 0, 0, TAU); fill(BK); x.restore(); });
  box(-30, -h, 60, 60, 10, 4);
  eye(-11, -h + 22, 4.5, t, ph); eye(11, -h + 22, 4.5, t, ph + .3); dot(0, -h + 32, 3.5, BK);
  x.beginPath(); x.moveTo(0, -h + 35); x.lineTo(-5, -h + 41); x.moveTo(0, -h + 35); x.lineTo(5, -h + 41); line(2.5, BK);
  // sugar sparkle dots on the cube
  dot(-19, -h + 48, 2.2, BK); dot(18, -h + 46, 2.2, BK); dot(0, -h + 52, 2.2, BK);
}
function sugarBowl(t) {
  ground(200, 136);
  const u = cyc(t, 20), pA = sm(seg(u, .1, .22)) - sm(seg(u, .4, .5)), pB = sm(seg(u, .5, .62)) - sm(seg(u, .82, .94));
  // back rim
  x.beginPath(); x.ellipse(0, -10, 160, 28, 0, Math.PI, TAU); fill(); outline(6);
  x.beginPath(); x.ellipse(0, -10, 146, 20, 0, 0, TAU); fill(BK);
  // plain sugar cubes lying inside
  [[-100, -26], [92, -24]].forEach(([a, b]) => box(a - 20, b - 6, 40, 30, 6, 4));
  // bunnies (clipped to above the front rim)
  x.save(); x.beginPath(); x.rect(-200, -220, 400, 210); x.ellipse(0, -10, 146, 20, 0, 0, TAU); x.clip();
  x.save(); x.translate(-46, 30); cubeBunny(t, 20 + 76 * pA, .2); x.restore();
  x.save(); x.translate(46, 30); cubeBunny(t, 20 + 76 * pB, 1.1); x.restore();
  x.restore();
  // bowl front
  x.beginPath(); x.moveTo(-160, -10); x.bezierCurveTo(-160, 90, -90, 120, 0, 120); x.bezierCurveTo(90, 120, 160, 90, 160, -10); x.ellipse(0, -10, 160, 28, 0, 0, Math.PI); x.closePath(); fill(); outline(6);
  x.beginPath(); x.ellipse(0, -10, 160, 28, 0, 0, Math.PI); line(6, BK);
  x.save(); x.beginPath(); x.moveTo(-160, -10); x.bezierCurveTo(-160, 90, -90, 120, 0, 120); x.bezierCurveTo(90, 120, 160, 90, 160, -10); x.closePath(); x.clip();
  for (let r = 0; r < 3; r++) for (let c = -5; c <= 5; c++) dot(c * 28 + (r % 2) * 14, 36 + r * 26, 6, BK);
  x.restore();
  x.beginPath(); x.ellipse(0, 122, 70, 12, 0, 0, TAU); fill(); outline(5);
  // little handles
  [-1, 1].forEach(d => { x.beginPath(); x.ellipse(d * 166, 26, 16, 24, 0, d > 0 ? -1.4 : Math.PI - 1.4, d > 0 ? 1.4 : Math.PI + 1.4); line(12); x.beginPath(); x.ellipse(d * 166, 26, 16, 24, 0, d > 0 ? -1.4 : Math.PI - 1.4, d > 0 ? 1.4 : Math.PI + 1.4); line(4, BK); });
}
// 5. a teddy bear in a bow tie lifting a tiny cup
function teddy(t, sleepy = false) {
  const u = cyc(t, 20), lift = sleepy ? 0 : sm(seg(u, .2, .38)) - sm(seg(u, .6, .78));
  if (!sleepy) ground(170, 136);
  // legs
  [-1, 1].forEach(d => { oval(d * 52, 116, 40, 24, 5); oval(d * 60, 116, 16, 12, 4, BK); });
  // body
  oval(0, 48, 82, 74, 6); x.beginPath(); x.ellipse(0, 60, 44, 40, 0, 0, TAU); outline(4);
  // left arm resting
  x.save(); x.translate(-62, 20); x.rotate(.5); oval(0, 30, 22, 38, 5); x.restore();
  // head + ears
  [-1, 1].forEach(d => { disc(d * 48, -118, 22, 5); dot(d * 48, -118, 10, BK); });
  disc(0, -74, 62, 6);
  oval(0, -56, 26, 18, 4); dot(0, -62, 7, BK);
  if (sleepy) { sleepyEye(-22, -84, 7, 4); sleepyEye(22, -84, 7, 4); } else { eye(-22, -84, 7, t, .4); eye(22, -84, 7, t, .6); }
  smile(0, -50, 8, 3.5); cheek(-40, -60, 7); cheek(40, -60, 7);
  // bow tie
  x.beginPath(); x.moveTo(0, -6); x.lineTo(-34, -22); x.lineTo(-34, 10); x.closePath(); x.moveTo(0, -6); x.lineTo(34, -22); x.lineTo(34, 10); x.closePath(); fill(); outline(5);
  dot(-22, -6, 4, BK); dot(22, -6, 4, BK); disc(0, -6, 9, 4); dot(0, -6, 4, BK);
  // right arm lifting the cup
  x.save(); x.translate(62, 16); x.rotate(sleepy ? .4 : -.2 - lift * 2.1);
  oval(0, 32, 22, 40, 5);
  if (!sleepy) { x.save(); x.translate(0, 70); x.rotate(.2 + lift * 2.1); smallCup(0, 0, 40, 4, true); x.restore(); }
  x.restore();
  if (!sleepy && lift > .8) { x.save(); x.globalAlpha *= (lift - .8) * 5 * (.5 + .5 * per(t, 60)); heartPath(118, -150, 12); fill(); x.restore(); }
}
// 6. a spoon stirring a turning spiral in a cup
function stir(t) {
  ground(200, 136);
  x.beginPath(); x.ellipse(0, 124, 180, 22, 0, 0, TAU); fill(); outline(6);
  // handle
  x.beginPath(); x.arc(-150, 40, 40, Math.PI * .45, Math.PI * 1.55); line(22); x.beginPath(); x.arc(-150, 40, 40, Math.PI * .45, Math.PI * 1.55); line(8, BK);
  x.beginPath(); x.moveTo(-150, -20); x.lineTo(150, -20); x.bezierCurveTo(150, 80, 90, 116, 0, 116); x.bezierCurveTo(-90, 116, -150, 80, -150, -20); x.closePath(); fill(); outline(6);
  // stripes on the cup
  x.save(); x.beginPath(); x.moveTo(-150, -20); x.lineTo(150, -20); x.bezierCurveTo(150, 80, 90, 116, 0, 116); x.bezierCurveTo(-90, 116, -150, 80, -150, -20); x.clip();
  for (let s = 0; s < 3; s++) { x.beginPath(); x.moveTo(-160, 10 + s * 16); x.lineTo(160, 10 + s * 16); line(s === 1 ? 8 : 3, BK); } x.restore();
  face(0, 72, 1.1, t, .2);
  // tea surface with a turning spiral
  x.beginPath(); x.ellipse(0, -20, 150, 30, 0, 0, TAU); fill(); outline(6); x.beginPath(); x.ellipse(0, -20, 136, 23, 0, 0, TAU); fill(BK);
  const rot = TAU * cyc(t, 20);
  x.save(); x.beginPath(); x.ellipse(0, -20, 134, 22, 0, 0, TAU); x.clip(); x.translate(0, -20); x.scale(1, .17);
  x.beginPath(); for (let i = 0; i <= 120; i++) { const th = i / 120 * 3.2 * TAU, r = 4 + th * 6.2; x.lineTo(Math.cos(th + rot) * r, Math.sin(th + rot) * r); } line(8);
  x.restore();
  // the spoon circling round
  const sa = rot * 1, spx = Math.cos(sa) * 70, spy = -20 + Math.sin(sa) * 11, behind = Math.sin(sa) < 0;
  x.beginPath(); x.moveTo(spx, spy); x.lineTo(spx + 60, spy - 150); line(16); x.beginPath(); x.moveTo(spx, spy); x.lineTo(spx + 60, spy - 150); line(6, BK);
  oval(spx + 64, spy - 160, 12, 16, 4, WH, .38);
  if (!behind) { x.beginPath(); x.ellipse(spx, spy + 2, 16, 5, 0, 0, TAU); line(3); }
}
// 7. a tea bag on a string dipping up and down, with ripples
function teaBag(t) {
  ground(200, 136);
  const u = cyc(t, 30), dip = sm(seg(u, .05, .35)) - sm(seg(u, .55, .85)), by = -74 + dip * 52;
  // mug back: surface
  x.beginPath(); x.ellipse(0, 0, 130, 26, 0, 0, TAU); fill(); outline(6); x.beginPath(); x.ellipse(0, 0, 116, 19, 0, 0, TAU); fill(BK);
  // ripples while the bag is down
  for (let j = 0; j < 3; j++) { const k = cyc(t + j * 2.67, 30 * 9), rr = 20 + k * 90; x.save(); x.globalAlpha *= (1 - k) * seg(dip, .5, 1); x.beginPath(); x.ellipse(0, 2, rr, rr * .17, 0, 0, TAU); line(3); x.restore(); }
  // string + tag
  x.beginPath(); x.moveTo(0, by - 40); x.lineTo(0, by - 118); line(3);
  box(-26, by - 160, 52, 44, 6, 4); heartPath(0, by - 140, 11); fill(BK);
  // the bag
  x.save(); x.beginPath(); x.rect(-200, -260, 400, 262); x.clip();
  x.beginPath(); x.moveTo(-40, by - 30); x.lineTo(-10, by - 44); x.lineTo(10, by - 44); x.lineTo(40, by - 30); x.lineTo(40, by + 50); x.lineTo(-40, by + 50); x.closePath(); fill(); outline(5);
  for (let s = 0; s < 4; s++) { x.beginPath(); x.moveTo(-36, by + 44 - s * 4); x.lineTo(36, by + 44 - s * 4); line(1.5, BK); }
  face(0, by + 6, .8, t, .5);
  x.restore();
  // mug front (hides the part of the bag inside the tea)
  x.beginPath(); x.moveTo(-130, 0); x.ellipse(0, 0, 130, 26, 0, Math.PI, 0, true); x.lineTo(124, 104); x.quadraticCurveTo(0, 130, -124, 104); x.closePath(); fill(); outline(6);
  x.beginPath(); x.ellipse(0, 0, 116, 19, 0, .1, Math.PI - .1); line(5, BK);
  x.beginPath(); x.ellipse(136, 50, 30, 36, 0, -1.5, 1.5); line(20); x.beginPath(); x.ellipse(136, 50, 30, 36, 0, -1.5, 1.5); line(7, BK);
  for (let s = 0; s < 6; s++) { x.beginPath(); x.moveTo(-100 + s * 40, 40); x.lineTo(-100 + s * 40 + 20, 86); line(6, BK); }
}
// 8. a stripy jam jar with a friendly bee sitting on the lid
function jamJar(t) {
  ground(190, 136);
  // jar body
  box(-110, -50, 220, 180, 34, 6);
  x.save(); C.rr(-110, -50, 220, 180, 34); x.clip(); for (let s = -6; s <= 6; s++) { x.beginPath(); x.moveTo(s * 30, -50); x.lineTo(s * 30, 140); line(12, BK); } x.restore();
  C.rr(-110, -50, 220, 180, 34); outline(6, BK);
  oval(0, 40, 70, 52, 5); face(0, 34, 1.3, t, .9);
  // cloth lid with scallops
  box(-100, -76, 200, 30, 8, 5);
  x.beginPath(); x.moveTo(-122, -76); for (let i = 0; i < 8; i++) { const a = -122 + i * 30.5; x.arc(a + 15.25, -52, 15.25, Math.PI, 0, true); } x.lineTo(122, -76); x.closePath(); fill(); outline(5);
  for (let i = 0; i < 8; i++) dot(-106 + i * 30.5, -62, 4, BK);
  x.beginPath(); x.moveTo(-104, -44); x.lineTo(104, -44); line(5, BK);
  // the bee on the lid
  const hop = Math.abs(Math.sin(TAU * cyc(t, 30))) * 8, fl = Math.sin(TAU * cyc(t, 480)) * .35;
  x.save(); x.translate(10, -108 - hop);
  [-1, 1].forEach(d => { x.save(); x.translate(d * 8, -20); x.rotate(d * (-.5 + fl)); oval(d * 16, -14, 14, 22, 4, WH, d * .3); x.restore(); });
  oval(0, 0, 40, 28, 5);
  x.save(); x.beginPath(); x.ellipse(0, 0, 38, 26, 0, 0, TAU); x.clip(); [-10, 8].forEach(a => { x.fillStyle = BK; x.fillRect(a, -30, 10, 60); }); x.restore();
  x.beginPath(); x.moveTo(40, 0); x.lineTo(52, 0); line(4);
  disc(-44, -6, 20, 5); eye(-50, -10, 4, t, .1); eye(-38, -10, 4, t, .3); smile(-44, -2, 5, 2.5);
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(-44 + d * 6, -24); x.quadraticCurveTo(-44 + d * 12, -40, -44 + d * 18, -42); line(3); dot(-44 + d * 18, -42, 4); });
  x.restore();
}
// 9. a bunny in a party hat nibbling a cookie
function bunny(t) {
  ground(170, 136);
  const u = cyc(t, 20), nib = sm(seg(u, .25, .35)) - sm(seg(u, .5, .62));
  // feet + body
  [-1, 1].forEach(d => oval(d * 44, 122, 36, 16, 5));
  oval(0, 62, 74, 68, 6); x.beginPath(); x.ellipse(0, 72, 40, 40, 0, 0, TAU); outline(4);
  // ears
  [-1, 1].forEach(d => { x.save(); x.translate(d * 24, -70); x.rotate(d * (.3 + .06 * per(t + d * 8, 40))); x.beginPath(); x.ellipse(0, -44, 16, 44, 0, 0, TAU); fill(); outline(5);
    x.beginPath(); x.ellipse(0, -44, 7, 32, 0, 0, TAU); fill(BK); x.restore(); });
  // head
  disc(0, -34, 56, 6);
  eye(-20, -44, 6, t, .7); eye(20, -44, 6, t, .9);
  x.beginPath(); x.moveTo(-6, -26); x.lineTo(6, -26); x.lineTo(0, -19); x.closePath(); fill(BK);
  x.beginPath(); x.moveTo(0, -19); x.lineTo(-7, -12); x.moveTo(0, -19); x.lineTo(7, -12); line(3, BK);
  cheek(-36, -22, 7); cheek(36, -22, 7);
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(d * 16, -22); x.lineTo(d * 44, -28); x.moveTo(d * 16, -18); x.lineTo(d * 44, -14); line(2.5, BK); });
  // party hat (between the ears)
  x.save(); x.translate(0, -84); x.rotate(per(t, 30) * .06);
  x.beginPath(); x.moveTo(-26, 0); x.lineTo(26, 0); x.lineTo(0, -66); x.closePath(); fill(); outline(5);
  x.save(); x.beginPath(); x.moveTo(-26, 0); x.lineTo(26, 0); x.lineTo(0, -66); x.closePath(); x.clip(); for (let s = 0; s < 4; s++) { x.beginPath(); x.moveTo(-30, -8 - s * 16); x.lineTo(30, -20 - s * 16); line(6, BK); } x.restore();
  disc(0, -70, 9, 4);
  x.restore();
  // paws holding the cookie, moving up to the mouth
  const cy = 58 - nib * 28;
  x.save(); x.translate(0, cy);
  // cookie with a bite taken out of the top right (the bite shows what is behind it)
  x.save(); x.beginPath(); x.rect(-80, -80, 160, 160); x.arc(27, -27, 15, 0, TAU); x.clip('evenodd');
  x.beginPath(); x.arc(0, 0, 38, 0, TAU); fill(); outline(5); x.restore();
  x.save(); x.beginPath(); x.arc(0, 0, 40, 0, TAU); x.clip(); x.beginPath(); x.arc(27, -27, 15, 0, TAU); outline(5); x.restore();
  [[-14, 4], [10, -6], [4, 18], [-18, -14], [20, 12]].forEach(([a, b]) => dot(a, b, 5, BK));
  [-1, 1].forEach(d => oval(d * 36, 4, 14, 18, 4));
  x.restore();
}
// 10. a kettle with a whistle puffing little round clouds
function kettle(t) {
  ground(190, 136);
  const u = cyc(t, 20), whistle = sm(seg(u, .2, .3)) - sm(seg(u, .7, .8)), jig = whistle * Math.sin(TAU * cyc(t, 720)) * 2;
  x.save(); x.translate(20, jig);
  // spout with a whistle (left)
  x.beginPath(); x.moveTo(-96, 40); x.quadraticCurveTo(-130, 20, -140, -34); x.lineTo(-118, -40); x.quadraticCurveTo(-112, 0, -90, 0); x.closePath(); fill(); outline(6);
  x.save(); x.translate(-130, -40); x.rotate(-.35); box(-16, -22, 32, 24, 6, 4); dot(0, -10, 4, BK); x.restore();
  // handle arch
  x.beginPath(); x.moveTo(-70, -56); x.bezierCurveTo(-60, -150, 60, -150, 70, -56); line(22); x.beginPath(); x.moveTo(-70, -56); x.bezierCurveTo(-60, -150, 60, -150, 70, -56); line(8, BK);
  // body
  x.beginPath(); x.moveTo(-70, -60); x.lineTo(70, -60); x.bezierCurveTo(130, -40, 140, 120, 110, 124); x.lineTo(-110, 124); x.bezierCurveTo(-140, 120, -130, -40, -70, -60); x.closePath(); fill(); outline(6);
  x.beginPath(); x.moveTo(-124, 96); x.lineTo(124, 96); line(5, BK);
  for (let i = -4; i <= 4; i++) dot(i * 24, 110, 4, BK);
  oval(0, -64, 44, 12, 4); disc(0, -78, 10, 4);
  face(0, 30, 1.5, t, .4);
  if (whistle > .5) { x.beginPath(); x.ellipse(0, 44, 10, 8, 0, 0, TAU); fill(BK); }
  x.restore();
  // little round clouds puffing out of the whistle
  for (let j = 0; j < 4; j++) { const k = cyc(t + j * 1.5, 40), al = Math.sin(Math.PI * k) * whistle; if (al <= .01) continue;
    const px = -118 - k * 50 + Math.sin(k * 6 + j) * 6, py = -70 - k * 100, r = 10 + k * 12;
    x.save(); x.globalAlpha *= al; dot(px - r * .7, py, r * .7); dot(px + r * .7, py, r * .75); dot(px, py - r * .5, r * .9); x.restore(); }
}

// background: bunting of little cups along the top + twinkling stars at the sides
const TDY = +(process.env.THUMBDY || 0);
function cupFlag(w, col) {
  x.beginPath(); x.moveTo(-w / 2, 0); x.lineTo(w / 2, 0); x.quadraticCurveTo(w * .46, w * .7, 0, w * .7); x.quadraticCurveTo(-w * .46, w * .7, -w / 2, 0); x.closePath();
  if (col === WH) fill(); else { fill(BK); outline(2.5, WH); }
  x.beginPath(); x.arc(w * .5, w * .28, w * .2, -Math.PI / 2, Math.PI / 2); line(3);
}
function bg(t) {
  if (!TDY) for (let side = 0; side < 2; side++) {
    const x0 = side ? 580 : 20, x1 = side ? 940 : 380, sag = 10 + per(t, 20) * 2;
    x.beginPath(); x.moveTo(x0, 14); x.quadraticCurveTo((x0 + x1) / 2, 14 + sag * 2, x1, 14); line(2.5);
    for (let k = 0; k < 6; k++) { const q = (k + .5) / 6, px = x0 + (x1 - x0) * q, py = 14 + 4 * sag * q * (1 - q), sw = per(t + k * 9, 24) * .12;
      x.save(); x.translate(px, py + 2); x.rotate(sw); cupFlag(24, k % 2 ? BK : WH); x.restore(); }
  }
  [[60, 150], [120, 250], [50, 360], [900, 150], [840, 250], [910, 360], [130, 440], [830, 440]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 23, 14 + i % 3 * 2); x.save(); x.globalAlpha *= k; starP(a, b, 6 + k * 5); x.restore(); });
}
// outro: the teapot and the teddy asleep under the moon
function sleepyEnd(t) {
  crescent(60, -190, 34); fill(); sleepyEye(44, -190, 5, 3);
  [[-300, -150], [-200, -200], [260, -190], [360, -90]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 19, 14 + i * 2); x.save(); x.globalAlpha *= k; starP(a, b, 8 + k * 5); x.restore(); });
  ground(330, 136);
  x.save(); x.translate(-150, 44); x.scale(.82, .82); teapotBody(t, true); x.restore();
  x.save(); x.translate(160, 30); x.scale(.78, .78); teddy(t, true); x.restore();
  zzz(t, -150, -70, 2); zzz(t + 30, 200, -110, 2);
}
const up = f => t => { x.translate(0, -6 + TDY); f(t); };
L.scene({
  seed: 5959,
  figs: [[up(t => { x.translate(0, 0); teapot(t); }), .8, 'sway'], [up(t => { x.translate(0, 10); teacup(t); }), .8, 'sway'], [up(t => { x.translate(0, 28); cakeStand(t); }), .8, 'sway'],
         [up(t => { x.translate(0, 10); sugarBowl(t); }), .8, 'sway'], [up(t => { x.translate(0, 14); teddy(t); }), .78, 'sway'], [up(t => { x.translate(0, 20); stir(t); }), .78, 'sway'],
         [up(t => { x.translate(0, 30); teaBag(t); }), .78, 'sway'], [up(t => { x.translate(0, 10); jamJar(t); }), .8, 'sway'], [up(t => { x.translate(0, 16); bunny(t); }), .8, 'sway'],
         [up(t => { x.translate(0, 0); kettle(t); }), .8, 'sway']],
  bg, end: up(sleepyEnd), scale: 1.45,
});
