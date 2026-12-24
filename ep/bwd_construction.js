// Daily B&W sensory #51 (THEMES #51): Construction Friends – friendly, smiling ELECTRIC construction vehicles and helpers, white on
// black (no exhaust, no smoke): a digger that scoops up a star and tips it out again, a tower crane lifting a heart block, a dump truck
// tipping a little pile of pebbles, a cement mixer with a turning striped drum, a steamroller rolling back and forth leaving sparkles,
// a bulldozer gently pushing a round sleepy pebble, a wobbling traffic cone with a face and a blinking top light, a teddy bear in a
// hard hat tapping with a little hammer, a brick wall that builds itself row by row and back, and a forklift lifting a parcel with a bow.
// Background: little bunting flags in the top corners, twinkling stars and a slowly moving row of road dashes at the bottom.
// Outro: the digger and the teddy bear asleep under a crescent moon. All figures are new drawings for this video. Periodic in P = 240 s.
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
// wheel: white tyre, black rim, white turning spokes
function wheel(cx, cy, r, rot) {
  disc(cx, cy, r); dot(cx, cy, r * .62, BK);
  x.save(); x.translate(cx, cy); x.rotate(rot);
  for (let k = 0; k < 3; k++) { const a = k / 3 * TAU; x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(a) * r * .55, Math.sin(a) * r * .55); line(r * .16); }
  x.restore(); dot(cx, cy, r * .22);
}
// caterpillar track with turning wheels
function track(a, b, w, h, rot) {
  box(a, b, w, h, h / 2, 5);
  const n = Math.max(2, Math.round(w / (h * 1.05))), r = h * .36;
  for (let k = 0; k < n; k++) { const cx = a + h / 2 + k * (w - h) / (n - 1); dot(cx, b + h / 2, r, BK); x.save(); x.translate(cx, b + h / 2); x.rotate(rot); x.beginPath(); x.moveTo(-r * .7, 0); x.lineTo(r * .7, 0); line(4); x.restore(); }
}
// cab window with a face
function cabFace(a, b, w, h, t, ph, sleepy = false) {
  C.rr(a, b, w, h, 10); fill(BK); C.rr(a + 6, b + 6, w - 12, h - 12, 7); fill(WH);
  face(a + w / 2, b + h * .42, Math.min(w, h) / 62, t, ph, sleepy);
}

