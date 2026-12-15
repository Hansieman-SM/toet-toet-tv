// Learning series #37 (THEMES #35) – Can You Find It? (December, winter): Number Birdhouses with Little Truck Toet.
// A calm snowy winter garden by the road (pale blue sky, soft sun, snowy hills with little pines, gentle falling snow).
// Little Truck Toet (electric, no exhaust) parks next to a big bare winter tree with two long snowy branches; on the branches sit
// TEN little birdhouses (two rows of five, each its own colour, a big clear number 1–10 on the front) in shuffled order
// (top 6 2 9 4 1, bottom 8 3 10 5 7). Per round (15 s): a little own-design bird flutters in and lands on Toet's cargo box, a hint
// card shows the numeral + that many dots, the bird says "I live in number 4!", "Can you find number 4?" + slow 3-dot pause
// (soft tocks), then that birdhouse glows and wiggles, the bird flies in and peeks out of the round hole, the number word appears
// big in the house colour and Toet hops. Rounds: 3 robin, 7 blue tit, 1 sparrow, 5 red cardinal, 9 yellow finch, 10 little owl.
// Recap: ten mini houses in order 1–10 light up one by one with their number words; "Well done!", "Bye-bye, birds!", Toet rolls
// away before the subscribe pill.
// Learning moment: number recognition 1–10 (numeral ↔ quantity with the dot hint).
// New music birdhouse_long: gentle 4/4 'bird-hop' tune in D – autoharp lead + soft autoharp strums (new), guiro scrape (new),
// pizzicato bass; sfx: 'flutter' (wing beats), 'birdpeep'.
const C = require('../lib/common'), T = require('../lib/toet');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, rr, circ, ell, hash, INK } = C;

const TB = !!process.env.THUMBBG;
const NOTB = a => TB ? [] : a;
const BX = 92, ROAD = T.ROAD;
const DY = TB ? 66 : 0;                                    // thumbnail: tree a bit lower (title sits on top)
const BB = [BX + 60, 270];                                 // Toet's speech bubbles
const TXT_X = 640, TXT_Y = 46;
const ROWS = [[6, 2, 9, 4, 1], [8, 3, 10, 5, 7]];
const XS = [424, 532, 640, 748, 856], BOT = [236 + DY, 386 + DY];   // house centres + bottom (sits on the branch)
const HW = 80, HH = 78;
const COL = { 1: '#e63946', 2: '#f08c00', 3: '#f2c12e', 4: '#40a960', 5: '#1fa2a2', 6: '#3a86ff', 7: '#9c6ade', 8: '#f06595', 9: '#c0825a', 10: '#74b816' };
const WORD = ['', 'One!', 'Two!', 'Three!', 'Four!', 'Five!', 'Six!', 'Seven!', 'Eight!', 'Nine!', 'Ten!'];
const POS = {}; ROWS.forEach((r, ri) => r.forEach((n, i) => { POS[n] = [XS[i], BOT[ri]]; }));
const holeOf = n => [POS[n][0], POS[n][1] - HH + 23];
const NOTES = ['D6', 'E6', 'F#6', 'A6', 'B6', 'D7'];

// ---------- helpers ----------
const st = (lw = 3, col = INK) => { x.lineWidth = lw; x.strokeStyle = col; x.lineJoin = 'round'; x.lineCap = 'round'; };
const eyes2 = (ax, ay, bx, by, r, t, off = 0) => {
  const bl = ((t + off) % 4.3) > 4.16;
  [[ax, ay], [bx, by]].forEach(([a, b]) => { if (bl) { st(2); x.beginPath(); x.moveTo(a - r, b); x.lineTo(a + r, b); x.stroke(); } else { circ(a, b, r, INK); circ(a + r * .3, b - r * .35, r * .38, '#fff'); } });
};

