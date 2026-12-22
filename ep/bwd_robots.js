// Daily B&W sensory #48 (THEMES #49): Friendly Robots – gentle, smiling robots and gadgets, white on black (never scary):
// a round robot waving with a blinking antenna light, a robot puppy wagging its tail, a wind-up toy robot marching on the spot with a
// turning key, a robot arm that stacks three blocks and puts them back, a gear flower with slowly turning gears, a magnet that gently
// pulls a paperclip back and forth, a little robot bird hopping on a spring, a robot vacuum with a kitten riding on top, a dancing nut
// and bolt pair, and a robot asleep on its charging pad (battery bars filling up). Background: little gear corners, twinkling stars
// and a row of soft lights at the bottom. Outro: the robot and the robot puppy asleep under a crescent moon.
// All figures are new drawings for this video. Periodic in P = 240 s.
const C = require('../lib/common'), L = require('../lib/bwlong');
const { x } = C;
const { TAU, WH, BK, dot, ell, line, eye, smile, per } = L;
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
const heart = (cx, cy, s, col = BK) => { x.beginPath(); x.moveTo(cx, cy + s * .9); x.bezierCurveTo(cx - s * 1.4, cy - s * .1, cx - s * .6, cy - s * 1.1, cx, cy - s * .4); x.bezierCurveTo(cx + s * .6, cy - s * 1.1, cx + s * 1.4, cy - s * .1, cx, cy + s * .9); fill(col); };
const bolt = (cx, cy, s, col = BK) => { x.beginPath(); x.moveTo(cx + 4 * s, cy - 16 * s); x.lineTo(cx - 8 * s, cy + 2 * s); x.lineTo(cx, cy + 2 * s); x.lineTo(cx - 4 * s, cy + 16 * s); x.lineTo(cx + 8 * s, cy - 2 * s); x.lineTo(cx, cy - 2 * s); x.closePath(); fill(col); };
const rivet = (cx, cy, r = 4) => dot(cx, cy, r, BK);
const zzz = (t, px, py, n = 3) => { for (let i = 0; i < n; i++) { const k = cyc(t + i * 80 / n, 60); x.save(); x.globalAlpha *= Math.sin(Math.PI * k);
  x.font = C.FONT(22 + i * 6); x.fillStyle = WH; x.textAlign = 'center'; x.fillText('z', px + k * 22, py - k * 60); x.restore(); } };
function crescent(cx, cy, r) { x.beginPath(); x.arc(cx, cy, r, .6, TAU - .6 + .001); x.arc(cx + r * .48, cy - r * .22, r * .82, TAU - .9, .9, true); x.closePath(); }
function gear(cx, cy, r, teeth, rot, lw = 5) {
  x.save(); x.translate(cx, cy); x.rotate(rot); x.beginPath();
  for (let i = 0; i < teeth; i++) { const a0 = i / teeth * TAU, a1 = (i + .5) / teeth * TAU, d = TAU / teeth * .12;
    x.lineTo(Math.cos(a0 + d) * r, Math.sin(a0 + d) * r); x.lineTo(Math.cos(a0 + d * 2) * (r + r * .22), Math.sin(a0 + d * 2) * (r + r * .22));
    x.lineTo(Math.cos(a1 - d * 2) * (r + r * .22), Math.sin(a1 - d * 2) * (r + r * .22)); x.lineTo(Math.cos(a1 - d) * r, Math.sin(a1 - d) * r);
    x.arc(0, 0, r, a1 - d, (i + 1) / teeth * TAU + d); }
  x.closePath(); fill(); outline(lw); x.restore();
}

