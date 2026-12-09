// Daily B&W sensory #35 (THEMES #36): Sleepy Bedroom – white bedtime figures with happy/sleepy faces on black:
// a round night-light glowing with soft pulsing rays, a puffy pillow with corner tassels puffing gently, a pair of slippers with
// pompoms wiggling and hopping in turn, an alarm clock fast asleep with tiny z's (no ringing), a bedtime picture book whose page
// turns over and back again, a rocking chair with a smiling cushion rocking on its runners, a toy box whose lid lifts so a teddy
// peeks out, a hanging cot mobile with stars and moons turning around a smiling cloud, a window with twinkling stars and a moon while
// the curtains sway, and a bunny in a striped nightcap with a swinging pompom who yawns now and then.
// Background: twinkling stars and sparkles at the sides, a floor line with a soft round rug along the bottom.
// Outro: the pillow and the bunny asleep side by side under a crescent moon, z z z.
// All figures are new drawings for this video (own design, no existing characters). Everything periodic in P = 240 s.
const C = require('../lib/common'), L = require('../lib/bwlong');
const { x } = C;
const { per, TAU, WH, BK, dot, ell, line, eye, smile, hash } = L;
const P = L.P;

const sleepyEye = (cx, cy, r, lw = 5, col = BK) => { x.beginPath(); x.arc(cx, cy, r, .2, Math.PI - .2); line(lw, col); };
const cheek = (cx, cy, r = 7) => { x.save(); x.globalAlpha *= .45; dot(cx, cy, r, BK); x.restore(); };
const cyc = (t, n) => (((t * n / P) % 1) + 1) % 1;
const clamp01 = v => Math.max(0, Math.min(1, v));
const fill = (col = WH) => { x.fillStyle = col; x.fill(); };
const outline = (lw = 5, col = BK) => { x.lineWidth = lw; x.strokeStyle = col; x.lineJoin = 'round'; x.stroke(); };
const oval = (cx, cy, rx, ry, rot = 0, lw = 5) => { ell(cx, cy, rx, ry, WH, rot); x.beginPath(); x.ellipse(cx, cy, rx, ry, rot, 0, TAU); outline(lw); };
const disc = (cx, cy, r, lw = 5) => { dot(cx, cy, r); x.beginPath(); x.arc(cx, cy, r, 0, TAU); outline(lw); };
const box = (x0, y0, w, h, r = 8, lw = 5) => { x.beginPath(); x.roundRect(x0, y0, w, h, r); fill(); outline(lw); };
const face = (cx, cy, s, t, ph) => { eye(cx - 14 * s, cy - 4 * s, 6 * s, t, ph); eye(cx + 14 * s, cy - 4 * s, 6 * s, t, ph + .25);
  smile(cx, cy + 6 * s, 9 * s, 4 * s); cheek(cx - 26 * s, cy + 8 * s, 5 * s); cheek(cx + 26 * s, cy + 8 * s, 5 * s); };
const sleepFace = (cx, cy, s, col = BK) => { sleepyEye(cx - 14 * s, cy - 4 * s, 7 * s, 4 * s, col); sleepyEye(cx + 14 * s, cy - 4 * s, 7 * s, 4 * s, col);
  x.beginPath(); x.arc(cx, cy + 8 * s, 7 * s, .3, Math.PI - .3); line(4 * s, col); cheek(cx - 26 * s, cy + 8 * s, 5 * s); cheek(cx + 26 * s, cy + 8 * s, 5 * s); };
const zzz = (t, px, py, n = 3) => { for (let i = 0; i < n; i++) { const k = cyc(t + i * 80 / n, 60); x.save(); x.globalAlpha *= Math.sin(Math.PI * k);
  x.font = C.FONT(22 + i * 6); x.fillStyle = WH; x.textAlign = 'center'; x.fillText('z', px + k * 22, py - k * 60); x.restore(); } };