// ---------- the birds (own designs). origin = centre of the body, facing right; o.flap 0..1, o.mouth ----------
const BIRDS = {
  robin:    { name: 'robin',   body: '#8d6e63', belly: '#ff7b54', cap: null, beak: '#4a3b35' },
  bluetit:  { name: 'blue tit', body: '#74c0fc', belly: '#ffe066', cap: '#1c7ed6', beak: '#343a40', mask: true },
  sparrow:  { name: 'sparrow', body: '#b08968', belly: '#efe3d0', cap: '#7f5539', beak: '#ffc078' },
  cardinal: { name: 'cardinal', body: '#e03131', belly: '#ff6b6b', cap: null, beak: '#ff922b', crest: true },
  finch:    { name: 'finch',   body: '#ffd43b', belly: '#fff3bf', cap: '#343a40', beak: '#ff922b' },
  owl:      { name: 'little owl', body: '#a07a5a', belly: '#f1e3cf', cap: null, beak: '#f59f00', owl: true },
};
function bird(px, py, s, b, t, o = {}) {
  x.save(); x.translate(px, py); x.scale(s * (o.flip ? -1 : 1), s);
  const flap = o.flap || 0, wing = Math.sin(t * 22) * flap;
  if (b.owl) {
    // tail-less round owlet
    ell(0, 0, 22, 25, b.body, INK, 2.5); ell(0, 6, 14, 16, b.belly);
    st(1.2, 'rgba(120,90,60,.5)'); for (let k = 0; k < 3; k++) { x.beginPath(); x.arc(-5 + k * 5, 6 + k * 4, 3, .3, Math.PI - .3); x.stroke(); }
    [[-12, -22], [12, -22]].forEach(([a, b2], i) => { x.fillStyle = b.body; x.beginPath(); x.moveTo(a - 7, b2 + 6); x.lineTo(a + (i ? 5 : -5), b2 - 8); x.lineTo(a + 7, b2 + 6); x.closePath(); x.fill(); st(2); x.stroke(); });
    circ(-8, -8, 8, '#fff', INK, 2); circ(8, -8, 8, '#fff', INK, 2);
    eyes2(-8, -8, 8, -8, 4, t, 1.3);
    x.fillStyle = b.beak; x.beginPath(); x.moveTo(-3, -2); x.lineTo(3, -2); x.lineTo(0, 4 + (o.mouth || 0) * 2); x.closePath(); x.fill(); st(1.5); x.stroke();
    [[-1, 1], [1, 1]].forEach(([d]) => { x.save(); x.translate(d * 20, 0); x.rotate(d * (.3 + wing * .8)); ell(0, 6, 7, 14, C.mix(b.body, '#000000', .15), INK, 2); x.restore(); });
    st(2.2, '#f59f00'); [-6, 6].forEach(fx => { x.beginPath(); x.moveTo(fx, 24); x.lineTo(fx, 29); x.stroke(); });
    x.restore(); return;
  }
  // tail
  x.fillStyle = C.mix(b.body, '#000000', .15); x.beginPath(); x.moveTo(-14, 2); x.lineTo(-34, -6 + Math.sin(t * 3) * 2); x.lineTo(-30, 8); x.closePath(); x.fill(); st(2.2); x.stroke();
  st(2.2, '#ff922b'); [-4, 6].forEach(fx => { x.beginPath(); x.moveTo(fx, 16); x.lineTo(fx, 22); x.stroke(); });
  circ(0, 0, 19, b.body, INK, 2.5);
  x.save(); x.beginPath(); x.arc(0, 0, 18, 0, 7); x.clip(); ell(6, 8, 13, 12, b.belly);
  if (b.cap) { x.fillStyle = b.cap; x.beginPath(); x.ellipse(4, -16, 16, 9, 0, 0, 7); x.fill(); }
  if (b.mask) { x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(9, -4, 9, 6, 0, 0, 7); x.fill(); }
  x.restore();
  if (b.crest) { x.fillStyle = b.body; x.beginPath(); x.moveTo(-2, -16); x.lineTo(-10, -30); x.lineTo(6, -18); x.closePath(); x.fill(); st(2); x.stroke(); }
  // wing
  x.save(); x.translate(-4, 2); x.rotate(-.35 - wing * .9); ell(0, 0, 11, 7, C.mix(b.body, '#000000', .2), INK, 2); x.restore();
  eyes2(9, -5, 9, -5, 3, t, 2.1); circ(14, 2, 2.6, 'rgba(255,110,140,.45)');
  const m = o.mouth || 0;
  x.fillStyle = b.beak; x.beginPath(); x.moveTo(17, -3 - m * 2); x.lineTo(28, 0); x.lineTo(17, 3 + m * 2); x.closePath(); x.fill(); st(1.6); x.stroke();
  x.restore();
}
// only the head peeks out of the round hole
function peek(n, b, t, k = 1) {
  if (k <= 0) return;
  const [hx, hy] = holeOf(n), bob = Math.sin(t * 1.6 + n) * 1.2;
  x.save(); x.beginPath(); x.arc(hx, hy, 13, 0, 7); x.clip();
  x.translate(hx, hy + 4 + (1 - k) * 22 + bob);
  if (b.owl) { circ(0, 0, 12, b.body); circ(-5, -2, 4.6, '#fff'); circ(5, -2, 4.6, '#fff'); eyes2(-5, -2, 5, -2, 2.4, t, n * .7);
    x.fillStyle = b.beak; x.beginPath(); x.moveTo(-2, 3); x.lineTo(2, 3); x.lineTo(0, 7); x.closePath(); x.fill(); }
  else { circ(0, 0, 12, b.body); if (b.cap) { x.fillStyle = b.cap; x.beginPath(); x.ellipse(0, -10, 12, 6, 0, 0, 7); x.fill(); }
    if (b.mask) ell(0, -1, 9, 4, '#ffffff');
    ell(0, 8, 9, 6, b.belly); eyes2(-4, -2, 4, -2, 2.2, t, n * .7);
    x.fillStyle = b.beak; x.beginPath(); x.moveTo(-3, 2); x.lineTo(3, 2); x.lineTo(0, 7); x.closePath(); x.fill(); }
  x.restore();
}