// 1. round robot waving, blinking antenna light (sleepy = outro)
function robot(t, sleepy = false) {
  const wave = sleepy ? 0 : Math.max(0, wv(t, 20));
  // legs + feet
  [-1, 1].forEach(d => { box(d * 34 - 14, 70, 28, 50, 6); box(d * 34 - 26, 114, 52, 22, 10); });
  // arms
  x.save(); x.translate(-72, -14); x.rotate(.35); box(-12, 0, 24, 74, 12); disc(0, 82, 15); x.restore();
  x.save(); x.translate(72, -14); x.rotate(sleepy ? -.35 : -.35 - wave * 2.2); box(-12, 0, 24, 74, 12); disc(0, 82, 15); x.restore();
  // body with a heart screen
  box(-74, -40, 148, 118, 26);
  C.rr(-40, -18, 80, 58, 12); fill(BK); heart(0, 12, 16 * (sleepy ? 1 : 1 + .12 * Math.max(0, per(t, 60))), WH);
  [-56, 56].forEach(a => { rivet(a, -24); rivet(a, 62); });
  // neck + head
  box(-16, -58, 32, 22, 4);
  box(-62, -150, 124, 96, 34);
  [-1, 1].forEach(d => { box(d * 62 - 9, -116, 18, 30, 6, 4); });
  if (sleepy) { sleepyEye(-24, -108, 11, 5); sleepyEye(24, -108, 11, 5); }
  else { dot(-24, -106, 17, BK); dot(24, -106, 17, BK); dot(-24, -106, 13); dot(24, -106, 13); eye(-24, -106, 8, t, .3); eye(24, -106, 8, t, .5); }
  smile(0, -84, 13, 5); cheek(-44, -78, 7); cheek(44, -78, 7);
  // antenna with a blinking light
  x.beginPath(); x.moveTo(0, -150); x.lineTo(0, -178); line(7); x.beginPath(); x.moveTo(0, -150); x.lineTo(0, -176); line(2.5, BK);
  const on = sleepy ? .3 : (cyc(t, 80) < .5 ? 1 : .35);
  disc(0, -186, 12, 4); if (on < 1) dot(0, -186, 6, BK);
  if (on === 1 && !sleepy) for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; x.beginPath(); x.moveTo(Math.cos(a) * 18, -186 + Math.sin(a) * 18); x.lineTo(Math.cos(a) * 26, -186 + Math.sin(a) * 26); line(4); }
}
// 2. robot puppy wagging its tail (sleepy = outro, lying down)
function puppy(t, sleepy = false) {
  const wag = sleepy ? .1 : wv(t, 60) * .5;
  // tail: a spring with a ball
  x.save(); x.translate(-96, -6); x.rotate(-.9 + wag);
  x.beginPath(); for (let k = 0; k <= 8; k++) x.lineTo((k % 2 ? 9 : -9), -k * 7); line(6); disc(0, -64, 12, 4); x.restore();
  // legs
  if (!sleepy) [-70, -30, 34, 74].forEach((a, i) => { box(a - 12, 30, 24, 54, 8); box(a - 16, 76, 34, 16, 8, 4); });
  else [-70, 74].forEach(a => box(a - 28, 46, 56, 20, 10, 4));
  // body
  box(-104, -40, 196, 86, 30);
  for (let k = 0; k < 3; k++) rivet(-60 + k * 30, 22);
  bolt(-6, -2, .9);
  // head
  x.save(); x.translate(92, -62); x.rotate(sleepy ? .25 : wv(t, 30) * .06);
  // floppy ears (flat panels)
  [-1, 1].forEach(d => { x.save(); x.translate(d * 52, -26); x.rotate(d * (.45 + (sleepy ? .1 : wv(t + d * 3, 40) * .12))); box(-12, -4, 24, 58, 10, 4); x.restore(); });
  box(-50, -56, 100, 90, 28);
  // snout
  box(-30, 4, 60, 40, 16, 4); dot(0, 12, 8, BK);
  if (sleepy) { sleepyEye(-20, -16, 8, 4); sleepyEye(20, -16, 8, 4); } else { eye(-20, -16, 9, t, 1.3); eye(20, -16, 9, t, 1.5); }
  x.beginPath(); x.arc(0, 26, 8, .3, Math.PI - .3); line(4, BK);
  cheek(-38, 6, 6); cheek(38, 6, 6);
  x.beginPath(); x.moveTo(0, -56); x.lineTo(0, -72); line(5); disc(0, -78, 7, 3);
  x.restore();
}
// 3. wind-up toy robot marching on the spot with a turning key
function windup(t) {
  const ph = cyc(t, 60) * TAU, step = Math.sin(ph);
  const lift = k => Math.max(0, k) * 14;
  // legs
  box(-40, 74 - lift(step), 30, 54, 6); box(10, 74 - lift(-step), 30, 54, 6);
  box(-48, 122 - lift(step), 44, 14, 6, 4); box(6, 122 - lift(-step), 44, 14, 6, 4);
  // arms swing
  [-1, 1].forEach(d => { x.save(); x.translate(d * 66, -20); x.rotate(d * .15 + step * .45 * d); box(-11, 0, 22, 66, 8); x.beginPath(); x.arc(0, 74, 12, Math.PI * .1, Math.PI * 1.9, true); line(7); x.restore(); });
  // the key on the back (seen from the side as it turns)
  const kr = Math.cos(cyc(t, 40) * TAU);
  x.save(); x.translate(96, 10); box(-8, -8, 30, 16, 4, 4);
  x.translate(30, 0); x.scale(1.3, 1.3 * Math.max(.25, Math.abs(kr)));
  path(() => { x.moveTo(0, -6); x.bezierCurveTo(26, -50, 50, -26, 10, 0); x.bezierCurveTo(50, 26, 26, 50, 0, 6); }, 4);
  x.restore();
  // body (tin box with buttons)
  box(-62, -50, 124, 130, 14);
  [[-26, -20], [0, -20], [26, -20]].forEach(([a, b], i) => disc(a, b, 9, 4));
  for (let k = 0; k < 3; k++) { x.beginPath(); x.moveTo(-40, 22 + k * 16); x.lineTo(40, 22 + k * 16); line(4, BK); }
  // head
  box(-48, -134, 96, 80, 12);
  dot(-20, -100, 14, BK); dot(20, -100, 14, BK); dot(-20, -100, 10); dot(20, -100, 10); eye(-20, -100, 6, t, 2.1); eye(20, -100, 6, t, 2.3);
  C.rr(-18, -78, 36, 12, 4); fill(BK); for (let k = 1; k < 4; k++) { x.beginPath(); x.moveTo(-18 + k * 9, -78); x.lineTo(-18 + k * 9, -66); line(2.5); }
  cheek(-36, -76, 6); cheek(36, -76, 6);
  // little ear bolts + top light
  [-1, 1].forEach(d => disc(d * 54, -96, 8, 4));
  box(-12, -150, 24, 18, 6, 4);
}
// 4. robot arm that stacks three blocks and puts them back
const ARM_L1 = 112, ARM_L2 = 104, ABX = -10, ABY = 60;
function ik(tx, ty) {
  const dx = tx - ABX, dy = ty - ABY, d = Math.min(Math.hypot(dx, dy), ARM_L1 + ARM_L2 - 1);
  const a = Math.atan2(dy, dx), b = Math.acos((ARM_L1 * ARM_L1 + d * d - ARM_L2 * ARM_L2) / (2 * ARM_L1 * d));
  const c1 = [a - b, a + b].map(q => [ABX + Math.cos(q) * ARM_L1, ABY + Math.sin(q) * ARM_L1]);
  return c1[0][1] < c1[1][1] ? c1[0] : c1[1];   // always elbow up
}
function blocks(t) {
  const u = cyc(t, 20), sm = k => k * k * (3 - 2 * k), seg = (a, b) => Math.max(0, Math.min(1, (u - a) / (b - a)));
  const FL = 105, ST = 110, S1 = 55, S2 = 5;
  const home = [[-152, FL], [-94, FL]], stack = [[ST, S1], [ST, S2]];
  // block positions: block i moves home->stack during up_i, back during down_i
  const moves = [[[.18, .32], [.72, .86]], [[.36, .50], [.57, .71]]];   // one build + unstack per 12 s slot
  let grip = null;
  const pos = moves.map(([up, dn], i) => {
    const ku = seg(...up), kd = seg(...dn);
    const from = kd > 0 ? stack[i] : home[i], to = kd > 0 ? home[i] : stack[i], k = sm(kd > 0 ? kd : ku);
    const p = [from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k - Math.sin(Math.PI * k) * 70];
    if ((ku > 0 && ku < 1) || (kd > 0 && kd < 1)) grip = p;
    return p;
  });
  // floor line
  x.beginPath(); x.moveTo(-180, 132); x.lineTo(180, 132); line(6);
  // blocks: base block (heart), block 1 (star), block 2 (circle)
  const blk = (cx, cy, icon) => { box(cx - 25, cy - 25, 50, 50, 6, 5); icon(cx, cy); };
  blk(ST, FL, (a, b) => heart(a, b + 2, 12));
  // arm target: block being moved, otherwise rest
  const rest = [40 + wv(t, 20) * 10, -40];
  const tgt = grip ? [grip[0], grip[1] - 52] : rest;
  const [ex, ey] = ik(tgt[0], tgt[1]);
  // base dome with a face
  path(() => { x.moveTo(-58, 132); x.quadraticCurveTo(-58, 50, -10, 48); x.quadraticCurveTo(38, 50, 38, 132); }, 5);
  face(-10, 94, .85, t, 3.3);
  // the two arm segments
  x.beginPath(); x.moveTo(ABX, ABY); x.lineTo(ex, ey); line(24, BK); x.beginPath(); x.moveTo(ABX, ABY); x.lineTo(ex, ey); line(16);
  x.beginPath(); x.moveTo(ex, ey); x.lineTo(tgt[0], tgt[1]); line(22, BK); x.beginPath(); x.moveTo(ex, ey); x.lineTo(tgt[0], tgt[1]); line(14);
  disc(ABX, ABY, 13, 4); disc(ex, ey, 11, 4);
  // gripper (two little fingers)
  const open = grip ? 0 : 6;
  disc(tgt[0], tgt[1], 10, 4);
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(tgt[0] + d * 6, tgt[1] + 6); x.lineTo(tgt[0] + d * (18 + open), tgt[1] + 14); x.lineTo(tgt[0] + d * (16 + open), tgt[1] + 26); line(9, BK); x.stroke(); line(5); });
  blk(pos[0][0], pos[0][1], (a, b) => starP(a, b, 15, BK));
  blk(pos[1][0], pos[1][1], (a, b) => dot(a, b, 12, BK));
}
// 5. gear flower: slowly turning gears, petals, gear leaves, in a little pot
function gearFlower(t) {
  const r = cyc(t, 4) * TAU;
  // pot
  path(() => { x.moveTo(-60, 80); x.lineTo(60, 80); x.lineTo(46, 150); x.lineTo(-46, 150); });
  box(-70, 70, 140, 22, 6, 5); rivet(-30, 120); rivet(0, 120); rivet(30, 120);
  // stem + gear leaves
  x.beginPath(); x.moveTo(0, 70); x.quadraticCurveTo(-8, 10, 0, -40); line(12); x.beginPath(); x.moveTo(0, 70); x.quadraticCurveTo(-8, 10, 0, -40); line(3, BK);
  gear(-46, 26, 18, 8, -r * 2.2, 4); dot(-46, 26, 6, BK);
  gear(44, 0, 16, 8, r * 2.4, 4); dot(44, 0, 5, BK);
  // petals (round, with a slow breathing)
  const br = 1 + .05 * per(t, 24);
  for (let k = 0; k < 8; k++) { const a = k / 8 * TAU + r * .25; oval(Math.cos(a) * 64 * br, -100 + Math.sin(a) * 64 * br, 26, 16, a, 4); }
  // centre gear with a face
  gear(0, -100, 44, 12, r, 5);
  disc(0, -100, 36, 4); face(0, -104, 1, t, 4.1);
}
// 6. horseshoe magnet gently pulling a paperclip back and forth
function magnet(t) {
  const k = .5 + .5 * wv(t, 20), cx = 70 + k * 50;
  // horseshoe (opening to the right)
  x.save(); x.translate(-70, 0);
  x.beginPath(); x.arc(0, 0, 90, Math.PI / 2, Math.PI * 1.5); x.lineTo(80, -90); x.lineTo(80, -40); x.lineTo(0, -40); x.arc(0, 0, 40, Math.PI * 1.5, Math.PI / 2, true); x.lineTo(80, 40); x.lineTo(80, 90); x.closePath(); fill(); outline(5);
  // black pole tips
  C.rr(50, -90, 30, 50, 3); fill(BK); C.rr(50, 40, 30, 50, 3); fill(BK);
  face(-62, -2, .95, t, 5.3);
  x.restore();
  // pull lines (soft arcs) between magnet and clip
  for (let i = 0; i < 3; i++) { const q = cyc(t + i * 10 / 3, 72), a = Math.sin(Math.PI * q) * (1 - k * .5);
    x.save(); x.globalAlpha *= a; x.beginPath(); x.arc(cx - 30 - q * 40, 0, 22 + q * 10, -.9, .9); line(4); x.restore(); }
  // paperclip with a little face
  x.save(); x.translate(cx, 0); x.rotate(wv(t, 40) * .06); x.scale(1.35, 1.35);
  const clip = () => { x.beginPath(); x.moveTo(20, -26); x.lineTo(84, -26); x.arc(84, 0, 26, -Math.PI / 2, Math.PI / 2); x.lineTo(8, 26); x.arc(8, 6, 20, Math.PI / 2, Math.PI * 1.5); x.lineTo(70, -14); x.arc(70, 0, 14, -Math.PI / 2, Math.PI / 2); x.lineTo(28, 14); };
  clip(); line(14); clip(); line(5, BK); x.save(); clip(); line(3); x.restore();
  dot(58, -46, 9, WH); eye(48, -50, 5, t, 5.6); eye(68, -50, 5, t, 5.8);
  x.restore();
}
// 7. little robot bird hopping on a spring
function springBird(t) {
  const h = Math.abs(Math.sin(cyc(t, 40) * Math.PI)), top = 20 - h * 46;
  // base
  box(-60, 116, 120, 26, 10); rivet(-36, 129); rivet(36, 129);
  // spring
  x.beginPath(); x.moveTo(0, 116); const n = 9; for (let k = 1; k < n; k++) x.lineTo(k % 2 ? 26 : -26, 116 + (top + 30 - 116) * k / n); x.lineTo(0, top + 30); line(10); x.stroke(); line(3, BK);
  // bird
  x.save(); x.translate(0, top - 30); x.rotate(-h * .12);
  path(() => { x.moveTo(-74, 10); x.lineTo(-110, -6); x.lineTo(-104, 22); x.closePath(); }, 4);
  oval(0, 10, 72, 54);
  for (let k = 0; k < 3; k++) rivet(-30 + k * 18, 44, 3.5);
  // wing that flaps when it hops
  x.save(); x.translate(-10, 0); x.rotate(-.3 - h * .7); path(() => { x.moveTo(0, 0); x.quadraticCurveTo(-60, -10, -64, 30); x.quadraticCurveTo(-30, 30, 0, 14); }, 4); x.restore();
  // beak
  path(() => { x.moveTo(66, -6); x.lineTo(104, 4); x.lineTo(66, 18); }, 4);
  dot(36, -8, 16, BK); dot(36, -8, 12); eye(36, -8, 7, t, 6.6); cheek(50, 18, 6);
  // head antenna
  x.beginPath(); x.moveTo(20, -40); x.quadraticCurveTo(14, -64, 26, -74); line(5); disc(26, -78, 7, 3);
  x.restore();
}
// 8. robot vacuum gliding a little, a kitten riding on top
function vacuum(t) {
  const sx = wv(t, 12) * 36;
  x.save(); x.translate(sx, 0);
  // vacuum
  path(() => { x.moveTo(-130, 70); x.quadraticCurveTo(-130, 40, -90, 38); x.lineTo(90, 38); x.quadraticCurveTo(130, 40, 130, 70); x.lineTo(130, 96); x.quadraticCurveTo(130, 120, 100, 120); x.lineTo(-100, 120); x.quadraticCurveTo(-130, 120, -130, 96); });
  x.beginPath(); x.moveTo(-126, 84); x.lineTo(126, 84); line(5, BK);
  face(0, 100, .8, t, 7.2);
  // little brush spinning
  x.save(); x.translate(110 * Math.sign(-wv(t + 5, 12) || 1), 124); x.rotate(cyc(t, 120) * TAU);
  for (let k = 0; k < 4; k++) { x.rotate(TAU / 4); x.beginPath(); x.moveTo(0, 0); x.lineTo(16, 0); line(4); } x.restore();
  dot(0, 50, 6, BK);
  // kitten sitting on top
  const tw = wv(t, 30);
  x.save(); x.translate(0, 38);
  x.beginPath(); x.moveTo(30, -10); x.quadraticCurveTo(80, -10, 74 + tw * 10, -60); line(18, BK); x.stroke(); line(12);
  oval(0, -40, 46, 42);
  oval(-18, -6, 14, 9, 0, 4); oval(18, -6, 14, 9, 0, 4);
  x.translate(0, -100);
  [-1, 1].forEach(d => path(() => { x.moveTo(d * 36, -10); x.lineTo(d * 30, -54); x.lineTo(d * 6, -34); }, 4));
  oval(0, 0, 46, 38);
  eye(-17, -4, 7, t, 7.5); eye(17, -4, 7, t, 7.7);
  path(() => { x.moveTo(-5, 8); x.lineTo(5, 8); x.lineTo(0, 13); }, 2);
  x.beginPath(); x.moveTo(0, 13); x.quadraticCurveTo(-4, 20, -9, 17); x.moveTo(0, 13); x.quadraticCurveTo(4, 20, 9, 17); line(3, BK);
  [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(([d, e]) => { x.beginPath(); x.moveTo(d * 16, 12 + e * 2); x.lineTo(d * 40, 9 + e * 6); line(2.5, BK); });
  cheek(-28, 10, 5); cheek(28, 10, 5);
  x.restore();
  x.restore();
}
// 9. a nut and a bolt dancing together, little notes floating
function nutBolt(t) {
  const ph = cyc(t, 40) * TAU, b1 = Math.max(0, Math.sin(ph)) * 22, b2 = Math.max(0, -Math.sin(ph)) * 22;
  // bolt (left)
  x.save(); x.translate(-80, -b1); x.rotate(Math.sin(ph) * .1);
  box(-16, -20, 32, 130, 6); for (let k = 0; k < 7; k++) { x.beginPath(); x.moveTo(-16, -8 + k * 17); x.lineTo(16, 0 + k * 17); line(3.5, BK); }
  x.beginPath(); for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; x.lineTo(Math.cos(a) * 60, -58 + Math.sin(a) * 42); } x.closePath(); fill(); outline(5);
  face(0, -60, .95, t, 8.1);
  x.restore();
  // nut (right)
  x.save(); x.translate(80, 40 - b2); x.rotate(-Math.sin(ph) * .12);
  x.beginPath(); for (let k = 0; k < 6; k++) { const a = k / 6 * TAU + Math.PI / 6; x.lineTo(Math.cos(a) * 74, Math.sin(a) * 74); } x.closePath(); fill(); outline(5);
  x.beginPath(); x.arc(0, 0, 28, 0, TAU); fill(BK); x.beginPath(); x.arc(0, 0, 20, 0, TAU); line(3);
  eye(-24, -40, 6, t, 8.4); eye(24, -40, 6, t, 8.6); smile(0, 38, 10, 4); cheek(-46, -20, 6); cheek(46, -20, 6);
  // little arms
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(d * 64, 10); x.lineTo(d * 92, -14 - Math.sin(ph + d) * 16); line(7); });
  x.restore();
  // floating notes
  for (let i = 0; i < 2; i++) { const q = cyc(t + i * 30, 16), a = Math.sin(Math.PI * q);
    x.save(); x.globalAlpha *= a; x.translate(-10 + i * 30 + Math.sin(q * 6) * 10, -100 - q * 50);
    dot(0, 0, 9); x.beginPath(); x.moveTo(8, 0); x.lineTo(8, -34); x.lineTo(20, -26); line(4); x.restore(); }
}
// 10. robot asleep on a charging pad, battery bars filling
function charging(t) {
  // pad with a lightning bolt
  path(() => { x.ellipse(-30, 120, 120, 22, 0, 0, TAU); });
  bolt(-30, 120, .8);
  // sitting robot (sleepy)
  x.save(); x.translate(-30, 0);
  [-1, 1].forEach(d => box(d * 30 - 22, 76, 44, 30, 12, 5));
  box(-62, -20, 124, 100, 24);
  disc(0, 30, 18, 4); bolt(0, 30, .7);
  [-1, 1].forEach(d => { x.save(); x.translate(d * 62, 0); x.rotate(d * -.25); box(-11, 0, 22, 62, 10, 4); x.restore(); });
  box(-56, -112, 112, 86, 30);
  sleepyEye(-22, -76, 11, 5); sleepyEye(22, -76, 11, 5);
  smile(0, -56, 9, 4); cheek(-38, -52, 6); cheek(38, -52, 6);
  x.beginPath(); x.moveTo(0, -112); x.lineTo(0, -132); line(6); disc(0, -138, 8, 3);
  x.restore();
  // battery: 4 bars fill one by one, then start again
  x.save(); x.translate(130, -40);
  box(-30, -60, 60, 120, 10); box(-12, -74, 24, 14, 4, 4);
  const n = Math.floor(cyc(t, 12) * 5);
  for (let k = 0; k < 4; k++) { C.rr(-18, 34 - k * 28, 36, 20, 4); if (k < n) fill(BK); else { x.lineWidth = 3; x.strokeStyle = BK; x.stroke(); } }
  x.restore();
  zzz(t, 40, -110, 3);
}

