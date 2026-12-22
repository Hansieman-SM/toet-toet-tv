// Little Truck Toet – Toet's Helper Friends: Lexi the Lift Truck (English story episode, approved "Helper Friends" idea).
// A snowy December dusk on the village square. A long string of Christmas lights hangs high between two poles – but the lights are
// dark and four bulbs are missing (you can see the pattern: red, yellow, green, blue … gap … red, yellow). Little Truck Toet (electric)
// brings four new bulbs in his box, but they have to go up SO high. "We need a helper!" Lexi the Lift Truck (new character, original
// design: a turquoise ELECTRIC bucket truck – lightning badge, no exhaust, orange safety stripes, a little amber roof light, a
// telescopic lift arm with a yellow basket) reverses in: "My arm goes UP… and DOWN!". One bulb at a time the basket comes down to
// Toet's box, the bulb hops in, up, up, up – click! Question with a 3-dot pause "What colour is this bulb?" – "Red!", then
// "Yellow!", "Green!", "Blue!". Kiki counts down 3-2-1, the lights switch on (red, yellow, green, blue twinkling along the string),
// snow falls. Recap card: four bulbs RED / YELLOW / GREEN / BLUE, then "Thank you, Lexi!", "Merry Christmas!", bye-bye.
// Learning moment: colours (red, yellow, green, blue), a repeating colour pattern, up and down, helping each other.
// New music lexi_long (lib/audio_lexi.py): bandoneon lead + hang drum, pizzicato bass; new sfx 'bulbclick', 'boomhum', 'lightson'.
const C = require('../lib/common'), T = require('../lib/toet');
const St = require('../lib/story');
const { kitten } = require('../lib/kiki');
const { x, W, H, clamp, ease, lerp, circ, ell, rr, hash, INK } = C;
const { drive } = St;
const GY = T.ROAD + 46;
const BX = 100;
const TB = [(u, c) => c.bx + 150, (u, c) => c.Tk.by - 262];
const M1 = T.motion([[0, 150], [5, 150], [8, 0]]), STOP = M1.distAt(8);
const THUMB = !!process.env.THUMBBG, NOTB = a => THUMB ? [] : a;
const blinkAt = (t, off = 0) => (t + off) % 4.2 > 4.05;
const cheeks = (cx, cy, r) => { x.fillStyle = 'rgba(255,110,120,.45)'; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); };
const mixH = (a, b, k) => '#' + [1, 3, 5].map(i => Math.round(lerp(parseInt(a.substr(i, 2), 16), parseInt(b.substr(i, 2), 16), k)).toString(16).padStart(2, '0')).join('');
const stroke = (lw = 3, col = INK) => { x.lineWidth = lw; x.strokeStyle = col; x.lineJoin = 'round'; x.lineCap = 'round'; x.stroke(); };

// ---------- colours ----------
const COLS = ['#fa5252', '#fcc419', '#40c057', '#228be6'];          // red, yellow, green, blue
const NAMES = ['Red!', 'Yellow!', 'Green!', 'Blue!'];
const WORDS = ['RED', 'YELLOW', 'GREEN', 'BLUE'];
const TXT = ['#e03131', '#f08c00', '#2f9e44', '#1971c2'];           // readable text colours

// ---------- the light string: two poles, a sagging wire, 10 sockets; 4..7 are the missing ones ----------
const P1 = 430, P2 = 890, PTOP = 160;
const wireY = px => 170 + 30 * (1 - ((px - 660) / 230) ** 2);
const SOX = Array.from({ length: 10 }, (_, i) => P1 + (i + .5) * 46);
const SOY = SOX.map(wireY);
const MISS = [4, 5, 6, 7];
const colOf = i => COLS[i % 4];

