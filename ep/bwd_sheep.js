// Daily B&W sensory #42 (THEMES #43): Sleepy Sheep – white woolly friends with gentle faces on black:
// a fluffy sheep grazing (black face, curly fleece, head dips to the grass and comes up chewing),
// a little lamb hopping on the spot (its shadow shrinks while it is up), a sheep jumping back and forth over a little fence
// (counting-sheep feel, a tiny star pops up at every landing), a ram with big curly horns nodding slowly,
// a knitting basket with a face whose needles click while a striped scarf grows a little and waves,
// a black-and-white sheepdog puppy wagging its tail with its head tilting, a shepherd's hut on wheels with smoke curls
// (a lamb peeks out of the window now and then), a crescent moon with a woolly sheep-cloud drifting past,
// a little sheep bell on a ribbon bow swinging with soft sound rings, and a spinning wheel turning a fluffy wool cloud into thread.
// Background: twinkling stars at the sides, drifting wool tufts, a soft rolling hill line with tiny clover.
// Outro: mama sheep and her lamb asleep in the grass under a crescent moon, z z z.
// All figures are new drawings for this video (own design, no existing characters). Everything periodic in P = 240 s.
const C = require('../lib/common'), L = require('../lib/bwlong');
const { x } = C;
const { per, TAU, WH, BK, dot, ell, line, eye, smile, hash } = L;
const P = L.P;

const cyc = (t, n) => (((t * n / P) % 1) + 1) % 1;
const wv = (t, n) => Math.sin(TAU * n * t / P);        // periodic wave, n whole cycles per loop
const fill = (col = WH) => { x.fillStyle = col; x.fill(); };
const outline = (lw = 5, col = BK) => { x.lineWidth = lw; x.strokeStyle = col; x.lineJoin = 'round'; x.stroke(); };
const oval = (cx, cy, rx, ry, rot = 0, lw = 5) => { ell(cx, cy, rx, ry, WH, rot); x.beginPath(); x.ellipse(cx, cy, rx, ry, rot, 0, TAU); outline(lw); };
const disc = (cx, cy, r, lw = 5) => { dot(cx, cy, r); x.beginPath(); x.arc(cx, cy, r, 0, TAU); outline(lw); };
const shape = (pts, lw = 5) => { x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); fill(); outline(lw); };
const stroke2 = (path, w, inner = 3) => { path(); line(w); path(); line(inner, BK); };
const sleepyEye = (cx, cy, r, lw = 5, col = BK) => { x.beginPath(); x.arc(cx, cy, r, .2, Math.PI - .2); line(lw, col); };
const cheek = (cx, cy, r = 7) => { x.save(); x.globalAlpha *= .45; dot(cx, cy, r, BK); x.restore(); };
const zzz = (t, px, py, n = 3) => { for (let i = 0; i < n; i++) { const k = cyc(t + i * 80 / n, 60); x.save(); x.globalAlpha *= Math.sin(Math.PI * k);
  x.font = C.FONT(22 + i * 6); x.fillStyle = WH; x.textAlign = 'center'; x.fillText('z', px + k * 22, py - k * 60); x.restore(); } };
function sparkle(cx, cy, r, col = WH) {
  x.beginPath(); x.moveTo(cx, cy - r); x.quadraticCurveTo(cx, cy, cx + r, cy); x.quadraticCurveTo(cx, cy, cx, cy + r);
  x.quadraticCurveTo(cx, cy, cx - r, cy); x.quadraticCurveTo(cx, cy, cx, cy - r); fill(col);
}
function crescent(cx, cy, r) { x.beginPath(); x.arc(cx, cy, r, .6, TAU - .6 + .001); x.arc(cx + r * .48, cy - r * .22, r * .82, TAU - .9, .9, true); x.closePath(); }
function grass(x0, x1, y, lw = 4) { x.beginPath(); x.moveTo(x0, y); x.lineTo(x1, y); line(lw);
  for (let a = x0 + 20; a < x1; a += 46) { x.beginPath(); x.moveTo(a, y); x.lineTo(a - 6, y - 16); x.moveTo(a, y); x.lineTo(a + 2, y - 20); x.moveTo(a, y); x.lineTo(a + 9, y - 14); line(3); } }
// white eye for the black sheep faces
const wEye = (cx, cy, r, t, ph = 0) => { const bl = ((t + ph) % 6) > 5.82; if (bl) { x.beginPath(); x.moveTo(cx - r, cy); x.lineTo(cx + r, cy); line(r * .45, WH); }
  else { dot(cx, cy, r, WH); dot(cx + r * .1, cy + r * .1, r * .55, BK); dot(cx - r * .15, cy - r * .2, r * .22, WH); } };
