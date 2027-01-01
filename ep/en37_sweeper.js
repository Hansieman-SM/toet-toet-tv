// Little Truck Toet – Toet's Helper Friends: Suzy the Street Sweeper (English story episode, approved "Helper Friends" idea).
// New Year's morning in the snowy village: after the party the village road is full of colourful confetti and curly streamers.
// Kiki the kitten: "Happy New Year, Toet!" – "Oh no, the road is so messy!" (big "Messy!"). "We need a helper!"
// Suzy the Street Sweeper (new character, original design: a mint-green ELECTRIC street sweeper – lightning badge, no exhaust,
// a round cab with a big windscreen face, a hopper with a little window that fills up with the confetti she collects, two round
// yellow brushes that spin under her front, a tiny water sprayer) drives in sweeping: "I sweep the road clean!"
// Swish, swish – the brushes spin, the confetti swirls into the hopper; behind her the road is clean and shiny.
// Question with a 3-dot pause: "Is the road messy or clean?" – "Clean!" (sparkles). Kiki: "So shiny!" Toet: "Thank you, Suzy!"
// Suzy: "We tidy up together!" and backs away with three friendly beeps. Recap card MESSY / CLEAN, bye-bye.
// Learning moments: the opposites messy / clean, tidying up together, saying thank you.
// New music sweeper_long (lib/audio_sweeper.py, SAMPLED): 4/4 in G at 100 bpm – steel drums / ocarina lead, clean guitar off-beats,
// fretless bass, congas + cabasa; new sfx 'sweep', 'gulp', 'backup'.
const C = require('../lib/common'), T = require('../lib/toet');
const St = require('../lib/story');
const { kitten } = require('../lib/kiki');
const { x, W, H, clamp, ease, lerp, circ, ell, rr, hash, INK } = C;
const { drive } = St;
const GY = T.ROAD + 46;
const BX = 120;
const THUMB = !!process.env.THUMBBG, NOTB = a => THUMB ? [] : a;
const TB = [(u, c) => c.bx + 150, (u, c) => c.Tk.by - 262];
const M1 = T.motion([[0, 150], [5, 150], [8, 0]]), STOP = M1.distAt(8);
const blinkAt = (t, off = 0) => (t + off) % 4.2 > 4.05;
const cheeks = (cx, cy, r) => { x.fillStyle = 'rgba(255,110,120,.45)'; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); };
const stroke = (lw = 3, col = INK) => { x.lineWidth = lw; x.strokeStyle = col; x.lineJoin = 'round'; x.lineCap = 'round'; x.stroke(); };
const MINT = '#63e6be', MINTD = '#0ca678', MINTL = '#c3fae8';
const CONF = ['#e03131', '#fab005', '#1c7ed6', '#2f9e44', '#e64980', '#f76707', '#7048e8'];

// ---------- confetti + streamers on the road (x 390..950) ----------
const PIECES = [];
for (let i = 0; i < 150; i++) PIECES.push({ px: 396 + hash(i * 3 + 1) * 554, py: T.ROAD + 6 + hash(i * 7 + 2) * 60, r: hash(i + 9) * 6.3,
  col: CONF[i % CONF.length], kind: hash(i * 5 + 4) < .3 ? 'dot' : 'rect', s: 1.15 + hash(i + 33) * .7 });