// ---------- one bulb. (cx, cy) = centre of the glass; rot 0 = cap up (hanging), PI = cap down (standing in a box) ----------
function bulb(cx, cy, col, t, o = {}) {
  const r = (o.s || 1);
  x.save(); x.translate(cx, cy); x.rotate(o.rot || 0); x.scale(r, r);
  const lit = o.lit || 0;
  if (lit > 0) { x.save(); x.globalAlpha *= .28 * lit; circ(0, 2, 30, mixH(col, '#ffffff', .2)); x.globalAlpha /= .28 * lit; x.globalAlpha *= .45 * lit; circ(0, 2, 20, mixH(col, '#ffffff', .45)); x.restore(); }
  // glass
  x.beginPath(); x.moveTo(-7, -12); x.bezierCurveTo(-14, -6, -13, 10, 0, 16); x.bezierCurveTo(13, 10, 14, -6, 7, -12); x.closePath();
  x.fillStyle = C.mix(mixH(col, '#55606e', .45), mixH(col, '#ffffff', .25), lit); x.fill(); stroke(2.5);
  x.fillStyle = 'rgba(255,255,255,.55)'; x.beginPath(); x.ellipse(-4, -2, 2.2, 5, .2, 0, 7); x.fill();
  // cap
  x.fillStyle = '#ced4da'; rr(-7, -22, 14, 11, 2); x.fill(); stroke(2.2);
  x.strokeStyle = '#868e96'; x.lineWidth = 1.5; [-18, -15].forEach(y => { x.beginPath(); x.moveTo(-6, y); x.lineTo(6, y); x.stroke(); });
  if (o.face) {          // the four new bulbs have tiny friendly faces
    x.save(); if (Math.abs(o.rot || 0) > 1.6) { x.rotate(Math.PI); x.translate(0, -2); }
    const b = blinkAt(t, o.ph || 0);
    [-4, 4].forEach(d => { if (b) { x.beginPath(); x.moveTo(d - 2, 3); x.lineTo(d + 2, 3); stroke(1.6); } else circ(d, 3, 1.7, INK); });
    x.beginPath(); x.arc(0, 6, 3, .3, Math.PI - .3); stroke(1.4);
    x.restore();
  }
  x.restore();
}
function socketCap(cx, cy) { x.fillStyle = '#495057'; rr(cx - 6, cy, 12, 9, 2); x.fill(); stroke(2); circ(cx, cy + 9, 3, '#212529'); }
// installed = number of the missing bulbs already in (0..4); on = 0..1 lights on; t for twinkle
function lightString(wx, t, installed, on, hop = -1) {
  x.save(); x.translate(wx, 0);
  x.beginPath(); for (let px = P1; px <= P2; px += 6) { const y = wireY(px); px === P1 ? x.moveTo(px, y) : x.lineTo(px, y); } stroke(3, '#2b3440');
  SOX.forEach((sx, i) => {
    const sy = SOY[i], m = MISS.indexOf(i);
    x.beginPath(); x.moveTo(sx, sy); x.lineTo(sx, sy + 4); stroke(2.5, '#2b3440');
    if (m >= 0 && (m >= installed || m === hop)) { socketCap(sx, sy + 3); return; }
    const tw = on > 0 ? on * (.75 + .25 * Math.sin(t * 3 - i * .9)) : 0;
    bulb(sx, sy + 26, colOf(i), t, { lit: tw, face: m >= 0, ph: m * .9 });
  });
  x.restore();
}
function poles(wx) {
  [P1, P2].forEach(px => { x.fillStyle = '#2f6f4f'; rr(px - 6 + wx, PTOP, 12, T.ROAD + 26 - PTOP, 4); x.fill(); stroke(3);
    circ(px + wx, PTOP, 10, '#ffd43b', INK, 3); x.fillStyle = '#e9ecef'; x.beginPath(); x.ellipse(px + wx, PTOP - 9, 10, 4, 0, 0, 7); x.fill(); });
}
// a few warm-windowed houses far behind the square
function houses(wx) {
  [[-60, 40, '#ffc9c9'], [150, 30, '#d0ebff'], [1000, 44, '#fff3bf'], [1240, 34, '#e5dbff']].forEach(([hx, hw, col], k) => {
    const px = hx + wx * .9; if (px < -120 || px > W + 120) return;
    x.fillStyle = col; rr(px - hw, 352, hw * 2, 60, 3); x.fill(); stroke(2.5);
    x.fillStyle = '#c9a0a0'; x.beginPath(); x.moveTo(px - hw - 8, 354); x.lineTo(px, 318); x.lineTo(px + hw + 8, 354); x.closePath(); x.fill(); stroke(2.5);
    x.fillStyle = '#f8f9fa'; x.beginPath(); x.moveTo(px - hw - 8, 354); x.lineTo(px, 318); x.lineTo(px + hw + 8, 354); x.lineTo(px + hw - 2, 346); x.lineTo(px, 326); x.lineTo(px - hw + 2, 346); x.closePath(); x.fill();
    [-1, 1].forEach(d => { x.fillStyle = '#ffd43b'; rr(px + d * hw * .45 - 8, 368, 16, 16, 2); x.fill(); stroke(2); }); });
}
// falling snow in front (deterministic)
function snowfall(t, a = 1) {
  if (a <= 0) return;
  x.save(); x.globalAlpha = a;
  for (let i = 0; i < 46; i++) { const sp = 22 + hash(i) * 26, px = (hash(i + 7) * (W + 60) + Math.sin(t * .8 + i) * 14) % (W + 60) - 30, py = ((hash(i + 3) * 600 + t * sp) % 600) - 30;
    circ(px, py, 1.8 + hash(i + 11) * 2.2, 'rgba(255,255,255,.9)'); }
  x.restore();
}