// curly fleece: bumpy outline + little curls inside
function fleece(cx, cy, rx, ry, n = 14, br = 24, curls = true, lw = 5) {
  for (let i = 0; i < n; i++) { const a = i / n * TAU; disc(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, br, lw); }
  ell(cx, cy, rx + br * .2, ry + br * .2);
  if (curls) for (let i = 0; i < 7; i++) { const a = hash(i + 3) * TAU, rr = .25 + hash(i + 11) * .45;
    x.beginPath(); x.arc(cx + Math.cos(a) * rx * rr, cy + Math.sin(a) * ry * rr, br * .3, .5, Math.PI * 1.6); line(3, BK); }
}
// black sheep face (side view, looking right) with white outline
function sheepHead(t, ph = 0, chew = 0, s = 1) {
  x.save(); x.scale(s, s);
  [[-1], [1]].forEach(([d]) => { x.save(); x.translate(-10, -26 + d * 6); x.rotate(d > 0 ? .5 : -.9); ell(-28, 0, 26, 10, BK); x.beginPath(); x.ellipse(-28, 0, 26, 10, 0, 0, TAU); line(3.5, WH); x.restore(); });
  ell(0, 0, 34, 42, BK, -.5); x.beginPath(); x.ellipse(0, 0, 34, 42, -.5, 0, TAU); line(4.5, WH);
  fleece(-12, -36, 18, 9, 7, 12, false, 3.5);
  wEye(4, -10, 7, t, ph);
  dot(26, 20, 3.5, WH); x.beginPath(); x.arc(18, 28 + chew * 3, 7, .3, Math.PI - .5); line(3, WH);
  x.restore();
}

// 1. fluffy sheep grazing – head dips to the grass and comes up chewing
function grazer(t) {
  const k = cyc(t, 24), down = k < .3 ? 0 : k < .4 ? Math.sin((k - .3) / .1 * Math.PI / 2) : k < .65 ? 1 : k < .75 ? Math.cos((k - .65) / .1 * Math.PI / 2) : 0;
  const chew = down < .5 ? Math.abs(wv(t, 96)) : 0;
  grass(-210, 210, 160);
  [[-78], [-40], [42], [80]].forEach(([a]) => { x.beginPath(); x.roundRect(a - 11, 60, 22, 96, 9); fill(BK); outline(4, WH); });
  x.save(); x.translate(-124, -10); fleece(0, 0, 14, 12, 6, 12, false, 4); x.restore();   // tail
  fleece(0, 10, 108, 64, 16, 26);
  x.save(); x.translate(110, -20); x.rotate(down * .75); x.translate(30, 0); sheepHead(t, .4, chew); x.restore();
  // a few grass blades in the mouth while chewing
  if (down < .5 && k > .6) { x.save(); x.translate(160, 18); for (let j = -1; j <= 1; j++) { x.beginPath(); x.moveTo(0, 0); x.lineTo(14 + j * 4, 6 + j * 8); line(3); } x.restore(); }
}

// 2. little lamb hopping on the spot
function lamb(t) {
  const h = Math.max(0, wv(t, 72)), up = h * 46, tuck = h;
  grass(-200, 200, 150);
  x.save(); x.globalAlpha *= .5; ell(0, 156, 90 - h * 30, 10, WH); x.restore();
  x.save(); x.translate(0, -up);
  [[-50, 1], [-20, -1], [28, 1], [56, -1]].forEach(([a, d]) => { x.save(); x.translate(a, 56); x.rotate(d * tuck * .35); x.beginPath(); x.roundRect(-9, 0, 18, 84 - tuck * 18, 8); fill(); outline(4); x.beginPath(); x.roundRect(-9, 70 - tuck * 18, 18, 14, 6); fill(BK); x.restore(); });
  fleece(0, 10, 80, 50, 13, 20);
  x.save(); x.translate(-96, -6); fleece(0, 0, 10, 8, 6, 10, false, 4); x.restore();
  // white lamb face (looking right), floppy ears
  x.save(); x.translate(92, -36); x.rotate(-.1 + h * .1);
  [-1, 1].forEach(d => { x.save(); x.translate(-14, -18 + d * 6); x.rotate(d > 0 ? .7 + h * .3 : -.6 - h * .3); oval(-24, 0, 24, 10, 0, 4); x.restore(); });
  oval(0, 0, 36, 32, 0, 5);
  fleece(-6, -30, 16, 7, 6, 10, false, 3.5);
  eye(6, -6, 7, t, 1.3); dot(30, 8, 4, BK); smile(18, 12, 8, 3.5); cheek(-8, 14, 6);
  x.restore();
  x.restore();
}

