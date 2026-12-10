// Daily B&W sensory #36 (THEMES #39): Hot Air Balloons – white sky figures with happy faces on black:
// a striped hot-air balloon with a smiling envelope and a little basket, a polka-dot balloon with a bear cub waving from the basket,
// a puffy cloud that puffs its cheeks and blows a soft breeze, two little birds flying side by side flapping in turn,
// a smiling sun peeking out from behind a cloud with slowly turning rays, a striped rainbow arc resting on two clouds,
// a diamond kite with a bow tail that wiggles, a windmill on a little hill with slowly turning sails,
// a paper plane looping with a dotted trail, and a round little airship (electric, quiet propeller) with a smiling face.
// Background: drifting cloud puffs and twinkling dots at the sides, soft rolling hills along the bottom.
// Outro: two balloons asleep side by side under a crescent moon, z z z.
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
const box = (x0, y0, w, h, r = 8, lw = 5) => { x.beginPath(); x.roundRect(x0, y0, w, h, r); fill(); outline(lw); };
const face = (cx, cy, s, t, ph) => { eye(cx - 14 * s, cy - 4 * s, 6 * s, t, ph); eye(cx + 14 * s, cy - 4 * s, 6 * s, t, ph + .25);
  smile(cx, cy + 6 * s, 9 * s, 4 * s); cheek(cx - 26 * s, cy + 8 * s, 5 * s); cheek(cx + 26 * s, cy + 8 * s, 5 * s); };
const sleepFace = (cx, cy, s) => { sleepyEye(cx - 14 * s, cy - 4 * s, 7 * s, 4 * s); sleepyEye(cx + 14 * s, cy - 4 * s, 7 * s, 4 * s);
  x.beginPath(); x.arc(cx, cy + 8 * s, 7 * s, .3, Math.PI - .3); line(4 * s, BK); cheek(cx - 26 * s, cy + 8 * s, 5 * s); cheek(cx + 26 * s, cy + 8 * s, 5 * s); };
const zzz = (t, px, py, n = 3) => { for (let i = 0; i < n; i++) { const k = cyc(t + i * 80 / n, 60); x.save(); x.globalAlpha *= Math.sin(Math.PI * k);
  x.font = C.FONT(22 + i * 6); x.fillStyle = WH; x.textAlign = 'center'; x.fillText('z', px + k * 22, py - k * 60); x.restore(); } };
function sparkle(cx, cy, r, col = WH) {
  x.beginPath(); x.moveTo(cx, cy - r); x.quadraticCurveTo(cx, cy, cx + r, cy); x.quadraticCurveTo(cx, cy, cx, cy + r);
  x.quadraticCurveTo(cx, cy, cx - r, cy); x.quadraticCurveTo(cx, cy, cx, cy - r); fill(col);
}
function crescent(cx, cy, r) { x.beginPath(); x.arc(cx, cy, r, .6, TAU - .6 + .001); x.arc(cx + r * .48, cy - r * .22, r * .82, TAU - .9, .9, true); x.closePath(); }
// cloud made of overlapping circles, outlined once (outline all circles, then fill them again a bit smaller)
function cloudShape(pts, lw = 5) { pts.forEach(([a, b, r]) => { x.beginPath(); x.arc(a, b, r, 0, TAU); outline(lw * 2); }); pts.forEach(([a, b, r]) => dot(a, b, r)); }

// balloon envelope path (round top, tapering to the neck)
function envelope(rx, ry) { x.beginPath(); x.moveTo(0, ry * 1.05); x.bezierCurveTo(-rx * .55, ry * .7, -rx * 1.05, ry * .2, -rx, -ry * .25);
  x.bezierCurveTo(-rx * .95, -ry * 1.1, rx * .95, -ry * 1.1, rx, -ry * .25); x.bezierCurveTo(rx * 1.05, ry * .2, rx * .55, ry * .7, 0, ry * 1.05); x.closePath(); }
function basket(by, t, w = 54) {
  // ropes
  x.beginPath(); x.moveTo(-26, by - 66); x.lineTo(-w / 2 + 4, by); x.moveTo(26, by - 66); x.lineTo(w / 2 - 4, by); line(4);
  box(-w / 2, by, w, 42, 8, 5);
  x.beginPath(); for (let k = 1; k < 4; k++) { x.moveTo(-w / 2 + 2, by + k * 10.5); x.lineTo(w / 2 - 2, by + k * 10.5); } line(2.5, BK);
  x.beginPath(); for (let k = 1; k < 5; k++) { x.moveTo(-w / 2 + k * w / 5, by + 2); x.lineTo(-w / 2 + k * w / 5, by + 40); } line(2.5, BK);
  box(-w / 2 - 5, by - 4, w + 10, 10, 5, 4);
}