function sparkle(cx, cy, r, col = WH) {
  x.beginPath(); x.moveTo(cx, cy - r); x.quadraticCurveTo(cx, cy, cx + r, cy); x.quadraticCurveTo(cx, cy, cx, cy + r);
  x.quadraticCurveTo(cx, cy, cx - r, cy); x.quadraticCurveTo(cx, cy, cx, cy - r); fill(col);
}
function star5(cx, cy, r, rot = 0) {
  x.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + rot + k * Math.PI / 5, rr = k % 2 ? r * .45 : r; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.closePath();
}
function crescent(cx, cy, r) { x.beginPath(); x.arc(cx, cy, r, .6, TAU - .6 + .001); x.arc(cx + r * .48, cy - r * .22, r * .82, TAU - .9, .9, true); x.closePath(); }

// 1. round night-light glowing with soft pulsing rays
function nightLight(t) {
  const g = .5 + .5 * per(t, 24);
  // soft glow halo
  for (let i = 0; i < 3; i++) { x.save(); x.globalAlpha *= (.08 + .06 * g) * (3 - i) / 3; dot(0, -14, 96 + i * 14 + g * 6); x.restore(); }
  // rays
  for (let k = 0; k < 12; k++) { const a = k * TAU / 12 + .13, l = 14 + 10 * (.5 + .5 * Math.sin(t * TAU * 12 / P + k * 1.7));
    if (Math.sin(a) > .55) continue;      // no rays down into the base
    x.save(); x.translate(0, -14); x.rotate(a); x.beginPath(); x.moveTo(102, 0); x.lineTo(102 + l, 0); line(6); x.restore(); }
  // base with plug prongs
  x.beginPath(); x.moveTo(-26, 118); x.lineTo(-26, 138); x.moveTo(26, 118); x.lineTo(26, 138); line(9, BK); x.beginPath(); x.moveTo(-26, 118); x.lineTo(-26, 138); x.moveTo(26, 118); x.lineTo(26, 138); line(5);
  box(-58, 62, 116, 58, 14, 5);
  star5(0, 92, 14); fill(BK);
  // glowing globe
  disc(0, -14, 88, 5);
  x.beginPath(); x.arc(0, -14, 74, Math.PI * 1.15, Math.PI * 1.45); line(5, BK);
  face(0, 0, 1.45, t, .3);
}

// 2. puffy pillow with corner tassels, puffing gently
function pillowShape() { x.beginPath(); x.moveTo(-170, -92); x.quadraticCurveTo(0, -72, 170, -92); x.quadraticCurveTo(148, 0, 170, 92); x.quadraticCurveTo(0, 74, -170, 92); x.quadraticCurveTo(-148, 0, -170, -92); x.closePath(); }
function pillow(t, asleep = false) {
  const p = per(t, 20);
  x.save(); x.scale(1 + .025 * p, 1 + .045 * p);
  pillowShape(); fill(); outline(5);
  // stitched seam inset
  x.save(); x.setLineDash([10, 9]); x.beginPath(); x.moveTo(-148, -72); x.quadraticCurveTo(0, -55, 148, -72); x.quadraticCurveTo(130, 0, 148, 72); x.quadraticCurveTo(0, 56, -148, 72); x.quadraticCurveTo(-130, 0, -148, -72); line(3, BK); x.restore();
  // corner tassels
  [[-170, -92], [170, -92], [170, 92], [-170, 92]].forEach(([a, b]) => { disc(a + Math.sign(a) * 6, b + Math.sign(b) * 6, 11, 4); });
  // little puff lines
  if (!asleep) for (let s = -1; s <= 1; s += 2) { x.save(); x.globalAlpha *= clamp01(p); x.beginPath(); x.arc(s * 196, 0, 18, s > 0 ? -.7 : Math.PI - .7, s > 0 ? .7 : Math.PI + .7); line(4); x.restore(); }
  if (asleep) sleepFace(0, 4, 1.7); else face(0, 4, 1.7, t, 1.2);
  x.restore();
}