// 3. sheep jumping back and forth over a little fence, a star pops up at every landing
function jumper(t) {
  const c = cyc(t, 40), first = c < .5, u = (c % .5) * 2, s = u < .2 ? 0 : u > .8 ? 1 : (u - .2) / .6, d = first ? 1 : -1;
  const es = s * s * (3 - 2 * s), px = d * (-178 + 356 * es), py = -Math.sin(Math.PI * s) * 130, air = Math.sin(Math.PI * s);
  grass(-270, 270, 150);
  // fence
  [-44, 44].forEach(a => { x.beginPath(); x.roundRect(a - 9, 24, 18, 126, 5); fill(); outline(4); });
  [52, 96].forEach(b => { x.beginPath(); x.roundRect(-70, b, 140, 14, 5); fill(); outline(4); });
  // star at landing
  if (u > .8) { const k = (u - .8) / .2; x.save(); x.globalAlpha *= Math.sin(Math.PI * k); sparkle(d * 200, -50 - k * 40, 10 + k * 8); x.restore(); }
  x.save(); x.translate(px, py); x.scale(d, 1);
  [[-34, 1], [-12, -1], [18, 1], [38, -1]].forEach(([a, e]) => { x.save(); x.translate(a, 92); x.rotate(e * air * .5 - air * .3); x.beginPath(); x.roundRect(-8, 0, 16, 60 - air * 14, 7); fill(BK); outline(3.5, WH); x.restore(); });
  x.save(); x.translate(-78, 50); fleece(0, 0, 10, 8, 6, 9, false, 4); x.restore();
  fleece(0, 66, 64, 38, 12, 18);
  x.save(); x.translate(70, 30); x.rotate(-air * .2); x.translate(14, 0); sheepHead(t, 2.1, 0, .72); x.restore();
  x.restore();
}

// 4. ram with big curly horns, nodding slowly (front view)
function ram(t) {
  const nod = wv(t, 20) * .06, bob = wv(t, 40) * 4;
  grass(-210, 210, 186);
  [[-46], [46]].forEach(([a]) => { x.beginPath(); x.roundRect(a - 13, 90, 26, 94, 9); fill(BK); outline(4, WH); });
  fleece(0, 50, 130, 76, 18, 28);
  x.save(); x.translate(0, -62 + bob); x.rotate(nod);
  // curly horns (white tube with a black core line, spiral)
  [-1, 1].forEach(d => {
    const path = () => { x.beginPath(); for (let i = 0; i <= 44; i++) { const a = i / 44 * Math.PI * 2.6, r = 58 - i * 1.05;
      const px = d * (40 + 22 - Math.cos(a) * r * .9 + 14), py = -26 + Math.sin(a) * r * .9 - 10; i ? x.lineTo(px, py) : x.moveTo(d * 26, -46); } };
    path(); line(26); path(); line(4.5, BK); path(); line(19); });
  // ears
  [-1, 1].forEach(d => { x.save(); x.translate(d * 40, 6); x.rotate(d * .4); ell(d * 18, 0, 22, 9, BK); x.beginPath(); x.ellipse(d * 18, 0, 22, 9, 0, 0, TAU); line(3.5, WH); x.restore(); });
  ell(0, 10, 44, 60, BK); x.beginPath(); x.ellipse(0, 10, 44, 60, 0, 0, TAU); line(5, WH);
  fleece(0, -42, 30, 12, 8, 14, false, 4);
  wEye(-18, 0, 8, t, .9); wEye(18, 0, 8, t, 1.1);
  x.beginPath(); x.moveTo(-9, 40); x.quadraticCurveTo(0, 48, 9, 40); line(3.5, WH); x.beginPath(); x.arc(0, 50, 10, .4, Math.PI - .4); line(3.5, WH);
  x.restore();
}