const STREAM = [];
for (let i = 0; i < 9; i++) STREAM.push({ px: 426 + i * 60 + hash(i + 50) * 26, py: T.ROAD + 16 + hash(i + 60) * 44, col: CONF[(i * 3) % CONF.length], w: 34 + hash(i + 70) * 16 });
const NPC = PIECES.length + STREAM.length;
// clearX: everything right of this x has been swept away (Suzy sweeps from right to left)
function confetti(clearX, t, shine = 0) {
  let left = 0;
  STREAM.forEach(s => { if (s.px > clearX) return; left++;
    x.beginPath(); x.moveTo(s.px - s.w / 2, s.py);
    for (let k = 1; k <= 12; k++) { const q = k / 12; x.lineTo(s.px - s.w / 2 + q * s.w, s.py + Math.sin(q * Math.PI * 3 + s.px) * 5); }
    x.lineWidth = 4; x.strokeStyle = s.col; x.lineCap = 'round'; x.stroke(); });
  PIECES.forEach(p => { if (p.px > clearX) return; left++;
    x.fillStyle = p.col;
    if (p.kind === 'dot') { x.beginPath(); x.ellipse(p.px, p.py, 3.2 * p.s, 2.2 * p.s, 0, 0, 7); x.fill(); }
    else { x.save(); x.translate(p.px, p.py); x.rotate(p.r); x.fillRect(-4 * p.s, -2 * p.s, 8 * p.s, 4 * p.s); x.restore(); } });
  // the clean road gets a soft shine
  if (shine > 0 && clearX < W) {
    const a0 = Math.max(clearX, 380);
    x.save(); x.globalAlpha = .22 * shine; x.fillStyle = '#ffffff';
    for (let k = 0; k < 4; k++) { const sx = a0 + 60 + k * 140 + Math.sin(t * .8 + k) * 6; if (sx > W - 20) break; x.fillRect(sx, T.ROAD + 14 + (k % 2) * 24, 60, 4); }
    x.restore();
  }
  return left;
}
// a few snowy village houses with New Year garlands behind the road
function backdrop() {
  [[-60, '#ffd8a8'], [430, '#e5dbff'], [700, '#d0ebff'], [980, '#ffc9c9']].forEach(([px, col]) => { if (px < -120 || px > W + 120) return;
    x.fillStyle = col; rr(px - 36, 360, 72, 52, 3); x.fill(); stroke(2.5);
    x.fillStyle = '#f8f9fa'; x.beginPath(); x.moveTo(px - 46, 362); x.lineTo(px, 326); x.lineTo(px + 46, 362); x.closePath(); x.fill(); stroke(2.5);
    x.fillStyle = '#ffd43b'; rr(px - 10, 374, 20, 18, 2); x.fill(); stroke(2); });
  // garland of little flags between the houses
  x.strokeStyle = 'rgba(29,53,87,.6)'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(466, 352); x.quadraticCurveTo(565, 376, 664, 352); x.stroke();
  for (let k = 0; k < 7; k++) { const q = (k + .5) / 7, fx = 466 + q * 198, fy = 352 + 4 * 24 * q * (1 - q);
    x.fillStyle = CONF[k]; x.beginPath(); x.moveTo(fx - 7, fy); x.lineTo(fx + 7, fy); x.lineTo(fx, fy + 13); x.closePath(); x.fill(); }
}
function snowfall(t, a = .3, n = 14) {
  x.save(); x.globalAlpha = a;
  for (let i = 0; i < n; i++) { const sp = 14 + hash(i) * 16, px = (hash(i + 7) * (W + 60) + Math.sin(t * .8 + i) * 14) % (W + 60) - 30, py = ((hash(i + 3) * 600 + t * sp) % 600) - 30;
    circ(px, py, 1.4 + hash(i + 11) * 1.6, 'rgba(255,255,255,.9)'); }
  x.restore();
}

