// Daily B&W sensory #60 (bw/THEMES.md #59): Park Friends – a friendly day in the park, white on black: a bunny on a swing gently
// swinging to and fro, two little birds on a seesaw going up and down, a teddy sliding down a slide (and climbing the ladder back up),
// a duck paddling on a round pond with rings of ripples, a cat asleep on a park bench with a swishing tail, a bunch of smiling balloons
// bobbing on their strings, a squirrel on a tree stump holding an acorn with a fluffing tail, a sandcastle rising out of a sandpit next to
// a bucket and spade, a lamp post with softly pulsing light rings and a snail gliding past, and a pinwheel spinning in a flower pot.
// Background: a row of little round bushes along the bottom edges + twinkling stars at the sides.
// Outro: the bench cat and the swing bunny asleep under a crescent moon. All figures are new drawings.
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
const grassTufts = (xs, y) => xs.forEach(a => { x.beginPath(); x.moveTo(a - 8, y); x.lineTo(a - 3, y - 14); x.lineTo(a, y); x.lineTo(a + 4, y - 16); x.lineTo(a + 8, y); line(4); });

// a little bunny head + body (origin = seat), used on the swing and in the outro
function bunny(t, sleepy = false, s = 1) {
  x.save(); x.scale(s, s);
  // ears
  [-1, 1].forEach(d => { x.save(); x.translate(d * 18, -92); x.rotate(d * (.15 + (sleepy ? .5 : .05 * per(t, 30)))); oval(0, -34, 13, 36, 5); oval(0, -32, 5, 24, 0, BK); x.restore(); });
  oval(0, -16, 38, 34, 5);                          // body
  oval(0, -74, 40, 34, 5);                          // head
  face(0, -76, 1.05, t, .3, sleepy);
  oval(-24, 14, 14, 9, 4); oval(24, 14, 14, 9, 4);   // feet
  oval(0, -10, 18, 16, 0, BK); oval(0, -10, 14, 12, 0, WH); // belly patch
  x.restore();
}
// 1. a bunny on a swing, gently swinging
function swing(t) {
  ground(200, 136);
  // frame
  x.beginPath(); x.moveTo(-170, 136); x.lineTo(-120, -170); x.lineTo(120, -170); x.lineTo(170, 136); line(14);
  x.beginPath(); x.moveTo(-170, 136); x.lineTo(-120, -170); x.lineTo(120, -170); x.lineTo(170, 136); line(5, BK);
  const a = per(t, 24) * .32;
  x.save(); x.translate(0, -170); x.rotate(a);
  x.beginPath(); x.moveTo(-50, 0); x.lineTo(-50, 220); x.moveTo(50, 0); x.lineTo(50, 220); line(5);
  box(-70, 214, 140, 18, 8, 4);
  x.translate(0, 214); bunny(t, false, .85);
  x.restore();
}
// 2. two little birds on a seesaw, going up and down
function bird(t, ph, s = 1, flapK = 0) {
  x.save(); x.scale(s, s);
  oval(0, 0, 34, 28, 5);
  x.save(); x.translate(-6, 4); x.rotate(-.3 - flapK * .8); oval(-14, 0, 20, 11, 4); x.restore();
  x.beginPath(); x.moveTo(30, -6); x.lineTo(48, 0); x.lineTo(30, 6); x.closePath(); fill(); outline(4);
  eye(12, -8, 5, t, ph); cheek(18, 4, 4);
  x.beginPath(); x.moveTo(-30, -4); x.lineTo(-48, -16); x.lineTo(-44, 4); x.closePath(); fill(); outline(4);
  x.beginPath(); x.moveTo(-6, 26); x.lineTo(-6, 38); x.moveTo(8, 26); x.lineTo(8, 38); line(4);
  x.restore();
}
function seesaw(t) {
  ground(220, 136);
  x.beginPath(); x.moveTo(-40, 136); x.lineTo(0, 60); x.lineTo(40, 136); x.closePath(); fill(); outline(5);
  const a = per(t, 20) * .24;
  x.save(); x.translate(0, 60); x.rotate(a);
  box(-200, -10, 400, 20, 9, 5);
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(d * 170, -10); x.lineTo(d * 170, -42); line(6); x.beginPath(); x.moveTo(d * 185, -42); x.lineTo(d * 155, -42); line(6); });
  // the birds ride the ends (stay upright)
  [-1, 1].forEach((d, i) => { x.save(); x.translate(d * 130, -50); x.rotate(-a); x.scale(d < 0 ? 1 : -1, 1);
    const up = (d < 0 ? -1 : 1) * per(t, 20); bird(t, i * .7, .9, Math.max(0, up) * (.5 + .5 * per(t, 160))); x.restore(); });
  x.restore();
}
// 3. a teddy sliding down a slide, then climbing the ladder back up
function teddy(t, sleepy = false) {
  oval(-26, -58, 14, 14, 5); oval(26, -58, 14, 14, 5); oval(-26, -58, 6, 6, 0, BK);  oval(26, -58, 6, 6, 0, BK);
  oval(0, 6, 34, 36, 5); oval(0, 10, 18, 20, 0, BK); oval(0, 10, 14, 16, 0, WH);
  oval(0, -40, 34, 30, 5); face(0, -44, .95, t, .5, sleepy); oval(0, -30, 10, 7, 3);  dot(0, -33, 3.5, BK);
  oval(-30, 8, 10, 16, 4, WH, .4); oval(30, 8, 10, 16, 4, WH, -.4); oval(-18, 40, 14, 9, 4); oval(18, 40, 14, 9, 4);
}
function slide(t) {
  ground(220, 136);
  // ladder (left) + platform + slide (right)
  x.beginPath(); x.moveTo(-170, 136); x.lineTo(-150, -80); x.moveTo(-110, 136); x.lineTo(-100, -80); line(7);
  for (let k = 0; k < 6; k++) { const y = 110 - k * 36; x.beginPath(); x.moveTo(-168 + k * 3.4, y); x.lineTo(-112 + k * 1.8, y); line(5); }
  box(-160, -92, 80, 16, 5, 4);
  x.beginPath(); x.moveTo(-84, -86); x.bezierCurveTo(20, -70, 60, 120, 190, 122); x.lineTo(190, 136); x.bezierCurveTo(50, 136, 0, -40, -84, -62); x.closePath(); fill(); outline(5);
  x.beginPath(); x.moveTo(-80, -78); x.bezierCurveTo(20, -60, 60, 122, 184, 128); line(3, BK);
  // teddy: slide down (0..0.35), walk back (0.35..0.6), climb (0.6..0.9), wait at the top
  const u = cyc(t, 12); let px, py, rot = 0;
  const bez = k => { const a = [-84, -86], b = [20, -70], c2 = [60, 120], d = [190, 122], m = 1 - k;
    return [m * m * m * a[0] + 3 * m * m * k * b[0] + 3 * m * k * k * c2[0] + k * k * k * d[0], m * m * m * a[1] + 3 * m * m * k * b[1] + 3 * m * k * k * c2[1] + k * k * k * d[1]]; };
  if (u < .35) { const k = sm(seg(u, .05, .35)); [px, py] = bez(.08 + .84 * k); py -= 40; rot = .45 * Math.sin(k * Math.PI) ; }
  else if (u < .6) { const k = sm(seg(u, .38, .6)); px = 160 - k * 300; py = 88; }
  else if (u < .9) { const k = sm(seg(u, .6, .9)); px = -140; py = 88 - k * 196; }
  else { px = -120; py = -108; }
  x.save(); x.translate(px, py); x.rotate(rot); x.scale(.75, .75); teddy(t); x.restore();
}
// 4. a duck paddling on a round pond with rings of ripples
function pond(t) {
  oval(0, 96, 220, 48, 5);
  x.save(); x.beginPath(); x.ellipse(0, 96, 216, 44, 0, 0, TAU); x.clip();
  for (let j = 0; j < 3; j++) { const k = cyc(t + j * 80 / 3, 40); x.save(); x.globalAlpha *= 1 - k; x.beginPath(); x.ellipse(per(t, 6) * 60, 100, 40 + k * 150, 8 + k * 30, 0, 0, TAU); line(4, BK); x.restore(); }
  x.restore();
  grassTufts([-232, -200, 204, 236], 100);
  const dx = per(t, 6) * 60, bob = per(t, 80) * 3;
  x.save(); x.translate(dx, 70 + bob); x.scale(per(t + P / 24, 6) > 0 ? 1 : -1, 1);
  x.beginPath(); x.moveTo(-80, -10); x.bezierCurveTo(-76, 40, 70, 40, 74, -6); x.quadraticCurveTo(40, -30, 10, -20); x.quadraticCurveTo(-40, -40, -80, -10); x.closePath(); fill(); outline(5);
  x.beginPath(); x.moveTo(-40, -8); x.quadraticCurveTo(-6, 14, 30, -4); line(4, BK);
  oval(40, -58, 34, 32, 5); face(40, -62, .8, t, .9);
  x.beginPath(); x.ellipse(80, -54, 18, 8, 0, 0, TAU); fill(); outline(4);
  x.beginPath(); x.moveTo(36, -90); x.quadraticCurveTo(30, -106, 44, -108); line(4);
  x.restore();
}
// 5. a cat asleep on a park bench with a swishing tail
function cat(t, sleepy = true) {
  x.beginPath(); x.moveTo(60, 0); x.bezierCurveTo(110, -10 + per(t, 24) * 20, 120, -50 + per(t, 24) * 20, 100, -60 + per(t, 24) * 24); line(18); x.beginPath(); x.moveTo(60, 0); x.bezierCurveTo(110, -10 + per(t, 24) * 20, 120, -50 + per(t, 24) * 20, 100, -60 + per(t, 24) * 24); line(8, BK);
  const br = 1 + per(t, 48) * .03;
  x.save(); x.scale(1, br); oval(10, -20, 76, 34, 5); x.restore();
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(-58 + d * 18, -64); x.lineTo(-58 + d * 22, -96); x.lineTo(-58 + d * 2, -74); x.closePath(); fill(); outline(4); });
  oval(-58, -46, 38, 32, 5); face(-58, -48, .9, t, .2, sleepy);
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(-58 + d * 20, -38); x.lineTo(-58 + d * 44, -42); line(2.5, BK); });
  oval(-26, 10, 14, 8, 4); oval(38, 10, 14, 8, 4);
}
function bench(t) {
  ground(220, 136);
  [-150, 150].forEach(a => { x.beginPath(); x.moveTo(a, 136); x.lineTo(a, 40); line(12); x.beginPath(); x.moveTo(a, 136); x.lineTo(a, 40); line(4, BK); });
  box(-190, 24, 380, 22, 6, 5);
  box(-180, -40, 360, 18, 6, 5); box(-180, -76, 360, 18, 6, 5);
  [-120, 120].forEach(a => { x.beginPath(); x.moveTo(a, 24); x.lineTo(a, -76); line(8); x.beginPath(); x.moveTo(a, 24); x.lineTo(a, -76); line(3, BK); });
  x.save(); x.translate(-10, 20); cat(t); x.restore();
  zzz(t, -60, -60, 3);
}
// 6. a bunch of smiling balloons bobbing on their strings
function balloons(t) {
  ground(200, 136);
  // a little tuft where the strings are tied to a stone
  oval(0, 126, 40, 14, 4);
  const B = [[-110, -100, 52], [0, -150, 60], [110, -96, 52], [-52, -40, 40], [58, -34, 42]];
  B.forEach(([a, b, r], i) => { const dx = per(t + i * 17, 10 + i * 2) * 14, dy = per(t + i * 11, 14 + i * 2) * 10, px = a + dx, py = b + dy;
    x.beginPath(); x.moveTo(0, 118); x.quadraticCurveTo((px) * .6, (py + 118) / 2 + 30, px, py + r * 1.15); line(3);
    x.beginPath(); x.ellipse(px, py, r * .86, r, per(t + i * 7, 8) * .08, 0, TAU); fill(i % 2 ? BK : WH); outline(5, i % 2 ? WH : BK);
    x.beginPath(); x.moveTo(px - 7, py + r + 10); x.lineTo(px, py + r - 2); x.lineTo(px + 7, py + r + 10); x.closePath(); fill(i % 2 ? BK : WH); outline(3, i % 2 ? WH : BK);
    const fc = i % 2 ? WH : BK; const bl = ((t + i) % 6) > 5.82;
    [-1, 1].forEach(d => { if (bl) { x.beginPath(); x.moveTo(px + d * r * .28 - 5, py - r * .12); x.lineTo(px + d * r * .28 + 5, py - r * .12); line(3, fc); } else dot(px + d * r * .28, py - r * .12, r * .1, fc); });
    x.beginPath(); x.arc(px, py + r * .12, r * .22, .3, Math.PI - .3); line(3.5, fc);
    x.save(); x.globalAlpha *= .8; x.beginPath(); x.ellipse(px - r * .45, py - r * .45, r * .12, r * .22, .5, 0, TAU); fill(i % 2 ? WH : BK); x.restore(); });
}
// 7. a squirrel on a tree stump holding an acorn, tail fluffing
function squirrel(t) {
  ground(200, 136);
  // stump with rings
  x.beginPath(); x.moveTo(-90, 136); x.lineTo(-80, 40); x.lineTo(80, 40); x.lineTo(90, 136); x.closePath(); fill(); outline(5);
  oval(0, 40, 80, 18, 5); x.beginPath(); x.ellipse(0, 40, 50, 10, 0, 0, TAU); line(3, BK); x.beginPath(); x.ellipse(0, 40, 22, 5, 0, 0, TAU); line(3, BK);
  x.beginPath(); x.moveTo(-40, 80); x.lineTo(-44, 126); x.moveTo(30, 70); x.lineTo(34, 120); line(3, BK);
  // tail (big curl, fluffs a little)
  const f = 1 + per(t, 20) * .06;
  x.save(); x.translate(44, 0); x.scale(f, f);
  x.beginPath(); x.moveTo(0, 30); x.bezierCurveTo(90, 20, 100, -120, 20, -140); x.bezierCurveTo(-20, -140, -10, -90, 20, -90); x.bezierCurveTo(50, -80, 40, 0, -10, 10); x.closePath(); fill(); outline(5);
  x.beginPath(); x.moveTo(20, 10); x.bezierCurveTo(70, 0, 70, -100, 24, -116); line(3, BK);
  x.restore();
  oval(-6, -2, 38, 40, 5);                       // body
  oval(-10, 4, 18, 22, 0, BK); oval(-10, 4, 14, 18, 0, WH);
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(-14 + d * 14, -72); x.lineTo(-14 + d * 18, -98); x.lineTo(-14 + d * 2, -80); x.closePath(); fill(); outline(4); });
  oval(-14, -56, 34, 30, 5); face(-14, -58, .85, t, .6);
  // acorn held up to the mouth, nibble nibble
  const nib = sm(seg(cyc(t, 24), .2, .3)) - sm(seg(cyc(t, 24), .6, .7)), ny = -20 - nib * 12 + (nib > .5 ? per(t, 480) * 2 : 0);
  x.save(); x.translate(-14, ny); oval(0, 6, 14, 16, 4); x.beginPath(); x.ellipse(0, -8, 17, 9, 0, Math.PI, TAU); x.closePath(); fill(BK); outline(3, WH); x.beginPath(); x.moveTo(0, -16); x.lineTo(2, -24); line(3); x.restore();
  oval(-36, -14, 9, 12, 4); oval(8, -14, 9, 12, 4);
  oval(-24, 38, 14, 7, 4); oval(12, 38, 14, 7, 4);
}
// 8. a sandcastle rising out of a sandpit, next to a bucket and spade
function sandpit(t) {
  box(-220, 86, 440, 50, 10, 5);
  for (let k = 0; k < 12; k++) dot(-190 + k * 34, 112 + (k % 2) * 8, 3, BK);
  const u = cyc(t, 12), rise = sm(seg(u, .1, .4)) * (1 - sm(seg(u, .85, .98)));
  x.save(); x.beginPath(); x.rect(-220, -300, 440, 388); x.clip();
  x.translate(-40, 88 + (1 - rise) * 280);
  box(-90, -70, 180, 70, 4, 5);
  [-70, 0, 70].forEach(a => { box(a - 26, -130, 52, 64, 3, 5); for (let j = -1; j <= 1; j++) box(a + j * 17 - 7, -144, 14, 16, 2, 4); });
  box(-16, -40, 32, 40, 14, 0, BK);
  dot(-70, -100, 6, BK); dot(70, -100, 6, BK);
  x.beginPath(); x.moveTo(0, -144); x.lineTo(0, -190); line(4); x.beginPath(); x.moveTo(0, -190); x.lineTo(34 + per(t, 60) * 4, -180); x.lineTo(0, -168); x.closePath(); fill(); outline(3);
  face(0, -102, .6, t, .4);
  x.restore();
  // bucket + spade
  x.save(); x.translate(150, 90); x.beginPath(); x.moveTo(-34, -50); x.lineTo(34, -50); x.lineTo(26, 20); x.lineTo(-26, 20); x.closePath(); fill(); outline(5);
  x.beginPath(); x.moveTo(-30, -20); x.lineTo(30, -20); line(4, BK); x.beginPath(); x.arc(0, -50, 34, Math.PI, 0); line(4); x.restore();
  x.save(); x.translate(200, 60); x.rotate(.3 + per(t, 12) * .05); box(-5, -70, 10, 70, 3, 3); x.beginPath(); x.moveTo(-20, 0); x.lineTo(20, 0); x.lineTo(14, 34); x.quadraticCurveTo(0, 44, -14, 34); x.closePath(); fill(); outline(4); x.restore();
}
// 9. a lamp post with softly pulsing light rings, a snail gliding past
function lampPost(t) {
  ground(210, 136);
  // post
  x.beginPath(); x.moveTo(-40, 160); x.lineTo(40, 160); x.lineTo(20, 124); x.lineTo(-20, 124); x.closePath(); fill(); outline(5);
  x.beginPath(); x.moveTo(0, 126); x.lineTo(0, -120); line(18); x.beginPath(); x.moveTo(0, 126); x.lineTo(0, -120); line(6, BK);
  // lamp head
  x.beginPath(); x.moveTo(-40, -120); x.lineTo(40, -120); x.lineTo(28, -190); x.lineTo(-28, -190); x.closePath(); fill(); outline(5);
  x.beginPath(); x.moveTo(-52, -190); x.lineTo(52, -190); x.lineTo(0, -226); x.closePath(); fill(); outline(5); dot(0, -232, 8);
  x.beginPath(); x.moveTo(-24, -128); x.lineTo(24, -128); x.lineTo(16, -180); x.lineTo(-16, -180); x.closePath(); fill(BK);
  face(0, -156, .6, t, .7);
  for (let j = 0; j < 3; j++) { const k = cyc(t + j * 80 / 3, 30); x.save(); x.globalAlpha *= (1 - k) * .8; x.beginPath(); x.arc(0, -156, 64 + k * 56, 0, TAU); line(4); x.restore(); }
  // snail gliding along the ground
  const k = cyc(t, 4), sx = 200 - k * 400;
  x.save(); x.translate(sx, 118); x.scale(-1, 1);
  x.beginPath(); x.moveTo(-50, 14); x.quadraticCurveTo(0, 20, 50, 14); x.quadraticCurveTo(60, -4, 44, -8); x.lineTo(-40, 0); x.closePath(); fill(); outline(4);
  disc(-4, -22, 30, 4); x.beginPath(); for (let a = 0; a < 12; a += .2) { const r = 26 - a * 2; x.lineTo(-4 + Math.cos(a) * r, -22 + Math.sin(a) * r); } line(3.5, BK);
  x.beginPath(); x.moveTo(42, -6); x.lineTo(48, -34); x.moveTo(50, -6); x.lineTo(62, -30); line(3.5); dot(48, -36, 5); dot(62, -32, 5); dot(48, -36, 2.5, BK); dot(62, -32, 2.5, BK);
  x.restore();
}
// 10. a pinwheel spinning in a flower pot
function pinwheel(t) {
  ground(190, 136);
  x.beginPath(); x.moveTo(-70, 40); x.lineTo(70, 40); x.lineTo(54, 136); x.lineTo(-54, 136); x.closePath(); fill(); outline(5);
  box(-80, 26, 160, 24, 6, 5); face(0, 86, .9, t, .3);
  x.beginPath(); x.moveTo(0, 30); x.lineTo(0, -120); line(9); x.beginPath(); x.moveTo(0, 30); x.lineTo(0, -120); line(3, BK);
  [-1, 1].forEach(d => { x.save(); x.translate(d * 10, 4); x.rotate(d * .6); oval(d * 24, 0, 26, 10, 4); x.restore(); });
  x.save(); x.translate(0, -130); x.rotate(TAU * cyc(t, 36));
  for (let k = 0; k < 4; k++) { x.save(); x.rotate(k * TAU / 4); x.beginPath(); x.moveTo(0, 0); x.lineTo(96, 0); x.quadraticCurveTo(90, -70, 0, -96); x.closePath(); fill(k % 2 ? BK : WH); outline(5, k % 2 ? WH : BK); x.restore(); }
  disc(0, 0, 12, 4);
  x.restore();
}