// ---------- one birdhouse (cx, bottom). o.glow 0..1, o.rot wiggle, o.s scale ----------
function house(n, cx, bot, t, o = {}) {
  const s = o.s || 1, col = COL[n];
  x.save(); x.translate(cx, bot); x.rotate(o.rot || 0); x.scale(s, s);
  if (o.glow) { x.fillStyle = `rgba(255,214,60,${(.55 * o.glow).toFixed(3)})`; rr(-HW / 2 - 14, -HH - 44, HW + 28, HH + 52, 20); x.fill(); }
  // little post down to the branch
  x.fillStyle = '#8d6e63'; x.fillRect(-5, -4, 10, 8);
  x.fillStyle = col; rr(-HW / 2, -HH, HW, HH, 8); x.fill(); st(3); x.stroke();
  st(1.2, 'rgba(255,255,255,.35)'); [-HW / 2 + 14, HW / 2 - 14].forEach(px => { x.beginPath(); x.moveTo(px, -HH + 6); x.lineTo(px, -6); x.stroke(); });
  // roof with snow
  x.fillStyle = '#7a4b3a'; x.beginPath(); x.moveTo(-HW / 2 - 9, -HH + 4); x.lineTo(0, -HH - 34); x.lineTo(HW / 2 + 9, -HH + 4); x.closePath(); x.fill(); st(3); x.stroke();
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(-HW / 2 - 7, -HH + 1); x.lineTo(0, -HH - 32); x.lineTo(HW / 2 + 7, -HH + 1);
  x.quadraticCurveTo(HW / 4, -HH - 12, 0, -HH - 20); x.quadraticCurveTo(-HW / 4, -HH - 12, -HW / 2 - 7, -HH + 1); x.closePath(); x.fill();
  // round hole + perch
  circ(0, -HH + 23, 13, '#3b2a24', INK, 2.5);
  x.fillStyle = '#8d6e63'; rr(-12, -HH + 40, 24, 5, 2); x.fill(); st(1.5); x.stroke();
  // big number
  x.font = C.FONT(n === 10 ? 34 : 38); x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
  x.lineWidth = 6; x.strokeStyle = INK; x.strokeText(String(n), 0, -17); x.fillStyle = '#ffffff'; x.fillText(String(n), 0, -17);
  x.restore();
}