// ---------- Suzy the Street Sweeper (original design). fx = screen x of her FRONT (brushes); she faces LEFT ----------
const SS = 1.0, SLEN = 206 * SS;
function suzy(fx, t, o = {}) {
  const bob = o.moving ? Math.sin(t * 10) * 1.1 : 0, fill = o.fill || 0;
  x.save(); x.translate(fx, GY + bob); x.scale(SS, SS); x.lineJoin = 'round'; x.strokeStyle = INK; x.lineWidth = 4;
  x.fillStyle = 'rgba(0,0,0,.16)'; x.beginPath(); x.ellipse(104, -2, 112, 8, 0, 0, 7); x.fill();
  // chassis
  x.fillStyle = '#495057'; rr(8, -42, 196, 22, 7); x.fill(); x.stroke();
  // hopper at the back with a window that fills up with confetti
  x.fillStyle = MINT; rr(88, -142, 116, 104, 20); x.fill(); x.stroke();
  x.fillStyle = MINTL; rr(104, -126, 84, 52, 12); x.fill(); x.stroke();
  if (fill > 0) { x.save(); rr(104, -126, 84, 52, 12); x.clip(); const top = -74 - 50 * fill;
    for (let i = 0; i < 90; i++) { const cx = 106 + hash(i + 300) * 80, cy = -76 - hash(i + 400) * 50; if (cy < top) continue;
      x.fillStyle = CONF[i % CONF.length]; x.fillRect(cx - 3, cy - 2, 6, 4); }
    x.restore(); x.lineWidth = 4; rr(104, -126, 84, 52, 12); x.stroke(); }
  x.strokeStyle = MINTD; x.lineWidth = 3; x.beginPath(); x.moveTo(92, -62); x.lineTo(200, -62); x.stroke();
  x.save(); x.translate(176, -52); circ(0, 0, 9, '#2fb36a', INK, 2.5); T.bolt(0, 0, .4, '#ffd23f'); x.restore();
  // round cab at the front
  x.strokeStyle = INK; x.lineWidth = 4; x.fillStyle = MINT;
  x.beginPath(); x.moveTo(84, -40); x.lineTo(84, -124); x.quadraticCurveTo(84, -136, 72, -136); x.lineTo(40, -136);
  x.quadraticCurveTo(18, -136, 12, -110); x.lineTo(6, -64); x.quadraticCurveTo(4, -48, 10, -40); x.closePath(); x.fill(); x.stroke();
  // amber roof light
  const gl = .5 + .5 * Math.sin(t * 3.6);
  circ(54, -144, 13, `rgba(255,169,77,${(.28 * gl).toFixed(3)})`); x.fillStyle = '#ffa94d'; rr(46, -148, 16, 11, 5); x.fill(); x.lineWidth = 3; x.stroke();
  // big windscreen with the face
  x.fillStyle = '#d8f3ff'; x.beginPath(); x.moveTo(24, -124); x.lineTo(72, -124); x.lineTo(72, -86); x.lineTo(16, -86); x.quadraticCurveTo(18, -112, 24, -124); x.closePath(); x.fill(); x.lineWidth = 4; x.stroke();
  const lk = o.look ?? -2, dn = o.lookDown ? 3 : 0;
  if (blinkAt(t, 2.1)) { x.fillStyle = INK; x.fillRect(30, -106, 12, 3); x.fillRect(52, -106, 12, 3); }
  else [36, 58].forEach(ex => { circ(ex + lk, -105 + dn, 6.5, INK); circ(ex + lk - 2, -107 + dn, 2.2, '#fff'); });
  x.strokeStyle = INK; x.lineWidth = 3; [36, 58].forEach(ex => { x.beginPath(); x.moveTo(ex - 6, -117); x.quadraticCurveTo(ex, -122, ex + 7, -117); x.stroke(); });
  const m = o.mouth || 0;
  if (m > .05) { x.fillStyle = INK; x.beginPath(); x.ellipse(30, -62, 7, 3 + m * 5, 0, 0, 7); x.fill(); }
  else { x.beginPath(); x.arc(32, -68, 11, .4, Math.PI - .3); x.stroke(); }
  cheeks(16, -74, 5); cheeks(54, -74, 5);
  circ(8, -48, 5.5, '#fff6b0', INK, 2);
  // wheels
  [54, 166].forEach(wx => { circ(wx, -20, 20, INK); circ(wx, -20, 9.5, '#dfe7ef');
    x.save(); x.translate(wx, -20); x.rotate(o.roll || 0); x.strokeStyle = INK; x.lineWidth = 3; for (let i = 0; i < 3; i++) { x.rotate(Math.PI * 2 / 3); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 8); x.stroke(); } x.restore(); });
  // the round brush under the front (a flat disc seen from the side, bristles turning)
  const down = o.brushUp ? -10 : 0, rot = o.spin ? t * 9 : 0;
  x.strokeStyle = INK; x.lineWidth = 4; x.beginPath(); x.moveTo(26, -40); x.lineTo(14, -12 + down); x.stroke();
  x.save(); x.translate(12, -6 + down);
  x.fillStyle = '#fab005'; x.beginPath(); x.ellipse(0, 0, 26, 8, 0, 0, 7); x.fill(); x.lineWidth = 3; x.stroke();
  x.strokeStyle = 'rgba(29,53,87,.55)'; x.lineWidth = 2;
  for (let k = 0; k < 8; k++) { const a = rot + k * Math.PI / 4; x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(a) * 24, Math.sin(a) * 7); x.stroke(); }
  circ(0, -1, 5, '#868e96', INK, 2);
  x.restore();
  // little water sprayer
  x.fillStyle = '#74c0fc'; rr(2, -34, 10, 7, 3); x.fill(); x.lineWidth = 2.5; x.stroke();
  x.restore();
  if (o.spin) {   // confetti swirling up into the brush + fine water drops
    for (let i = 0; i < 12; i++) { const q = (t * 1.6 + hash(i + 80)) % 1, ang = q * 6 + i;
      const cx = fx + 10 * SS + Math.cos(ang) * 22 * (1 - q), cy = GY - 8 - q * 30;
      x.fillStyle = CONF[i % CONF.length]; x.globalAlpha = 1 - q; x.fillRect(cx - 3, cy - 2, 6, 4); x.globalAlpha = 1; }
    for (let i = 0; i < 6; i++) { const q = (t * 2.2 + hash(i + 90)) % 1; circ(fx - 4 - q * 22, GY - 28 * SS + q * 14, 1.8, `rgba(116,192,252,${(.9 * (1 - q)).toFixed(2)})`); }
  }
}