// 3. pair of slippers with pompoms, wiggling and hopping in turn
function slipper(t, ph) {
  const k = cyc(t + ph, 30), hop = Math.max(0, Math.sin(k * TAU)), wig = Math.sin(k * TAU * 2) * .08;
  x.save(); x.translate(0, 30 - hop * 22); x.rotate(-hop * .12 + wig);
  box(-86, 24, 172, 22, 11, 5);
  x.beginPath(); x.moveTo(-80, 26); x.quadraticCurveTo(-78, -6, -40, -8); x.bezierCurveTo(-10, -50, 70, -50, 84, 0); x.quadraticCurveTo(90, 20, 80, 26); x.closePath(); fill(); outline(5);
  ell(-56, 8, 22, 8, BK);                                   // opening at the heel
  x.beginPath(); x.moveTo(-30, 24); x.quadraticCurveTo(-36, 0, -40, -6); line(3.5, BK);
  disc(30, -42, 17, 4); for (let i = 0; i < 5; i++) { x.save(); x.translate(30, -42); x.rotate(i * TAU / 5 + .3); x.beginPath(); x.moveTo(5, 0); x.lineTo(12, 0); line(2.5, BK); x.restore(); }
  face(42, -2, .78, t, ph * .1);
  x.restore();
}
function slippers(t) { x.save(); x.translate(-96, 0); slipper(t, 0); x.restore(); x.save(); x.translate(96, 0); slipper(t, P / 60); x.restore();
  x.beginPath(); x.moveTo(-200, 82); x.quadraticCurveTo(0, 92, 200, 82); line(4); }

// 4. alarm clock fast asleep, tiny z's (no ringing)
function alarmClock(t) {
  const br = per(t, 20);
  x.save(); x.translate(0, 110); x.scale(1 + br * .012, 1 + br * .02); x.translate(0, -110);
  // legs
  [-1, 1].forEach(s => { x.beginPath(); x.moveTo(s * 56, 70); x.lineTo(s * 74, 108); line(13, BK); x.beginPath(); x.moveTo(s * 56, 70); x.lineTo(s * 74, 108); line(7); disc(s * 76, 110, 9, 4); });
  // bells + hammer
  [-1, 1].forEach(s => { x.save(); x.translate(s * 60, -78); x.rotate(s * .62); x.beginPath(); x.arc(0, 0, 34, Math.PI, 0); x.closePath(); fill(); outline(5); disc(0, -36, 7, 3.5); x.restore(); });
  x.beginPath(); x.moveTo(0, -96); x.lineTo(0, -116); line(9, BK); x.beginPath(); x.moveTo(0, -96); x.lineTo(0, -116); line(4); disc(0, -120, 9, 4);
  disc(0, 0, 100, 5);
  x.beginPath(); x.arc(0, 0, 86, 0, TAU); line(3.5, BK);
  for (let k = 0; k < 12; k++) { const a = k * TAU / 12; dot(Math.cos(a) * 75, Math.sin(a) * 75, k % 3 ? 3 : 5, BK); }
  // small dial with slowly moving hands
  x.beginPath(); x.arc(0, -36, 30, 0, TAU); line(3, BK);
  const hm = t * TAU * 8 / P, hh = t * TAU * 2 / P;
  x.save(); x.translate(0, -36); x.rotate(hh); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -16); line(5, BK); x.restore();
  x.save(); x.translate(0, -36); x.rotate(hm); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -24); line(3.5, BK); x.restore(); dot(0, -36, 5, BK);
  sleepFace(0, 26, 1.4);
  x.restore();
  zzz(t, 118, -30);
}

