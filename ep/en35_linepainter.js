// Little Truck Toet – Toet's Helper Friends: Lina the Line Painter (English story episode, approved "Helper Friends" idea).
// A bright winter morning in the village (the snow is on the fields, the road is clear). Little Truck Toet (electric) drives up and
// stops; Kiki the kitten waits at the edge of the road: "I want to cross the road!" A little car whooshes past – "Wait, Kiki! Cars
// drive here." There is no crossing. "We need a helper!" Lina the Line Painter (new character, original design: a sky-blue ELECTRIC
// road-marking truck – lightning badge, no exhaust, a big white paint drum on her back and a yellow telescopic paint arm with a
// spray head) drives in: "I paint lines on the road!" She stretches out her arm and sprays five white stripes across the road, one
// by one – One! Two! Three! Four! Five! Question with a 3-dot pause: "How many stripes?" – "Five!" (the stripes glow and get numbers).
// "Stripes like a zebra!" Then Toet stops and waits, Kiki looks left… looks right… and crosses safely on the zebra crossing.
// Recap card: the crossing with 1–5 and "Look left, look right!", bye-bye.
// Learning moments: counting 1–5, stripes, crossing the road safely (stop, look left and right), waiting for each other.
// New music linepaint_long (lib/audio_linepaint.py): gentle 4/4 in F – bawu-like free-reed flute lead (new), guzheng-like zither with
// little glissandi (new), plucked upright bass, soft brush snare; new sfx 'paintspray', 'armout', 'stripe'.
const C = require('../lib/common'), T = require('../lib/toet');
const St = require('../lib/story');
const { kitten } = require('../lib/kiki');
const { x, W, H, clamp, ease, lerp, circ, ell, rr, hash, win, INK } = C;
const { drive } = St;
const GY = T.ROAD + 46;
const BX = 120;
const THUMB = !!process.env.THUMBBG, NOTB = a => THUMB ? [] : a;
const TB = [(u, c) => c.bx + 150, (u, c) => c.Tk.by - 262];
const M1 = T.motion([[0, 150], [5, 150], [8, 0]]), STOP = M1.distAt(8);
const blinkAt = (t, off = 0) => (t + off) % 4.2 > 4.05;
const cheeks = (cx, cy, r) => { x.fillStyle = 'rgba(255,110,120,.45)'; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); };
const stroke = (lw = 3, col = INK) => { x.lineWidth = lw; x.strokeStyle = col; x.lineJoin = 'round'; x.lineCap = 'round'; x.stroke(); };
const BLUE = '#4dabf7', BLUED = '#1c7ed6', PAINT = '#ffffff';