// 5. knitting basket with a face: the needles click and a striped scarf waves
function knitting(t) {
  const click = wv(t, 120), wave = t;
  // yarn balls peeking out of the basket
  [[-70, -30, 40], [6, -44, 46]].forEach(([a, b, r], i) => { disc(a, b, r, 5); for (let j = 0; j < 4; j++) { x.beginPath(); x.ellipse(a, b, r * (.85 - j * .2), r * .3, -.6 + i * 1.2 + j * .3, 0, TAU); line(2.5, BK); } });
  // knitting needles crossing, clicking
  [[-1], [1]].forEach(([d]) => { x.save(); x.translate(-20, -70); x.rotate(d * (.55 + click * d * .08)); x.beginPath(); x.moveTo(0, 40); x.lineTo(0, -120); line(9); x.beginPath(); x.moveTo(0, 40); x.lineTo(0, -120); line(2.5, BK); disc(0, -124, 10, 3.5); x.restore(); });
  // knitted piece on the needles
  x.save(); x.translate(-20, -66); x.beginPath(); x.roundRect(-30, -10, 60, 36, 8); fill(); outline(4); for (let j = 0; j < 4; j++) { x.beginPath(); x.moveTo(-22 + j * 14, -4); x.lineTo(-16 + j * 14, 6); x.lineTo(-10 + j * 14, -4); line(2.5, BK); } x.restore();
  if (Math.abs(click) > .96) { x.save(); x.globalAlpha *= .8; for (let j = 0; j < 3; j++) { const a = -Math.PI / 2 + (j - 1) * .5; x.beginPath(); x.moveTo(-20 + Math.cos(a) * 150, -90 + Math.sin(a) * 40); x.lineTo(-20 + Math.cos(a) * 166, -90 + Math.sin(a) * 52); line(3); } x.restore(); }
  // basket with weave and a gentle face
  x.beginPath(); x.moveTo(-150, -10); x.lineTo(150, -10); x.lineTo(120, 150); x.lineTo(-120, 150); x.closePath(); fill(); outline(6);
  for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(-146 + i * 2, 20 + i * 34); x.lineTo(146 - i * 6, 20 + i * 34); line(3, BK); }
  for (let i = 0; i < 9; i++) { x.beginPath(); x.moveTo(-120 + i * 30, -10); x.lineTo(-104 + i * 26, 150); line(2, BK); }
  x.beginPath(); x.roundRect(-160, -26, 320, 24, 12); fill(); outline(5);
  x.beginPath(); x.roundRect(-70, 34, 140, 80, 30); fill(); outline(4);
  eye(-28, 64, 8, t, 1.7); eye(28, 64, 8, t, 1.9); smile(0, 80, 14, 4); cheek(-50, 88, 7); cheek(50, 88, 7);
  // scarf hanging out of the basket over the edge, waving
  x.save(); x.translate(86, -24);
  x.beginPath(); for (let i = 0; i <= 12; i++) { const yy = i * 12, xx = 40 + Math.sin(TAU * 30 * wave / P + i * .5) * 8 * i / 12; i ? x.lineTo(xx + 30, yy) : x.moveTo(xx + 30, yy); }
  for (let i = 12; i >= 0; i--) { const yy = i * 12, xx = 40 + Math.sin(TAU * 30 * wave / P + i * .5) * 8 * i / 12; x.lineTo(xx - 10, yy); } x.closePath(); fill(); outline(4.5);
  for (let i = 1; i < 12; i += 2) { const yy = i * 12, xx = 40 + Math.sin(TAU * 30 * wave / P + i * .5) * 8 * i / 12; x.beginPath(); x.rect(xx - 8, yy - 3, 36, 9); fill(BK); }
  for (let j = 0; j < 4; j++) { const xx = 40 + Math.sin(TAU * 30 * wave / P + 6) * 8; x.beginPath(); x.moveTo(xx - 6 + j * 10, 146); x.lineTo(xx - 8 + j * 10, 162); line(3); }
  x.restore();
}