// 1. digger scooping a star and tipping it out again (sleepy = outro, arm resting)
function digger(t, sleepy = false) {
  const u = sleepy ? 0 : cyc(t, 20);
  // arm angle: rest (up) -> down to the star -> up with the star -> tip -> rest
  const down = sm(seg(u, .05, .3)) - sm(seg(u, .35, .6));
  const a = sleepy ? .3 : -.85 + down * 1.2;
  const tip = sleepy ? 0 : sm(seg(u, .62, .72)) - sm(seg(u, .86, .96));
  const PX = 18, PY = -6, E = [PX + Math.cos(a) * 108, PY + Math.sin(a) * 108];
  const B = [E[0] + 34, E[1] + 66];
  const G = [B[0] + 0, 104];   // star rests on the ground right below the lowest bucket position
  const GX = PX + Math.cos(.35) * 108 + 34;
  // track + body
  track(-146, 88, 176, 36, sleepy ? 0 : wv(t, 10) * .3);
  box(-132, 40, 150, 52, 10);
  bolt(-56, 66, .9);
  // cab
  box(-128, -66, 104, 110, 18);
  cabFace(-114, -52, 76, 58, t, .3, sleepy);
  box(-138, -76, 124, 16, 8, 4);
  // arm: boom + stick
  x.beginPath(); x.moveTo(PX, PY); x.lineTo(E[0], E[1]); line(28, BK); x.beginPath(); x.moveTo(PX, PY); x.lineTo(E[0], E[1]); line(19);
  x.beginPath(); x.moveTo(E[0], E[1]); x.lineTo(B[0], B[1]); line(24, BK); x.beginPath(); x.moveTo(E[0], E[1]); x.lineTo(B[0], B[1]); line(15);
  disc(PX, PY, 12, 4); disc(E[0], E[1], 11, 4);
  // star: on the ground, in the bucket, or falling back down
  let sx = GX, sy = 104 - 22, sr = 0;
  if (!sleepy) {
    if (u >= .3 && u < .7) { sx = B[0]; sy = B[1] - 26; sr = wv(t, 40) * .1; }
    else if (u >= .7 && u < .82) { const k = sm(seg(u, .7, .82)); sx = B[0] + 10 * k; sy = (B[1] - 26) + (104 - 22 - (B[1] - 26)) * k; sr = k * 1.2; sx = sx + (GX - sx) * k; }
  }
  // bucket (tilts open to let the star out)
  x.save(); x.translate(B[0], B[1]); x.rotate(-.2 - tip * 1.6);
  path(() => { x.moveTo(-26, -18); x.lineTo(30, -18); x.quadraticCurveTo(34, 22, 0, 24); x.quadraticCurveTo(-30, 20, -26, -18); }, 5);
  for (let k = 0; k < 4; k++) { x.beginPath(); x.moveTo(-14 + k * 12, 22); x.lineTo(-14 + k * 12, 32); line(5); }
  x.restore();
  if (!sleepy) { starP(sx, sy, 24, WH, sr); x.save(); x.translate(sx, sy); x.rotate(sr); x.beginPath(); for (let i = 0; i < 10; i++) { const q = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 24 * .48 : 24; x.lineTo(Math.cos(q) * rr, Math.sin(q) * rr); } x.closePath(); outline(4); dot(-6, -2, 2.8, BK); dot(6, -2, 2.8, BK); x.beginPath(); x.arc(0, 3, 4, .3, Math.PI - .3); line(2.5, BK); x.restore(); }
  else { /* resting bucket on the ground */ }
  void G;
}
// 2. tower crane lifting a heart block
function crane(t) {
  const u = cyc(t, 20), lift = sm(seg(u, .1, .45)) - sm(seg(u, .6, .95));
  const tx = 20 + 90 * (sm(seg(u, .4, .55)) - sm(seg(u, .9, 1)));
  const rope = 200 - lift * 120, sw = wv(t, 30) * .04;
  // mast (lattice)
  const MX = -90;
  x.beginPath(); x.rect(MX - 18, -120, 36, 250); fill(); outline(5);
  for (let k = 0; k < 10; k++) { const y0 = -120 + k * 25; x.beginPath(); x.moveTo(MX - 18, y0); x.lineTo(MX + 18, y0 + 25); line(3.5, BK); }
  box(MX - 44, 124, 88, 18, 6, 4);
  // jib + counter jib
  box(-176, -146, 336, 18, 6, 4);
  for (let k = 0; k < 13; k++) { x.beginPath(); x.moveTo(-170 + k * 25, -128); x.lineTo(-158 + k * 25, -146); line(3, BK); }
  box(-176, -136, 46, 34, 6, 4);   // counterweight
  // cab with face at the top of the mast
  box(MX - 6, -128, 58, 46, 10, 4); face(MX + 23, -110, .55, t, 2.1);
  // top peak + lines
  x.beginPath(); x.moveTo(MX - 14, -146); x.lineTo(MX, -176); x.lineTo(MX + 14, -146); line(6);
  x.beginPath(); x.moveTo(MX, -176); x.lineTo(150, -146); line(2.5); x.beginPath(); x.moveTo(MX, -176); x.lineTo(-170, -146); line(2.5);
  // little blinking light on the peak
  const on = cyc(t, 60) < .5; disc(MX, -184, 6, 3); if (!on) dot(MX, -184, 3, BK);
  // trolley + rope + heart block
  box(tx - 14, -128, 28, 12, 4, 3);
  x.save(); x.translate(tx, -116); x.rotate(sw);
  x.beginPath(); x.moveTo(0, 0); x.lineTo(0, rope - 40); line(3.5);
  x.beginPath(); x.arc(0, rope - 34, 8, Math.PI * 1.1, Math.PI * 2.4); line(5);
  x.beginPath(); x.moveTo(0, rope - 26); x.lineTo(-26, rope - 6); x.moveTo(0, rope - 26); x.lineTo(26, rope - 6); line(3);
  box(-34, rope - 6, 68, 62, 8, 5); heart(0, rope + 26, 20, BK);
  x.restore();
}
// 3. dump truck tipping a little pile of pebbles
function dumper(t) {
  const u = cyc(t, 20), tilt = sm(seg(u, .15, .4)) - sm(seg(u, .65, .85));
  const pile = sm(seg(u, .3, .55)) * (1 - sm(seg(u, .88, 1)));
  // pile of pebbles at the back (left)
  if (pile > 0) { x.save(); x.globalAlpha *= pile;
    [[-176, 110, 14], [-150, 112, 12], [-162, 92, 12], [-188, 96, 9], [-140, 96, 9], [-168, 76, 9]].forEach(([a, b, r], i) => { const k = sm(seg(pile, i / 7, i / 7 + .4)); if (k > 0) { x.beginPath(); x.ellipse(a, b - (1 - k) * 30, r, r * .8, 0, 0, TAU); fill(); outline(3.5); } });
    x.restore(); }
  wheel(-80, 104, 26, -t * .4); wheel(76, 104, 26, -t * .4);
  // chassis
  box(-126, 66, 260, 24, 8, 4);
  // cab (right)
  box(56, -32, 88, 104, 16); cabFace(66, -20, 64, 50, t, 1.1);
  bolt(100, 52, .7);
  // tipping bed (pivot at the back bottom)
  x.save(); x.translate(-122, 64); x.rotate(-tilt * .55);
  path(() => { x.moveTo(0, 0); x.lineTo(-10, -86); x.lineTo(170, -86); x.lineTo(166, 0); }, 5);
  for (let k = 0; k < 3; k++) { x.beginPath(); x.moveTo(24 + k * 48, -76); x.lineTo(24 + k * 48, -10); line(4, BK); }
  // pebbles still in the bed when it is down
  const inBed = 1 - sm(seg(u, .25, .45)) + sm(seg(u, .92, 1));
  if (inBed > 0) { x.save(); x.globalAlpha *= Math.min(1, inBed); [[40, -96, 14], [70, -100, 16], [100, -96, 13], [56, -110, 11], [86, -114, 11]].forEach(([a, b, r]) => { x.beginPath(); x.ellipse(a, b, r, r * .8, 0, 0, TAU); fill(); outline(3.5); }); x.restore(); }
  x.restore();
}
// 4. cement mixer with a turning striped drum
function mixer(t) {
  const sh = cyc(t, 40);
  wheel(-96, 104, 24, -t * .3); wheel(-40, 104, 24, -t * .3); wheel(90, 104, 24, -t * .3);
  box(-140, 64, 286, 24, 8, 4);
  box(64, -40, 84, 110, 16); cabFace(74, -28, 62, 50, t, 3.3); bolt(106, 52, .7);
  // drum (tilted egg) with moving diagonal stripes
  x.save(); x.translate(-50, 4); x.rotate(-.22);
  x.beginPath(); x.ellipse(0, 0, 104, 62, 0, 0, TAU); fill();
  x.save(); x.clip();
  for (let k = -6; k < 7; k++) { const a = (k + sh) * 36; x.beginPath(); x.moveTo(a - 30, -70); x.lineTo(a + 30, 70); line(14, BK); }
  x.restore();
  x.beginPath(); x.ellipse(0, 0, 104, 62, 0, 0, TAU); outline(6);
  // drum opening (back, left)
  x.beginPath(); x.ellipse(-104, 0, 12, 30, 0, 0, TAU); fill(); outline(4);
  x.restore();
  // stand
  x.beginPath(); x.moveTo(-50, 60); x.lineTo(-50, 66); line(10);
  // little chute
  x.beginPath(); x.moveTo(-150, 30); x.lineTo(-176, 66); line(12, BK); x.beginPath(); x.moveTo(-150, 30); x.lineTo(-176, 66); line(6);
}
// 5. steamroller rolling back and forth, sparkles on the smooth road behind it
function roller(t) {
  const ph = cyc(t, 20) * TAU, dx = Math.sin(ph) * 46, rot = -dx / 40;
  // smooth road
  box(-180, 124, 360, 14, 7, 4);
  for (let i = 0; i < 3; i++) { const k = .5 + .5 * Math.sin(ph * 2 + i * 2); x.save(); x.globalAlpha *= k; starP(-150 + i * 120 + (i === 1 ? 20 : 0), 104, 6 + k * 5); x.restore(); }
  x.save(); x.translate(dx, 0);
  // body + cab with roof posts
  box(-90, 30, 150, 50, 12);
  bolt(-14, 56, .8);
  x.beginPath(); x.moveTo(-70, 30); x.lineTo(-70, -74); x.moveTo(30, 30); x.lineTo(30, -74); line(12, BK); x.beginPath(); x.moveTo(-70, 30); x.lineTo(-70, -74); x.moveTo(30, 30); x.lineTo(30, -74); line(6);
  box(-92, -92, 148, 22, 10, 4);
  cabFace(-56, -52, 74, 60, t, 4.1);
  // big front roller (right) with turning stripes
  x.save(); x.translate(108, 74); x.beginPath(); x.arc(0, 0, 50, 0, TAU); fill(); x.save(); x.clip(); x.rotate(rot);
  for (let k = 0; k < 6; k++) { x.save(); x.rotate(k / 6 * TAU); x.beginPath(); x.moveTo(0, 0); x.lineTo(60, 0); line(8, BK); x.restore(); }
  x.restore(); x.beginPath(); x.arc(0, 0, 50, 0, TAU); outline(6); disc(0, 0, 14, 4);
  x.restore();
  // frame to the roller
  x.beginPath(); x.moveTo(56, 40); x.lineTo(108, 40); line(14, BK); x.beginPath(); x.moveTo(56, 40); x.lineTo(108, 40); line(8);
  wheel(-58, 96, 28, rot * 1.7);
  x.restore();
}
// 6. bulldozer gently pushing a round sleepy pebble
function dozer(t) {
  const ph = cyc(t, 20) * TAU, dx = Math.sin(ph) * 34;
  // pebble (rolls with the dozer, little lines show the roll)
  const px = 122 + dx, pr = 40;
  x.save(); x.translate(px, 116 - pr); x.beginPath(); x.ellipse(0, 0, pr, pr * .94, 0, 0, TAU); fill(); outline(5);
  x.save(); x.rotate(dx / pr); x.beginPath(); x.arc(0, 0, pr * .7, -.4, .4); line(3.5, BK); x.beginPath(); x.arc(0, 0, pr * .7, Math.PI - .4, Math.PI + .4); line(3.5, BK); x.restore();
  sleepyEye(-12, -6, 6, 3.5); sleepyEye(12, -6, 6, 3.5); smile(0, 6, 6, 3); cheek(-22, 6, 4); cheek(22, 6, 4);
  x.restore();
  x.save(); x.translate(dx, 0);
  track(-150, 84, 170, 36, -dx / 20);
  box(-140, 26, 150, 62, 10); bolt(-66, 56, .9);
  box(-118, -76, 100, 106, 16); cabFace(-106, -64, 76, 58, t, 5.2);
  // blade arms + blade
  x.beginPath(); x.moveTo(6, 64); x.lineTo(54, 74); line(14, BK); x.beginPath(); x.moveTo(6, 64); x.lineTo(54, 74); line(7);
  path(() => { x.moveTo(46, 10); x.quadraticCurveTo(70, 66, 48, 122); x.lineTo(72, 122); x.quadraticCurveTo(92, 66, 70, 10); }, 5);
  for (let k = 0; k < 3; k++) { x.beginPath(); x.moveTo(60 + k * 2, 34 + k * 30); x.lineTo(76 + k * 2, 40 + k * 30); line(3.5, BK); }
  x.restore();
}
// 7. traffic cone with a face, wobbling, blinking top light
function cone(t) {
  const w = wv(t, 30) * .1 + wv(t, 7) * .03;
  x.save(); x.translate(0, 120); x.rotate(w);
  box(-104, -18, 208, 26, 8, 5);
  path(() => { x.moveTo(-80, -18); x.lineTo(-20, -210); x.quadraticCurveTo(0, -222, 20, -210); x.lineTo(80, -18); }, 5);
  // black stripes
  [[-150, -118], [-74, -46]].forEach(([y0, y1]) => { const w0 = 20 + (-y0 - 18) * 0 , f = y => 80 - (y + 18) / -192 * 60 * -1;
    void w0; const hw = y => 80 - 60 * ((-18 - y) / 192); x.beginPath(); x.moveTo(-hw(y0), y0); x.lineTo(hw(y0), y0); x.lineTo(hw(y1), y1); x.lineTo(-hw(y1), y1); x.closePath(); fill(BK); void f; });
  face(0, -100, .85, t, 6.1);
  // light
  const on = cyc(t, 60) < .5;
  box(-14, -238, 28, 22, 8, 4); if (!on) dot(0, -227, 5, BK);
  if (on) for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + (k - 2) * .5; x.beginPath(); x.moveTo(Math.cos(a) * 26, -227 + Math.sin(a) * 26); x.lineTo(Math.cos(a) * 36, -227 + Math.sin(a) * 36); line(4); }
  x.restore();
}
// 8. teddy bear in a hard hat, tapping with a little hammer (sleepy = outro)
function teddy(t, sleepy = false) {
  const tap = sleepy ? 0 : Math.max(0, Math.sin(cyc(t, 40) * TAU));
  // legs
  [-1, 1].forEach(d => { x.beginPath(); x.ellipse(d * 40, 112, 34, 24, 0, 0, TAU); fill(); outline(5); dot(d * 40, 114, 12, BK); });
  // body + safety vest
  x.beginPath(); x.ellipse(0, 40, 78, 82, 0, 0, TAU); fill(); outline(5);
  x.save(); x.beginPath(); x.ellipse(0, 40, 78, 82, 0, 0, TAU); x.clip();
  x.beginPath(); x.rect(-80, 12, 160, 16); fill(BK); x.beginPath(); x.rect(-80, 56, 160, 16); fill(BK);
  x.restore();
  x.beginPath(); x.ellipse(0, 46, 30, 34, 0, 0, TAU); fill(); outline(4);
  // left arm
  x.save(); x.translate(-66, 12); x.rotate(.5); x.beginPath(); x.ellipse(0, 30, 20, 38, 0, 0, TAU); fill(); outline(5); x.restore();
  // right arm with hammer
  x.save(); x.translate(64, 10); x.rotate(sleepy ? -.6 : -.9 + tap * .7);
  x.beginPath(); x.ellipse(0, 30, 20, 38, 0, 0, TAU); fill(); outline(5);
  if (!sleepy) { x.beginPath(); x.moveTo(0, 58); x.lineTo(0, 108); line(12, BK); x.beginPath(); x.moveTo(0, 58); x.lineTo(0, 108); line(6); box(-24, 98, 48, 24, 6, 4); }
  x.restore();
  // head
  [-1, 1].forEach(d => { disc(d * 50, -98, 22); dot(d * 50, -98, 11, BK); });
  x.beginPath(); x.ellipse(0, -60, 66, 58, 0, 0, TAU); fill(); outline(5);
  x.beginPath(); x.ellipse(0, -38, 28, 20, 0, 0, TAU); fill(); outline(4); ell(0, -46, 9, 6, BK);
  if (sleepy) { sleepyEye(-24, -68, 8, 4); sleepyEye(24, -68, 8, 4); } else { eye(-24, -68, 8, t, 7.1); eye(24, -68, 8, t, 7.3); }
  x.beginPath(); x.arc(0, -36, 9, .4, Math.PI - .4); line(3.5, BK); cheek(-44, -44, 7); cheek(44, -44, 7);
  // hard hat
  path(() => { x.moveTo(-56, -98); x.quadraticCurveTo(-54, -158, 0, -160); x.quadraticCurveTo(54, -158, 56, -98); }, 5);
  box(-78, -104, 156, 14, 7, 4);
  x.beginPath(); x.moveTo(0, -160); x.lineTo(0, -104); line(4, BK);
  if (!sleepy && tap > .95) for (let k = 0; k < 3; k++) { const a = -1.2 + k * .6; x.beginPath(); x.moveTo(90 + Math.cos(a) * 14, 96 + Math.sin(a) * 14); x.lineTo(90 + Math.cos(a) * 26, 96 + Math.sin(a) * 26); line(4); }
}
// 9. brick wall that builds itself row by row, and back again
function wall(t) {
  const u = cyc(t, 20), n = 16;
  const up = seg(u, .05, .5), dn = seg(u, .62, .95);
  const BW = 70, BH = 34;
  for (let i = 0; i < n; i++) {
    const r = Math.floor(i / 4), c = i % 4;
    const kIn = sm(up * n - i), kOut = sm(dn * n - (n - 1 - i));
    const k = kIn * (1 - kOut);
    if (k <= 0) continue;
    const off = r % 2 ? BW / 2 : 0;
    const bx = -150 + c * BW + off - (r % 2 ? 0 : 0), by = 92 - r * BH;
    x.save(); x.globalAlpha *= Math.min(1, k * 1.5); x.translate(0, -(1 - k) * 40);
    box(bx, by, BW - 6, BH - 6, 5, 4);
    if (r === 3 && c === 1) { face(bx + (BW - 6) / 2, by + 10, .45, t, 8.2); }
    x.restore();
  }
  // half bricks at the ends of the odd rows
  for (let r = 1; r < 4; r += 2) { const i0 = r * 4, k = sm(up * n - i0) * (1 - sm(dn * n - (n - 1 - i0))); if (k > 0) { x.save(); x.globalAlpha *= Math.min(1, k * 1.5); box(-150, 92 - r * BH, BW / 2 - 6, BH - 6, 5, 4); x.restore(); } }
  // ground + trowel
  box(-170, 126, 340, 12, 6, 4);
  x.save(); x.translate(150, 90 + Math.sin(cyc(t, 40) * TAU) * 8); x.rotate(-.5);
  path(() => { x.moveTo(0, 0); x.lineTo(30, -18); x.lineTo(30, 18); }, 4);
  x.beginPath(); x.moveTo(30, 0); x.lineTo(56, 0); line(12, BK); x.beginPath(); x.moveTo(30, 0); x.lineTo(56, 0); line(6);
  x.restore();
}
// 10. forklift lifting a parcel with a bow
function forklift(t) {
  const u = cyc(t, 20), h = sm(seg(u, .1, .45)) - sm(seg(u, .6, .95));
  const fy = 98 - h * 120;
  wheel(-80, 104, 26, 0); wheel(44, 108, 20, 0);
  // body
  box(-120, 30, 180, 64, 12); bolt(-30, 62, .9);
  // overhead guard + seat cab
  x.beginPath(); x.moveTo(-104, 30); x.lineTo(-104, -84); x.moveTo(20, 30); x.lineTo(20, -84); line(12, BK); x.beginPath(); x.moveTo(-104, 30); x.lineTo(-104, -84); x.moveTo(20, 30); x.lineTo(20, -84); line(6);
  box(-116, -100, 148, 20, 8, 4);
  cabFace(-82, -60, 80, 62, t, 9.1);
  // mast
  box(66, -110, 22, 226, 6, 4); box(92, -110, 10, 226, 4, 3);
  // forks + parcel
  box(98, fy, 84, 12, 4, 4); box(96, fy - 46, 10, 56, 3, 3);
  box(110, fy - 74, 72, 72, 6, 5);
  x.beginPath(); x.moveTo(146, fy - 74); x.lineTo(146, fy - 2); x.moveTo(110, fy - 38); x.lineTo(182, fy - 38); line(8, BK);
  [-1, 1].forEach(d => { x.beginPath(); x.ellipse(146 + d * 14, fy - 84, 14, 9, d * .5, 0, TAU); fill(); outline(4); });
  dot(146, fy - 82, 6, BK);
}