// ---------- the zebra crossing ----------
const SX = [596, 556, 516, 476, 436];             // stripe centres, in the order Lina paints them (right to left)
const SW = 24, RY0 = T.ROAD + 5, RY1 = T.ROAD + 65;
const CX0 = 410, CX1 = 622;                        // crossing area (the dashed middle line is painted over)
const NCOL = ['#e03131', '#f08c00', '#2f9e44', '#1c7ed6', '#9c36b5'];
// k[j] = 0..1 how far stripe j is painted (from the far edge to the near edge); glow[j] 0..1
function crossing(k, t, glow = []) {
  x.fillStyle = '#4a5466'; x.fillRect(CX0, T.ROAD + 30, CX1 - CX0, 12);
  SX.forEach((sx, j) => { const kk = k[j] || 0; if (kk <= 0) return;
    const y1 = lerp(RY0, RY1, kk), sk = 6;              // a little slant so the stripes look like they go across the road
    if (glow[j] > 0) { x.fillStyle = `rgba(255,212,59,${(.55 * glow[j]).toFixed(3)})`; x.beginPath(); x.moveTo(sx - SW / 2 - 6 + sk, RY0 - 4); x.lineTo(sx + SW / 2 + 6 + sk, RY0 - 4);
      x.lineTo(sx + SW / 2 + 6 - sk, RY1 + 4); x.lineTo(sx - SW / 2 - 6 - sk, RY1 + 4); x.closePath(); x.fill(); }
    const q = (y1 - RY0) / (RY1 - RY0);
    x.fillStyle = PAINT; x.beginPath(); x.moveTo(sx - SW / 2 + sk, RY0); x.lineTo(sx + SW / 2 + sk, RY0);
    x.lineTo(sx + SW / 2 + sk - 2 * sk * q, y1); x.lineTo(sx - SW / 2 + sk - 2 * sk * q, y1); x.closePath(); x.fill();
    x.strokeStyle = 'rgba(29,53,87,.25)'; x.lineWidth = 1.5; x.stroke();
  });
}
// a few snowy village houses + a little park with a bench and a snowy tree behind the road
function backdrop(wx) {
  [[-60, '#ffd8a8'], [700, '#d0ebff'], [860, '#ffc9c9'], [1180, '#d3f9d8']].forEach(([hx, col]) => { const px = hx + wx * .9; if (px < -120 || px > W + 120) return;
    x.fillStyle = col; rr(px - 36, 360, 72, 52, 3); x.fill(); stroke(2.5);
    x.fillStyle = '#f8f9fa'; x.beginPath(); x.moveTo(px - 46, 362); x.lineTo(px, 326); x.lineTo(px + 46, 362); x.closePath(); x.fill(); stroke(2.5);
    x.fillStyle = '#ffd43b'; rr(px - 10, 374, 20, 18, 2); x.fill(); stroke(2); });
}
function snowfall(t, a = .35, n = 18) {
  if (a <= 0) return;
  x.save(); x.globalAlpha = a;
  for (let i = 0; i < n; i++) { const sp = 14 + hash(i) * 16, px = (hash(i + 7) * (W + 60) + Math.sin(t * .8 + i) * 14) % (W + 60) - 30, py = ((hash(i + 3) * 600 + t * sp) % 600) - 30;
    circ(px, py, 1.4 + hash(i + 11) * 1.6, 'rgba(255,255,255,.9)'); }
  x.restore();
}
// a little round car that whooshes past in the far lane (cx = centre, faces left)
function littleCar(cx, t) {
  const by = T.ROAD + 22;
  x.save(); x.translate(cx, by); x.lineJoin = 'round';
  x.fillStyle = 'rgba(0,0,0,.15)'; x.beginPath(); x.ellipse(0, 10, 46, 5, 0, 0, 7); x.fill();
  x.fillStyle = '#ff8787'; x.beginPath(); x.moveTo(-46, 0); x.quadraticCurveTo(-48, -20, -26, -22); x.quadraticCurveTo(-14, -44, 10, -44); x.quadraticCurveTo(30, -44, 38, -22);
  x.quadraticCurveTo(48, -20, 46, 0); x.closePath(); x.fill(); stroke(3);
  x.fillStyle = '#d8f3ff'; x.beginPath(); x.moveTo(-20, -24); x.quadraticCurveTo(-10, -40, 8, -40); x.lineTo(8, -24); x.closePath(); x.fill(); stroke(2.5);
  circ(-6, -32, 2.6, INK); circ(3, -32, 2.6, INK);
  [-26, 26].forEach(wx => { circ(wx, 0, 10, INK); circ(wx, 0, 4.5, '#dfe7ef'); });
  x.restore();
  for (let i = 0; i < 4; i++) { x.strokeStyle = 'rgba(255,255,255,.8)'; x.lineWidth = 3; x.lineCap = 'round'; x.beginPath(); x.moveTo(cx + 58 + i * 6, by - 30 + i * 9); x.lineTo(cx + 86 + i * 10, by - 30 + i * 9); x.stroke(); }
}