// background: gear corners, twinkling stars, a row of soft lights at the bottom
const TDY = +(process.env.THUMBDY || 0);
function bg(t) {
  if (!TDY) { const r = cyc(t, 2) * TAU;
    x.save(); x.globalAlpha *= .9; gear(52, 52, 24, 10, r, 4); dot(52, 52, 8, BK); gear(98, 36, 11, 8, -r * 2.2, 3); dot(98, 36, 4, BK);
    gear(908, 52, 24, 10, -r, 4); dot(908, 52, 8, BK); gear(862, 36, 11, 8, r * 2.2, 3); dot(862, 36, 4, BK); x.restore(); }
  [[70, 200], [120, 300], [46, 380], [890, 200], [840, 300], [914, 380]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 23, 14 + i % 3 * 2); x.save(); x.globalAlpha *= k; starP(a, b, 7 + k * 5); x.restore(); });
  const DUR = +(process.env.DUR || P), wk = TDY ? 0 : process.env.SUBSCRIBE ? Math.max(0, Math.min(1, (DUR - 12 - t) / 2)) : 1;
  if (wk > 0) { x.save(); x.globalAlpha *= wk; const q = cyc(t, 24) * 16;
    for (let i = 0; i < 16; i++) { const a = 60 + i * 56, d = Math.min(Math.abs(i - q), Math.abs(i - q + 16), Math.abs(i - q - 16)), k = Math.max(0, 1 - d / 2);
      x.globalAlpha = wk * (.25 + .5 * k); dot(a, 512, 5 + k * 2); }
    x.restore(); }
}
// outro: robot and robot puppy asleep under a crescent moon
function sleepyEnd(t) {
  crescent(230, -160, 44); fill(); sleepyEye(208, -160, 7, 3.5);
  [[-250, -150], [-170, -196], [40, -210], [260, -50]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 19, 14 + i * 2); x.save(); x.globalAlpha *= k; starP(a, b, 8 + k * 5); x.restore(); });
  const br = 1 + wv(t, 48) * .02;
  x.save(); x.translate(-120, 30); x.scale(.72, .72 * br); robot(t, true); x.restore();
  x.save(); x.translate(110, 70); x.scale(.7, .7 * br); puppy(t, true); x.restore();
  zzz(t, -60, -110, 2); zzz(t + 30, 170, -40, 2);
}
const up = f => t => { x.translate(0, -16 + TDY); f(t); };
L.scene({
  seed: 4949,
  figs: [[up(t => { x.translate(0, 14); robot(t); }), .84, 'sway'], [up(t => { x.translate(0, 10); puppy(t); }), .9, 'sway'], [up(t => { x.translate(0, 6); windup(t); }), .86, 'sway'],
         [up(blocks), .88, 'sway'], [up(t => { x.translate(0, 10); gearFlower(t); }), .84, 'sway'], [up(t => { x.translate(-20, 0); magnet(t); }), .9, 'sway'],
         [up(t => { x.translate(0, 6); springBird(t); }), .86, 'sway'], [up(t => { x.translate(0, -10); vacuum(t); }), .9, 'sway'], [up(t => { x.translate(0, 4); nutBolt(t); }), .88, 'sway'],
         [up(t => { x.translate(0, 6); charging(t); }), .88, 'sway']],
  bg, end: up(sleepyEnd), scale: 1.3,
});