// ---------- the snowy garden + tree ----------
function pine(px, py, s) {
  x.fillStyle = '#6e8f7a'; x.beginPath(); x.moveTo(px, py - 70 * s); x.lineTo(px - 24 * s, py); x.lineTo(px + 24 * s, py); x.closePath(); x.fill();
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(px, py - 70 * s); x.lineTo(px - 9 * s, py - 44 * s); x.lineTo(px + 9 * s, py - 44 * s); x.closePath(); x.fill();
}
function scene(t) {
  const g = x.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#bcdcf4'); g.addColorStop(.6, '#e6f2fb'); g.addColorStop(1, '#fdf1e4');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  circ(200, 110, 60, 'rgba(255,240,200,.35)'); circ(200, 110, 34, '#fff3c9');
  for (let i = 0; i < 4; i++) { const cx = ((hash(i + 31) * 1200 + t * (3 + i * 1.5)) % 1200) - 120, cy = 60 + hash(i + 37) * 110;
    x.fillStyle = 'rgba(255,255,255,.85)'; x.beginPath(); [[0, 0, 18], [22, -9, 24], [46, 0, 18], [68, 4, 12]].forEach(([a, b, r]) => { x.moveTo(cx + a + r, cy + b); x.arc(cx + a, cy + b, r, 0, 7); }); x.fill(); }
  x.fillStyle = '#e9f1fa'; x.beginPath(); x.moveTo(0, 340); for (let a = 0; a <= W; a += 10) x.lineTo(a, 318 + Math.sin(a * .007 + 1) * 18 + Math.sin(a * .021) * 6); x.lineTo(W, 420); x.lineTo(0, 420); x.fill();
  for (let i = 0; i < 16; i++) { const px = 16 + i * 62 + hash(i + 150) * 26; pine(px, 324 + Math.sin(px * .007 + 1) * 18 + Math.sin(px * .021) * 6 + 6, .5 + hash(i + 170) * .3); }
  x.fillStyle = '#f7f9fd'; x.beginPath(); x.moveTo(0, 378); for (let a = 0; a <= W; a += 10) x.lineTo(a, 368 + Math.sin(a * .012 + 2) * 7); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  x.fillStyle = 'rgba(160,175,205,.25)'; x.fillRect(0, ROAD + 22, W, 6); x.fillRect(0, ROAD + 40, W, 6);
  x.fillStyle = '#ffffff'; x.fillRect(0, 506, W, 34);
}
function tree() {
  const tx = 640;
  x.fillStyle = 'rgba(150,160,200,.3)'; x.beginPath(); x.ellipse(tx, 470 + DY * .2, 90, 9, 0, 0, 7); x.fill();
  // trunk
  x.fillStyle = '#8a6450'; st(3);
  x.beginPath(); x.moveTo(tx - 28, 472 + DY * .2); x.quadraticCurveTo(tx - 20, 300, tx - 14, 150 + DY); x.lineTo(tx + 14, 150 + DY); x.quadraticCurveTo(tx + 20, 300, tx + 30, 472 + DY * .2); x.closePath(); x.fill(); x.stroke();
  st(1.5, 'rgba(70,45,35,.35)'); [[-8, 180], [6, 260], [-4, 420]].forEach(([d, yy]) => { x.beginPath(); x.moveTo(tx + d, yy + DY * .5); x.lineTo(tx + d + 4, yy + 30 + DY * .5); x.stroke(); });
  // two long branches (with little twigs + snow)
  BOT.forEach((by, ri) => {
    const y = by + 2;
    x.fillStyle = '#8a6450'; st(3);
    x.beginPath(); x.moveTo(366, y - 5); x.quadraticCurveTo(500, y - 12, tx, y - 9); x.quadraticCurveTo(780, y - 12, 914, y - 5);
    x.lineTo(914, y + 5); x.quadraticCurveTo(780, y + 4, tx, y + 9); x.quadraticCurveTo(500, y + 4, 366, y + 5); x.closePath(); x.fill(); x.stroke();
    st(3.5, '#8a6450'); [[370, -1], [910, 1]].forEach(([px, d]) => { x.beginPath(); x.moveTo(px, y); x.lineTo(px - d * 16, y - 16); x.stroke(); });
    x.fillStyle = '#ffffff'; XS.forEach((hx, i) => { if (i < 4) { const mx = (hx + XS[i + 1]) / 2; x.beginPath(); x.ellipse(mx, y - 8, 22, 5, 0, Math.PI, 0); x.fill(); } });
  });
  // snow cap on the trunk top
  x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(tx, 150 + DY, 18, 6, 0, 0, 7); x.fill();
}
function snowfall(t, n = 26) {
  for (let i = 0; i < n; i++) { const sp = .04 + (i % 4) * .012, k = (hash(i + 500) + t * sp) % 1, sx = hash(i + 530) * W + Math.sin(t * .8 + i) * 12, sy = -10 + k * (H + 20);
    circ(sx, sy, 1.2 + (i % 3) * .7, 'rgba(255,255,255,.8)', 'rgba(140,160,210,.45)', .7); }
}
function truck(t, o = {}) { return T.truck(Object.assign({ t, dist: 0, moving: false, bx: BX, happy: true }, o)); }
function roofSnow(bx, hp = 0) { x.fillStyle = '#ffffff'; x.strokeStyle = 'rgba(29,53,87,.4)'; x.lineWidth = 1.5; const by = ROAD + 20 - hp;
  x.beginPath(); x.moveTo(bx - 68, by - 118); x.quadraticCurveTo(bx - 20, by - 134, bx + 30, by - 124); x.quadraticCurveTo(bx + 80, by - 136, bx + 118, by - 118); x.closePath(); x.fill(); x.stroke(); }