// 5. bedtime picture book, a page turns over and back again
function pageShape(s) { x.beginPath(); x.moveTo(0, -88); x.quadraticCurveTo(s * 80, -108, s * 176, -94); x.lineTo(s * 176, 92); x.quadraticCurveTo(s * 80, 78, 0, 98); x.closePath(); }
function book(t) {
  const k = cyc(t, 12);
  const turn = k < .2 ? 0 : k < .42 ? (k - .2) / .22 : k < .7 ? 1 : k < .92 ? 1 - (k - .7) / .22 : 0, th = (1 - Math.cos(turn * Math.PI)) / 2 * Math.PI;
  x.save(); x.rotate(per(t, 12) * .03);
  // cover
  x.beginPath(); x.moveTo(0, -78); x.quadraticCurveTo(-90, -100, -192, -86); x.lineTo(-192, 108); x.quadraticCurveTo(-90, 94, 0, 114); x.quadraticCurveTo(90, 94, 192, 108); x.lineTo(192, -86); x.quadraticCurveTo(90, -100, 0, -78); x.closePath(); fill(); outline(5);
  x.beginPath(); x.moveTo(-186, 100); x.quadraticCurveTo(-90, 86, 0, 106); x.quadraticCurveTo(90, 86, 186, 100); line(3, BK);
  pageShape(-1); fill(); outline(5); pageShape(1); fill(); outline(5);
  // ribbon bookmark
  x.beginPath(); x.moveTo(-6, 98); x.lineTo(-10, 140); x.lineTo(0, 132); x.lineTo(10, 140); x.lineTo(6, 98); x.closePath(); fill(); outline(4);
  // pictures on the pages
  star5(-128, -54, 18, per(t, 8) * .2); fill(BK);
  crescent(124, -54, 18); fill(BK);
  for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(-150, 46 + i * 14); x.lineTo(-40 + (i === 2 ? -40 : 0), 50 + i * 14); line(3, BK); }
  for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(40, 52 + i * 14); x.lineTo(150 - (i === 2 ? 40 : 0), 48 + i * 14); line(3, BK); }
  // face across the spread
  eye(-62, -8, 9, t, 2.0); eye(62, -8, 9, t, 2.25);
  x.beginPath(); x.arc(0, 4, 26, .5, Math.PI - .5); line(5, BK); cheek(-92, 16, 8); cheek(92, 16, 8);
  // the turning page (from the right page over to the left and back)
  if (turn > 0 && turn < 1) {
    const c = Math.cos(th); x.save(); x.scale(c, 1); x.translate(0, -Math.sin(th) * 6);
    pageShape(1); fill(); outline(5 / Math.max(.3, Math.abs(c)));
    if (Math.abs(c) > .25) { x.save(); x.scale(c < 0 ? -1 : 1, 1); if (c > 0) { crescent(124, -54, 18); fill(BK); } else { star5(-128, -54, 18); fill(BK); } x.restore(); }
    x.restore();
  }
  x.restore();
}

// 6. rocking chair with a smiling cushion, rocking on its runners
function rockingChair(t) {
  const a = per(t, 24) * .11;
  x.save(); x.translate(0, 126); x.rotate(a); x.translate(0, -126);
  // runners
  x.beginPath(); x.moveTo(-170, 108); x.quadraticCurveTo(0, 150, 170, 108); line(14, BK); x.beginPath(); x.moveTo(-170, 108); x.quadraticCurveTo(0, 150, 170, 108); line(8);
  // legs
  [[-84, 26, -96, 124], [74, 26, 86, 124]].forEach(([a1, b1, a2, b2]) => { x.beginPath(); x.moveTo(a1, b1); x.lineTo(a2, b2); line(14, BK); x.beginPath(); x.moveTo(a1, b1); x.lineTo(a2, b2); line(8); });
  // back panel with slots
  x.save(); x.translate(-88, 20); x.rotate(-.16);
  box(-34, -146, 68, 150, 22, 5);
  for (let i = -1; i <= 1; i++) { x.beginPath(); x.roundRect(i * 18 - 4, -112, 8, 92, 4); fill(BK); }
  x.restore();
  // seat + arm rest
  box(-102, 8, 196, 24, 10, 5);
  x.beginPath(); x.moveTo(70, 10); x.lineTo(70, -36); line(12, BK); x.beginPath(); x.moveTo(70, 10); x.lineTo(70, -36); line(6);
  box(-80, -48, 172, 18, 9, 5);
  // cushion with a face on the seat
  x.beginPath(); x.ellipse(-4, -14, 62, 34, 0, 0, TAU); fill(); outline(5);
  face(-4, -14, .95, t, 3.1);
  x.restore();
}

