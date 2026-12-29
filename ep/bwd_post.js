// Daily B&W sensory #56 (THEMES #55): Post Office Friends – friendly post things, white on black: a round-topped postbox with a
// smiling face that gulps a letter (the letter glides in, the postbox puffs its cheeks), an envelope that flaps its flap like wings
// and flies up and down with a heart seal, a parcel with a ribbon bow that hops and squashes, a stamp with a wavy edge and a heart
// that slowly turns, a little ELECTRIC mail van (lightning badge, no exhaust) with turning wheels and letters peeking out of its roof
// hatch, a carrier pigeon with a satchel flapping its wings, a bear with a postman's cap riding a bicycle with a letter basket
// (turning spokes), a balance scale that tips gently between a parcel and a hopping mouse, a mailbag with a kitten peeking out, and a
// rubber stamp that goes stomp and leaves a heart print.
// Background: twinkling stars + a little bunting of envelopes in the top corners.
// Outro: the postbox asleep under a crescent moon with the pigeon asleep on top. All figures are new drawings.
// Periodic in P = 240 s.
const C = require('../lib/common'), L = require('../lib/bwlong');
const { x } = C;
const { TAU, WH, BK, dot, ell, line, eye, smile, per } = L;
const P = L.P;

const cyc = (t, n) => (((t * n / P) % 1) + 1) % 1;
const wv = (t, n) => Math.sin(TAU * n * t / P);
const sm = k => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
const seg = (u, a, b) => Math.max(0, Math.min(1, (u - a) / (b - a)));
const lerp = (a, b, k) => a + (b - a) * k;
const fill = (col = WH) => { x.fillStyle = col; x.fill(); };
const outline = (lw = 5, col = BK) => { x.lineWidth = lw; x.strokeStyle = col; x.lineJoin = 'round'; x.stroke(); };
const disc = (cx, cy, r, lw = 5) => { dot(cx, cy, r); x.beginPath(); x.arc(cx, cy, r, 0, TAU); outline(lw); };
const path = (d, lw = 5, col = WH) => { x.beginPath(); d(); x.closePath(); fill(col); outline(lw, col === WH ? BK : WH); };
const box = (a, b, w, h, r = 6, lw = 5) => { C.rr(a, b, w, h, r); fill(); outline(lw); };
const sleepyEye = (cx, cy, r, lw = 5, col = BK) => { x.beginPath(); x.arc(cx, cy, r, .2, Math.PI - .2); line(lw, col); };
const cheek = (cx, cy, r = 7) => { x.save(); x.globalAlpha *= .45; dot(cx, cy, r, BK); x.restore(); };
const face = (cx, cy, s, t, ph = 0, sleepy = false) => {
  if (sleepy) { sleepyEye(cx - 13 * s, cy, 6 * s, 3.5 * s); sleepyEye(cx + 13 * s, cy, 6 * s, 3.5 * s); }
  else { eye(cx - 13 * s, cy, 6 * s, t, ph); eye(cx + 13 * s, cy, 6 * s, t, ph + .2); }
  smile(cx, cy + 8 * s, 8 * s, 3.5 * s); cheek(cx - 24 * s, cy + 9 * s, 5 * s); cheek(cx + 24 * s, cy + 9 * s, 5 * s);
};
const starP = (cx, cy, r, col = WH, rot = 0, q = .48) => { x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + rot + i * Math.PI / 5, rr = i % 2 ? r * q : r; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.closePath(); fill(col); };
const heart = (cx, cy, s, col = BK) => { x.save(); x.translate(cx, cy); x.scale(s, s); x.beginPath(); x.moveTo(0, 6); x.bezierCurveTo(-14, -4, -8, -16, 0, -8); x.bezierCurveTo(8, -16, 14, -4, 0, 6); x.closePath(); fill(col); x.restore(); };
const zzz = (t, px, py, n = 3) => { for (let i = 0; i < n; i++) { const k = cyc(t + i * 80 / n, 60); x.save(); x.globalAlpha *= Math.sin(Math.PI * k);
  x.font = C.FONT(22 + i * 6); x.fillStyle = WH; x.textAlign = 'center'; x.fillText('z', px + k * 22, py - k * 60); x.restore(); } };