// ---------- Lexi the Lift Truck (original design). origin = ground under her rear end, facing right ----------
// o.tip = [x, y] screen position of the top of the basket (null = folded); o.load = colour of a bulb riding in the basket
const LS = .8;
const pivotOf = (rx, bob = 0) => [rx + 34 * LS, GY - 100 * LS + bob];
const restTip = rx => [rx + 112 * LS, GY - 148 * LS];
function lexi(rx, t, o = {}) {
  const s = LS, bob = o.moving ? Math.sin(t * 11) * 1.2 : 0;
  x.save(); x.translate(rx, GY + bob); x.scale(s, s); x.lineJoin = 'round'; x.strokeStyle = INK; x.lineWidth = 4;
  x.fillStyle = 'rgba(0,0,0,.16)'; x.beginPath(); x.ellipse(125, -2, 132, 8, 0, 0, 7); x.fill();
  x.fillStyle = '#495057'; rr(-4, -42, 256, 22, 7); x.fill(); x.stroke();
  // body with tool lockers + safety stripes
  x.fillStyle = '#3bc9db'; rr(0, -96, 152, 56, 8); x.fill(); x.stroke();
  x.save(); C.rr(0, -96, 152, 56, 8); x.clip(); x.fillStyle = '#ff922b'; for (let k = -2; k < 10; k++) { x.beginPath(); x.moveTo(k * 22, -50); x.lineTo(k * 22 + 11, -50); x.lineTo(k * 22 + 3, -40); x.lineTo(k * 22 - 8, -40); x.closePath(); x.fill(); } x.restore();
  x.lineWidth = 3; [[12, -88, 52, 32], [78, -88, 60, 32]].forEach(([a, b, w, h]) => { rr(a, b, w, h, 5); x.stroke(); circ(a + w - 9, b + h / 2, 3, '#1864ab'); });
  // turret for the arm
  x.fillStyle = '#868e96'; x.lineWidth = 4; rr(14, -116, 44, 22, 6); x.fill(); x.stroke();
  // cab
  x.fillStyle = '#22b8cf'; x.beginPath(); x.moveTo(160, -40); x.lineTo(160, -124); x.quadraticCurveTo(160, -134, 170, -134); x.lineTo(214, -134);
  x.quadraticCurveTo(230, -134, 236, -114); x.lineTo(250, -70); x.quadraticCurveTo(254, -60, 254, -50); x.lineTo(254, -40); x.closePath(); x.fill(); x.stroke();
  // amber roof light (gentle glow)
  const gl = .5 + .5 * Math.sin(t * 3.2);
  circ(192, -142, 14, `rgba(255,169,77,${(.25 * gl).toFixed(3)})`); x.fillStyle = '#ffa94d'; rr(183, -146, 18, 12, 5); x.fill(); x.lineWidth = 3; x.stroke();
  x.fillStyle = '#d8f3ff'; x.beginPath(); x.moveTo(174, -122); x.lineTo(214, -122); x.quadraticCurveTo(222, -122, 226, -110); x.lineTo(236, -82); x.lineTo(174, -82); x.closePath(); x.fill(); x.stroke();
  const lk = o.look ?? 2, up = o.lookUp ? -3 : 0;
  if (blinkAt(t, 2.6)) { x.fillStyle = INK; x.fillRect(188, -102, 12, 3); x.fillRect(210, -102, 12, 3); }
  else [194, 216].forEach(ex => { circ(ex + lk, -101 + up, 6.5, INK); circ(ex + lk + 2, -103 + up, 2.2, '#fff'); });
  x.strokeStyle = INK; x.lineWidth = 2; [194, 216].forEach(ex => { x.beginPath(); x.moveTo(ex - 5, -109); x.lineTo(ex - 8, -114); x.moveTo(ex + 1, -110); x.lineTo(ex + 1, -115); x.stroke(); });
  const m = o.mouth || 0; x.strokeStyle = INK; x.lineWidth = 3;
  if (m > .05) { x.fillStyle = INK; x.beginPath(); x.ellipse(236, -56, 7, 3 + m * 5, 0, 0, 7); x.fill(); }
  else { x.beginPath(); x.arc(232, -62, 11, .3, Math.PI - .4); x.stroke(); }
  cheeks(246, -70, 5);
  circ(184, -62, 13, '#2fb36a', INK, 3); T.bolt(184, -62, .55, '#ffd23f');
  circ(250, -46, 5.5, '#fff6b0', INK, 2);
  [40, 96, 210].forEach(wx => { circ(wx, -20, 20, INK); circ(wx, -20, 9, '#dfe7ef');
    x.save(); x.translate(wx, -20); x.rotate(o.roll || 0); x.strokeStyle = INK; x.lineWidth = 3;
    for (let i = 0; i < 3; i++) { x.rotate(Math.PI * 2 / 3); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 8); x.stroke(); } x.restore(); });
  x.restore();
  // the telescopic arm (screen coords) from the turret to the basket
  const [pvx, pvy] = pivotOf(rx, bob), [tx, ty] = o.tip || restTip(rx);
  const ax = tx, ay = ty + 30;                                // arm end = basket bracket
  const L = Math.hypot(ax - pvx, ay - pvy), ux = (ax - pvx) / L, uy = (ay - pvy) / L, L1 = Math.min(L, 120);
  const seg = (a, b, w, col) => { x.save(); x.translate(pvx, pvy); x.rotate(Math.atan2(uy, ux)); x.fillStyle = col; rr(a, -w / 2, b - a, w, w / 2.4); x.fill(); stroke(3); x.restore(); };
  seg(-8, L, 12, '#dee2e6'); seg(-12, L1, 20, '#ffd43b');
  x.save(); x.translate(pvx, pvy); x.rotate(Math.atan2(uy, ux)); x.fillStyle = INK; for (let k = 14; k < L1 - 6; k += 22) { x.beginPath(); x.moveTo(k, -9); x.lineTo(k + 8, 9); x.lineTo(k + 13, 9); x.lineTo(k + 5, -9); x.closePath(); x.fill(); } x.restore();
  circ(pvx, pvy, 9, '#868e96', INK, 3); circ(ax, ay, 6, '#868e96', INK, 2.5);
  // the basket stays level; a bulb can ride inside
  if (o.load) bulb(tx + 4, ty - 6, o.load, t, { rot: Math.PI, face: true, ph: o.loadPh || 0 });
  x.fillStyle = '#ffd43b'; x.beginPath(); x.moveTo(tx - 26, ty - 2); x.lineTo(tx + 26, ty - 2); x.lineTo(tx + 21, ty + 34); x.lineTo(tx - 21, ty + 34); x.closePath(); x.fill(); stroke(3.5);
  x.fillStyle = '#ffa94d'; rr(tx - 29, ty - 6, 58, 9, 4); x.fill(); stroke(3);
  x.strokeStyle = 'rgba(29,53,87,.45)'; x.lineWidth = 2; [-8, 8].forEach(d => { x.beginPath(); x.moveTo(tx + d, ty + 8); x.lineTo(tx + d * .8, ty + 28); x.stroke(); });
}