// 7. toy box: the two lid flaps lift and a teddy peeks out in between
function toyBox(t) {
  const lift = clamp01(-L.perc(t, 20) * 1.4) ** .8, peek = clamp01((lift - .3) / .7);
  // teddy rising from the box (drawn first, the box front hides the lower part)
  if (peek > 0) { x.save(); x.translate(0, 40 - peek * 100);
    disc(-38, -38, 19, 5); disc(38, -38, 19, 5); dot(-38, -38, 9, BK); dot(38, -38, 9, BK);
    disc(0, 0, 50, 5); oval(0, 16, 20, 14, 0, 4); dot(0, 10, 6, BK);
    eye(-18, -10, 6, t, 4.1); eye(18, -10, 6, t, 4.35); x.beginPath(); x.arc(0, 18, 7, .3, Math.PI - .3); line(3.5, BK);
    x.restore(); }
  box(-130, 0, 260, 130, 10, 5);
  // stars on the front + face
  [[-96, 30], [96, 30], [-96, 100], [96, 100]].forEach(([a, b], i) => { star5(a, b, 13, i * .4); fill(BK); });
  face(0, 72, 1.25, t, 1.6);
  // teddy paws on the rim
  if (peek > .85) { x.save(); x.globalAlpha *= clamp01((peek - .85) / .1); oval(-30, -2, 16, 11, 0, 4); oval(30, -2, 16, 11, 0, 4); x.restore(); }
  // two lid flaps hinged at the sides
  [-1, 1].forEach(s => { x.save(); x.translate(s * 132, 0); x.rotate(s * lift * 1.15);
    x.beginPath(); x.roundRect(s > 0 ? -136 : 2, -22, 134, 24, 8); fill(); outline(5);
    box(s > 0 ? -34 : 6, -30, 28, 10, 5, 3.5); x.restore(); });
}

// 8. hanging cot mobile with stars and moons turning around a smiling cloud
function mobile(t) {
  x.translate(0, 16);   // keep the hook well below the top edge
  const rot = t * TAU * 4 / P, n = 5;
  const items = [...Array(n).keys()].map(i => { const a = rot + i * TAU / n; return { i, a, z: Math.sin(a), xx: Math.cos(a) * 150 }; }).sort((p, q) => p.z - q.z);
  const item = it => { const yy = -64 + it.z * 20, drop = 82 + (it.i % 2) * 34, bob = Math.sin(t * TAU * 10 / P + it.i) * 5, s = .85 + .15 * it.z;
    x.beginPath(); x.moveTo(it.xx, yy); x.lineTo(it.xx, yy + drop + bob - 24 * s); line(2.5);
    x.save(); x.translate(it.xx, yy + drop + bob); x.scale(s, s); x.rotate(Math.sin(t * TAU * 6 / P + it.i) * .15);
    if (it.i % 2) { crescent(0, 0, 32); fill(); outline(4); dot(-10, -2, 4, BK); }
    else { star5(0, 0, 34); fill(); outline(4); dot(-7, -1, 3.5, BK); dot(7, -1, 3.5, BK); }
    x.restore(); };
  // hook + string
  x.beginPath(); x.arc(0, -150, 9, 0, TAU); line(4); x.beginPath(); x.moveTo(0, -141); x.lineTo(0, -116); line(3);
  // ring of the arms
  items.filter(it => it.z < 0).forEach(item);
  x.beginPath(); x.ellipse(0, -64, 150, 20, 0, Math.PI, TAU); line(4);
  // cloud hub with a face
  x.beginPath(); x.arc(-34, -78, 28, Math.PI * .6, Math.PI * 1.6); x.arc(0, -96, 34, Math.PI * 1.05, Math.PI * 1.95); x.arc(34, -78, 28, Math.PI * 1.4, Math.PI * .4); x.closePath(); fill(); outline(5);
  face(0, -74, .9, t, 2.7);
  x.beginPath(); x.ellipse(0, -64, 150, 20, 0, 0, Math.PI); line(4);
  items.filter(it => it.z >= 0).forEach(item);
}

