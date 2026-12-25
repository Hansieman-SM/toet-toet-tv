// Daily B&W sensory #52 (THEMES #52): Little Harbour – friendly harbour friends, white on black: a lighthouse with a slowly
// sweeping beam and a smiling tower, an ELECTRIC tugboat (no smoke) with tyre fenders bobbing on the waves and towing a tiny boat,
// a frog rowing a little rowing boat, a seal on a buoy balancing a ball that bounces up and down, a puffin on a rock with a fish,
// a round little ferry with portholes and peeking passengers, a harbour cat curled up on a coil of rope, a life ring with a face
// swinging gently on its hook, a little submarine whose periscope peeks up and down, and a sea otter floating on its back holding
// a shell. Background: twinkling stars and soft rolling wave lines at the bottom.
// Outro: the tugboat and the otter asleep on the water under a crescent moon. All figures are new drawings. Periodic in P = 240 s.
const C = require('../lib/common'), L = require('../lib/bwlong');
const { x } = C;
const { TAU, WH, BK, dot, ell, line, eye, smile, per } = L;
const P = L.P;

const cyc = (t, n) => (((t * n / P) % 1) + 1) % 1;
const wv = (t, n) => Math.sin(TAU * n * t / P);
const sm = k => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
const seg = (u, a, b) => Math.max(0, Math.min(1, (u - a) / (b - a)));
const fill = (col = WH) => { x.fillStyle = col; x.fill(); };
const outline = (lw = 5, col = BK) => { x.lineWidth = lw; x.strokeStyle = col; x.lineJoin = 'round'; x.stroke(); };
const disc = (cx, cy, r, lw = 5) => { dot(cx, cy, r); x.beginPath(); x.arc(cx, cy, r, 0, TAU); outline(lw); };
const path = (d, lw = 5) => { x.beginPath(); d(); x.closePath(); fill(); outline(lw); };
const box = (a, b, w, h, r = 6, lw = 5) => { C.rr(a, b, w, h, r); fill(); outline(lw); };
const sleepyEye = (cx, cy, r, lw = 5, col = BK) => { x.beginPath(); x.arc(cx, cy, r, .2, Math.PI - .2); line(lw, col); };
const cheek = (cx, cy, r = 7) => { x.save(); x.globalAlpha *= .45; dot(cx, cy, r, BK); x.restore(); };
const face = (cx, cy, s, t, ph = 0, sleepy = false) => {
  if (sleepy) { sleepyEye(cx - 13 * s, cy, 6 * s, 3.5 * s); sleepyEye(cx + 13 * s, cy, 6 * s, 3.5 * s); }
  else { eye(cx - 13 * s, cy, 6 * s, t, ph); eye(cx + 13 * s, cy, 6 * s, t, ph + .2); }
  smile(cx, cy + 8 * s, 8 * s, 3.5 * s); cheek(cx - 24 * s, cy + 9 * s, 5 * s); cheek(cx + 24 * s, cy + 9 * s, 5 * s);
};
const starP = (cx, cy, r, col = WH, rot = 0, q = .48) => { x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + rot + i * Math.PI / 5, rr = i % 2 ? r * q : r; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.closePath(); fill(col); };
const heart = (cx, cy, s, col = BK) => { x.beginPath(); x.moveTo(cx, cy + s * .9); x.bezierCurveTo(cx - s * 1.4, cy - s * .1, cx - s * .6, cy - s * 1.1, cx, cy - s * .4); x.bezierCurveTo(cx + s * .6, cy - s * 1.1, cx + s * 1.4, cy - s * .1, cx, cy + s * .9); fill(col); };
const bolt = (cx, cy, s, col = BK) => { x.beginPath(); x.moveTo(cx + 4 * s, cy - 16 * s); x.lineTo(cx - 8 * s, cy + 2 * s); x.lineTo(cx, cy + 2 * s); x.lineTo(cx - 4 * s, cy + 16 * s); x.lineTo(cx + 8 * s, cy - 2 * s); x.lineTo(cx, cy - 2 * s); x.closePath(); fill(col); };
const zzz = (t, px, py, n = 3) => { for (let i = 0; i < n; i++) { const k = cyc(t + i * 80 / n, 60); x.save(); x.globalAlpha *= Math.sin(Math.PI * k);
  x.font = C.FONT(22 + i * 6); x.fillStyle = WH; x.textAlign = 'center'; x.fillText('z', px + k * 22, py - k * 60); x.restore(); } };