// 1. striped balloon with a smiling envelope, bobbing gently
function stripedBalloon(t, asleep = false) {
  const bob = per(t, 24) * 6;
  x.translate(0, bob);
  envelope(118, 120); fill(); outline(6);
  x.save(); envelope(118, 120); x.clip();
  for (let k = -2; k <= 2; k++) { if (k % 2 === 0) continue; x.beginPath(); x.ellipse(0, 0, Math.abs(k) * 46, 170, 0, 0, TAU); x.ellipse(0, 0, Math.abs(k) * 46 - 26, 170, 0, 0, TAU, true); fill(BK); }
  x.restore();
  envelope(118, 120); outline(6);
  // white panel for the face
  oval(0, -16, 46, 40, 0, 4);
  if (asleep) sleepFace(0, -14, 1.05); else face(0, -14, 1.05, t, .2);
  box(-22, 118, 44, 12, 5, 4);
  basket(166, t);
}

// 2. polka-dot balloon with a bear cub waving from the basket
function bearBalloon(t) {
  const bob = per(t, 20, .7) * 7, wave = Math.sin(t * TAU * 40 / P) * .5;
  x.translate(0, bob);
  envelope(108, 110); fill(); outline(6);
  x.save(); envelope(108, 110); x.clip();
  [[-60, -50], [60, -50], [0, -96], [-86, 20], [86, 20], [-34, 64], [34, 64], [0, 30], [-40, -6], [40, -6]].forEach(([a, b], i) => { if (i < 7) dot(a, b, 15, BK); });
  x.restore(); envelope(108, 110); outline(6);
  oval(0, -26, 38, 32, 0, 4); face(0, -26, .85, t, 1.1);
  box(-20, 110, 40, 12, 5, 4);
  // bear cub in the basket (drawn before the basket front)
  const by = 158;
  disc(-22, by - 44, 11, 4); disc(22, by - 44, 11, 4); dot(-22, by - 44, 4.5, BK); dot(22, by - 44, 4.5, BK);
  disc(0, by - 22, 32, 5);
  eye(-11, by - 28, 5, t, 2.2); eye(11, by - 28, 5, t, 2.45);
  oval(0, by - 12, 13, 9, 0, 3.5); dot(0, by - 16, 3.6, BK); x.beginPath(); x.arc(0, by - 12, 5, .3, Math.PI - .3); line(3, BK);
  // waving paw
  x.save(); x.translate(30, by - 4); x.rotate(-1.0 + wave); oval(0, -20, 9, 20, 0, 4); x.restore();
  basket(by, t, 64);
}

// 3. puffy cloud that puffs its cheeks and blows a soft breeze
function puffCloud(t) {
  const k = cyc(t, 20), puff = k > .5 && k < .8 ? Math.sin(Math.PI * (k - .5) / .3) : 0;
  const s = 1 + puff * .05;
  x.save(); x.scale(s, s);
  cloudShape([[-110, 30, 52], [-50, -10, 70], [30, -30, 78], [100, 10, 60], [40, 44, 56], [-40, 46, 52]]);
  x.restore();
  if (puff > .1) { eye(-34, -6, 7, t, 0); x.beginPath(); x.arc(32, -6, 8, .2, Math.PI - .2); line(5, BK); } else { eye(-34, -6, 7, t, .6); eye(32, -6, 7, t, .85); }
  cheek(-60, 16, 9 + puff * 5); cheek(58, 16, 9 + puff * 5);
  if (puff > .05) { disc(-2, 28, 7 + puff * 5, 0); dot(-2, 28, 5 + puff * 4, BK); } else smile(-2, 18, 12, 5);
  // breeze lines drifting out to the right
  if (puff > .05) for (let i = 0; i < 3; i++) { x.save(); x.globalAlpha *= puff; const yy = 6 + i * 20, ox = 170 + puff * 20 + i * 8;
    x.beginPath(); x.moveTo(ox, yy); x.bezierCurveTo(ox + 30, yy - 14, ox + 50, yy + 14, ox + 80, yy); line(5); x.restore(); }
}