function crescent(cx, cy, r) { x.beginPath(); x.arc(cx, cy, r, .6, TAU - .6 + .001); x.arc(cx + r * .48, cy - r * .22, r * .82, TAU - .9, .9, true); x.closePath(); }
const ground = (w, y = 112, lw = 5) => { x.beginPath(); x.moveTo(-w, y); x.quadraticCurveTo(0, y - 10, w, y); line(lw); };
// a small envelope centred at (0,0): w x h, flap angle 0 = closed
function envelope(w, h, flap = 0, seal = true) {
  box(-w / 2, -h / 2, w, h, 6, 4);
  x.beginPath(); x.moveTo(-w / 2 + 4, h / 2 - 4); x.lineTo(0, 2); x.lineTo(w / 2 - 4, h / 2 - 4); line(3, BK);
  x.save(); x.translate(0, -h / 2); x.scale(1, Math.cos(flap)); path(() => { x.moveTo(-w / 2, 0); x.lineTo(0, h * .62); x.lineTo(w / 2, 0); }, 4); x.restore();
  if (seal && Math.cos(flap) > .3) heart(0, -h / 2 + h * .5 * Math.cos(flap), .9);
}
function wheel(cx, cy, r, rot, lw = 5) { disc(cx, cy, r, lw); dot(cx, cy, r * .62, BK); x.save(); x.translate(cx, cy); x.rotate(rot); for (let k = 0; k < 6; k++) { x.rotate(TAU / 6); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, r * .62); line(2.5); } x.restore(); dot(cx, cy, r * .16); }