// 6. black-and-white sheepdog puppy: tail wags, head tilts, tongue out
function puppy(t) {
  const wag = wv(t, 160) * .5, tilt = wv(t, 12) * .18, pant = Math.abs(wv(t, 100)) * 4;
  grass(-210, 210, 170);
  // wagging tail behind
  x.save(); x.translate(70, 110); x.rotate(-.6 + wag);
  x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(50, -30, 70, -100); x.quadraticCurveTo(80, -40, 14, 14); x.closePath(); fill(BK); outline(4, WH);
  x.beginPath(); x.moveTo(64, -80); x.quadraticCurveTo(76, -94, 70, -100); x.quadraticCurveTo(80, -70, 60, -64); x.closePath(); fill(); x.restore();
  // sitting body with patches
  x.beginPath(); x.moveTo(-80, 160); x.quadraticCurveTo(-96, 30, -40, -20); x.quadraticCurveTo(0, -40, 40, -20); x.quadraticCurveTo(100, 30, 84, 160); x.closePath(); fill(); outline(6);
  x.save(); x.beginPath(); x.moveTo(-80, 160); x.quadraticCurveTo(-96, 30, -40, -20); x.quadraticCurveTo(0, -40, 40, -20); x.quadraticCurveTo(100, 30, 84, 160); x.closePath(); x.clip();
  ell(66, 70, 40, 56, BK); ell(-70, 120, 30, 30, BK); x.restore();
  // front paws
  [[-30], [30]].forEach(([a]) => { x.beginPath(); x.roundRect(a - 15, 80, 30, 84, 12); fill(); outline(4.5); for (let j = -1; j <= 1; j++) { x.beginPath(); x.moveTo(a + j * 7, 154); x.lineTo(a + j * 7, 164); line(2.5, BK); } });
  // head
  x.save(); x.translate(0, -66); x.rotate(tilt);
  [-1, 1].forEach(d => { x.save(); x.translate(d * 52, -30); x.rotate(d * (.35 + Math.abs(tilt))); x.beginPath(); x.moveTo(-18, -10); x.quadraticCurveTo(0, -40, 18, -10); x.quadraticCurveTo(26, 40, 0, 56); x.quadraticCurveTo(-26, 40, -18, -10); x.closePath(); fill(BK); outline(4, WH); x.restore(); });
  x.beginPath(); x.ellipse(0, 0, 66, 58, 0, 0, TAU); fill(); outline(5.5);
  // black patch over one eye half of the head
  x.save(); x.beginPath(); x.ellipse(0, 0, 66, 58, 0, 0, TAU); x.clip(); x.beginPath(); x.moveTo(-70, -60); x.lineTo(-8, -60); x.quadraticCurveTo(-14, -10, -40, 10); x.quadraticCurveTo(-60, 20, -70, 10); x.closePath(); fill(BK); x.restore();
  x.beginPath(); x.ellipse(0, 0, 66, 58, 0, 0, TAU); outline(5.5);
  wEye(-28, -12, 9, t, .2); eye(26, -12, 8, t, .2);
  x.beginPath(); x.ellipse(0, 18, 34, 24, 0, 0, TAU); fill(); outline(4);
  ell(0, 8, 12, 8, BK);
  x.beginPath(); x.moveTo(0, 16); x.lineTo(0, 24); x.moveTo(-14, 26); x.quadraticCurveTo(0, 34, 14, 26); line(3.5, BK);
  x.beginPath(); x.roundRect(-9, 28, 18, 18 + pant, 9); fill(); outline(3.5); x.beginPath(); x.moveTo(0, 32); x.lineTo(0, 42 + pant); line(2, BK);
  cheek(40, 18, 7);
  x.restore();
}