// ---------- layout + the bulb jobs ----------
const LX = 470;                                              // Lexi's rear x when parked
const KX = 388;                                              // Kiki's spot (between Toet and Lexi)
const BOXX = j => BX + 2 + j * 40;                           // bulbs standing in Toet's box (glass centre x)
const BOXY = 330;
const LOAD = j => [BOXX(j) - 4, 284];                        // basket top above bulb j in the box
const SOCK = j => [SOX[MISS[j]] - 4, SOY[MISS[j]] + 56];      // basket top under the socket
// keyframes [time, [x,y]] for the basket; eased between, held otherwise
function along(kf, u) {
  if (u <= kf[0][0]) return kf[0][1];
  for (let i = 0; i < kf.length - 1; i++) { const [a, p] = kf[i], [b, q] = kf[i + 1];
    if (u <= b) { const k = b > a ? ease(clamp((u - a) / (b - a))) : 1; return [lerp(p[0], q[0], k), lerp(p[1], q[1], k)]; } }
  return kf[kf.length - 1][1];
}
const CY = [1.0, 12.4, 22.2, 32.0];                          // start of each bulb job in shot 2
const LD = 2.0, HOP = .8, UP = 2.4, INS = .7;                // timings inside a job
const WORD = j => CY[j] + (j === 0 ? 7.6 : 6.2);
function shot2kf() {
  const kf = [[CY[0], restTip(LX)]];
  CY.forEach((c, j) => { kf.push([c + LD, LOAD(j)], [c + LD + HOP, LOAD(j)], [c + LD + HOP + UP, SOCK(j)]); if (j < 3) kf.push([CY[j + 1], SOCK(j)]); });
  kf.push([41.0, SOCK(3)], [43.2, restTip(LX)]);
  return kf;
}
const KF2 = shot2kf();
// where is bulb j at time u (shot 2)? -> { where: 'box'|'hop1'|'basket'|'hop2'|'in', pos, rot }
function bulbState(j, u, tip) {
  const c = CY[j], a = c + LD, b = a + HOP, d = b + UP, e = d + INS;
  if (u < a) return { where: 'box' };
  if (u < b) { const k = (u - a) / HOP, p0 = [BOXX(j), BOXY], p1 = [tip[0] + 4, tip[1] - 6]; return { where: 'hop1', pos: [lerp(p0[0], p1[0], k), lerp(p0[1], p1[1], k) - Math.sin(k * Math.PI) * 28], rot: Math.PI }; }
  if (u < d) return { where: 'basket' };
  if (u < e) { const k = ease((u - d) / INS), p0 = [tip[0] + 4, tip[1] - 6], p1 = [SOX[MISS[j]], SOY[MISS[j]] + 26];
    return { where: 'hop2', pos: [lerp(p0[0], p1[0], k), lerp(p0[1], p1[1], k) - Math.sin(k * Math.PI) * 16], rot: Math.PI * (1 - k) }; }
  return { where: 'in' };
}
function boxBulbs(t, n0, skip = []) {             // the bulbs still standing in Toet's box (drawn before the truck)
  for (let j = n0; j < 4; j++) if (!skip.includes(j)) bulb(BOXX(j), BOXY, COLS[j], t, { rot: Math.PI, face: true, ph: j * .9 });
}
function dots(s, y, col) { return ['•', '• •', '• • •'].map((d, k) => [d, s + .8 + k * .8, s + 3.4, W / 2, y, 60, col]); }