// ---------- Lina the Line Painter (original design). fx = screen x of her FRONT bumper; she faces LEFT ----------
const LS = .78, LLEN = 250 * LS;
const LF = 650;                                    // where Lina parks (front bumper)
const PIV = fx => [fx + 70 * LS, GY - 150 * LS];   // shoulder of the paint arm on her cab roof
function lina(fx, t, o = {}) {
  const s = LS, bob = o.moving ? Math.sin(t * 11) * 1.2 : 0;
  x.save(); x.translate(fx + LLEN, GY + bob); x.scale(-s, s); x.lineJoin = 'round'; x.strokeStyle = INK; x.lineWidth = 4;
  x.fillStyle = 'rgba(0,0,0,.16)'; x.beginPath(); x.ellipse(125, -2, 130, 8, 0, 0, 7); x.fill();
  x.fillStyle = '#495057'; rr(-4, -42, 252, 22, 7); x.fill(); x.stroke();
  // flat bed with the big white paint drum lying on its side (slowly turning stripes, little blue drip)
  x.fillStyle = BLUED; rr(0, -56, 150, 18, 5); x.fill(); x.stroke();
  x.save(); x.translate(76, -100);
  x.fillStyle = PAINT; rr(-66, -42, 132, 84, 40); x.fill(); x.stroke();
  x.save(); rr(-66, -42, 132, 84, 40); x.clip(); x.strokeStyle = 'rgba(77,171,247,.55)'; x.lineWidth = 8;
  const sp = (t * 18) % 30; for (let k = -6; k < 7; k++) { x.beginPath(); x.moveTo(k * 30 + sp - 40, -46); x.lineTo(k * 30 + sp + 10, 46); x.stroke(); } x.restore();
  x.lineWidth = 4; rr(-66, -42, 132, 84, 40); x.stroke();
  x.fillStyle = BLUE; rr(-70, -10, 140, 20, 8); x.fill(); x.stroke();
  // paint drip on the band
  x.fillStyle = PAINT; x.beginPath(); x.moveTo(-26, 10); x.quadraticCurveTo(-26, 22, -20, 22); x.quadraticCurveTo(-14, 22, -14, 10); x.closePath(); x.fill(); stroke(2.5);
  x.restore();
  // cab
  x.fillStyle = BLUE; x.beginPath(); x.moveTo(156, -40); x.lineTo(156, -124); x.quadraticCurveTo(156, -134, 166, -134); x.lineTo(212, -134);
  x.quadraticCurveTo(228, -134, 234, -114); x.lineTo(248, -70); x.quadraticCurveTo(252, -60, 252, -50); x.lineTo(252, -40); x.closePath(); x.fill(); x.stroke();
  // white zebra stripes on the cab door
  x.save(); x.beginPath(); x.rect(158, -76, 60, 34); x.clip(); x.fillStyle = '#ffffff'; for (let k = 0; k < 5; k++) x.fillRect(160 + k * 13, -76, 7, 34); x.restore();
  x.strokeStyle = INK; x.lineWidth = 2.5; x.beginPath(); x.moveTo(156, -76); x.lineTo(222, -76); x.stroke();
  // amber roof light (gentle glow)
  const gl = .5 + .5 * Math.sin(t * 3.4);
  circ(196, -142, 13, `rgba(255,169,77,${(.25 * gl).toFixed(3)})`); x.fillStyle = '#ffa94d'; rr(188, -146, 16, 11, 5); x.fill(); x.lineWidth = 3; x.stroke();
  x.fillStyle = '#d8f3ff'; x.beginPath(); x.moveTo(170, -122); x.lineTo(212, -122); x.quadraticCurveTo(220, -122, 224, -110); x.lineTo(234, -84); x.lineTo(170, -84); x.closePath(); x.fill(); x.lineWidth = 4; x.stroke();
  // face (eyes look towards her front when look > 0)
  const lk = o.look ?? 2, up = o.lookUp ? -3 : 0, dn = o.lookDown ? 3 : 0;
  if (blinkAt(t, 1.3)) { x.fillStyle = INK; x.fillRect(186, -104, 12, 3); x.fillRect(208, -104, 12, 3); }
  else [192, 214].forEach(ex => { circ(ex + lk, -103 + up + dn, 6.5, INK); circ(ex + lk + 2, -105 + up + dn, 2.2, '#fff'); });
  x.strokeStyle = INK; x.lineWidth = 3; [192, 214].forEach(ex => { x.beginPath(); x.moveTo(ex - 7, -115); x.quadraticCurveTo(ex, -120, ex + 6, -115); x.stroke(); });
  const m = o.mouth || 0; x.strokeStyle = INK; x.lineWidth = 3;
  if (m > .05) { x.fillStyle = INK; x.beginPath(); x.ellipse(236, -56, 7, 3 + m * 5, 0, 0, 7); x.fill(); }
  else { x.beginPath(); x.arc(232, -62, 11, .3, Math.PI - .4); x.stroke(); }
  cheeks(246, -70, 5);
  x.save(); x.translate(186, -58); circ(0, 0, 12, '#2fb36a', INK, 3); T.bolt(0, 0, .5, '#ffd23f'); x.restore();
  circ(250, -46, 5.5, '#fff6b0', INK, 2);
  // wheels
  [40, 110, 206].forEach(wx => { circ(wx, -20, 21, INK); circ(wx, -20, 10, '#dfe7ef');
    x.save(); x.translate(wx, -20); x.rotate(o.roll || 0); x.strokeStyle = INK; x.lineWidth = 3; for (let i = 0; i < 3; i++) { x.rotate(Math.PI * 2 / 3); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 8); x.stroke(); } x.restore(); });
  x.restore();
  // the paint arm: from the cab roof out to the spray head (screen coordinates). arm = { nx, ny } or null (folded on the roof)
  const [px, py] = PIV(fx);
  const a = o.arm || { nx: fx + 40, ny: py - 2, fold: 1 };
  const top = Math.min(py - 4, T.ROAD - 76);
  x.lineCap = 'round'; x.lineJoin = 'round';
  // shoulder block
  x.fillStyle = '#fab005'; rr(px - 12, py - 10, 24, 14, 4); x.fill(); stroke(3);
  if (a.fold) { x.beginPath(); x.moveTo(px, py - 6); x.lineTo(a.nx, py - 6); stroke(11); x.beginPath(); x.moveTo(px, py - 6); x.lineTo(a.nx, py - 6); stroke(6, '#ffd43b');
    x.fillStyle = '#ffd43b'; rr(a.nx - 8, py - 14, 16, 14, 4); x.fill(); stroke(3); return; }
  const path = () => { x.beginPath(); x.moveTo(px, py - 4); x.lineTo(px, top); x.lineTo(a.nx, top); x.lineTo(a.nx, a.ny - 12); };
  path(); stroke(11); path(); stroke(6, '#ffd43b');
  // telescope joints
  [[px, top], [a.nx, top]].forEach(([jx, jy]) => circ(jx, jy, 6, '#fab005', INK, 2.5));
  // spray head
  x.fillStyle = '#ffd43b'; rr(a.nx - 9, a.ny - 16, 18, 14, 4); x.fill(); stroke(3);
  x.fillStyle = INK; rr(a.nx - 4, a.ny - 4, 8, 5, 2); x.fill();
  if (a.spray) for (let i = 0; i < 16; i++) { const q = (t * 3 + hash(i)) % 1, ang = Math.PI / 2 + (hash(i + 5) - .5) * 1.1;
    circ(a.nx + Math.cos(ang) * 18 * q, a.ny + Math.sin(ang) * 10 * q, 1.4 + 1.4 * (1 - q), `rgba(255,255,255,${(.9 * (1 - q)).toFixed(2)})`); }
}