// 7. shepherd's hut on wheels: smoke curls, a lamb peeks out of the window now and then
function hut(t) {
  const k = cyc(t, 16), peek = k < .35 ? 0 : k < .45 ? Math.sin((k - .35) / .1 * Math.PI / 2) : k < .8 ? 1 : k < .9 ? Math.cos((k - .8) / .1 * Math.PI / 2) : 0;
  grass(-210, 210, 186);
  // chimney + smoke curls (kept low: the hut bobs up near the top of the frame)
  x.beginPath(); x.roundRect(92, -150, 26, 50, 4); fill(); outline(4.5);
  for (let i = 0; i < 3; i++) { const kk = cyc(t + i * 80 / 3, 48); x.save(); x.globalAlpha *= Math.sin(Math.PI * kk) * .9;
    x.beginPath(); x.arc(108 + Math.sin(kk * TAU) * 12 + kk * 26, -164 - kk * 38, 7 + kk * 7, 0, TAU * .8); line(4); x.restore(); }
  // curved roof
  x.beginPath(); x.moveTo(-170, -40); x.quadraticCurveTo(0, -170, 170, -40); x.lineTo(170, -30); x.lineTo(-170, -30); x.closePath(); fill(); outline(6);
  for (let i = 1; i < 6; i++) { x.beginPath(); x.moveTo(-170 + i * 57, -34); x.lineTo(-170 + i * 57, -30 - (1 - Math.abs(i - 3) / 3) * 80 - 20); line(3, BK); }
  // body with planks
  x.beginPath(); x.rect(-150, -30, 300, 160); fill(); outline(6);
  for (let i = 1; i < 6; i++) { x.beginPath(); x.moveTo(-150, -30 + i * 27); x.lineTo(150, -30 + i * 27); line(2.5, BK); }
  // door + steps
  x.beginPath(); x.roundRect(60, 0, 64, 130, [26, 26, 0, 0]); fill(); outline(5); dot(112, 70, 5, BK);
  x.beginPath(); x.rect(64, 136, 56, 12); fill(); outline(3.5); x.beginPath(); x.rect(70, 156, 44, 12); fill(); outline(3.5);
  // window with a lamb peeking in
  x.save(); x.beginPath(); x.roundRect(-110, 0, 110, 80, 12); fill(BK); outline(5, WH);
  x.beginPath(); x.roundRect(-110, 0, 110, 80, 12); x.clip();
  x.save(); x.translate(-55, 104 - peek * 54);
  [-1, 1].forEach(d => { x.save(); x.translate(d * 30, -16); x.rotate(d * .6); oval(d * 8, 0, 16, 8, 0, 3.5); x.restore(); });
  oval(0, 0, 30, 28, 0, 4.5); fleece(0, -26, 14, 6, 6, 9, false, 3); eye(-10, -2, 6, t, 2.2); eye(10, -2, 6, t, 2.4); dot(0, 12, 3.5, BK); cheek(-18, 10, 5); cheek(18, 10, 5);
  x.restore(); x.restore();
  x.beginPath(); x.roundRect(-110, 0, 110, 80, 12); outline(5, WH);
  // little curtains tied at the sides
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(-55 + d * 55, 0); x.quadraticCurveTo(-55 + d * 36, 30, -55 + d * 50, 80); x.lineTo(-55 + d * 55, 80); x.closePath(); fill(); outline(3); });
  // wheels (parked) with spokes
  [[-100], [100]].forEach(([a]) => { disc(a, 150, 34, 5); for (let j = 0; j < 6; j++) { const an = j * Math.PI / 3; x.beginPath(); x.moveTo(a, 150); x.lineTo(a + Math.cos(an) * 28, 150 + Math.sin(an) * 28); line(3, BK); } dot(a, 150, 7, BK); });
}

// 8. crescent moon with a woolly sheep-cloud drifting past
function moonCloud(t) {
  const k = cyc(t, 20), cx = -10 + Math.sin(k * TAU) * 90, cy = 70 + Math.cos(k * TAU * 2) * 6;
  x.save(); x.translate(-40, -50); crescent(0, 0, 120); fill(); x.beginPath(); crescent(0, 0, 120); outline(5);
  x.beginPath(); x.arc(-58, -14, 14, .2, Math.PI - .2); line(5, BK); cheek(-60, 20, 9); smile(-48, 46, 14, 4); x.restore();
  [[150, -150], [-190, -160], [180, 40], [120, -60]].forEach(([a, b], i) => { const tw = .5 + .5 * per(t + i * 17, 12 + i * 2); x.save(); x.globalAlpha *= .4 + .6 * tw; sparkle(a, b, 7 + tw * 6); x.restore(); });
  // sheep-cloud: fluffy cloud with little legs and a sleepy face
  x.save(); x.translate(cx, cy);
  [[-50], [-18], [22], [52]].forEach(([a]) => { x.beginPath(); x.roundRect(a - 7, 26, 14, 30, 6); fill(); outline(3.5); });
  fleece(0, 0, 90, 40, 14, 24, false);
  sleepyEye(64, -6, 7, 4); sleepyEye(86, -6, 6, 4); smile(76, 8, 7, 3.5); cheek(56, 12, 6);
  x.restore();
}

// 9. little sheep bell on a ribbon bow, swinging with soft sound rings
function bell(t) {
  const sw = wv(t, 30) * .4;
  // ribbon bow at the top
  x.save(); x.translate(0, -170);
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(d * 70, -60, d * 90, -10); x.quadraticCurveTo(d * 70, 40, 0, 0); fill(); outline(5);
    x.beginPath(); x.moveTo(d * 16, 4); x.quadraticCurveTo(d * 50, 30, d * 40, 70); x.lineTo(d * 54, 62); x.quadraticCurveTo(d * 60, 20, d * 18, -4); fill(); outline(4); });
  disc(0, 0, 18, 4.5);
  x.restore();
  // sound rings at the end of each swing
  const ring = Math.abs(wv(t, 30)); if (ring > .85) { const a = (ring - .85) / .15; for (let j = 0; j < 2; j++) { x.save(); x.globalAlpha *= a * .8; x.beginPath(); x.arc(0, 40, 140 + j * 26, Math.PI * (sw > 0 ? -.15 : .85), Math.PI * (sw > 0 ? .15 : 1.15)); line(4); x.restore(); } }
  x.save(); x.translate(0, -150); x.rotate(sw);
  x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 50); line(14); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 50); line(3, BK);
  disc(0, 56, 14, 4);
  // bell body
  x.beginPath(); x.moveTo(-50, 70); x.quadraticCurveTo(-64, 150, -96, 220); x.lineTo(96, 220); x.quadraticCurveTo(64, 150, 50, 70); x.quadraticCurveTo(0, 46, -50, 70); x.closePath(); fill(); outline(6);
  x.beginPath(); x.roundRect(-104, 212, 208, 22, 11); fill(); outline(5);
  x.save(); x.rotate(-sw * .8); disc(0, 248, 18, 4.5); x.restore();
  x.beginPath(); x.moveTo(-60, 120); x.quadraticCurveTo(0, 132, 60, 120); line(3, BK);
  eye(-24, 160, 8, t, .8); eye(24, 160, 8, t, 1); smile(0, 178, 14, 4); cheek(-44, 186, 7); cheek(44, 186, 7);
  x.restore();
}