// background: bunting in the top corners, twinkling stars, road dashes at the bottom
const TDY = +(process.env.THUMBDY || 0);
function bunting(x0, dir, t) {
  x.beginPath(); for (let k = 0; k <= 5; k++) { const a = x0 + dir * k * 34; x.lineTo(a, 18 + Math.sin(k / 5 * Math.PI) * 18); } line(2.5);
  for (let k = 0; k < 5; k++) { const a = x0 + dir * (k * 34 + 17), b = 18 + Math.sin((k + .5) / 5 * Math.PI) * 18, s = wv(t + k * 7, 20) * .12;
    x.save(); x.translate(a, b); x.rotate(s); x.beginPath(); x.moveTo(-12, 0); x.lineTo(12, 0); x.lineTo(0, 26); x.closePath(); if (k % 2) { fill(BK); outline(3, WH); } else fill(); x.restore(); }
}
function bg(t) {
  if (!TDY) { bunting(18, 1, t); bunting(942, -1, t); }
  [[70, 200], [120, 300], [46, 390], [890, 200], [840, 300], [914, 390]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 23, 14 + i % 3 * 2); x.save(); x.globalAlpha *= k; starP(a, b, 7 + k * 5); x.restore(); });
  const DUR = +(process.env.DUR || P), wk = TDY ? 0 : process.env.SUBSCRIBE ? Math.max(0, Math.min(1, (DUR - 12 - t) / 2)) : 1;
  if (wk > 0) { x.save(); x.globalAlpha *= wk * .6; const off = cyc(t, 24) * 64;
    for (let i = -1; i < 16; i++) { const a = 20 + i * 64 + off; C.rr(a, 508, 34, 8, 4); fill(); }
    x.restore(); }
}
// outro: digger and teddy asleep under a crescent moon
function sleepyEnd(t) {
  crescent(40, -178, 40); fill(); sleepyEye(20, -178, 6, 3.5);
  [[-250, -150], [-170, -196], [300, -170], [380, -60]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 19, 14 + i * 2); x.save(); x.globalAlpha *= k; starP(a, b, 8 + k * 5); x.restore(); });
  const br = 1 + wv(t, 48) * .02;
  x.save(); x.translate(-120, 40); x.scale(.9, .9 * br); digger(t, true); x.restore();
  x.save(); x.translate(170, 40); x.scale(.82, .82 * br); teddy(t, true); x.restore();
  zzz(t, -150, -60, 2); zzz(t + 30, 200, -110, 2);
}
const up = f => t => { x.translate(0, -16 + TDY); f(t); };
L.scene({
  seed: 5151,
  figs: [[up(t => { x.translate(10, 0); digger(t); }), .86, 'sway'], [up(t => { x.translate(0, 10); crane(t); }), .8, 'sway'], [up(dumper), .86, 'sway'],
         [up(mixer), .86, 'sway'], [up(roller), .84, 'sway'], [up(t => { x.translate(-10, 0); dozer(t); }), .86, 'sway'],
         [up(t => { x.translate(0, 0); cone(t); }), .8, 'sway'], [up(t => { x.translate(0, 18); teddy(t); }), .8, 'sway'], [up(wall), .86, 'sway'],
         [up(t => { x.translate(-20, 0); forklift(t); }), .84, 'sway']],
  bg, end: up(sleepyEnd), scale: 1.45,
});