function crescent(cx, cy, r) { x.beginPath(); x.arc(cx, cy, r, .6, TAU - .6 + .001); x.arc(cx + r * .48, cy - r * .22, r * .82, TAU - .9, .9, true); x.closePath(); }
// little rolling waves (white lines) under a floating figure
function waves(y, w, t, n = 20, lw = 5) {
  for (let r = 0; r < 2; r++) { x.beginPath(); const off = cyc(t, n) * 60 * (r ? -1 : 1);
    for (let a = -w; a <= w; a += 6) { const yy = y + r * 22 + Math.sin((a + off) / 60 * TAU) * 6; a === -w ? x.moveTo(a, yy) : x.lineTo(a, yy); } line(lw - r * 1.5); }
}
const rock = (t, n = 20) => wv(t, n) * .05;

// 1. lighthouse with a slowly sweeping beam
function lighthouse(t) {
  const a = cyc(t, 40) * TAU;                       // 6 s per turn
  // beam (soft white wedge), drawn behind the lamp
  const k = .5 + .5 * Math.cos(a); x.save(); x.globalAlpha *= .25 + .5 * k;
  const dir = Math.cos(a) > 0 ? 1 : -1, len = 60 + 120 * Math.abs(Math.sin(a + Math.PI / 2));
  x.beginPath(); x.moveTo(0, -118); x.lineTo(dir * len, -150); x.lineTo(dir * len, -86); x.closePath(); fill(); x.restore();
  // rocks + waves
  path(() => { x.moveTo(-110, 120); x.quadraticCurveTo(-90, 80, -40, 86); x.lineTo(40, 86); x.quadraticCurveTo(96, 80, 112, 120); }, 5);
  waves(126, 150, t, 20, 4);
  // tower (tapered) with stripes
  path(() => { x.moveTo(-44, 88); x.lineTo(-30, -84); x.lineTo(30, -84); x.lineTo(44, 88); }, 5);
  [[-40, 40, 26], [-35, -20, 24]].forEach(([w, y, h]) => { x.save(); x.beginPath(); x.moveTo(-44, 88); x.lineTo(-30, -84); x.lineTo(30, -84); x.lineTo(44, 88); x.closePath(); x.clip(); x.fillStyle = BK; x.fillRect(-60, y, 120, h); x.restore(); });
  box(-14, 60, 28, 28, 12, 4); face(0, -50, .75, t, .4);
  // gallery + lamp room + roof
  box(-46, -96, 92, 14, 5, 4); box(-26, -134, 52, 40, 6, 4);
  disc(0, -116, 11, 4); dot(0, -116, 5, BK);
  path(() => { x.moveTo(-34, -134); x.lineTo(0, -160); x.lineTo(34, -134); }, 5); disc(0, -164, 6, 3);
}
// 2. electric tugboat bobbing, towing a tiny boat
function tug(t, sleepy = false) {
  const b = sleepy ? wv(t, 10) * 2 : wv(t, 20) * 5, r = sleepy ? 0 : rock(t, 20);
  if (!sleepy) { // tiny towed boat
    const tb = wv(t + 3, 20) * 5; x.beginPath(); x.moveTo(-120, 54 + b); x.quadraticCurveTo(-150, 70, -168, 58 + tb); line(3);
    x.save(); x.translate(-190, 70 + tb); path(() => { x.moveTo(-34, -10); x.lineTo(34, -10); x.lineTo(24, 12); x.lineTo(-24, 12); }, 4); heart(0, 0, 7, BK); x.restore();
  }
  x.save(); x.translate(0, b); x.rotate(r);
  path(() => { x.moveTo(-130, 30); x.lineTo(140, 30); x.quadraticCurveTo(130, 90, 90, 96); x.lineTo(-100, 96); x.quadraticCurveTo(-130, 80, -130, 30); }, 5);
  // tyre fenders
  [-80, -20, 40, 100].forEach(a => { disc(a, 66, 13, 4); dot(a, 66, 5, BK); });
  // wheelhouse with face + round windows
  box(-60, -50, 110, 82, 14); face(-5, -14, .85, t, .9, sleepy);
  box(-70, -66, 130, 18, 8, 4);
  // short mast with a little flag + bolt badge on the bow (electric, no funnel)
  x.beginPath(); x.moveTo(30, -66); x.lineTo(30, -118); line(6, BK); x.beginPath(); x.moveTo(30, -66); x.lineTo(30, -118); line(3);
  path(() => { x.moveTo(32, -118); x.lineTo(64, -108 + (sleepy ? 0 : wv(t, 40) * 4)); x.lineTo(32, -98); }, 3);
  box(68, -26, 58, 56, 10, 4); bolt(97, 2, .9);
  x.restore();
  waves(104, 170, t, sleepy ? 10 : 20, 5);
}
// 3. frog rowing a little rowing boat
function frogboat(t) {
  const u = cyc(t, 40), oar = Math.sin(u * TAU), b = wv(t, 20) * 4;
  x.save(); x.translate(0, b);
  // frog
  ell(0, -6, 40, 36); x.beginPath(); x.ellipse(0, -6, 40, 36, 0, 0, TAU); outline(5);
  [-20, 20].forEach((d, i) => { disc(d, -44, 16, 5); eye(d, -44, 7, t, 1.3 + i * .2); });
  smile(0, -2, 18, 4); cheek(-26, 2, 6); cheek(26, 2, 6);
  // oars (sweep forward/back)
  [-1, 1].forEach(d => { x.save(); x.translate(d * 34, 6); x.rotate(d * (.9 + oar * .35)); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 96); line(10, BK); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 96); line(5);
    x.beginPath(); x.ellipse(0, 104, 9, 18, 0, 0, TAU); fill(); outline(4); x.restore(); disc(d * 34, 6, 8, 4); });
  // boat
  path(() => { x.moveTo(-120, 30); x.lineTo(120, 30); x.quadraticCurveTo(110, 84, 70, 88); x.lineTo(-70, 88); x.quadraticCurveTo(-110, 84, -120, 30); }, 5);
  x.beginPath(); x.moveTo(-110, 50); x.lineTo(110, 50); line(3, BK);
  x.restore();
  // splashes when the oars dip
  const sp = Math.max(0, -oar); if (sp > .3) [-128, 128].forEach(a => { for (let k = 0; k < 3; k++) dot(a + (k - 1) * 10, 96 - sp * 16 - k * 4, 4); });
  waves(100, 170, t, 20, 5);
}
// 4. seal on a buoy balancing a bouncing ball
function seal(t) {
  const u = cyc(t, 40), hop = Math.abs(Math.sin(u * Math.PI)), b = wv(t, 20) * 4;
  x.save(); x.translate(0, b);
  // buoy
  path(() => { x.moveTo(-70, 40); x.lineTo(70, 40); x.lineTo(56, 104); x.lineTo(-56, 104); }, 5);
  x.save(); x.beginPath(); x.moveTo(-70, 40); x.lineTo(70, 40); x.lineTo(56, 104); x.lineTo(-56, 104); x.closePath(); x.clip(); x.fillStyle = BK; x.fillRect(-80, 62, 160, 18); x.restore();
  // seal body (sitting up), flippers
  path(() => { x.moveTo(-40, 42); x.quadraticCurveTo(-56, -10, -26, -46); x.quadraticCurveTo(0, -70, 26, -46); x.quadraticCurveTo(50, -10, 40, 42); }, 5);
  [-1, 1].forEach(d => path(() => { x.moveTo(d * 30, 6); x.quadraticCurveTo(d * 70, 14 + wv(t, 40) * 6, d * 62, 32); x.quadraticCurveTo(d * 44, 28, d * 30, 22); }, 4));
  ell(0, -30, 16, 10, BK); dot(0, -34, 4); eye(-16, -48, 6, t, 2.2); eye(16, -48, 6, t, 2.4);
  [-1, 1].forEach(d => { for (let k = 0; k < 2; k++) { x.beginPath(); x.moveTo(d * 10, -28 + k * 6); x.lineTo(d * 34, -32 + k * 8); line(2, WH); } });
  x.restore();
  // ball on the nose
  const by = -88 - hop * 46 + b;
  disc(0, by, 24, 5); x.save(); x.beginPath(); x.arc(0, by, 22, 0, TAU); x.clip(); x.fillStyle = BK; x.fillRect(-30, by - 6, 60, 12); x.fillRect(-6, by - 30, 12, 60); x.restore();
  waves(110, 160, t, 20, 5);
}
// 5. puffin on a rock with a little fish
function puffin(t) {
  const tilt = wv(t, 20) * .08;
  path(() => { x.moveTo(-130, 120); x.quadraticCurveTo(-110, 50, -40, 50); x.quadraticCurveTo(60, 40, 100, 70); x.quadraticCurveTo(130, 90, 136, 120); }, 5);
  x.save(); x.translate(0, -10); x.rotate(tilt);
  // body (black back, white tummy)
  x.beginPath(); x.ellipse(0, 10, 54, 66, 0, 0, TAU); fill(BK); outline(5, WH);
  ell(6, 22, 36, 50);
  // head
  x.beginPath(); x.arc(0, -64, 40, 0, TAU); fill(BK); outline(5, WH); ell(10, -60, 26, 22);
  eye(12, -66, 6, t, 3.1);
  // big striped beak
  path(() => { x.moveTo(30, -74); x.quadraticCurveTo(72, -62, 66, -46); x.quadraticCurveTo(46, -42, 30, -52); }, 4);
  x.beginPath(); x.moveTo(44, -70); x.quadraticCurveTo(48, -58, 44, -48); line(3, BK);
  // fish in the beak, wiggling
  x.save(); x.translate(60, -52); x.rotate(.5 + wv(t, 40) * .2); path(() => { x.moveTo(0, 0); x.quadraticCurveTo(20, -12, 40, 0); x.quadraticCurveTo(20, 12, 0, 0); }, 3);
  path(() => { x.moveTo(40, 0); x.lineTo(54, -10); x.lineTo(54, 10); }, 3); dot(10, -2, 2.5, BK); x.restore();
  // feet
  [-18, 18].forEach(d => path(() => { x.moveTo(d - 14, 76); x.lineTo(d + 14, 76); x.lineTo(d, 62); }, 3));
  x.restore();
}
// 6. round little ferry with portholes and peeking passengers
function ferry(t) {
  const b = wv(t, 20) * 4, r = rock(t, 20) * .6, u = cyc(t, 20);
  x.save(); x.translate(0, b); x.rotate(r);
  path(() => { x.moveTo(-150, 20); x.lineTo(150, 20); x.quadraticCurveTo(140, 88, 100, 92); x.lineTo(-100, 92); x.quadraticCurveTo(-140, 88, -150, 20); }, 5);
  x.beginPath(); x.moveTo(-140, 44); x.lineTo(140, 44); line(4, BK);
  box(-110, -50, 210, 72, 20);
  // portholes with peeking passengers (bunny, bear, duck, cat) that pop up in turn
  [-80, -30, 20, 70].forEach((a, i) => { disc(a, -14, 18, 4); x.save(); x.beginPath(); x.arc(a, -14, 15, 0, TAU); x.clip();
    const pk = sm(seg((u + i * .25) % 1, 0, .2)) - sm(seg((u + i * .25) % 1, .6, .8)); const py = -14 + 18 - pk * 16;
    dot(a, py, 11, BK); if (i === 0) { ell(a - 5, py - 14, 3, 8, BK); ell(a + 5, py - 14, 3, 8, BK); } if (i === 1 || i === 3) { dot(a - 8, py - 9, 4, BK); dot(a + 8, py - 9, 4, BK); }
    dot(a - 4, py - 1, 2.2, WH); dot(a + 4, py - 1, 2.2, WH); x.restore(); });
  box(-60, -86, 130, 38, 12, 4); face(5, -70, .6, t, 4.2);
  // small mast + round light
  x.beginPath(); x.moveTo(90, -50); x.lineTo(90, -104); line(6, BK); x.beginPath(); x.moveTo(90, -50); x.lineTo(90, -104); line(3);
  const on = cyc(t, 40) < .5; disc(90, -110, 7, 3); if (!on) dot(90, -110, 3, BK);
  x.restore();
  waves(102, 180, t, 20, 5);
}
// 7. harbour cat curled up on a coil of rope, tail tip flicking
function ropecat(t) {
  // rope coil (spiral)
  for (let k = 0; k < 4; k++) { x.beginPath(); x.ellipse(0, 70 - k * 10, 110 - k * 6, 34 - k * 3, 0, 0, TAU); fill(); outline(5); }
  for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; x.beginPath(); x.moveTo(Math.cos(a) * 92, 40 + Math.sin(a) * 26); x.lineTo(Math.cos(a) * 100, 44 + Math.sin(a) * 28); line(2.5, BK); }
  // cat curled up
  const br = 1 + wv(t, 30) * .03;
  x.save(); x.translate(0, 6); x.scale(br, br);
  path(() => { x.moveTo(-74, 30); x.quadraticCurveTo(-80, -30, -10, -36); x.quadraticCurveTo(70, -36, 74, 26); x.quadraticCurveTo(0, 46, -74, 30); }, 5);
  // tail around the front, the tip flicks
  const fl = wv(t, 40) * .4;
  x.beginPath(); x.moveTo(70, 20); x.quadraticCurveTo(40, 46, -20, 40); x.quadraticCurveTo(-46, 38 + fl * 20, -58, 26 + fl * 14); line(18, BK); x.beginPath(); x.moveTo(70, 20); x.quadraticCurveTo(40, 46, -20, 40); x.quadraticCurveTo(-46, 38 + fl * 20, -58, 26 + fl * 14); line(10);
  // head with ears
  x.beginPath(); x.arc(-44, -30, 34, 0, TAU); fill(); outline(5);
  [-1, 1].forEach(d => path(() => { x.moveTo(-44 + d * 30, -42); x.lineTo(-44 + d * 22, -78 + (d > 0 ? wv(t, 40) * 4 : 0)); x.lineTo(-44 + d * 6, -60); }, 4));
  sleepyEye(-56, -30, 6, 3.5); sleepyEye(-32, -30, 6, 3.5); dot(-44, -20, 4, BK);
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(-44 + d * 14, -16); x.lineTo(-44 + d * 40, -20); line(2, BK); });
  x.restore();
  zzz(t, 0, -80, 2);
}
// 8. life ring with a face swinging on a hook
function lifering(t) {
  const sw = wv(t, 30) * .14;
  // post with hook
  box(-12, -160, 24, 50, 6, 4); x.beginPath(); x.moveTo(0, -112); x.lineTo(0, -96); x.arc(8, -96, 8, Math.PI, 0, true); line(6);
  x.save(); x.translate(0, -100); x.rotate(sw);
  x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 22); line(4);
  x.translate(0, 110);
  x.beginPath(); x.arc(0, 0, 88, 0, TAU); x.arc(0, 0, 44, 0, TAU, true); fill(); x.beginPath(); x.arc(0, 0, 88, 0, TAU); outline(5); x.beginPath(); x.arc(0, 0, 44, 0, TAU); outline(5);
  // four black bands
  for (let k = 0; k < 4; k++) { x.save(); x.rotate(k * TAU / 4 + TAU / 8); x.beginPath(); x.arc(0, 0, 86, -.2, .2); x.arc(0, 0, 46, .2, -.2, true); x.closePath(); fill(BK); x.restore(); }
  // rope loops around the ring
  for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; x.beginPath(); x.arc(Math.cos(a) * 92, Math.sin(a) * 92, 10, a - 1.2, a + 1.2); line(3); }
  // face on the top band area
  face(0, -66, .55, t, 5.1);
  x.restore();
}
// 9. little submarine with a periscope that peeks up and down
function sub(t) {
  const u = cyc(t, 20), up = sm(seg(u, .1, .3)) - sm(seg(u, .7, .9)), b = wv(t, 20) * 6;
  x.save(); x.translate(0, b);
  // periscope
  const py = -40 - up * 50; x.beginPath(); x.moveTo(30, -30); x.lineTo(30, py); x.lineTo(54, py); line(12, BK); x.beginPath(); x.moveTo(30, -30); x.lineTo(30, py); x.lineTo(54, py); line(6);
  disc(58, py, 8, 3);
  // body
  x.beginPath(); x.ellipse(0, 20, 140, 56, 0, 0, TAU); fill(); outline(5);
  box(-36, -40, 92, 40, 14);
  // propeller at the back
  x.save(); x.translate(-150, 20); x.rotate(cyc(t, 120) * TAU); for (let k = 0; k < 3; k++) { x.rotate(TAU / 3); x.beginPath(); x.ellipse(0, -14, 6, 14, 0, 0, TAU); fill(); outline(3); } x.restore(); disc(-150, 20, 6, 3);
  // portholes + face
  [-60, 70].forEach(a => { disc(a, 16, 16, 4); dot(a, 16, 9, BK); dot(a - 3, 12, 3); });
  face(10, 22, .8, t, 6.3);
  x.restore();
  // bubbles rising
  for (let k = 0; k < 4; k++) { const q = cyc(t + k * 15, 40); x.save(); x.globalAlpha *= 1 - q; x.beginPath(); x.arc(-120 + k * 8, 10 - q * 160, 5 + k * 2, 0, TAU); outline(3, WH); x.restore(); }
}
// 10. sea otter floating on its back, holding a shell
function otter(t, sleepy = false) {
  const b = wv(t, sleepy ? 10 : 20) * 4, r = sleepy ? 0 : rock(t, 20) * .8;
  x.save(); x.translate(0, b + 30); x.rotate(r);
  // body lying on its back
  path(() => { x.moveTo(-130, 10); x.quadraticCurveTo(-120, -44, -30, -44); x.lineTo(80, -40); x.quadraticCurveTo(130, -36, 136, 8); x.quadraticCurveTo(0, 40, -130, 10); }, 5);
  x.beginPath(); x.moveTo(-90, -20); x.quadraticCurveTo(0, -8, 80, -22); line(3.5, BK);
  // tail
  path(() => { x.moveTo(-126, 4); x.quadraticCurveTo(-170, -10, -176, -34); x.quadraticCurveTo(-150, -24, -120, -14); }, 4);
  // head
  x.beginPath(); x.arc(110, -50, 40, 0, TAU); fill(); outline(5);
  disc(80, -82, 9, 3); disc(140, -80, 9, 3);
  if (sleepy) { sleepyEye(98, -54, 6, 3.5); sleepyEye(124, -54, 6, 3.5); } else { eye(98, -54, 6, t, 7.1); eye(124, -54, 6, t, 7.3); }
  ell(112, -38, 10, 7, BK); smile(112, -30, 8, 3); [-1, 1].forEach(d => { x.beginPath(); x.moveTo(112 + d * 10, -36); x.lineTo(112 + d * 32, -40); line(2, BK); });
  // paws holding a shell on the tummy (it taps the shell now and then)
  const tap = sleepy ? 0 : Math.max(0, wv(t, 40)) * 6;
  x.save(); x.translate(30, -54 - tap);
  path(() => { x.moveTo(-26, 10); x.quadraticCurveTo(0, -30, 26, 10); }, 4); for (let k = -2; k <= 2; k++) { x.beginPath(); x.moveTo(0, 8); x.lineTo(k * 9, -10); line(2.5, BK); }
  x.restore(); ell(8, -50, 12, 9); x.beginPath(); x.ellipse(8, -50, 12, 9, 0, 0, TAU); outline(4); ell(54, -50, 12, 9); x.beginPath(); x.ellipse(54, -50, 12, 9, 0, 0, TAU); outline(4);
  // feet sticking up
  [-86, -58].forEach((a, i) => { x.save(); x.translate(a, -46); x.rotate(-.3 + (sleepy ? 0 : wv(t + i * 9, 40) * .12)); x.beginPath(); x.ellipse(0, 0, 11, 17, 0, 0, TAU); fill(); outline(4);
    for (let k = -1; k <= 1; k++) dot(k * 5, -10, 2.4, BK); x.restore(); });
  x.restore();
  waves(78, 180, t, sleepy ? 10 : 20, 5);
}