// ---------- layout + timings ----------
const KX = 870, KY = T.ROAD - 4, KS = .82;      // Kiki on the far pavement, right
const KB = [840, 318];
const SF = 600, SE = 380;                        // Suzy parks with her front at SF after arriving, ends sweeping at SE
const SB = f => [f + 100, 276];
const stage = (o = {}) => drive({ segs: [[0, 0], [60, 0]], dist0: STOP, bx: o.bx ?? BX, noLeaves: true, near: 'trees', snow: 1, noLight: true, skyP: .1,
  behind: () => backdrop(),
  onRoad: (u, c) => confetti(o.clear ? o.clear(u) : 9999, c.t, o.shine ? o.shine(u) : 0),
  beforeTruck: (u, c) => { if (o.kiki) o.kiki(u, c); if (o.scene) o.scene(u, c); },
  truck: (u, c) => Object.assign({ happy: true }, o.truck ? o.truck(u, c) : {}),
  front: (u, c) => snowfall(c.t) });
const kikiStill = (u, c, o = {}) => kitten(o.x ?? KX, o.y ?? KY, c.t, KS, Object.assign({ mouth: c.talk('kiki'), look: -1, tail: 2.4 }, o));
const fillAt = cx => { let n = 0; PIECES.forEach(p => { if (p.px > cx) n++; }); STREAM.forEach(s => { if (s.px > cx) n++; }); return n / NPC; };