// ---------- layout + timings ----------
const KX = 390, KY = T.ROAD - 4, KS = .82;      // Kiki waits at the far edge of the road
const KB = [KX + 20, 318];                         // Kiki's bubble
const LB = [LF + 110, 290];                        // Lina's bubble
const CY = [1.0, 7.8, 14.6, 21.4, 28.2];           // start of each stripe in shot 2
const AOUT = 1.4, SP0 = 1.6, SP1 = 4.6;            // arm out, spray start, spray end (relative to CY)
function shot2(u) {          // -> { k[5], arm }
  const k = [0, 0, 0, 0, 0]; let arm = { nx: LF + 40, ny: 0, fold: 1 };
  const restX = j => j ? SX[j - 1] : LF + 40;
  CY.forEach((c, j) => {
    if (u < c) return;
    const mk = ease(clamp((u - c) / AOUT)), sk = clamp((u - c - SP0) / (SP1 - SP0));
    k[j] = ease(sk);
    const nx = lerp(restX(j), SX[j], mk);
    const ny = u < c + SP0 ? lerp(j ? RY1 : RY0 - 30, RY0, mk) : lerp(RY0, RY1, ease(sk));
    arm = { nx, ny: j === 0 && u < c + SP0 ? lerp(RY0 - 30, RY0, mk) : ny, spray: sk > 0 && sk < 1 };
    if (j === 0 && u < c + AOUT * .5) arm.fold = 0;
  });
  return { k, arm };
}
const ALL = [1, 1, 1, 1, 1];
// a still stage on the village road (Toet parked at BX)
const stage = (o = {}) => drive({ segs: [[0, 0], [60, 0]], dist0: STOP, bx: o.bx ?? BX, noLeaves: true, near: 'trees', snow: 1, noLight: true, skyP: .1,
  behind: () => backdrop(0),
  onRoad: (u, c) => crossing(o.k ? o.k(u) : [0, 0, 0, 0, 0], c.t, o.glow ? o.glow(u) : []),
  beforeTruck: (u, c) => { if (o.back) o.back(u, c); },
  truck: (u, c) => Object.assign({ happy: true }, o.truck ? o.truck(u, c) : {}),
  front: (u, c) => { if (o.scene) o.scene(u, c); if (o.kiki) o.kiki(u, c); snowfall(c.t); } });