// ---------- rounds ----------
const RND = [
  { n: 3, b: 'robin', say: 'Hello, little robin!', snd: 'tweet' },
  { n: 7, b: 'bluetit', say: 'Hello, blue tit!', snd: 'birdpeep' },
  { n: 1, b: 'sparrow', say: 'Hello, sparrow!', snd: 'tweet' },
  { n: 5, b: 'cardinal', say: 'Hello, red cardinal!', snd: 'birdpeep' },
  { n: 9, b: 'finch', say: 'Hello, yellow finch!', snd: 'tweet' },
  { n: 10, b: 'owl', say: 'Hello, little owl!', snd: 'hoot' },
];
const SEG = 15, IN0 = .3, LAND = 2.8, QT = 4.0, ANS = 8.6, FLY0 = 9.2, FLY1 = 10.8;
const ROOF = [BX + 40, ROAD + 20 - 120 - 22];              // where the bird lands on Toet's cargo box
// houses with birds already inside (found in earlier rounds), + the current round's state
function allHouses(t, upto, cur) {
  ROWS.forEach(r => r.forEach(n => {
    const [cx, by] = POS[n];
    let glow = 0, rot = 0;
    if (cur && cur.n === n) { glow = cur.glow; rot = cur.rot; }
    house(n, cx, by, t, { glow, rot });
    RND.forEach((R, i) => { if (R.n === n && i < upto) peek(n, BIRDS[R.b], t); });
    if (cur && cur.n === n && cur.peek > 0) peek(n, BIRDS[cur.b], t, cur.peek);
  }));
}
function hintCard(n, k, t) {
  if (k <= 0 || TB) return;
  const cx = 150, cy = 210, w = 200, h = 100, s = .7 + .3 * ease(clamp(k * 1.5));
  x.save(); x.globalAlpha = clamp(k * 2); x.translate(cx, cy); x.scale(s, s);
  x.fillStyle = '#ffffff'; st(3.5); rr(-w / 2, -h / 2, w, h, 18); x.fill(); x.stroke();
  x.fillStyle = COL[n]; rr(-w / 2 + 8, -h / 2 + 8, 62, h - 16, 12); x.fill(); st(2.5); x.stroke();
  x.font = C.FONT(n === 10 ? 44 : 54); x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
  x.lineWidth = 7; x.strokeStyle = INK; x.strokeText(String(n), -w / 2 + 39, 3); x.fillStyle = '#ffffff'; x.fillText(String(n), -w / 2 + 39, 3);
  const rows = n > 5 ? 2 : 1, per = Math.min(5, n);
  for (let d = 0; d < n; d++) { const r = Math.floor(d / 5), c = d % 5, dx = 38 + (c - (per - 1) / 2) * 20, dy = rows === 1 ? 0 : (r ? 13 : -13);
    circ(dx, dy, 8, COL[n], INK, 2); }
  x.restore();
}
function pauseDots(u, t) {
  if (TB) return;
  const kp = clamp((u - QT - 1.5) / .3) * clamp((ANS - .1 - u) / .2), cx = TXT_X, cy = 100;
  if (kp > 0) { x.save(); x.globalAlpha = kp; x.fillStyle = 'rgba(255,255,255,.94)'; st(3, '#1d3557'); rr(cx - 62, cy - 20, 124, 40, 20); x.fill(); x.stroke(); x.restore(); }
  for (let k = 0; k < 3; k++) { const a = QT + 1.6 + k * .8; if (u < a || u > ANS - .1) continue;
    const kk = clamp((u - a) / .25), r = 9 * (.6 + .4 * ease(kk)) * (1 + .1 * Math.sin(t * 6 + k));
    ell(cx - 34 + k * 34, cy, r, r, '#1d3557'); }
}
function roundShot(i) {
  const R = RND[i], B = BIRDS[R.b], [hx, hy] = holeOf(R.n);
  const flightIn = u => { const k = ease(clamp((u - IN0) / (LAND - IN0)));
    return [lerp(1010, ROOF[0], k), lerp(-30, ROOF[1], k * k * k) + Math.sin(u * 5) * 6 * (1 - k)]; };
  return { d: SEG, noFadeIn: true, draw: (u, c) => {
      scene(c.t);
      const glow = u > ANS ? clamp((u - ANS) / .4) * (.7 + .3 * Math.sin(c.t * 4)) * clamp((SEG - .3 - u) / 1.2) : 0;
      const rot = u > ANS && u < ANS + 1.4 ? Math.sin((u - ANS) * 12) * .05 * (1 - (u - ANS) / 1.4) : 0;
      const pk = clamp((u - FLY1) / .5);
      tree();
      allHouses(c.t, i, { n: R.n, b: R.b, glow, rot, peek: pk });
      const hp = u > FLY1 && u < FLY1 + 1.3 ? Math.abs(Math.sin((u - FLY1) * 6)) * 6 : 0;
      truck(c.t, { mouth: c.talk('toet'), hop: hp }); roofSnow(BX, hp);
      // the bird: flies in, sits on Toet's box, then flies to its house
      if (u > IN0 && u < FLY1) {
        let px, py, flap = 1, sc = 1.05;
        if (u < LAND) [px, py] = flightIn(u);
        else if (u < FLY0) { px = ROOF[0]; py = ROOF[1] - Math.abs(Math.sin(c.t * 3)) * (u > ANS ? 3 : 0); flap = u < LAND + .3 ? 1 - (u - LAND) / .3 : 0; }
        else { const k = ease(clamp((u - FLY0) / (FLY1 - FLY0))); px = lerp(ROOF[0], hx, k); py = lerp(ROOF[1], hy, k) - Math.sin(k * Math.PI) * 90; sc = lerp(1.05, .55, k * k); }
        if (!(TB && u < LAND)) bird(px, py, sc * 1.2, B, c.t, { flap, mouth: c.talk('bird'), flip: u < LAND });
      }
      if (u >= FLY1 && u < FLY1 + 1.4) C.sparkles(hx, hy, c.t, 10, 70, '#ffd23f');
      snowfall(c.t, 22);
    },
    after: (u, c) => { hintCard(R.n, win(u, LAND + .4, ANS + .4, .4), c.t); pauseDots(u, c.t); },
    big: NOTB([['Can you find number ' + R.n + '?', QT, ANS - .15, TXT_X, TXT_Y, 42, '#e8590c'],
               [WORD[R.n], FLY1 + .1, SEG - .5, TXT_X, TXT_Y, 54, COL[R.n]]]),
    says: NOTB([['bird', `I live in number ${R.n}!`, LAND + .2, ANS - .1, 160, 92, 26], ['toet', R.say, FLY1 + .6, SEG - 1.0, ...BB, 28]]),
    sfx: [[IN0 + .2, 'flutter', .3, .5], [LAND - .5, 'flutter', .25, -.3], [LAND + .3, R.snd, .25, -.4], [QT, `chime:${NOTES[i]}`, .3, .3],
          ...[0, 1, 2].map(k => [QT + 1.6 + k * .8, 'pztock', .45, .2]), [ANS, `chime:${NOTES[i]}`, .45, .2], [ANS + .05, 'twinkle:A6', .25, .2],
          [FLY0, 'flutter', .3, 0], [FLY1, 'pop', .3, .3], [FLY1 + .1, 'tada', .3], [FLY1 + .3, 'cheer', .16], [FLY1 + .5, 'honk', .25], [FLY1 + 1.2, R.snd, .22, .3]] };
}