// recap card: MESSY road / CLEAN road
function recap(u, t) {
  const ov = clamp((u - .3) / .5) * clamp((12.4 - u) / .5); if (ov <= 0) return;
  x.fillStyle = `rgba(245,248,255,${(.95 * ov).toFixed(3)})`; x.fillRect(0, 0, W, H);
  x.save(); x.globalAlpha = ov;
  [[120, 'Messy', '#e8590c', 1.0], [500, 'Clean', '#0ca678', 4.2]].forEach(([px, word, col, a0], side) => {
    const k = clamp((u - a0) / .5); if (k <= 0) return;
    x.save(); x.globalAlpha *= k;
    x.fillStyle = '#fff'; x.strokeStyle = INK; x.lineWidth = 4; rr(px, 150, 340, 220, 24); x.fill(); x.stroke();
    x.fillStyle = '#4a5466'; rr(px + 24, 210, 292, 100, 10); x.fill();
    x.fillStyle = '#f1f3f5'; for (let k2 = 0; k2 < 4; k2++) x.fillRect(px + 40 + k2 * 74, 256, 40, 7);
    if (side === 0) for (let i = 0; i < 46; i++) { x.fillStyle = CONF[i % CONF.length]; x.save(); x.translate(px + 36 + hash(i + 600) * 268, 218 + hash(i + 700) * 84); x.rotate(hash(i) * 6); x.fillRect(-5, -2.5, 10, 5); x.restore(); }
    else { C.sparkles(px + 170, 260, t, 7, 110, '#ffd43b'); x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(px + 60, 228, 90, 5); x.fillRect(px + 190, 288, 90, 5); }
    x.restore();
    C.bigText(word, px + 170, 420, k, 56, col);
  });
  x.restore();
}
function dots(s, y, col) { return ['•', '• •', '• • •'].map((d, k) => [d, s + .8 + k * .8, s + 3.4, W / 2, y, 60, col]); }