// 9. window with twinkling stars and a moon, curtains swaying
function windowView(t) {
  x.translate(0, 10);   // keep the curtain rod well below the top edge
  const sw = per(t, 16);
  // window frame + night sky
  box(-122, -118, 244, 232, 10, 5);
  x.beginPath(); x.rect(-106, -102, 212, 200); fill(BK);
  x.save(); x.beginPath(); x.rect(-106, -102, 212, 200); x.clip();
  for (let i = 0; i < 9; i++) { const tw = .5 + .5 * per(t + i * 13, 10 + (i % 3) * 4), sx = -90 + hash(i + 501) * 180, sy = -86 + hash(i + 533) * 170;
    if (sx > 10 && sy < -10) continue;
    x.save(); x.globalAlpha *= .35 + .65 * tw; if (i % 2) sparkle(sx, sy, 6 + tw * 4); else dot(sx, sy, 2.5); x.restore(); }
  x.save(); x.translate(56, -52); x.rotate(per(t, 8) * .08); crescent(0, 0, 32); fill(); sleepyEye(-12, -2, 6, 3); x.restore();
  x.restore();
  x.beginPath(); x.moveTo(0, -102); x.lineTo(0, 98); x.moveTo(-106, -2); x.lineTo(106, -2); line(14, WH); x.beginPath(); x.rect(-106, -102, 212, 200); line(4, BK);
  // sill
  box(-142, 108, 284, 18, 6, 5);
  // curtains (left + right, swaying at the bottom)
  [-1, 1].forEach(s => { const d = sw * s * 12;
    const path = () => { x.beginPath(); x.moveTo(s * 196, -132); x.lineTo(s * 96, -132); x.quadraticCurveTo(s * 70 + d * .3, 0, s * 120 + d, 140); x.lineTo(s * 200 + d * .5, 140); x.quadraticCurveTo(s * 190, 0, s * 196, -132); x.closePath(); };
    path(); fill(); outline(5);
    for (let f = 1; f <= 2; f++) { const fx = s * (96 + f * 34); x.beginPath(); x.moveTo(fx, -122); x.quadraticCurveTo(fx - s * 14 + d * .3, 0, fx + s * 8 + d * .9, 132); line(3.5, BK); }
    // tie-back with a dot
    disc(s * 140 + d * .3, 30, 10, 4);
  });
  // curtain rod with rings
  x.beginPath(); x.moveTo(-210, -138); x.lineTo(210, -138); line(12, BK); x.beginPath(); x.moveTo(-210, -138); x.lineTo(210, -138); line(6);
  disc(-214, -138, 10, 4); disc(214, -138, 10, 4);
  for (let k = 0; k < 6; k++) { const s = k < 3 ? -1 : 1, rx = s * (106 + (k % 3) * 40); x.beginPath(); x.arc(rx, -136, 7, 0, TAU); line(3, BK); }
}

// 10. bunny in a striped nightcap, yawning now and then
function bunny(t, asleep = false) {
  const k = cyc(t, 20), yw = asleep ? 0 : (k > .55 && k < .8 ? Math.sin(Math.PI * (k - .55) / .25) : 0), sw = per(t, 30);
  // body + feet
  oval(0, 104, 84, 60, 0, 5); oval(-48, 156, 30, 13, 0, 4); oval(48, 156, 30, 13, 0, 4);
  oval(0, 112, 44, 34, 0, 3); // tummy
  x.save(); x.rotate(-.06 * yw);
  // ear sticking out from under the cap
  oval(38, -96, 20, 42, .32, 5); ell(38, -94, 9, 28, BK, .32);
  disc(0, -6, 78, 5);
  // nightcap with a floppy tip and a swinging pompom
  const tipX = -128 + sw * 8, tipY = -12 + Math.abs(sw) * 4;
  const cap = () => { x.beginPath(); x.moveTo(-80, -26); x.lineTo(54, -62); x.quadraticCurveTo(28, -126, -38, -112); x.quadraticCurveTo(-104, -94, tipX + 8, tipY - 8); x.lineTo(tipX + 20, tipY - 4); x.quadraticCurveTo(-92, -58, -80, -26); x.closePath(); };
  cap(); fill(); outline(5);
  x.save(); cap(); x.clip(); for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(-140 + i * 44, -150); x.lineTo(-90 + i * 44, 0); line(10, BK); } x.restore();
  cap(); outline(5);
  x.beginPath(); x.moveTo(-84, -26); x.lineTo(58, -64); line(18, BK); x.beginPath(); x.moveTo(-84, -26); x.lineTo(58, -64); line(10);
  disc(tipX + 12, tipY + 8, 17, 4);
  // face
  if (asleep || yw > .25) { sleepyEye(-26, 2, 9, 5); sleepyEye(26, 2, 9, 5); } else { eye(-26, 0, 9, t, 3.4); eye(26, 0, 9, t, 3.65); }
  x.beginPath(); x.moveTo(-6, 20); x.lineTo(6, 20); x.lineTo(0, 27); x.closePath(); fill(BK);
  [-1, 1].forEach(s => { x.beginPath(); x.moveTo(s * 22, 28); x.lineTo(s * 52, 24); x.moveTo(s * 22, 33); x.lineTo(s * 50, 36); line(2.5, BK); });
  cheek(-46, 18, 7); cheek(46, 18, 7);
  if (yw > .05) ell(0, 42 + yw * 4, 8 + yw * 8, 4 + yw * 16, BK);
  else { x.beginPath(); x.arc(-6, 30, 6, .2, Math.PI - .2); x.moveTo(12, 30); x.arc(6, 30, 6, .2, Math.PI - .2); line(3.5, BK); }
  x.restore();
  // paws (one lifts to the mouth while yawning)
  oval(-46 - yw * 6, 82 - yw * 38, 20, 15, 0, 4); oval(44, 82, 20, 15, 0, 4);
}