// ---------- recap: ten mini houses in order 1–10 ----------
const RX = [200, 340, 480, 620, 760], RB = [178, 316];
function recap(u, t) {
  const k = win(u, .4, 12.0, .5); if (k <= 0) return;
  x.save(); x.globalAlpha = k; x.fillStyle = '#fffaf4'; st(4, '#1d3557'); rr(40, 8, 880, 352, 30); x.fill(); x.stroke(); x.restore();
  C.bigText('Numbers 1 to 10!', W / 2, 40, k, 36, '#e8590c');
  for (let n = 1; n <= 10; n++) {
    const t0 = 1.2 + (n - 1) * .95, kk = clamp((u - t0) / .4) * k, on = u >= t0 && u < t0 + .95; if (kk <= 0) continue;
    const cx = RX[(n - 1) % 5], by = RB[n > 5 ? 1 : 0];
    x.save(); x.globalAlpha = kk;
    house(n, cx, by, t, { s: .82 * (.8 + .2 * ease(kk)) * (on ? 1.08 : 1), glow: on ? 1 : 0 });
    x.restore();
    const r = RND.find(R => R.n === n);
    if (r) { x.save(); x.globalAlpha = kk; x.translate(cx, by); x.scale(.82, .82); x.translate(-POS[n][0], -POS[n][1]); peek(n, BIRDS[r.b], t); x.restore(); }
    C.bigText(WORD[n].replace('!', ''), cx, by + 20, kk, 22, COL[n]);
  }
}