// 10. spinning wheel turning a fluffy wool cloud into thread
function spinWheel(t) {
  const rot = cyc(t, 40) * TAU, wcx = 60, wcy = -30, R = 120;
  grass(-210, 210, 180);
  // frame + legs
  [[-1], [1]].forEach(([d]) => { x.beginPath(); x.moveTo(wcx + d * 60, 178); x.lineTo(wcx + d * 10, wcy); line(12); x.beginPath(); x.moveTo(wcx + d * 60, 178); x.lineTo(wcx + d * 10, wcy); line(3, BK); });
  x.beginPath(); x.moveTo(-170, 120); x.lineTo(160, 120); line(16); x.beginPath(); x.moveTo(-170, 120); x.lineTo(160, 120); line(3, BK);
  x.beginPath(); x.moveTo(-140, 120); x.lineTo(-150, 178); x.moveTo(-100, 120); x.lineTo(-90, 178); line(10);
  // treadle going up and down
  x.save(); x.translate(wcx, 160); x.rotate(Math.sin(rot) * .08); x.beginPath(); x.roundRect(-60, -6, 120, 12, 6); fill(); outline(3.5); x.restore();
  x.beginPath(); x.moveTo(wcx, 154 + Math.sin(rot) * 5); x.lineTo(wcx + Math.cos(rot) * 20, wcy + Math.sin(rot) * 20); line(3);
  // wheel with turning spokes
  x.beginPath(); x.arc(wcx, wcy, R, 0, TAU); line(20); x.beginPath(); x.arc(wcx, wcy, R, 0, TAU); line(3.5, BK);
  for (let j = 0; j < 8; j++) { const a = rot + j * Math.PI / 4; x.beginPath(); x.moveTo(wcx, wcy); x.lineTo(wcx + Math.cos(a) * (R - 8), wcy + Math.sin(a) * (R - 8)); line(6); }
  disc(wcx, wcy, 18, 4); dot(wcx + Math.cos(rot) * 9, wcy + Math.sin(rot) * 9, 4, BK);
  // bobbin on the left
  x.beginPath(); x.moveTo(-120, 120); x.lineTo(-120, 40); line(10);
  x.beginPath(); x.roundRect(-150, 20, 60, 24, 10); fill(); outline(4);
  for (let j = 0; j < 4; j++) { x.beginPath(); x.moveTo(-142 + j * 13, 24); x.lineTo(-138 + j * 13, 40); line(2, BK); }
  // drive band from wheel to bobbin
  x.beginPath(); x.moveTo(wcx - 40, wcy - R + 6); x.lineTo(-120, 22); x.moveTo(wcx - 40, wcy + R - 6); x.lineTo(-120, 42); line(2.5);
  // thread and the fluffy wool cloud with a face
  const fx = -150 + Math.sin(TAU * 20 * t / P) * 6, fy = -110;
  x.beginPath(); x.moveTo(-150, 30); x.quadraticCurveTo(-170, -30, fx, fy + 30); line(3);
  x.save(); x.translate(fx, fy); fleece(0, 0, 40, 26, 9, 18, false, 4); eye(-12, -2, 6, t, 1.6); eye(12, -2, 6, t, 1.8); smile(0, 8, 7, 3); cheek(-24, 8, 5); cheek(24, 8, 5); x.restore();
}