function bg(t) {
  for (let i = 0; i < 16; i++) { const tw = .5 + .5 * per(t + i * 11, 8 + (i % 4) * 4), side = i % 2 ? 1 : -1;
    const sx = 480 + side * (310 + hash(i + 171) * 150), sy = 30 + hash(i + 207) * 330;
    x.save(); x.globalAlpha *= .3 + .7 * tw;
    if (i % 4 === 0) { star5(sx, sy, 6 + tw * 3, i); fill(); } else if (i % 4 === 2) sparkle(sx, sy, 5 + tw * 3); else dot(sx, sy, 2);
    x.restore(); }
  // a few slow drifting dream dots
  for (let i = 0; i < 6; i++) { const k = cyc(t + hash(i + 15) * P, 6 + (i % 3)), side = i % 2 ? 1 : -1;
    const bx = 480 + side * (330 + hash(i + 39) * 110) + Math.sin(k * TAU + i) * 12, by = 450 - k * 380;
    x.save(); x.globalAlpha *= Math.sin(Math.PI * k) * .5; dot(bx, by, 3 + (i % 3)); x.restore(); }
  // floor line with floorboard ticks and a soft round rug
  x.beginPath(); x.moveTo(0, 470); x.lineTo(960, 470); line(3);
  x.save(); x.globalAlpha *= .5; for (let i = 0; i < 12; i++) { const fx = 40 + i * 80 + (i % 2) * 20; x.beginPath(); x.moveTo(fx, 482); x.lineTo(fx, 530); line(2); } x.restore();
  x.save(); x.beginPath(); x.ellipse(480, 504, 230, 22, 0, 0, TAU); line(3); x.setLineDash([8, 8]); x.beginPath(); x.ellipse(480, 504, 206, 14, 0, 0, TAU); line(2.5); x.restore();
}

// outro: the pillow and the bunny asleep side by side under a crescent moon
function sleepyEnd(t) {
  x.save(); x.translate(240, -136); crescent(0, 0, 46); fill(); sleepyEye(-18, 0, 7, 3.5); x.restore();
  [[-230, -150], [-160, -96], [150, -70], [40, -150]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 19, 14 + i * 2); x.save(); x.globalAlpha *= k; if (i % 2) { star5(a, b, 7 + k * 5); fill(); } else sparkle(a, b, 6 + k * 6); x.restore(); });
  x.save(); x.translate(-100, 92); x.scale(.62, .62); pillow(t, true); x.restore();
  x.save(); x.translate(130, 60); x.scale(.56, .56); bunny(t, true); x.restore();
  x.beginPath(); x.moveTo(-260, 162); x.lineTo(260, 162); line(5);
  zzz(t, 210, -10);
}

const TDY = +(process.env.THUMBDY || 0);   // thumbnail only: move the figure down below the title
const up = f => t => { x.translate(0, -24 + TDY); f(t); };
L.scene({
  seed: 3636,
  figs: [[up(nightLight), .84, 'sway'], [up(pillow), .80, 'float'], [up(slippers), .92, 'sway'], [up(alarmClock), .84, 'sway'], [up(book), .82, 'sway'],
         [up(rockingChair), .84, 'sway'], [up(toyBox), .86, 'sway'], [up(mobile), .86, 'sway'], [up(windowView), .80, 'sway'], [up(bunny), .80, 'sway']],
  bg, end: up(sleepyEnd), scale: 1.3,
});