// 4. two little birds flying side by side, flapping in turn
function bird(t, ph) {
  const f = Math.sin(t * TAU * 50 / P + ph);
  oval(0, 0, 44, 26, 0, 5);
  x.beginPath(); x.moveTo(-40, -4); x.lineTo(-70, -18); x.lineTo(-64, 6); x.closePath(); fill(); outline(4);
  disc(34, -18, 22, 5);
  x.beginPath(); x.moveTo(54, -20); x.lineTo(72, -14); x.lineTo(54, -8); x.closePath(); fill(BK);
  eye(38, -22, 4.5, t, ph);
  cheek(28, -10, 4);
  // wing
  x.save(); x.translate(-6, -8); x.scale(1, f); x.beginPath(); x.moveTo(-22, 0); x.quadraticCurveTo(-10, -52, 22, -2); x.closePath(); fill(); outline(4);
  x.beginPath(); x.moveTo(-10, -12); x.lineTo(6, -6); line(3, BK); x.restore();
}
function birds(t) {
  x.save(); x.translate(-70, 30 + per(t, 30) * 10); bird(t, 0); x.restore();
  x.save(); x.translate(80, -40 + per(t, 30, 1.6) * 10); x.scale(.85, .85); bird(t, 1.7); x.restore();
}

// 5. smiling sun peeking out from behind a cloud, rays turning slowly
function sunPeek(t) {
  const rot = t * TAU * 4 / P, peek = .5 + .5 * per(t, 20);
  x.save(); x.translate(30, -20 - peek * 22);
  x.save(); x.rotate(rot); for (let k = 0; k < 12; k++) { x.save(); x.rotate(k * TAU / 12); x.beginPath(); x.moveTo(98, 0); x.lineTo(130 + (k % 2) * 14, 0); line(10, WH); x.restore(); } x.restore();
  disc(0, 0, 86, 6); face(0, 6, 1.3, t, .4);
  x.restore();
  cloudShape([[-120, 86, 46], [-60, 70, 60], [10, 82, 58], [80, 92, 50], [-20, 112, 46], [60, 116, 40]]);
}

// 6. striped rainbow arc resting on two clouds
function rainbow(t) {
  const sh = .5 + .5 * per(t, 16);
  for (let k = 0; k < 5; k++) { const r = 150 - k * 20; x.beginPath(); x.arc(0, 70, r, Math.PI, 0); line(18, k % 2 ? BK : WH); }
  x.beginPath(); x.arc(0, 70, 159, Math.PI, 0); line(3, WH);
  // sparkles along the arc
  for (let i = 0; i < 3; i++) { const a = Math.PI * (1.2 + i * .3); x.save(); x.globalAlpha *= .4 + .6 * ((sh + i * .33) % 1); sparkle(Math.cos(a) * 186, 70 + Math.sin(a) * 186, 12); x.restore(); }
  [[-1, 0], [1, 1.2]].forEach(([s, ph]) => {
    x.save(); x.translate(s * 122, 86); cloudShape([[-46, 6, 30], [-14, -12, 38], [24, -4, 34], [48, 10, 26], [0, 16, 30]], 4.5);
    eye(-14, 0, 5, t, ph); eye(12, 0, 5, t, ph + .25); smile(-1, 8, 7, 4); x.restore(); });
}

// 7. diamond kite with a bow tail that wiggles
function kite(t) {
  const sw = per(t, 24) * .1;
  x.save(); x.rotate(sw);
  x.beginPath(); x.moveTo(0, -130); x.lineTo(92, -10); x.lineTo(0, 120); x.lineTo(-92, -10); x.closePath(); fill(); outline(6);
  x.save(); x.beginPath(); x.moveTo(0, -130); x.lineTo(92, -10); x.lineTo(0, 120); x.lineTo(-92, -10); x.closePath(); x.clip();
  x.beginPath(); x.moveTo(0, -130); x.lineTo(92, -10); x.lineTo(0, -10); x.closePath(); fill(BK);
  x.beginPath(); x.moveTo(0, 120); x.lineTo(-92, -10); x.lineTo(0, -10); x.closePath(); fill(BK); x.restore();
  x.beginPath(); x.moveTo(0, -130); x.lineTo(0, 120); x.moveTo(-92, -10); x.lineTo(92, -10); line(4, WH);
  oval(0, -10, 34, 30, 0, 4); face(0, -10, .7, t, 1.9);
  // tail with bows
  x.beginPath(); for (let k = 0; k <= 20; k++) { const v = k / 20, px = Math.sin(v * 6 + t * TAU * 30 / P) * 22 * v, py = 120 + v * 110; k ? x.lineTo(px, py) : x.moveTo(px, py); } line(4);
  for (let b = 1; b <= 3; b++) { const v = b / 3.2, px = Math.sin(v * 6 + t * TAU * 30 / P) * 22 * v, py = 120 + v * 110;
    x.save(); x.translate(px, py); x.beginPath(); x.moveTo(0, 0); x.lineTo(-18, -10); x.lineTo(-18, 10); x.closePath(); x.moveTo(0, 0); x.lineTo(18, -10); x.lineTo(18, 10); x.closePath(); fill(); outline(3.5); dot(0, 0, 5); x.restore(); }
  x.restore();
}