// 1. round-topped postbox gulps a letter
function postbox(t, sleepy = false) {
  const u = cyc(t, 20), lk = sleepy ? 1 : sm(seg(u, .15, .55)), gulp = sleepy ? 0 : Math.sin(Math.PI * seg(u, .52, .7));
  ground(140, 150);
  box(-24, 96, 48, 54, 4, 5);
  x.beginPath(); x.moveTo(-74, 100); x.lineTo(-74, -60); x.arc(0, -60, 74, Math.PI, 0); x.lineTo(74, 100); x.closePath(); fill(); outline(5);
  box(-84, 92, 168, 16, 6, 5); box(-80, -80, 160, 12, 6, 4);
  // letter slot = mouth
  C.rr(-40, -44, 80, 16 + gulp * 8, 8); fill(BK);
  // face below the slot
  if (sleepy) { sleepyEye(-24, 0, 7, 4); sleepyEye(24, 0, 7, 4); } else { eye(-24, 0, 8, t, .4); eye(24, 0, 8, t, .6); }
  smile(0, 18, 12, 4); cheek(-46, 18, 8 + gulp * 3); cheek(46, 18, 8 + gulp * 3);
  // little crown-like badge + heart plate
  box(-26, 50, 52, 30, 6, 4); heart(0, 66, 1.1);
  // the letter glides in from the right and slips into the slot
  if (!sleepy && lk < 1) { const ex = lerp(220, 0, lk), ey = lerp(-140, -36, lk) - Math.sin(lk * Math.PI) * 30;
    x.save(); x.translate(ex, ey); x.rotate(lerp(.4, 0, lk)); x.save(); x.globalAlpha *= 1 - seg(lk, .85, 1); x.scale(1 - .3 * seg(lk, .8, 1), 1 - .3 * seg(lk, .8, 1)); envelope(80, 50); x.restore(); x.restore(); }
}
// 2. envelope bird: the flap goes up and down like wings, flying in soft waves
function envbird(t) {
  const f = .5 + .5 * wv(t, 60), by = wv(t, 20) * 26;
  x.save(); x.translate(0, by); x.rotate(wv(t, 20) * .08);
  // wings
  [-1, 1].forEach(d => { x.save(); x.translate(d * 70, -10); x.rotate(d * (-.5 + f * .9));
    path(() => { x.moveTo(0, 0); x.quadraticCurveTo(d * 60, -40, d * 100, -10); x.quadraticCurveTo(d * 60, 6, d * 40, 22); }, 4);
    [30, 55, 78].forEach(q => { x.beginPath(); x.moveTo(d * q, -6); x.lineTo(d * (q + 10), 8); line(2.5, BK); }); x.restore(); });
  envelope(160, 104, 0);
  face(0, 18, 1.1, t, 1.2);
  x.restore();
  // little trail of hearts
  for (let i = 0; i < 3; i++) { const k = cyc(t + i * 26, 30); x.save(); x.globalAlpha *= Math.sin(Math.PI * k); heart(-140 - k * 60, 40 - k * 40 + by, .9 + k * .5, WH); x.restore(); }
}
// 3. parcel with a ribbon bow that hops and squashes
function parcel(t) {
  const u = cyc(t, 30), h = Math.sin(Math.PI * seg(u, .2, .6)), sq = Math.sin(Math.PI * seg(u, .6, .75)) * .12;
  ground(150, 120);
  x.save(); x.translate(0, 112 - h * 70); x.scale(1 + sq, 1 - sq);
  box(-90, -150, 180, 150, 8, 5);
  x.fillStyle = BK; x.fillRect(-12, -150, 24, 150); x.fillRect(-90, -88, 180, 22);
  x.strokeStyle = WH; x.lineWidth = 2; x.strokeRect(-6, -150, 12, 150);
  // bow
  const wg = wv(t, 40) * .12;
  [-1, 1].forEach(d => { x.save(); x.translate(0, -150); x.rotate(d * wg); path(() => { x.moveTo(0, 0); x.quadraticCurveTo(d * 50, -46, d * 56, -6); x.quadraticCurveTo(d * 30, 6, 0, 0); }, 4); x.restore();
    x.beginPath(); x.moveTo(0, -148); x.quadraticCurveTo(d * 20, -120, d * 34 + wv(t, 50) * 4, -110); line(9); x.beginPath(); x.moveTo(0, -148); x.quadraticCurveTo(d * 20, -120, d * 34 + wv(t, 50) * 4, -110); line(4, BK); });
  disc(0, -150, 10, 4);
  face(-46, -38, 1.0, t, 2.1);
  x.restore();
  x.save(); x.globalAlpha *= .5 * (1 - h); x.beginPath(); x.ellipse(0, 118, 100 * (1 - h * .4), 8, 0, 0, TAU); line(3); x.restore();
}
// 4. a stamp with a wavy edge and a heart, slowly turning
function stamp(t) {
  x.save(); x.rotate(wv(t, 10) * .18);
  const w = 200, h = 240;
  x.beginPath(); const n = 9, m = 11;
  for (let i = 0; i < n; i++) { const a = -w / 2 + (i + .5) * w / n; x.lineTo(a - w / n / 2, -h / 2); x.arc(a, -h / 2, w / n / 2 - 2, Math.PI, 0, true); }
  for (let i = 0; i < m; i++) { const b = -h / 2 + (i + .5) * h / m; x.lineTo(w / 2, b - h / m / 2); x.arc(w / 2, b, h / m / 2 - 2, -Math.PI / 2, Math.PI / 2, true); }
  for (let i = n - 1; i >= 0; i--) { const a = -w / 2 + (i + .5) * w / n; x.lineTo(a + w / n / 2, h / 2); x.arc(a, h / 2, w / n / 2 - 2, 0, Math.PI, true); }
  for (let i = m - 1; i >= 0; i--) { const b = -h / 2 + (i + .5) * h / m; x.lineTo(-w / 2, b + h / m / 2); x.arc(-w / 2, b, h / m / 2 - 2, Math.PI / 2, -Math.PI / 2, true); }
  x.closePath(); fill(); outline(4);
  C.rr(-76, -96, 152, 172, 8); outline(4);
  const hb = 1 + .08 * wv(t, 40);
  heart(0, -8, 5.2 * hb, BK);
  eye(-20, -26, 6, t, .9); eye(20, -26, 6, t, 1.1); smile(0, -10, 9, 4, WH);
  for (let i = 0; i < 4; i++) dot(-48 + i * 32, 62, 5, BK);
  x.restore();
  const k = cyc(t, 20); x.save(); x.globalAlpha *= Math.sin(Math.PI * k); starP(130, -130 + k * 20, 10 + k * 6); x.restore();
}
// 5. little electric mail van with letters peeking out of the roof hatch
function mailvan(t) {
  const rot = cyc(t, 60) * TAU * 6, bob = Math.abs(wv(t, 120)) * 3;
  ground(190, 120);
  x.save(); x.translate(0, -bob);
  path(() => { x.moveTo(-160, 80); x.lineTo(-160, -60); x.quadraticCurveTo(-160, -76, -144, -76); x.lineTo(70, -76); x.quadraticCurveTo(100, -76, 116, -40); x.lineTo(150, 10); x.quadraticCurveTo(160, 24, 160, 40); x.lineTo(160, 80); }, 5);
  path(() => { x.moveTo(74, -62); x.quadraticCurveTo(96, -62, 108, -34); x.lineTo(126, 0); x.lineTo(74, 0); }, 4, BK);
  eye(92, -26, 6, t, .3); eye(110, -20, 5, t, .5);
  smile(140, 40, 10, 4); cheek(126, 30, 6);
  // envelope picture on the side + lightning badge
  x.save(); x.translate(-60, 6); envelope(110, 70, 0, true); x.restore();
  disc(40, 30, 18, 4); x.beginPath(); x.moveTo(44, 16); x.lineTo(32, 32); x.lineTo(42, 32); x.lineTo(36, 44); x.lineTo(50, 26); x.lineTo(40, 26); x.closePath(); fill(BK);
  // roof hatch with letters peeking up
  box(-120, -96, 120, 22, 6, 4);
  for (let i = 0; i < 3; i++) { const pk = .5 + .5 * Math.sin(TAU * (cyc(t, 30) + i / 3)); x.save(); x.beginPath(); x.rect(-140, -260, 160, 166); x.clip();
    x.translate(-96 + i * 36, -96 - 34 * pk); x.rotate((i - 1) * .2); envelope(34, 50, 0, false); x.restore(); }
  x.restore();
  wheel(-96, 84, 34, -rot); wheel(96, 84, 34, -rot);
}
// 6. carrier pigeon with a little satchel
function pigeon(t, sleepy = false) {
  const f = sleepy ? 0 : wv(t, 72);
  if (!sleepy) [-1, 1].forEach(d => { x.save(); x.translate(-10, -30); x.scale(1, d > 0 ? 1 : -.6); x.rotate(-.4 - f * .5);
    path(() => { x.moveTo(0, 0); x.quadraticCurveTo(-40, -90, -120, -110); x.quadraticCurveTo(-80, -60, -60, -20); x.quadraticCurveTo(-30, -10, 0, 10); }, 4);
    [[-60, -70], [-80, -84], [-100, -96]].forEach(([a, b]) => { x.beginPath(); x.moveTo(a + 20, b + 30); x.lineTo(a, b); line(2.5, BK); }); x.restore(); });
  // tail
  path(() => { x.moveTo(-70, 10); x.lineTo(-150, -10); x.lineTo(-150, 30); }, 4);
  x.beginPath(); x.ellipse(0, 10, 90, 50, -.1, 0, TAU); fill(); outline(5);
  // head
  disc(86, -40, 40, 5); path(() => { x.moveTo(122, -44); x.lineTo(150, -34); x.lineTo(122, -26); }, 4);
  if (sleepy) sleepyEye(96, -48, 7, 4); else eye(96, -48, 8, t, .7);
  cheek(104, -24, 6);
  // satchel with a letter
  x.beginPath(); x.moveTo(52, -10); x.lineTo(10, 40); line(5, BK);
  box(-20, 24, 64, 46, 8, 4); x.save(); x.translate(12, 22); envelope(40, 26, 0, false); x.restore();
  // feet
  [[-10, 58], [20, 58]].forEach(([a, b]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(a - 6, b + 18); x.moveTo(a, b + 10); x.lineTo(a + 8, b + 18); line(4); });
}
// 7. bear with a postman's cap riding a bicycle with a letter basket
function bike(t) {
  const rot = cyc(t, 40) * TAU * 6, ped = cyc(t, 40) * TAU * 6;
  ground(200, 140);
  wheel(-110, 88, 50, -rot); wheel(110, 88, 50, -rot);
  x.beginPath(); x.moveTo(-110, 88); x.lineTo(-30, 88); x.lineTo(60, 0); x.lineTo(-40, 0); x.closePath(); line(8);
  x.beginPath(); x.moveTo(-30, 88); x.lineTo(-56, -6); line(8); x.beginPath(); x.moveTo(60, 0); x.lineTo(110, 88); line(8);
  x.beginPath(); x.moveTo(52, -16); x.lineTo(76, -36); line(7);
  // basket with letters
  box(74, -40, 76, 46, 8, 4); for (let k = 1; k < 3; k++) { x.beginPath(); x.moveTo(74 + k * 25, -36); x.lineTo(74 + k * 25, 2); line(2.5, BK); }
  [[92, -52, -.2], [116, -56, .15], [134, -48, .3]].forEach(([a, b, r]) => { x.save(); x.translate(a, b + wv(t, 60) * 2); x.rotate(r); envelope(30, 22, 0, false); x.restore(); });
  // pedal leg
  const px = -30 + Math.cos(ped) * 20, py = 88 + Math.sin(ped) * 20;
  x.beginPath(); x.moveTo(-50, 0); x.lineTo((px - 50) / 2 + 6, (py + 0) / 2 - 10); x.lineTo(px, py); line(16, BK); x.stroke(); line(10);
  // body + head
  x.beginPath(); x.ellipse(-50, -40, 40, 50, -.2, 0, TAU); fill(); outline(5);
  x.beginPath(); x.moveTo(-30, -60); x.lineTo(56, -22); line(14, BK); x.beginPath(); x.moveTo(-30, -60); x.lineTo(56, -22); line(9);
  x.save(); x.translate(-40, -122);
  [-1, 1].forEach(d => { disc(d * 28, -26, 12, 4); });
  disc(0, 0, 38, 5); ell(8, 14, 16, 11, WH); x.beginPath(); x.ellipse(8, 14, 16, 11, 0, 0, TAU); outline(3); ell(10, 9, 6, 4.5, BK);
  eye(-8, -4, 6, t, .2); eye(20, -4, 6, t, .4); smile(10, 16, 6, 3); cheek(30, 8, 5);
  // postman's cap
  path(() => { x.moveTo(-36, -22); x.quadraticCurveTo(0, -60, 36, -22); }, 4); C.rr(-38, -26, 76, 10, 4); fill(BK); x.beginPath(); x.moveTo(30, -18); x.quadraticCurveTo(54, -16, 60, -10); line(7, BK);
  heart(0, -36, .8, BK);
  x.restore();
}
// 8. balance scale tipping gently between a parcel and a hopping mouse
function balance(t) {
  const a = wv(t, 20) * .22, hop = Math.abs(Math.sin(TAU * cyc(t, 80))) * (a > 0 ? 8 : 0);
  ground(170, 140);
  box(-50, 120, 100, 20, 6, 5); x.beginPath(); x.moveTo(0, 120); x.lineTo(0, -60); line(12); x.beginPath(); x.moveTo(0, 120); x.lineTo(0, -60); line(5, BK);
  x.save(); x.translate(0, -70); x.rotate(a);
  x.beginPath(); x.moveTo(-150, 0); x.lineTo(150, 0); line(12); dot(0, 0, 14); x.beginPath(); x.arc(0, 0, 14, 0, TAU); outline(4);
  [-1, 1].forEach(d => { x.save(); x.translate(d * 140, 0); x.rotate(-a);
    x.beginPath(); x.moveTo(0, 0); x.lineTo(-40, 70); x.moveTo(0, 0); x.lineTo(40, 70); line(3);
    path(() => { x.moveTo(-56, 70); x.quadraticCurveTo(0, 100, 56, 70); }, 4);
    if (d < 0) { box(-34, 22, 68, 48, 5, 4); x.fillStyle = BK; x.fillRect(-5, 22, 10, 48); face(0, 46, .7, t, 1.5); }
    else { x.save(); x.translate(0, 70 - hop);
      x.beginPath(); x.moveTo(24, -10); x.quadraticCurveTo(50, -4, 46, -30); line(4);
      x.beginPath(); x.ellipse(0, -18, 28, 20, 0, 0, TAU); fill(); outline(4);
      disc(-26, -38, 20, 4); [-1, 1].forEach(e => disc(-26 + e * 14, -58, 10, 3.5));
      eye(-32, -40, 4.5, t, .8); dot(-46, -34, 4, BK); smile(-30, -32, 5, 2.5); x.restore(); }
    x.restore(); });
  x.restore();
}
// 9. mailbag with a kitten peeking out
function mailbag(t) {
  const u = cyc(t, 20), pk = sm(seg(u, .15, .35)) - sm(seg(u, .75, .9));
  ground(160, 136);
  // strap
  x.beginPath(); x.moveTo(-90, -30); x.quadraticCurveTo(0, -200, 90, -30); line(14); x.beginPath(); x.moveTo(-90, -30); x.quadraticCurveTo(0, -200, 90, -30); line(5, BK);
  // kitten behind the bag front
  x.save(); x.translate(0, 10 - 66 * pk);
  [-1, 1].forEach(d => path(() => { x.moveTo(d * 18, -36); x.lineTo(d * 44, -66); x.lineTo(d * 48, -22); }, 4));
  disc(0, -10, 46, 5);
  for (let k = 0; k < 3; k++) { x.beginPath(); x.moveTo(-14 + k * 14, -54); x.lineTo(-12 + k * 14, -40); line(4, BK); }
  eye(-16, -14, 7, t, .1); eye(16, -14, 7, t, .3); dot(0, 0, 5, BK); smile(-6, 6, 6, 3); smile(6, 6, 6, 3);
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(d * 30, 0); x.lineTo(d * 62, -6); x.moveTo(d * 30, 8); x.lineTo(d * 62, 12); line(2.5); });
  x.restore();
  // bag
  x.beginPath(); x.moveTo(-120, 0); x.lineTo(120, 0); x.quadraticCurveTo(130, 130, 90, 136); x.lineTo(-90, 136); x.quadraticCurveTo(-130, 130, -120, 0); x.closePath(); fill(); outline(5);
  box(-126, -12, 252, 26, 10, 5);
  x.save(); x.translate(0, 74); envelope(96, 60, 0, true); x.restore();
  // paws over the edge
  if (pk > .5) [-1, 1].forEach(d => { x.beginPath(); x.ellipse(d * 32, -10, 16, 10, 0, 0, TAU); fill(); outline(4); });
}
// 10. a rubber stamp goes stomp and leaves a heart print
function rubberstamp(t) {
  const u = cyc(t, 30), down = Math.sin(Math.PI * seg(u, .3, .5)), printK = seg(u, .45, .5) * (1 - seg(u, .85, 1));
  ground(170, 140);
  // ink pad on the left + paper on the right with older prints
  box(-170, 112, 120, 24, 6, 4); C.rr(-162, 116, 104, 14, 4); fill(BK);
  path(() => { x.moveTo(-20, 136); x.lineTo(-6, 90); x.lineTo(176, 90); x.lineTo(166, 136); }, 4);
  x.save(); x.globalAlpha *= printK; heart(78, 116, 2.4, BK); x.restore();
  // stamp
  x.save(); x.translate(78, -40 + down * 112);
  box(-50, -14, 100, 24, 6, 5);
  x.beginPath(); x.moveTo(-16, -14); x.lineTo(-22, -86); x.lineTo(22, -86); x.lineTo(16, -14); x.closePath(); fill(); outline(5);
  disc(0, -112, 30, 5);
  face(0, -114, .8, t, 2.4);
  x.restore();
  if (down > .9) for (let k = 0; k < 6; k++) { const a = -Math.PI + k / 5 * Math.PI; x.beginPath(); x.moveTo(78 + Math.cos(a) * 66, 100 + Math.sin(a) * 22); x.lineTo(78 + Math.cos(a) * 84, 100 + Math.sin(a) * 30); line(3); }
}