St.episode({
  title: ["Toet's Helper Friends", 60], sub: 'Suzy the Street Sweeper', accent: '#0ca678',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'sweeper', shift: 0 },
  thumb: ['Suzy the Street Sweeper', 'Messy or clean?'],
  shots: [
    // 0 – New Year's morning: Toet arrives, Kiki says Happy New Year, the road is full of confetti – messy!
    { d: 25, draw: (u, c) => {
        drive({ segs: [[0, 150], [5, 150], [8, 0], [60, 0]], bx: BX, noLeaves: true, near: 'trees', snow: 1, noLight: true, skyP: .1,
          behind: () => backdrop(),
          onRoad: (uu, cc) => confetti(9999, cc.t),
          beforeTruck: (uu, cc) => kitten(KX, KY - (uu > 8.6 && uu < 10.4 ? Math.abs(Math.sin((uu - 8.6) * 5)) * 12 : 0), cc.t, KS,
            { mouth: cc.talk('kiki'), worried: uu > 12.6 && uu < 19, look: -1, tail: uu > 8.6 && uu < 12 ? 6 : 2.4 }),
          truck: uu => ({ happy: uu < 12.6 || uu > 20 }),
          front: (uu, cc) => snowfall(cc.t) })(u, c);
      },
      says: NOTB([['toet', "Hi! I'm Little Truck Toet!", 5.2, 8.4, ...TB],
             ['kiki', 'Happy New Year, Toet!', 8.6, 11.4, ...KB, 26],
             ['toet', 'Happy New Year, Kiki!', 11.6, 14.2, ...TB],
             ['kiki', 'Oh no! Look at the road!', 14.4, 17.2, ...KB, 26]]),
      big: NOTB([['Messy!', 17.4, 20.6, W / 2, 70, 72, '#e8590c'], ['We need a helper!', 21.0, 24.6, W / 2, 70, 54, MINTD]]),
      sfx: [[1.5, 'honk', .5], [8.9, 'meow', .3, .5], [11.8, 'honk', .35], [14.6, 'meow:0.9', .25, .5], [17.5, 'boing', .3], [21.2, 'honk', .4], [21.9, 'honk', .35]] },

    // 1 – Suzy drives in from the right, already sweeping: "I sweep the road clean!"
    { d: 24, draw: (u, c) => {
        const k = ease(clamp((u - .3) / 6.5)), fx = lerp(1010, SF, k), mov = u > .3 && u < 6.8;
        stage({ clear: () => fx,
          scene: (uu, cc) => {
            const glow = uu > 10.4 && uu < 14.4;
            if (glow) { const g = .5 + .5 * Math.sin(cc.t * 4); ell(SF + SLEN * .5, GY - 80 * SS, 90, 60, `rgba(99,230,190,${(.3 * g).toFixed(3)})`); }
            suzy(fx, cc.t, { moving: mov, spin: mov, roll: -fx / 20, mouth: cc.talk('suzy'), fill: fillAt(fx) });
            if (glow) C.sparkles(SF + SLEN * .5, GY - 90 * SS, cc.t, 6, 70, '#96f2d7');
          },
          kiki: (uu, cc) => kikiStill(uu, cc, { tail: uu > 18 ? 7 : 2.4 }) })(u, c);
      },
      says: [['suzy', "Hi! I'm Suzy the Street Sweeper!", 7.0, 10.2, ...SB(SF), 26],
             ['toet', 'Can you help us, Suzy?', 14.8, 17.8, ...TB], ['suzy', "Yes! Let's tidy up!", 18.2, 21.6, ...SB(SF), 26]],
      big: NOTB([['I sweep the road clean!', 10.4, 14.4, W / 2, 70, 50, MINTD]]),
      sfx: [[.5, 'sweep:6.4', .45, .6], [2.2, 'gulp', .2, .5], [4.6, 'gulp', .2, .4], [6.9, 'bump', .25, .3], [10.6, 'chime:G6', .35, .2], [21.8, 'honk', .3, -.4]] },

    // 2 – swish, swish: Suzy sweeps slowly to the left, the confetti swirls into her hopper, the road behind her is clean
    { d: 24, draw: (u, c) => {
        const k = ease(clamp((u - 1.0) / 18)), fx = lerp(SF, SE, k), mov = u > 1.0 && u < 19;
        stage({ clear: () => fx, shine: () => clamp((u - 2) / 3),
          scene: (uu, cc) => suzy(fx, cc.t, { moving: mov, spin: mov, roll: -fx / 20, mouth: cc.talk('suzy'), fill: fillAt(fx), lookDown: mov }),
          kiki: (uu, cc) => kitten(KX, KY - (uu > 20 && uu < 22 ? Math.abs(Math.sin((uu - 20) * 5)) * 12 : 0), cc.t, KS, { mouth: cc.talk('kiki'), look: -1, tail: uu > 19 ? 7 : 2.4 }) })(u, c);
      },
      big: NOTB([['Swish, swish!', 2.0, 6.0, W / 2, 70, 64, MINTD], ['Swish, swish!', 11.0, 15.0, W / 2, 70, 64, MINTD]]),
      says: [['suzy', 'All the confetti in my box!', 16.0, 19.4, ...SB(SE), 26], ['kiki', 'Wow!', 20.0, 22.6, ...KB, 26]],
      sfx: [[1.0, 'sweep:18.0', .5, .2], [3.0, 'gulp', .2, .2], [6.5, 'gulp', .2, .1], [10.0, 'gulp', .2, 0], [13.5, 'gulp', .2, -.1], [17.0, 'gulp', .2, -.2], [20.2, 'meow:1.2', .25, .5]] },

    // 3 – Is the road messy or clean? … Clean! Sparkles along the shiny road
    { d: 19, draw: (u, c) => {
        stage({ clear: () => SE, shine: () => 1,
          scene: (uu, cc) => { suzy(SE, cc.t, { mouth: cc.talk('suzy'), fill: 1, look: 2 });
            if (uu > 5.6 && uu < 9.6) [480, 640, 800].forEach((sx, j) => C.sparkles(sx, T.ROAD + 36, cc.t + j, 6, 44, '#ffd43b')); },
          kiki: (uu, cc) => kitten(KX, KY - (uu > 6 && uu < 8 ? Math.abs(Math.sin((uu - 6) * 5)) * 14 : 0), cc.t, KS, { mouth: cc.talk('kiki'), look: -1, tail: uu > 6 ? 7 : 2.4 }) })(u, c);
      },
      big: NOTB([['Is the road messy or clean?', 1.0, 5.2, W / 2, 62, 44, MINTD], ...dots(1.0, 120, MINTD),
                 ['Clean!', 5.6, 9.4, W / 2, 70, 72, '#0ca678']]),
      says: [['kiki', 'So clean and shiny!', 9.8, 13.2, ...KB, 26], ['toet', 'Thank you, Suzy!', 13.6, 17.4, ...TB]],
      sfx: [[1.8, 'tick', .3], [2.6, 'tick', .3], [3.4, 'tick', .3], [5.7, 'twinkle:G6', .35, 0], [6.2, 'twinkle:B6', .3, .3], [6.7, 'twinkle:D7', .3, -.3], [8.4, 'tada', .35], [10.0, 'meow:1.2', .25, .5]] },

    // 4 – tidying up together; Suzy backs away with three friendly beeps
    { d: 17, draw: (u, c) => {
        const bk = ease(clamp((u - 6.8) / 5.5)), fx = lerp(SE, 1040, bk);
        stage({ clear: () => SE, shine: () => 1,
          scene: (uu, cc) => { if (fx < W + 10) suzy(fx, cc.t, { mouth: cc.talk('suzy'), fill: 1, look: 2, moving: bk > 0 && bk < 1, roll: fx / 20 }); },
          kiki: (uu, cc) => kikiStill(uu, cc, { tail: 7 }) })(u, c);
      },
      says: [['suzy', 'We tidy up together!', .6, 4.2, ...SB(SE), 26], ['kiki', 'Bye, Suzy!', 12.6, 15.4, ...KB, 26]],
      big: NOTB([['Beep, beep, beep!', 7.0, 10.6, W / 2, 70, 56, MINTD]]),
      sfx: [[7.0, 'backup', .35, .2], [8.7, 'backup', .3, .5], [13.0, 'meow:1.2', .25, .5]] },

    // 5 – recap: MESSY / CLEAN
    { d: 13, draw: (u, c) => {
        stage({ clear: () => SE, shine: () => 1, kiki: (uu, cc) => kikiStill(uu, cc) })(u, c);
        recap(u, c.t);
      },
      big: NOTB([['Messy or clean?', .8, 12.2, W / 2, 84, 56, MINTD]]),
      sfx: [[1.1, 'boing', .3, -.3], [4.3, 'twinkle:G6', .35, .3], [4.7, 'twinkle:D7', .3, .3]] },

    // 6 – bye-bye: Kiki waves, Toet drives on over the clean road (gone before the subscribe pill)
    { d: 14, draw: (u, c) => {
        stage({ clear: () => SE, shine: () => 1, bx: () => lerp(BX, 1300, ease(clamp((u - 5.6) / 4.0))),
          kiki: (uu, cc) => kitten(KX, KY - (uu > 3 && uu < 5 ? Math.abs(Math.sin((uu - 3) * 5)) * 12 : 0), cc.t, KS, { mouth: cc.talk('kiki'), look: -1, tail: 8 }),
          truck: uu => ({ moving: uu > 5.6 }) })(u, c);
      },
      says: [['kiki', 'Bye-bye, Toet!', .6, 3.0, ...KB, 26], ['toet', 'Bye-bye!', 3.2, 5.4, ...TB]],
      sfx: [[.8, 'meow:1.2', .25, .5], [3.4, 'honk', .3], [5.8, 'honk', .3], [7.0, 'twinkle:G6', .3]] },
  ],
});