// 8. windmill on a little hill, sails turning slowly
function windmill(t) {
  const rot = t * TAU * 6 / P;
  x.beginPath(); x.moveTo(-180, 150); x.quadraticCurveTo(0, 70, 180, 150); x.closePath(); fill(); outline(5);
  for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(-120 + i * 60, 136 - Math.sin((i + .5) / 5 * Math.PI) * 22); x.lineTo(-112 + i * 60, 126 - Math.sin((i + .5) / 5 * Math.PI) * 22); line(3, BK); }
  x.beginPath(); x.moveTo(-52, 116); x.lineTo(-34, -40); x.lineTo(34, -40); x.lineTo(52, 116); x.closePath(); fill(); outline(5);
  x.beginPath(); x.moveTo(-46, -36); x.lineTo(0, -88); x.lineTo(46, -36); x.closePath(); fill(); outline(5);
  x.beginPath(); x.roundRect(-14, 74, 28, 42, [14, 14, 0, 0]); fill(BK);
  face(0, 20, .95, t, 2.7);
  x.save(); x.translate(0, -56); x.rotate(rot);
  for (let k = 0; k < 4; k++) { x.save(); x.rotate(k * TAU / 4); x.beginPath(); x.rect(-14, -150, 28, 128); fill(); outline(4);
    x.beginPath(); for (let j = 1; j < 5; j++) { x.moveTo(-14, -150 + j * 25.6); x.lineTo(14, -150 + j * 25.6); } x.moveTo(0, -150); x.lineTo(0, -22); line(2.5, BK); x.restore(); }
  disc(0, 0, 14, 4);
  x.restore();
}

// 9. paper plane looping with a dotted trail
function paperPlane(t) {
  const k = cyc(t, 20), a = k * TAU;
  const px = Math.sin(a) * 90, py = -Math.sin(a * 2) * 40;
  const dx = Math.cos(a) * 90, dy = -Math.cos(a * 2) * 80, ang = Math.atan2(dy, dx);
  // dotted trail
  for (let i = 1; i <= 10; i++) { const b = a - i * .14; x.save(); x.globalAlpha *= 1 - i / 11; dot(Math.sin(b) * 90, -Math.sin(b * 2) * 40, 5); x.restore(); }
  x.save(); x.translate(px, py); x.rotate(ang);
  x.beginPath(); x.moveTo(96, 0); x.lineTo(-74, -54); x.lineTo(-44, 0); x.closePath(); fill(); outline(5);
  x.beginPath(); x.moveTo(96, 0); x.lineTo(-74, 40); x.lineTo(-44, 0); x.closePath(); fill(); outline(5);
  x.beginPath(); x.moveTo(96, 0); x.lineTo(-44, 0); line(4, BK);
  x.save(); x.rotate(-ang); face(4, -14, .62, t, 3.1); x.restore();
  x.restore();
}