const kikiStill = (u, c, o = {}) => kitten(o.x ?? KX, o.y ?? KY, c.t, KS, Object.assign({ mouth: c.talk('kiki'), look: 1, tail: 2.4 }, o));

// recap: the crossing with numbers 1–5 + Look left, look right!
function recap(u, t) {
  const ov = clamp((u - .4) / .5) * clamp((12.4 - u) / .5); if (ov <= 0) return;
  x.fillStyle = `rgba(245,248,255,${(.95 * ov).toFixed(3)})`; x.fillRect(0, 0, W, H);
  x.save(); x.globalAlpha = ov;
  x.fillStyle = '#fff'; x.strokeStyle = INK; x.lineWidth = 4; rr(200, 150, 560, 250, 26); x.fill(); x.stroke();
  x.fillStyle = '#4a5466'; rr(240, 200, 480, 120, 10); x.fill();
  for (let j = 0; j < 5; j++) { const k = clamp((u - (1.4 + j * 1.0)) / .3); if (k <= 0) continue;
    const cx = 290 + j * 95, pop = 1 + .15 * Math.sin(clamp((u - 1.4 - j) / .5) * Math.PI);
    x.save(); x.globalAlpha *= k; x.translate(cx, 260); x.scale(pop, pop);
    x.fillStyle = '#fff'; x.beginPath(); x.moveTo(-24 + 10, -56); x.lineTo(24 + 10, -56); x.lineTo(24 - 10, 56); x.lineTo(-24 - 10, 56); x.closePath(); x.fill(); x.restore();
    C.bigText(String(j + 1), cx, 360, k, 50, NCOL[j]); }
  x.restore();
}
function dots(s, y, col) { return ['•', '• •', '• • •'].map((d, k) => [d, s + .8 + k * .8, s + 3.4, W / 2, y, 60, col]); }