// background: twinkling stars + a little bunting of envelopes in the top corners
const TDY = +(process.env.THUMBDY || 0);
function bg(t) {
  [[70, 140], [150, 230], [56, 340], [900, 140], [820, 220], [910, 340], [250, 110], [710, 110]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 23, 14 + i % 3 * 2); x.save(); x.globalAlpha *= k; starP(a, b, 6 + k * 5); x.restore(); });
  if (TDY) return;
  x.save(); x.globalAlpha *= .5;
  [[0, 1], [960, -1]].forEach(([ox, d]) => { x.beginPath(); x.moveTo(ox, 24); x.quadraticCurveTo(ox + d * 110, 70 + per(t, 8) * 4, ox + d * 220, 30); line(3);
    for (let i = 0; i < 5; i++) { const k = (i + .5) / 5, px = ox + d * 220 * k, py = 24 + (1 - Math.pow(2 * k - 1, 2)) * 36 + per(t + i * 9, 12) * 2;
      x.save(); x.translate(px, py + 10); x.rotate(per(t + i * 7, 16) * .15); x.beginPath(); C.rr(-11, -7, 22, 15, 3); line(2.5); x.beginPath(); x.moveTo(-10, -6); x.lineTo(0, 2); x.lineTo(10, -6); line(2); x.restore(); } });
  x.restore();
}
// outro: the postbox asleep under a crescent moon with the pigeon asleep on top
function sleepyEnd(t) {
  crescent(190, -170, 36); fill(); sleepyEye(172, -170, 5, 3);
  [[-260, -150], [-190, -196], [300, -120], [360, -40]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 19, 14 + i * 2); x.save(); x.globalAlpha *= k; starP(a, b, 8 + k * 5); x.restore(); });
  x.save(); x.translate(0, 10); x.scale(.85, .85); postbox(t, true);
  x.save(); x.translate(10, -160); x.scale(.5, .5); pigeon(t, true); x.restore();
  x.restore();
  zzz(t, 90, -120, 2);
}
const up = f => t => { x.translate(0, -6 + TDY); f(t); };
L.scene({
  seed: 5656,
  figs: [[up(t => { x.translate(0, -10); postbox(t); }), .78, 'sway'], [up(envbird), .8, 'sway'], [up(t => { x.translate(0, 20); parcel(t); }), .8, 'sway'],
         [up(stamp), .82, 'sway'], [up(mailvan), .8, 'sway'], [up(t => { x.translate(0, 10); pigeon(t); }), .85, 'sway'],
         [up(t => { x.translate(0, -10); bike(t); }), .75, 'sway'], [up(balance), .8, 'sway'], [up(t => { x.translate(0, 10); mailbag(t); }), .8, 'sway'],
         [up(rubberstamp), .8, 'sway']],
  bg, end: up(sleepyEnd), scale: 1.45,
});