St.episode({
  title: ['Number Birdhouses', 64], sub: 'Can You Find It?', accent: '#e8590c', cardBg: '#fff6ee',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'birdhouse', shift: 0 },
  thumb: ['Number Birdhouses', 'Can You Find It?'],
  shots: [
    // intro – Toet drives up to the birdhouse tree in the snow
    { d: 12, draw: (u, c) => {
        const k = ease(clamp((u - 1) / 4.5)), bx = lerp(-320, BX, k);
        scene(c.t); tree(); allHouses(c.t, 0, null);
        truck(c.t, { bx, moving: k < 1 && u > 1, dist: k * 420, mouth: c.talk('toet') }); roofSnow(bx);
        snowfall(c.t, 22);
      },
      says: [['toet', 'Look! Birdhouses!', 5.9, 8.5, ...BB, 28], ["toet", "Let's find the numbers!", 8.7, 11.4, ...BB, 28]],
      sfx: [[5.5, 'honk', .35], [8.8, 'twinkle:D6', .25]] },
    ...RND.map((_, i) => roundShot(i)),
    // recap
    { d: 19, noFadeIn: true, draw: (u, c) => {
        scene(c.t); tree();
        const hk = 1 - win(u, .4, 12.0, .5); if (hk > 0) { x.save(); x.globalAlpha = hk; allHouses(c.t, RND.length, null); x.restore(); }
        const hp = u > 12.3 && u < 13.7 ? Math.abs(Math.sin(u * 6)) * 6 : 0;
        truck(c.t, { mouth: c.talk('toet'), hop: hp }); roofSnow(BX, hp);
        snowfall(c.t, 20);
      },
      after: (u, c) => recap(u, c.t),
      says: [['toet', 'Well done!', 12.4, 15.0, ...BB, 28], ['toet', 'You know your numbers!', 15.2, 18.2, ...BB, 28]],
      sfx: [...Array.from({ length: 10 }, (_, i) => [1.2 + i * .95, `chime:${['D6', 'E6', 'F#6', 'G6', 'A6', 'B6', 'C#7', 'D7', 'E7', 'F#7'][i]}`, .35, -.5 + i * .1]),
            [11.0, 'tada', .3], [12.3, 'cheer', .3], [12.5, 'honk', .3]] },
    // goodbye – Toet rolls away before the subscribe pill appears
    { d: 12, noFadeIn: true, draw: (u, c) => {
        const k = ease(clamp((u - 2.9) / 2.3)), bx = lerp(BX, 1150, k);
        scene(c.t); tree(); allHouses(c.t, RND.length, null);
        truck(c.t, { bx, moving: u > 2.9 && k < 1, dist: k * 900, mouth: c.talk('toet') }); if (k < 1) roofSnow(bx);
        snowfall(c.t, 22);
      },
      says: [['toet', 'Bye-bye, birds!', .6, 2.8, ...BB, 28]],
      sfx: [[.8, 'birdpeep', .25, .3], [2.9, 'honk', .35]] },
  ],
});