// background: twinkling stars + soft rolling wave lines along the bottom
const TDY = +(process.env.THUMBDY || 0);
function bg(t) {
  [[70, 90], [150, 180], [56, 300], [900, 90], [820, 170], [910, 300], [250, 60], [710, 60]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 23, 14 + i % 3 * 2); x.save(); x.globalAlpha *= k; starP(a, b, 6 + k * 5); x.restore(); });
  const DUR = +(process.env.DUR || P), wk = TDY ? 0 : process.env.SUBSCRIBE ? Math.max(0, Math.min(1, (DUR - 12 - t) / 2)) : 1;
  if (wk > 0) { x.save(); x.globalAlpha *= wk * .5; x.translate(480, 0);
    for (let r = 0; r < 2; r++) { x.beginPath(); const off = cyc(t, 12) * 80 * (r ? -1 : 1);
      for (let a = -500; a <= 500; a += 8) { const yy = 500 + r * 20 + Math.sin((a + off) / 80 * TAU) * 5; a === -500 ? x.moveTo(a, yy) : x.lineTo(a, yy); } line(3); }
    x.restore(); }
}
// outro: tugboat and otter asleep on the water under a crescent moon
function sleepyEnd(t) {
  crescent(40, -178, 40); fill(); sleepyEye(20, -178, 6, 3.5);
  [[-250, -150], [-170, -196], [300, -170], [380, -60]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 19, 14 + i * 2); x.save(); x.globalAlpha *= k; starP(a, b, 8 + k * 5); x.restore(); });
  x.save(); x.translate(-160, 30); x.scale(.72, .72); tug(t, true); x.restore();
  x.save(); x.translate(190, 50); x.scale(.72, .72); otter(t, true); x.restore();
  zzz(t, -160, -80, 2); zzz(t + 30, 260, -60, 2);
}
const up = f => t => { x.translate(0, -16 + TDY); f(t); };
L.scene({
  seed: 5252,
  figs: [[up(lighthouse), .84, 'sway'], [up(t => { x.translate(20, 0); tug(t); }), .8, 'sway'], [up(frogboat), .84, 'sway'],
         [up(t => { x.translate(0, 20); seal(t); }), .82, 'sway'], [up(t => { x.translate(0, 10); puffin(t); }), .84, 'sway'], [up(ferry), .8, 'sway'],
         [up(t => { x.translate(0, -10); ropecat(t); }), .86, 'sway'], [up(t => { x.translate(0, 40); lifering(t); }), .78, 'sway'], [up(sub), .82, 'sway'],
         [up(t => { x.translate(10, 0); otter(t); }), .8, 'sway']],
  bg, end: up(sleepyEnd), scale: 1.45,
});