const stage = (o = {}) => drive({ segs: [[0, 0], [60, 0]], dist0: STOP, bx: BX, noLeaves: true, near: 'trees', snow: 1, noLight: true, skyP: o.skyP ?? .5,
  behind: () => houses(0), onRoad: () => poles(0),
  beforeTruck: (u, c) => { if (o.back) o.back(u, c); },
  truck: (u, c) => Object.assign({ happy: true }, o.truck ? o.truck(u, c) : {}),
  front: (u, c) => { if (o.scene) o.scene(u, c); if (o.snow) snowfall(c.t, o.snow(u)); } });

// recap: four big bulbs on cards
function recap(u, t) {
  const ov = clamp((u - .4) / .5) * clamp((13.4 - u) / .5); if (ov <= 0) return;
  x.fillStyle = `rgba(245,248,255,${(.94 * ov).toFixed(3)})`; x.fillRect(0, 0, W, H);
  x.save(); x.globalAlpha = ov;
  [165, 375, 585, 795].forEach((cx, j) => {
    const k = clamp((u - (1.2 + j * 2.2)) / .4); if (k <= 0) return;
    x.save(); x.globalAlpha *= k;
    x.fillStyle = '#fff'; x.strokeStyle = INK; x.lineWidth = 4; rr(cx - 92, 150, 184, 300, 24); x.fill(); x.stroke();
    const pop = 1 + .08 * Math.sin(clamp((u - 1.2 - j * 2.2) / .5) * Math.PI);
    bulb(cx, 290, COLS[j], t, { s: 3.6 * pop, lit: .8 + .2 * Math.sin(t * 3 + j), face: true, ph: j * .9 });
    C.bigText(WORDS[j], cx, 404, 1, j === 1 ? 34 : 40, TXT[j]);
    x.restore(); });
  x.restore();
}