// 10. round little airship with a quiet electric propeller and a smiling face
function airship(t) {
  const bob = per(t, 24, 2.2) * 6, spin = t * TAU * 120 / P;
  x.translate(0, bob);
  oval(0, -10, 150, 74, 0, 6);
  x.save(); x.beginPath(); x.ellipse(0, -10, 150, 74, 0, 0, TAU); x.clip();
  for (let k = -1; k <= 1; k += 2) { x.beginPath(); x.ellipse(0, -10, 150, 26, 0, 0, TAU); }
  x.beginPath(); x.rect(-160, -24, 320, 26); fill(BK); x.restore();
  x.beginPath(); x.ellipse(0, -10, 150, 74, 0, 0, TAU); outline(6);
  // tail fins
  [[-1], [1]].forEach(([s]) => { x.beginPath(); x.moveTo(-128, -10 + s * 20); x.lineTo(-176, -10 + s * 62); x.lineTo(-166, -10 + s * 8); x.closePath(); fill(); outline(4.5); });
  oval(78, -40, 36, 26, 0, 4); face(78, -42, .66, t, .9);
  // gondola
  x.beginPath(); x.moveTo(-30, 62); x.lineTo(-20, 52); x.moveTo(30, 62); x.lineTo(20, 52); line(4);
  box(-44, 60, 88, 30, 12, 5); [-22, 0, 22].forEach(wx => disc(wx, 75, 7, 3));
  // propeller at the back (blurred disc + blades)
  x.save(); x.translate(-186, -10); x.beginPath(); x.ellipse(0, 0, 8, 34 * Math.abs(Math.cos(spin)) + 6, 0, 0, TAU); fill(); outline(3.5); disc(0, 0, 6, 3); x.restore();
}

function bg(t) {
  // drifting cloud puffs at the sides
  for (let i = 0; i < 6; i++) { const side = i % 2 ? 1 : -1, k = cyc(t + hash(i + 3) * P, 2 + (i % 2));
    const cx = 480 + side * (330 + hash(i + 31) * 110), cy = 60 + ((hash(i + 61) * 300 + k * 330) % 330);
    x.save(); x.globalAlpha *= .35 + .15 * Math.sin(k * TAU); x.beginPath(); x.moveTo(cx - 12, cy + 10); x.arc(cx, cy, 12, Math.PI * .75, Math.PI * 1.6); x.arc(cx + 18, cy - 6, 15, Math.PI * 1.1, Math.PI * 1.95); x.arc(cx + 34, cy + 2, 11, Math.PI * 1.4, Math.PI * .3); x.lineTo(cx - 12, cy + 10); line(2.5); x.restore(); }
  for (let i = 0; i < 14; i++) { const tw = .5 + .5 * per(t + i * 13, 8 + (i % 4) * 4), side = i % 2 ? 1 : -1;
    const sx = 480 + side * (300 + hash(i + 171) * 160), sy = 30 + hash(i + 207) * 330;
    x.save(); x.globalAlpha *= .3 + .7 * tw; if (i % 3 === 0) sparkle(sx, sy, 5 + tw * 3); else dot(sx, sy, 2); x.restore(); }
  // soft rolling hills along the bottom
  x.beginPath(); x.moveTo(0, 488); for (let a = 0; a <= 960; a += 12) x.lineTo(a, 478 + Math.sin(a * .011 + 1) * 14 + Math.sin(a * .027) * 5); line(3);
  x.save(); x.globalAlpha *= .5; x.beginPath(); x.moveTo(0, 518); for (let a = 0; a <= 960; a += 12) x.lineTo(a, 512 + Math.sin(a * .008 + 3) * 9); line(2.5); x.restore();
}

// outro: two balloons asleep side by side under a crescent moon
function sleepyEnd(t) {
  x.save(); x.translate(250, -140); crescent(0, 0, 44); fill(); sleepyEye(-18, 0, 7, 3.5); x.restore();
  [[-240, -150], [-170, -90], [160, -60], [40, -160]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 19, 14 + i * 2); x.save(); x.globalAlpha *= k; sparkle(a, b, 6 + k * 6); x.restore(); });
  x.save(); x.translate(-120, -6); x.scale(.56, .56); stripedBalloon(t, true); x.restore();
  x.save(); x.translate(120, 20); x.scale(.46, .46);
  envelope(118, 120); fill(); outline(7); oval(0, -16, 46, 40, 0, 5); sleepFace(0, -14, 1.05); box(-22, 118, 44, 12, 5, 5); basket(166, t);
  x.restore();
  zzz(t, 200, -40);
}

const TDY = +(process.env.THUMBDY || 0);   // thumbnail only: move the figure down below the title
const up = f => t => { x.translate(0, -30 + TDY); f(t); };
L.scene({
  seed: 3939,
  figs: [[up(stripedBalloon), .70, 'float'], [up(bearBalloon), .72, 'float'], [up(puffCloud), .92, 'sway'], [up(birds), 1.05, 'fly'], [up(sunPeek), .80, 'sway'],
         [up(rainbow), .86, 'sway'], [up(kite), .64, 'sway'], [up(windmill), .68, 'sway'], [up(paperPlane), 1.1, 'sway'], [up(airship), .82, 'fly']],
  bg, end: up(sleepyEnd), scale: 1.3,
});