function bg(t) {
  // drifting wool tufts
  for (let i = 0; i < 5; i++) { const k = cyc(t + hash(i + 7) * P, 2 + (i % 2));
    const sx = 60 + hash(i + 21) * 840 + Math.sin(k * TAU * 2 + i) * 30, sy = 520 - k * 600;
    x.save(); x.globalAlpha *= .28 * Math.sin(Math.PI * k); for (let j = 0; j < 5; j++) { const a = j / 5 * TAU; dot(sx + Math.cos(a) * 10, sy + Math.sin(a) * 6, 8); } x.restore(); }
  for (let i = 0; i < 12; i++) { const tw = .5 + .5 * per(t + i * 13, 8 + (i % 4) * 4), side = i % 2 ? 1 : -1;
    const sx = 480 + side * (310 + hash(i + 171) * 150), sy = 30 + hash(i + 207) * 260;
    x.save(); x.globalAlpha *= .3 + .7 * tw; sparkle(sx, sy, 4 + tw * 3); x.restore(); }
  // soft rolling hill line with tiny clover
  x.beginPath(); x.moveTo(0, 506); x.quadraticCurveTo(240, 494, 480, 504); x.quadraticCurveTo(720, 514, 960, 500); line(3);
  for (let i = 0; i < 12; i++) { const a = 40 + i * 80 + hash(i + 90) * 20, b = 503; x.save(); x.globalAlpha *= .5;
    for (let j = 0; j < 3; j++) { const an = -Math.PI / 2 + (j - 1) * 1.2; dot(a + Math.cos(an) * 5, b - 10 + Math.sin(an) * 5, 4); } x.beginPath(); x.moveTo(a, b - 8); x.lineTo(a, b); line(2); x.restore(); }
}

// outro: mama sheep and her lamb asleep in the grass under a crescent moon
function sleepyEnd(t) {
  x.save(); x.translate(230, -170); crescent(0, 0, 44); fill(); sleepyEye(-18, 0, 7, 3.5); x.restore();
  [[-240, -150], [-160, -200], [150, -60], [30, -200]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 19, 14 + i * 2); x.save(); x.globalAlpha *= k; sparkle(a, b, 6 + k * 6); x.restore(); });
  grass(-250, 250, 130);
  const br = 1 + per(t, 40) * .02;
  // mama lying down (fleece blob, black face resting on the grass)
  x.save(); x.translate(-40, 50); x.scale(br, br);
  fleece(0, 0, 120, 62, 16, 26);
  x.save(); x.translate(-150, 30);
  [[-1], [1]].forEach(([d]) => { x.save(); x.translate(10, -26 + d * 6); x.rotate(d > 0 ? -.5 : .9); ell(28, 0, 24, 9, BK); x.beginPath(); x.ellipse(28, 0, 24, 9, 0, 0, TAU); line(3.5, WH); x.restore(); });
  ell(0, 0, 40, 32, BK, .3); x.beginPath(); x.ellipse(0, 0, 40, 32, .3, 0, TAU); line(4.5, WH);
  fleece(16, -30, 16, 7, 6, 10, false, 3.5);
  sleepyEye(-6, -4, 7, 3.5, WH); dot(-30, 12, 3, WH);
  x.restore(); x.restore();
  // lamb curled up against her
  x.save(); x.translate(110, 80);
  fleece(0, 0, 56, 34, 11, 18);
  x.save(); x.translate(56, 10); [-1, 1].forEach(d => { x.save(); x.translate(-6, -16 + d * 4); x.rotate(d > 0 ? .8 : -.5); oval(-18, 0, 18, 7, 0, 3.5); x.restore(); });
  oval(0, 0, 28, 24, 0, 4.5); sleepyEye(4, -2, 6, 3.5); dot(20, 8, 3, BK); cheek(-6, 10, 5); x.restore();
  x.restore();
  zzz(t, -170, -40); zzz(t + 30, 190, 20, 2);
}

const TDY = +(process.env.THUMBDY || 0);   // thumbnail only: move the figure down below the title
const up = f => t => { x.translate(0, -30 + TDY); f(t); };
L.scene({
  seed: 4343,
  figs: [[up(grazer), .72, 'sway'], [up(lamb), .82, 'sway'], [up(jumper), .80, 'sway'], [up(ram), .72, 'sway'], [up(knitting), .74, 'sway'],
         [up(puppy), .74, 'sway'], [t => { x.translate(0, 6 + TDY); hut(t); }, .68, 'sway'], [up(moonCloud), .78, 'sway'], [up(bell), .66, 'sway'], [up(spinWheel), .76, 'sway']],
  bg, end: up(sleepyEnd), scale: 1.3,
});