St.episode({
  title: ["Toet's Helper Friends", 60], sub: 'Lina the Line Painter', accent: '#1c7ed6',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'linepaint', shift: 0 },
  thumb: ['Lina the Line Painter', 'Count the stripes!'],
  shots: [
    // 0 – Toet arrives in the village; Kiki wants to cross; a little car whooshes past; no crossing
    { d: 24, draw: (u, c) => {
        const carX = lerp(1080, -160, clamp((u - 11.6) / 2.2));
        drive({ segs: [[0, 150], [5, 150], [8, 0], [60, 0]], bx: BX, noLeaves: true, near: 'trees', snow: 1, noLight: true, skyP: .1,
          behind: (uu, cc) => backdrop(-(cc.dist - STOP)),
          onRoad: (uu, cc) => { },
          beforeTruck: (uu, cc) => { const wx = -(cc.dist - STOP);
            kitten(KX + wx, KY, cc.t, KS, { mouth: cc.talk('kiki'), worried: uu > 12 && uu < 19, look: uu > 11.6 && uu < 14 ? 1 : -1, tail: uu > 19 ? 6 : 2.4 });
            if (uu > 11.6 && uu < 13.9) littleCar(carX, cc.t); },
          truck: uu => ({ happy: uu < 11 || uu > 19 }),
          front: (uu, cc) => snowfall(cc.t) })(u, c);
      },
      says: NOTB([['toet', "Hi! I'm Little Truck Toet!", 5.2, 8.4, ...TB],
             ['kiki', 'I want to cross the road!', 8.6, 11.4, ...KB, 26],
             ['toet', 'Wait, Kiki! Cars drive here.', 13.8, 16.8, ...TB],
             ['kiki', 'Where can I cross?', 17.0, 19.6, ...KB, 26]]),
      big: NOTB([['We need a helper!', 20.0, 23.6, W / 2, 70, 54, BLUED]]),
      sfx: [[1.5, 'honk', .5], [9.0, 'meow', .3, -.1], [11.7, 'whoosh', .35, .3], [17.2, 'meow:1.1', .25, -.1], [20.2, 'honk', .4], [20.9, 'honk', .35]] },

    // 1 – Lina the Line Painter drives in: "I paint lines on the road!"
    { d: 24, draw: stage({
        scene: (u, c) => {
          const k = ease(clamp((u - .3) / 5.0)), fx = lerp(1000, LF, k), mov = u > .3 && u < 5.3;
          const glow = u > 9.6 && u < 13.8;
          if (glow) { const g = .5 + .5 * Math.sin(c.t * 4); ell(LF + LLEN * .62, GY - 100 * LS, 76, 56, `rgba(77,171,247,${(.28 * g).toFixed(3)})`); }
          lina(fx, c.t, { moving: mov, roll: fx / 22, mouth: c.talk('lina'), look: 2 });
          if (glow) C.sparkles(LF + LLEN * .62, GY - 110 * LS, c.t, 6, 60, '#74c0fc');
          },
        kiki: (u, c) => kikiStill(u, c, { tail: u > 18 ? 7 : 2.4 }) }),
      says: [['lina', "Hi! I'm Lina the Line Painter!", 5.6, 9.2, ...LB, 26],
             ['toet', 'Can you paint a crossing for Kiki?', 14.2, 17.8, ...TB], ['lina', 'Yes! A zebra crossing!', 18.0, 21.4, ...LB, 26]],
      big: NOTB([['I paint lines on the road!', 9.6, 13.8, W / 2, 70, 50, BLUED]]),
      sfx: [[.6, 'whirr', .2, .6], [5.4, 'bump', .3, .4], [9.8, 'chime:F6', .35, .3], [21.6, 'honk', .3, -.4]] },

    // 2 – five stripes: the arm stretches out, psssh, a white stripe across the road; One! … Five!
    { d: 36, draw: (u, c) => {
        const S2 = shot2(u);
        stage({ k: () => S2.k,
          scene: (uu, cc) => {
            lina(LF, cc.t, { mouth: cc.talk('lina'), look: -1, lookDown: true, arm: S2.arm });
            CY.forEach((cy, j) => { const w = cy + SP1 + .1; if (uu > w && uu < w + 2.0) C.sparkles(SX[j], (RY0 + RY1) / 2, cc.t, 6, 36, '#ffd43b'); });
            },
          kiki: (uu, cc) => kikiStill(uu, cc, { tail: uu > 33 ? 7 : 2.4 }) })(u, c);
      },
      big: NOTB(['One!', 'Two!', 'Three!', 'Four!', 'Five!'].map((w, j) => [w, CY[j] + SP1 + .2, CY[j] + SP1 + 2.9, W / 2, 70, 72, NCOL[j]])),
      says: NOTB([['lina', 'Psssh!', CY[0] + SP0 - .2, CY[0] + SP0 + 2.2, ...LB, 26]]),
      sfx: [...CY.flatMap((cy, j) => [[cy + .1, 'armout', .3, .3], [cy + SP0, 'paintspray:3.0', .45, (SX[j] - 480) / 600], [cy + SP1 + .25, 'stripe:' + ['F5', 'G5', 'A5', 'C6', 'D6'][j], .5, 0]])] },

    // 3 – How many stripes? … Five! The stripes glow one by one and get their numbers
    { d: 19, draw: (u, c) => {
        const gl = [0, 1, 2, 3, 4].map(j => { const a = 5.6 + (4 - j) * .55; return u > a && u < 9.4 ? clamp((u - a) / .2) : 0; });
        stage({ k: () => ALL, glow: () => gl,
          scene: (uu, cc) => {
            lina(LF, cc.t, { mouth: cc.talk('lina'), look: -2, arm: { nx: LF + 40, fold: 1 } });
            SX.slice().reverse().forEach((sx, r) => { const j = 4 - r; if (gl[j] > 0) C.bigText(String(r + 1), sx + 6, RY0 - 20, 1, 34, NCOL[r]); });
            },
          kiki: (uu, cc) => kitten(KX, KY - (uu > 6 && uu < 8 ? Math.abs(Math.sin((uu - 6) * 5)) * 14 : 0), cc.t, KS, { mouth: cc.talk('kiki'), look: 1, tail: uu > 6 ? 7 : 2.4 }) })(u, c);
      },
      big: NOTB([['How many stripes?', 1.0, 5.2, W / 2, 62, 46, BLUED], ...dots(1.0, 120, BLUED),
                 ['Five!', 5.6, 9.4, W / 2, 70, 72, '#9c36b5']]),
      says: [['lina', 'Five white stripes!', 9.8, 13.2, ...LB, 26], ['kiki', 'Stripes like a zebra!', 13.6, 17.6, ...KB, 26]],
      sfx: [[1.8, 'tick', .3], [2.6, 'tick', .3], [3.4, 'tick', .3], ...[0, 1, 2, 3, 4].map(r => [5.6 + r * .55, 'stripe:' + ['F5', 'G5', 'A5', 'C6', 'D6'][r], .4, (SX[4 - r] - 480) / 600]), [8.6, 'tada', .35], [14.0, 'meow:1.2', .25, -.1]] },

    // 4 – crossing safely: Toet waits, Kiki looks left, looks right, and crosses; Lina drives off to paint more lines
    { d: 26, draw: (u, c) => {
        const wk = ease(clamp((u - 9.6) / 1.6)), dk = ease(clamp((u - 11.4) / 4.0)), lk = ease(clamp((u - 20.2) / 4.0));
        const kx = lerp(KX, 516, wk), ky = lerp(KY, T.ROAD + 88, dk), walking = (u > 9.6 && u < 11.2) || (u > 11.4 && u < 15.4);
        const look = u > 4.2 && u < 6.8 ? -1 : u > 6.8 && u < 9.4 ? 1 : 1;
        stage({ k: () => ALL,
          scene: (uu, cc) => { if (lk < 1) lina(lerp(LF, 1000, lk), cc.t, { mouth: cc.talk('lina'), look: -2, moving: lk > 0, roll: -lk * 40, arm: { nx: lerp(LF, 1000, lk) + 40, fold: 1 } }); },
          kiki: (uu, cc) => kitten(kx, ky - (walking ? Math.abs(Math.sin(uu * 9)) * 4 : 0), cc.t, KS, { mouth: cc.talk('kiki'), look, tail: uu > 15.4 ? 7 : 2.4 }) })(u, c);
      },
      says: [['toet', 'I stop and wait for you!', .6, 3.8, ...TB], ['kiki', 'Thank you, Lina! Thank you, Toet!', 15.8, 19.4, 560, 318, 26],
             ['lina', 'Off to paint more lines!', 19.8, 23.0, ...LB, 26]],
      big: NOTB([['Look left…', 4.2, 6.8, W / 2, 70, 56, BLUED], ['…look right!', 6.8, 9.4, W / 2, 70, 56, BLUED], ['Now we can cross!', 9.8, 13.6, W / 2, 70, 54, '#2f9e44']]),
      sfx: [[4.3, 'swish', .25, -.4], [6.9, 'swish', .25, .4], [9.9, 'chime:C6', .35], [10.0, 'tiptoe', .3, 0], [12.0, 'tiptoe', .3, 0], [14.0, 'tiptoe', .3, 0], [16.0, 'meow:1.2', .25, .1],
            [20.4, 'beep', .25, .5], [21.2, 'beep', .25, .6], [22.4, 'honk', .25, .7]] },

    // 5 – recap: the crossing, 1–5, look left and right
    { d: 13, draw: (u, c) => {
        stage({ k: () => ALL, kiki: (uu, cc) => kitten(516, T.ROAD + 88, cc.t, KS, { look: 1 }) })(u, c);
        recap(u, c.t);
      },
      big: NOTB([['Count the stripes!', .8, 12.2, W / 2, 84, 56, BLUED], ['Look left, look right!', 7.0, 12.2, W / 2, 462, 46, '#2f9e44']]),
      sfx: [0, 1, 2, 3, 4].map(j => [1.4 + j, 'stripe:' + ['F5', 'G5', 'A5', 'C6', 'D6'][j], .45, (j - 2) / 4]).concat([[7.1, 'chime:F6', .35]]) },

    // 6 – bye-bye: Kiki waves from the park side, Toet drives on over the new zebra crossing (all gone before the subscribe pill)
    { d: 14, draw: (u, c) => {
        stage({ k: () => ALL, bx: () => lerp(BX, 1300, ease(clamp((u - 5.6) / 4.0))),
          kiki: (uu, cc) => kitten(516, T.ROAD + 88 - (uu > 3 && uu < 5 ? Math.abs(Math.sin((uu - 3) * 5)) * 12 : 0), cc.t, KS, { mouth: cc.talk('kiki'), look: -1, tail: 8 }),
          truck: uu => ({ moving: uu > 5.6 }) })(u, c);
      },
      says: [['kiki', 'Bye-bye, Toet!', .6, 3.0, 560, 318, 26], ['toet', 'Bye-bye!', 3.2, 5.4, ...TB]],
      sfx: [[.8, 'meow:1.2', .25, .1], [3.4, 'honk', .3], [5.8, 'honk', .3], [7.0, 'twinkle:F6', .3]] },
  ],
});