// background: little round bushes in the bottom corners + twinkling stars at the sides
const TDY = +(process.env.THUMBDY || 0);
function bg(t) {
  [[44, 496, 40], [112, 510, 30], [852, 510, 32], [918, 496, 40]].forEach(([a, b, r], i) => { x.save(); x.translate(a, b + per(t + i * 13, 10) * 2);
    x.beginPath(); x.arc(-r * .5, 0, r * .7, 0, TAU); x.arc(r * .5, 0, r * .7, 0, TAU); x.arc(0, -r * .4, r * .8, 0, TAU); fill(); x.restore(); });
  [[60, 150], [120, 250], [50, 360], [900, 150], [840, 250], [910, 360], [130, 60], [830, 60]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 23, 14 + i % 3 * 2); x.save(); x.globalAlpha *= k; starP(a, b, 6 + k * 5); x.restore(); });
}
// outro: the bench cat and the swing bunny asleep under the moon
function sleepyEnd(t) {
  crescent(60, -190, 34); fill(); sleepyEye(44, -190, 5, 3);
  [[-300, -150], [-200, -200], [260, -190], [360, -90]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 19, 14 + i * 2); x.save(); x.globalAlpha *= k; starP(a, b, 8 + k * 5); x.restore(); });
  ground(330, 136);
  x.save(); x.translate(-150, 110); x.scale(.9, .9); cat(t, true); x.restore();
  x.save(); x.translate(170, 118); x.scale(.8, .8); bunny(t, true); x.restore();
  zzz(t, -200, -30, 2); zzz(t + 30, 210, -120, 2);
}
const up = f => t => { x.translate(0, -6 + TDY); f(t); };
L.scene({
  seed: 6060,
  figs: [[up(t => { x.translate(0, 10); swing(t); }), .78, 'sway'], [up(t => { x.translate(0, 0); seesaw(t); }), .8, 'sway'], [up(t => { x.translate(0, 10); slide(t); }), .8, 'sway'],
         [up(t => { x.translate(0, 0); pond(t); }), .8, 'sway'], [up(t => { x.translate(0, 0); bench(t); }), .8, 'sway'], [up(t => { x.translate(0, 20); balloons(t); }), .78, 'sway'],
         [up(t => { x.translate(0, 10); squirrel(t); }), .8, 'sway'], [up(t => { x.translate(0, 0); sandpit(t); }), .8, 'sway'], [up(t => { x.translate(0, 64); x.scale(.86, .86); lampPost(t); }), .76, 'sway'],
         [up(t => { x.translate(0, 10); pinwheel(t); }), .8, 'sway']],
  bg, end: up(sleepyEnd), scale: 1.45,
});