St.episode({
  title: ["Toet's Helper Friends", 60], sub: 'Lexi the Lift Truck', accent: '#15aabf',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'lexi', shift: 0 },
  thumb: ['Lexi the Lift Truck', 'Red, yellow, green, blue!'],
  shots: [
    // 0 – Toet arrives on the snowy village square at dusk; the Christmas lights are dark, four bulbs are missing
    { d: 25, draw: drive({ segs: [[0, 150], [5, 150], [8, 0], [60, 0]], bx: BX, noLeaves: true, near: 'trees', snow: 1, noLight: true, skyP: .5,
        behind: (u, c) => houses(-(c.dist - STOP)), onRoad: (u, c) => poles(-(c.dist - STOP)),
        beforeTruck: (u, c) => { const wx = -(c.dist - STOP); lightString(wx, c.t, 0, 0); boxBulbs(c.t, 0);
          if (u > 12.6 && u < 16.4) MISS.forEach((i, k) => C.sparkles(SOX[i] + wx, SOY[i] + 14, c.t + k, 4, 18, '#ffd43b'));
          kitten(KX + wx, GY - 2, c.t, .95, { mouth: c.talk('kiki'), worried: u > 9 && u < 21, look: u > 12.4 && u < 16.6 ? 1 : -1 }); },
        truck: (u) => ({ happy: u < 12 || u > 22, moving: u < 8, hop: u > 17.2 && u < 19.4 ? Math.abs(Math.sin((u - 17.2) * 4.3)) * 14 : 0 }) }),
      says: NOTB([['toet', "Hi! I'm Little Truck Toet!", 5.2, 8.4, ...TB],
             ['kiki', 'Hi Toet! The lights are dark!', 8.8, 12.4, KX + 40, 300, 26],
             ['toet', 'Four bulbs are missing!', 12.8, 16.4, ...TB],
             ['toet', 'I have new bulbs!', 16.6, 19.4, ...TB],
             ['toet', 'But they go so high!', 19.6, 22.0, ...TB]]),
      big: NOTB([['We need a helper!', 22.0, 24.8, W / 2, 70, 54, '#15aabf']]),
      sfx: [[1.5, 'honk', .5], [9.0, 'meow', .3, .1], [13.0, 'twinkle:E6', .3, .3], [17.4, 'boing', .2], [18.3, 'boing', .2], [22.2, 'honk', .4], [22.9, 'honk', .35]] },

    // 1 – Lexi reverses in; her arm goes UP… and DOWN
    { d: 26, draw: stage({ back: (u, c) => { lightString(0, c.t, 0, 0); boxBulbs(c.t, 0); },
        scene: (u, c) => {
          const k = ease(clamp((u - .3) / 5.2)), rx = lerp(1140, LX, k), mov = u > .3 && u < 5.5;
          const tip = along([[9.6, restTip(LX)], [12.6, [610, 205]], [13.6, [610, 205]], [15.8, restTip(LX)]], u);
          lexi(rx, c.t, { moving: mov, roll: -rx / 20, mouth: c.talk('lexi'), look: -2, lookUp: u > 10 && u < 14, tip: u > 9.6 ? tip : restTip(rx) });
          kitten(KX, GY - 2, c.t, .95, { mouth: c.talk('kiki'), look: 1, tail: u > 20 ? 7 : 2.4 }); } }),
      says: [['lexi', "Hi! I'm Lexi the Lift Truck!", 6.0, 9.4, 720, 312, 26],
             ['toet', 'Can you help us, Lexi?', 16.4, 19.6, ...TB], ['lexi', "Yes! Let's fix the lights!", 20.0, 24.4, 720, 312, 26]],
      big: NOTB([['Up, up, up!', 9.8, 13.4, W / 2, 70, 58, '#15aabf'], ['…and down!', 13.8, 16.0, W / 2, 70, 58, '#e8590c']]),
      sfx: [[.6, 'whirr', .2, .6], [1.0, 'beep', .25, .5], [1.8, 'beep', .25, .5], [2.6, 'beep', .25, .5], [3.4, 'beep', .25, .5],
            [9.7, 'boomhum:2.8', .5, .2], [13.7, 'boomhum:2.0', .4, .1], [20.4, 'chime:C6', .3, .3]] },

    // 2 – the four bulbs: down to Toet's box, hop in, up, up, up – click! Red, yellow, green, blue
    { d: 44, draw: (u, c) => {
        const tip = along(KF2, u);
        const st = [0, 1, 2, 3].map(j => bulbState(j, u, tip));
        const installed = st.filter(s => s.where === 'in').length;
        const hopping = st.findIndex(s => s.where === 'hop2');
        stage({ back: (uu, cc) => { lightString(0, cc.t, installed + (hopping >= 0 ? 1 : 0), 0, hopping >= 0 ? hopping : -1);
            boxBulbs(cc.t, 0, [0, 1, 2, 3].filter(j => st[j].where !== 'box')); },
          scene: (uu, cc) => {
            const load = st.findIndex(s => s.where === 'basket');
            lexi(LX, cc.t, { mouth: cc.talk('lexi'), look: -2, lookUp: tip[1] < 300, tip, load: load >= 0 ? COLS[load] : null, loadPh: load * .9 });
            st.forEach((s, j) => { if (s.where === 'hop1' || s.where === 'hop2') bulb(s.pos[0], s.pos[1], COLS[j], cc.t, { rot: s.rot, face: true, ph: j * .9 }); });
            [0, 1, 2, 3].forEach(j => { const w = WORD(j); if (uu > w - .9 && uu < w + .4) C.sparkles(SOX[MISS[j]], SOY[MISS[j]] + 26, cc.t, 6, 34, COLS[j]); });
            kitten(KX, GY - 2, cc.t, .95, { mouth: cc.talk('kiki'), look: 1, tail: uu > 41 ? 7 : 2.4 }); } })(u, c);
      },
      big: NOTB([['What colour is this bulb?', CY[0] + 3.4, CY[0] + 7.0, W / 2, 62, 44, '#15aabf'], ...dots(CY[0] + 3.4, 120, '#15aabf'),
                 ...[0, 1, 2, 3].map(j => [NAMES[j], WORD(j), WORD(j) + 3.0, W / 2, 70, 68, TXT[j]])]),
      says: NOTB([['kiki', 'Red, yellow, green, blue!', 40.4, 43.8, KX + 40, 300, 26]]),
      sfx: [...CY.flatMap((c, j) => [[c + .1, 'boomhum:1.9', .35, .1], [c + LD + .1, 'pop', .3, -.3], [c + LD + HOP + .1, 'boomhum:2.3', .35, .2],
              [c + LD + HOP + UP + .45, 'bulbclick', .6, .2], [WORD(j) + .05, `chime:${['C6', 'E6', 'G6', 'C7'][j]}`, .45, 0]]),
            [CY[0] + 4.2, 'tick', .3], [CY[0] + 5.0, 'tick', .3], [CY[0] + 5.8, 'tick', .3], [41.0, 'boomhum:2.2', .3, .1], [40.6, 'meow:1.1', .25, -.1]] },

    // 3 – 3, 2, 1 … the lights switch on! snow falls
    { d: 22, draw: (u, c) => {
        const on = ease(clamp((u - 8.6) / 1.2));
        stage({ skyP: lerp(.5, .56, clamp(u / 22)), back: (uu, cc) => lightString(0, cc.t, 4, on),
          scene: (uu, cc) => { lexi(LX, cc.t, { mouth: cc.talk('lexi'), look: -2, lookUp: uu > 8 });
            kitten(KX, GY - 2 - (uu > 10 && uu < 13 ? Math.abs(Math.sin((uu - 10) * 5)) * 18 : 0), cc.t, .95, { mouth: cc.talk('kiki'), look: 1, tail: uu > 9 ? 8 : 2.4 });
            if (uu > 8.8 && uu < 11.5) SOX.forEach((sx, i) => C.sparkles(sx, SOY[i] + 26, cc.t + i, 3, 26, colOf(i))); },
          snow: uu => clamp((uu - 9) / 2),
          truck: uu => ({ hop: uu > 10.2 && uu < 12.8 ? Math.abs(Math.sin((uu - 10.2) * 6)) * 9 : 0 }) })(u, c);
      },
      says: [['kiki', 'Can we switch them on?', .6, 3.6, KX + 40, 300, 26], ['lexi', 'Ready? Count with me!', 3.8, 6.0, 720, 312, 26],
             ['toet', 'Hooray!', 10.4, 12.8, ...TB], ['kiki', 'So pretty!', 13.0, 15.6, KX + 40, 300, 26],
             ['lexi', 'Red, yellow, green, blue!', 16.0, 20.4, 720, 312, 26]],
      big: NOTB([['3', 6.2, 7.0, W / 2, 70, 76, '#15aabf'], ['2', 7.0, 7.8, W / 2, 70, 76, '#15aabf'], ['1', 7.8, 8.6, W / 2, 70, 76, '#15aabf'],
                 ['The lights are on!', 9.0, 15.4, W / 2, 70, 56, '#e8590c']]),
      sfx: [[6.25, 'tick', .4], [7.05, 'tick', .4], [7.85, 'tick', .4], [8.7, 'lightson', .7], [9.2, 'tada', .3], [10.5, 'honk', .35], [10.9, 'cheer', .25], [13.2, 'meow:1.2', .25, -.1]] },

    // 4 – recap: RED / YELLOW / GREEN / BLUE
    { d: 14, draw: (u, c) => {
        stage({ skyP: .56, back: (uu, cc) => lightString(0, cc.t, 4, 1), scene: (uu, cc) => { lexi(LX, cc.t, { look: -2 }); kitten(KX, GY - 2, cc.t, .95, { look: 1 }); }, snow: () => 1 })(u, c);
        recap(u, c.t);
      },
      big: NOTB([['Four colours!', .8, 13.2, W / 2, 84, 56, '#15aabf']]),
      sfx: [1.2, 3.4, 5.6, 7.8].map((s, j) => [s, `chime:${['C6', 'E6', 'G6', 'C7'][j]}`, .45, -.3 + j * .2]) },

    // 5 – bye-bye: Lexi drives off, Kiki skips away, then Toet drives on (all gone before the subscribe pill)
    { d: 17, draw: (u, c) => {
        drive({ segs: [[0, 0], [9.0, 0], [10.8, 150], [60, 150]], dist0: STOP, bx: uu => lerp(BX, 1260, ease(clamp((uu - 9.2) / 2.6))), noLeaves: true, near: 'trees', snow: 1, noLight: true,
          skyP: lerp(.56, .58, clamp(u / 17)),
          behind: (uu, cc) => houses(-(cc.dist - STOP)), onRoad: (uu, cc) => poles(-(cc.dist - STOP)),
          beforeTruck: (uu, cc) => { const wx = -(cc.dist - STOP); lightString(wx, cc.t, 4, 1);
            const mk = ease(clamp((uu - 5.0) / 3.0)), kk = ease(clamp((uu - 7.0) / 2.2));
            if (mk < 1) lexi(lerp(LX, 1300, mk) + wx, cc.t, { mouth: cc.talk('lexi'), look: -2, moving: mk > 0, roll: mk * 40 });
            if (kk < 1) kitten(lerp(KX, 1060, kk) + wx, GY - 2 - (kk > 0 ? Math.abs(Math.sin(kk * Math.PI * 5)) * 16 : 0), cc.t, .95, { mouth: cc.talk('kiki'), look: -1, tail: 8 }); },
          front: (uu, cc) => snowfall(cc.t, 1),
          truck: () => ({ happy: true }) })(u, c);
      },
      says: [['toet', 'Thank you, Lexi!', .6, 3.0, ...TB], ['lexi', 'Merry Christmas!', 3.2, 6.2, 720, 312, 26],
             ['kiki', 'Bye-bye, Toet!', 6.4, 8.8, 640, 330, 26]],
      sfx: [[.8, 'honk', .3], [3.6, 'beep', .25, .5], [5.2, 'whirr', .2, .6], [7.0, 'meow:1.2', .25, .4], [9.4, 'honk', .3], [11.0, 'twinkle:G6', .3]] },
  ],
});
