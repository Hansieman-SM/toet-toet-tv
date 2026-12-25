// Little Truck Toet – Toet's Helper Friends: Gus the Gritter (English story episode, approved "Helper Friends" idea).
// A frosty winter morning the day after Christmas. Little Truck Toet (electric) drives along the snowy road, but ahead lie three
// shiny ICE patches. He creeps forward – his wheels spin, he wiggles and slides back: "Whoa! It's slippery!" Kiki the kitten waits
// on the far side of the road. "We need a helper!" Gus the Gritter (new character, original design: an orange ELECTRIC gritter
// truck – lightning badge, no exhaust, a big sand HOPPER with a round level window, a curly sand blower on the roof and chunky
// snow-chain tyres) drives in: "My hopper is FULL of sand! Sand makes ice not slippery." Whoosh – he blows a soft arc of sand onto
// each icy patch, one by one (One! Two! Three!), and every time the sand in his hopper goes down. Question with a 3-dot pause:
// "Is Gus's hopper full or empty?" – "Empty!" Gus reverses away to fill up again, Toet drives safely across the sandy road.
// Recap card: FULL / EMPTY, bye-bye.
// Learning moments: FULL and EMPTY, counting 1-2-3, slippery ice and how sand helps, helping each other.
// New music gritter_long (lib/audio_gritter.py): bouncy 2/4 in G – cuatro-like plucked lead, mbira-like buzzing thumb piano,
// sousaphone-like bass, shaker; new sfx 'sandblow' (blower whoosh + sand patter), 'icecreak', 'hopperthud'.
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
const SAND = '#e0a96d', SANDD = '#b97f45';

// ---------- the three ice patches on the road ----------
const PX = [690, 550, 410];                       // patch order = the order Gus sands them (right to left)
const PY = T.ROAD + 38;
// k = how much sand is on it (0..1)
function patch(px, t, k) {
  x.save();
  x.globalAlpha = 1 - .55 * k;
  ell(px, PY, 56, 15, '#d0ebff', '#74c0fc', 2.5);
  x.fillStyle = 'rgba(255,255,255,.85)'; x.beginPath(); x.ellipse(px - 18, PY - 4, 16, 3.5, -.1, 0, 7); x.fill();
  x.beginPath(); x.ellipse(px + 20, PY + 4, 9, 2.5, -.1, 0, 7); x.fill();
  const tw = .5 + .5 * Math.sin(t * 3 + px);
  if (k < .5) C.sparkles(px + 26, PY - 6, t + px, 2, 10, `rgba(255,255,255,${(.9 * tw * (1 - 2 * k)).toFixed(2)})`);
  x.restore();
  if (k > 0) for (let i = 0; i < 46; i++) { if (hash(i + px) > k) continue; const a = hash(i * 3 + px) * Math.PI * 2, r = Math.sqrt(hash(i * 7 + px));
    circ(px + Math.cos(a) * 52 * r, PY + Math.sin(a) * 13 * r, 1.6 + hash(i + 2) * 1.4, i % 3 ? SAND : SANDD); }
}
// a few snowy fir trees + a little house far behind the road
function backdrop(wx) {
  [[-40, '#ffc9c9'], [880, '#d0ebff'], [1150, '#fff3bf']].forEach(([hx, col]) => { const px = hx + wx * .9; if (px < -120 || px > W + 120) return;
    x.fillStyle = col; rr(px - 36, 360, 72, 52, 3); x.fill(); stroke(2.5);
    x.fillStyle = '#f8f9fa'; x.beginPath(); x.moveTo(px - 46, 362); x.lineTo(px, 326); x.lineTo(px + 46, 362); x.closePath(); x.fill(); stroke(2.5);
    x.fillStyle = '#ffd43b'; rr(px - 10, 374, 20, 18, 2); x.fill(); stroke(2); });
}
function snowfall(t, a = 1, n = 30) {
  if (a <= 0) return;
  x.save(); x.globalAlpha = a;
  for (let i = 0; i < n; i++) { const sp = 18 + hash(i) * 20, px = (hash(i + 7) * (W + 60) + Math.sin(t * .8 + i) * 14) % (W + 60) - 30, py = ((hash(i + 3) * 600 + t * sp) % 600) - 30;
    circ(px, py, 1.6 + hash(i + 11) * 2, 'rgba(255,255,255,.9)'); }
  x.restore();
}

// ---------- the hopper (used on Gus and on the recap cards). Local coords: bottom-left (0,0), 150 wide, 112 high ----------
function hopperBody(lvl, t) {
  const P = [[6, 0], [144, 0], [152, -96], [-2, -96]];
  x.fillStyle = '#ff922b'; x.beginPath(); P.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); x.fill();
  x.save(); x.clip(); x.fillStyle = '#ffd43b'; for (let k = -2; k < 9; k++) { x.beginPath(); x.moveTo(k * 26, 0); x.lineTo(k * 26 + 12, 0); x.lineTo(k * 26 + 2, -12); x.lineTo(k * 26 - 10, -12); x.closePath(); x.fill(); } x.restore();
  x.beginPath(); P.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); stroke(4);
  // sand heap on top (only when (nearly) full)
  if (lvl > .7) { const hk = (lvl - .7) / .3; x.fillStyle = SAND; x.beginPath(); x.moveTo(4, -96); x.quadraticCurveTo(75, -96 - 40 * hk, 146, -96); x.closePath(); x.fill(); stroke(3);
    for (let i = 0; i < 9; i++) circ(24 + i * 13, -100 - Math.sin((i + .5) / 9 * Math.PI) * 26 * hk + 6, 1.6, SANDD); }
  x.fillStyle = '#e8590c'; rr(-6, -104, 164, 12, 5); x.fill(); stroke(3);
  // round level window with the sand inside
  circ(76, -50, 30, '#fff4e6', INK, 3.5);
  x.save(); x.beginPath(); x.arc(76, -50, 27, 0, 7); x.clip();
  const top = -50 + 27 - 54 * lvl, wob = lvl > 0 && lvl < 1 ? Math.sin(t * 2) * 1.5 : 0;
  x.fillStyle = SAND; x.beginPath(); x.moveTo(40, top + wob); x.quadraticCurveTo(76, top - 4 - wob, 112, top + wob); x.lineTo(112, 0); x.lineTo(40, 0); x.closePath(); x.fill();
  for (let i = 0; i < 12; i++) { const py = top + 4 + hash(i) * 50; if (py < -20) circ(52 + hash(i + 4) * 48, py, 1.5, SANDD); }
  x.restore(); circ(76, -50, 27, null, INK, 3);
  x.strokeStyle = 'rgba(29,53,87,.35)'; x.lineWidth = 1.5; [-62, -50, -38].forEach(y => { x.beginPath(); x.moveTo(98, y); x.lineTo(104, y); x.stroke(); });
}

// ---------- Gus the Gritter (original design). fx = screen x of his FRONT bumper; he faces LEFT ----------
const GS = .78, GLEN = 254 * GS;
const nozzleOf = fx => [fx - 6 * GS, GY - 150 * GS];
function gus(fx, t, o = {}) {
  const s = GS, bob = o.moving ? Math.sin(t * 11) * 1.2 : 0;
  x.save(); x.translate(fx + GLEN, GY + bob); x.scale(-s, s); x.lineJoin = 'round'; x.strokeStyle = INK; x.lineWidth = 4;
  x.fillStyle = 'rgba(0,0,0,.16)'; x.beginPath(); x.ellipse(125, -2, 132, 8, 0, 0, 7); x.fill();
  x.fillStyle = '#495057'; rr(-4, -42, 256, 22, 7); x.fill(); x.stroke();
  // hopper on the back
  x.save(); x.translate(2, -40); hopperBody(o.lvl ?? 1, t); x.restore();
  // curly sand blower: pipe from the hopper over the cab roof to the nozzle in front
  x.beginPath(); x.moveTo(150, -132); x.quadraticCurveTo(190, -176, 246, -160); x.quadraticCurveTo(262, -154, 262, -144); stroke(13);
  x.beginPath(); x.moveTo(150, -132); x.quadraticCurveTo(190, -176, 246, -160); x.quadraticCurveTo(262, -154, 262, -144); stroke(7, '#adb5bd');
  x.fillStyle = '#ffd43b'; x.beginPath(); x.moveTo(254, -150); x.lineTo(272, -150); x.lineTo(276, -136); x.lineTo(250, -136); x.closePath(); x.fill(); stroke(3);
  // cab
  x.fillStyle = '#ff922b'; x.beginPath(); x.moveTo(160, -40); x.lineTo(160, -124); x.quadraticCurveTo(160, -134, 170, -134); x.lineTo(214, -134);
  x.quadraticCurveTo(230, -134, 236, -114); x.lineTo(250, -70); x.quadraticCurveTo(254, -60, 254, -50); x.lineTo(254, -40); x.closePath(); x.fill(); x.stroke();
  // amber roof light (gentle glow)
  const gl = .5 + .5 * Math.sin(t * 3.4);
  circ(184, -142, 13, `rgba(255,169,77,${(.25 * gl).toFixed(3)})`); x.fillStyle = '#ffa94d'; rr(176, -146, 16, 11, 5); x.fill(); x.lineWidth = 3; x.stroke();
  x.fillStyle = '#d8f3ff'; x.beginPath(); x.moveTo(174, -122); x.lineTo(214, -122); x.quadraticCurveTo(222, -122, 226, -110); x.lineTo(236, -82); x.lineTo(174, -82); x.closePath(); x.fill(); x.lineWidth = 4; x.stroke();
  // face (mirrored with the truck, so 'look' > 0 = looks towards his front)
  const lk = o.look ?? 2, up = o.lookUp ? -3 : 0;
  if (blinkAt(t, 1.9)) { x.fillStyle = INK; x.fillRect(188, -102, 12, 3); x.fillRect(210, -102, 12, 3); }
  else [194, 216].forEach(ex => { circ(ex + lk, -101 + up, 6.5, INK); circ(ex + lk + 2, -103 + up, 2.2, '#fff'); });
  x.strokeStyle = INK; x.lineWidth = 3; [194, 216].forEach(ex => { x.beginPath(); x.moveTo(ex - 7, -113); x.quadraticCurveTo(ex, -117, ex + 6, -113); x.stroke(); });
  const m = o.mouth || 0; x.strokeStyle = INK; x.lineWidth = 3;
  if (m > .05) { x.fillStyle = INK; x.beginPath(); x.ellipse(236, -56, 7, 3 + m * 5, 0, 0, 7); x.fill(); }
  else { x.beginPath(); x.arc(232, -62, 11, .3, Math.PI - .4); x.stroke(); }
  cheeks(246, -70, 5);
  circ(184, -62, 13, '#2fb36a', INK, 3); T.bolt(184, -62, .55, '#ffd23f');
  circ(250, -46, 5.5, '#fff6b0', INK, 2);
  // chunky tyres with snow chains
  [40, 104, 210].forEach(wx => { circ(wx, -20, 22, INK); circ(wx, -20, 10, '#dfe7ef');
    x.save(); x.translate(wx, -20); x.rotate(o.roll || 0); x.strokeStyle = '#adb5bd'; x.lineWidth = 3;
    for (let i = 0; i < 8; i++) { x.rotate(Math.PI / 4); x.beginPath(); x.moveTo(-5, 16); x.lineTo(5, 21); x.stroke(); }
    x.strokeStyle = INK; for (let i = 0; i < 3; i++) { x.rotate(Math.PI * 2 / 3); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 8); x.stroke(); } x.restore(); });
  x.restore();
}
// soft arc of sand from the nozzle to the patch; k = 0..1 progress of the blow (particles only while 0 < k < 1)
function sandArc(fx, tx, t, k) {
  if (k <= 0 || k >= 1) return;
  const [nx, ny] = nozzleOf(fx), a = Math.min(1, k * 5) * Math.min(1, (1 - k) * 5);
  for (let i = 0; i < 40; i++) {
    const q = ((t * 1.4 + hash(i) ) % 1), sp = (hash(i + 9) - .5) * 70;
    const ex = tx + sp, ey = PY + (hash(i + 5) - .5) * 18;
    const px = lerp(nx, ex, q), py = lerp(ny, ey, q) - Math.sin(q * Math.PI) * 46;
    x.save(); x.globalAlpha = a * (q < .1 ? q * 10 : 1); circ(px, py, 2 + hash(i + 3) * 1.6, i % 3 ? SAND : SANDD); x.restore();
  }
}

// ---------- layout + timings ----------
const KX = 400, KY = T.ROAD - 4, KS = .82;      // Kiki waits on the far side of the road
const KB = [KX, 318];                              // Kiki's bubble
const GF = [750, 610, 470];                        // Gus's front for patch j
const GB = fx => [fx + 100, 290];                   // Gus's bubble
const CY = [1.0, 11.6, 22.2];                      // start of each sanding job in shot 2
const DRV = 2.2, BL0 = 2.6, BL1 = 5.4;             // drive, blow start, blow end (relative to CY)
const LV = j => 1 - j / 3;
function shot2(u) {          // -> { fx, moving, lvl, k[3], blow: [j, kk] }
  let fx = GF[0], moving = false; const k = [0, 0, 0]; let lvl = 1, blow = null;
  CY.forEach((c, j) => {
    if (u >= c) { if (j > 0) { const dk = ease(clamp((u - c) / DRV)); fx = lerp(GF[j - 1], GF[j], dk); moving = moving || (dk > 0 && dk < 1); } }
    const bk = clamp((u - c - BL0) / (BL1 - BL0));
    k[j] = ease(clamp((u - c - BL0 - .6) / (BL1 - BL0 - .2)));
    if (u >= c + BL0) lvl = lerp(LV(j), LV(j + 1), ease(bk));
    if (bk > 0 && bk < 1) blow = [j, bk];
  });
  return { fx, moving, lvl, k, blow };
}

// a still stage on the snowy road (Toet parked at BX)
const stage = (o = {}) => drive({ segs: [[0, 0], [60, 0]], dist0: STOP, bx: o.bx ?? BX, noLeaves: true, near: 'trees', snow: 1, noLight: true, skyP: o.skyP ?? .2,
  behind: () => backdrop(0),
  onRoad: (u, c) => { const k = o.k ? o.k(u) : [0, 0, 0]; PX.forEach((px, j) => patch(px, c.t, k[j])); },
  beforeTruck: (u, c) => { if (o.back) o.back(u, c); if (o.kiki) o.kiki(u, c); },
  truck: (u, c) => Object.assign({ happy: true }, o.truck ? o.truck(u, c) : {}),
  front: (u, c) => { if (o.scene) o.scene(u, c); snowfall(c.t, o.snow ? o.snow(u) : .6); } });

// recap: two big hopper cards FULL / EMPTY
function recap(u, t) {
  const ov = clamp((u - .4) / .5) * clamp((12.4 - u) / .5); if (ov <= 0) return;
  x.fillStyle = `rgba(245,248,255,${(.94 * ov).toFixed(3)})`; x.fillRect(0, 0, W, H);
  x.save(); x.globalAlpha = ov;
  [[300, 1, 'FULL', '#e8590c'], [660, 0, 'EMPTY', '#1971c2']].forEach(([cx, lvl, word, col], j) => {
    const k = clamp((u - (1.4 + j * 3.2)) / .4); if (k <= 0) return;
    x.save(); x.globalAlpha *= k;
    x.fillStyle = '#fff'; x.strokeStyle = INK; x.lineWidth = 4; rr(cx - 150, 150, 300, 310, 26); x.fill(); x.stroke();
    const pop = 1 + .08 * Math.sin(clamp((u - 1.4 - j * 3.2) / .5) * Math.PI);
    x.save(); x.translate(cx, 352); x.scale(1.45 * pop, 1.45 * pop); x.translate(-76, 0); hopperBody(lvl, t); x.restore();
    C.bigText(word, cx, 414, 1, 46, col);
    x.restore(); });
  x.restore();
}
function dots(s, y, col) { return ['•', '• •', '• • •'].map((d, k) => [d, s + .8 + k * .8, s + 3.4, W / 2, y, 60, col]); }

St.episode({
  title: ["Toet's Helper Friends", 60], sub: 'Gus the Gritter', accent: '#f76707',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'gritter', shift: 0 },
  thumb: ['Gus the Gritter', 'Full or empty?'],
  shots: [
    // 0 – Toet arrives on the frosty road; three ice patches; he creeps forward, his wheels spin and he slides back
    { d: 26, draw: (u, c) => {
        const tryK = clamp((u - 10.2) / 1.6), backK = clamp((u - 13.4) / 1.6);
        const bxNow = u < 8.5 ? BX : lerp(BX, 174, ease(tryK)) - (174 - BX) * ease(backK);
        const wig = u > 11.6 && u < 13.6 ? Math.sin((u - 11.6) * 18) * .035 * Math.sin((u - 11.6) / 2 * Math.PI) : 0;
        drive({ segs: [[0, 150], [5, 150], [8, 0], [60, 0]], bx: BX, noLeaves: true, near: 'trees', snow: 1, noLight: true, skyP: .2, noToet: true,
          behind: (uu, cc) => backdrop(-(cc.dist - STOP)),
          onRoad: (uu, cc) => { const wx = -(cc.dist - STOP); PX.forEach(px => patch(px + wx, cc.t, 0)); },
          beforeTruck: (uu, cc) => { const wx = -(cc.dist - STOP);
            kitten(KX + wx, KY, cc.t, KS, { mouth: cc.talk('kiki'), worried: uu > 13 && uu < 22, look: -1, tail: uu > 22 ? 6 : 2.4 });
            if (uu > 15.4 && uu < 19.4) PX.forEach((px, k) => C.sparkles(px + wx, PY - 4, cc.t + k, 4, 26, '#74c0fc')); },
          front: (uu, cc) => {
            x.save(); x.translate(bxNow + 180, T.ROAD + 24); x.rotate(wig); x.translate(-(bxNow + 180), -(T.ROAD + 24));
            const spin = uu > 11.2 && uu < 13.6;
            const Tk = T.truck({ t: cc.t, dist: cc.dist + (spin ? (uu - 11.2) * 260 : 0) + (uu > 10 ? (bxNow - BX) : 0), moving: uu < 8 || spin, bx: bxNow, mouth: cc.talk('toet'), happy: uu < 11 || uu > 22 });
            cc.Tk = Tk; cc.bx = bxNow; x.restore();
            if (spin) for (let i = 0; i < 6; i++) { const q = ((cc.t * 2 + i / 6) % 1); circ(bxNow + 150 - q * 50, T.ROAD + 22 - q * 20 + Math.sin(i * 2) * 4, 3 + q * 4, `rgba(255,255,255,${(.8 * (1 - q)).toFixed(2)})`); }
            snowfall(cc.t, .6); } })(u, c);
      },
      says: NOTB([['toet', "Hi! I'm Little Truck Toet!", 5.2, 8.6, ...TB],
             ['kiki', 'Toet! Come and play!', 8.8, 11.4, ...KB, 26],
             ['toet', "Whoa! It's slippery!", 11.8, 15.0, ...TB],
             ['kiki', 'The road is icy!', 15.4, 18.8, ...KB, 26],
             ['toet', "I can't drive on the ice!", 19.0, 22.4, ...TB]]),
      big: NOTB([['We need a helper!', 22.8, 25.8, W / 2, 70, 54, '#f76707']]),
      sfx: [[1.5, 'honk', .5], [9.0, 'meow', .3, .1], [11.2, 'spin:2.4', .45, -.2], [12.0, 'icecreak', .4, 0], [13.6, 'slide', .25, -.2], [15.6, 'twinkle:E6', .3, .3],
            [23.0, 'honk', .4], [23.7, 'honk', .35]] },

    // 1 – Gus the Gritter drives in: "My hopper is FULL of sand!"
    { d: 24, draw: stage({
        scene: (u, c) => {
          const k = ease(clamp((u - .3) / 5.0)), fx = lerp(1000, GF[0], k), mov = u > .3 && u < 5.3;
          const glow = u > 9.8 && u < 14.2;
          if (glow) { const g = .5 + .5 * Math.sin(c.t * 4); ell(GF[0] + GLEN * .58, GY - 92 * GS, 72, 62, `rgba(255,212,59,${(.28 * g).toFixed(3)})`); }
          gus(fx, c.t, { moving: mov, roll: fx / 22, mouth: c.talk('gus'), look: 2, lvl: 1 });
          if (glow) C.sparkles(GF[0] + GLEN * .58, GY - 110 * GS, c.t, 6, 60, '#ffd43b');
          },
        kiki: (u, c) => kitten(KX, KY, c.t, KS, { mouth: c.talk('kiki'), look: 1, tail: u > 18 ? 7 : 2.4 }) }),
      says: [['gus', "Hi! I'm Gus the Gritter!", 5.6, 9.2, ...GB(GF[0]), 26],
             ['gus', 'Sand makes ice not slippery!', 14.6, 18.4, ...GB(GF[0]), 26],
             ['toet', 'Can you help us, Gus?', 18.6, 21.0, ...TB], ['gus', "Yes! Let's go!", 21.2, 23.6, ...GB(GF[0]), 26]],
      big: NOTB([['My hopper is FULL of sand!', 9.8, 14.2, W / 2, 70, 50, '#e8590c']]),
      sfx: [[.6, 'whirr', .2, .6], [5.4, 'hopperthud', .5, .4], [10.0, 'chime:G6', .35, .3], [21.4, 'honk', .3, -.4]] },

    // 2 – three patches: whoosh, the sand arcs onto the ice; One! Two! Three! The hopper goes down each time
    { d: 33, draw: (u, c) => {
        const S2 = shot2(u);
        stage({ k: () => S2.k,
          scene: (uu, cc) => {
            gus(S2.fx, cc.t, { moving: S2.moving, roll: S2.fx / 22, mouth: cc.talk('gus'), look: -1, lvl: S2.lvl });
            if (S2.blow) sandArc(S2.fx, PX[S2.blow[0]], cc.t, S2.blow[1]);
            CY.forEach((cy, j) => { const w = cy + BL1 + .2; if (uu > w && uu < w + 2.2) C.sparkles(PX[j], PY - 4, cc.t, 6, 40, '#ffd43b'); });
            },
          kiki: (uu, cc) => kitten(KX, KY, cc.t, KS, { mouth: cc.talk('kiki'), look: 1, tail: uu > 30 ? 7 : 2.4 }) })(u, c);
      },
      big: NOTB(['One!', 'Two!', 'Three!'].map((w, j) => [w, CY[j] + BL1 + .3, CY[j] + BL1 + 3.4, W / 2, 70, 72, '#e8590c'])),
      says: NOTB([['gus', 'Whoosh!', CY[0] + BL0 - .2, CY[0] + BL0 + 2.2, ...GB(GF[0]), 26],
                  ['kiki', 'Three icy patches!', 30.0, 32.6, ...KB, 26]]),
      sfx: [...CY.flatMap((cy, j) => [...(j ? [[cy + .1, 'whirr', .2, .4]] : []), [cy + BL0, 'sandblow:2.9', .55, .2], [cy + BL1 + .35, `chime:${['C6', 'E6', 'G6'][j]}`, .45, 0]])] },

    // 3 – Is Gus's hopper full or empty? … Empty!
    { d: 19, draw: stage({ k: () => [1, 1, 1],
        scene: (u, c) => {
          const look = u > 1 && u < 9;
          if (u > 5.4 && u < 9.2) { const g = .5 + .5 * Math.sin(c.t * 4); ell(GF[2] + GLEN * .58, GY - 92 * GS, 72, 62, `rgba(116,192,252,${(.3 * g).toFixed(3)})`); }
          gus(GF[2], c.t, { mouth: c.talk('gus'), look: look ? -2 : 2, lookUp: look, lvl: 0 });
          },
        kiki: (u, c) => kitten(KX, KY - (u > 6 && u < 8 ? Math.abs(Math.sin((u - 6) * 5)) * 14 : 0), c.t, KS, { mouth: c.talk('kiki'), look: 1, tail: u > 6 ? 7 : 2.4 }) }),
      big: NOTB([["Is Gus's hopper full or empty?", 1.0, 5.2, W / 2, 62, 42, '#f76707'], ...dots(1.0, 120, '#f76707'),
                 ['Empty!', 5.6, 9.2, W / 2, 70, 72, '#1971c2']]),
      says: [['gus', 'All gone! My hopper is empty!', 9.6, 13.4, ...GB(GF[2]), 26], ['kiki', "The road isn't slippery now!", 13.8, 17.8, ...KB, 26]],
      sfx: [[1.8, 'tick', .3], [2.6, 'tick', .3], [3.4, 'tick', .3], [5.7, 'tada', .35], [6.2, 'meow:1.2', .25, -.1], [10.0, 'hopperthud', .35, .2]] },

    // 4 – thank you; Gus reverses away to fill up; Toet drives safely over the sandy road
    { d: 18, draw: (u, c) => {
        const gk = ease(clamp((u - 6.6) / 3.4)), tk = ease(clamp((u - 10.4) / 4.4));
        stage({ k: () => [1, 1, 1], bx: () => lerp(BX, 560, tk),
          scene: (uu, cc) => {
            if (gk < 1) gus(lerp(GF[2], 1000, gk), cc.t, { mouth: cc.talk('gus'), look: -2, moving: gk > 0, roll: -gk * 40, lvl: 0 });
            },
          kiki: (uu, cc) => kitten(KX, KY, cc.t, KS, { mouth: cc.talk('kiki'), look: 1, tail: 7 }),
          truck: uu => ({ moving: uu > 10.4 && uu < 14.8 }) })(u, c);
      },
      says: [['toet', 'Thank you, Gus!', .6, 3.0, ...TB], ['gus', 'Drive carefully!', 3.2, 6.2, ...GB(GF[2]), 26],
             ['toet', 'Not slippery!', 12.2, 15.6, (u, c) => c.bx + 150, (u, c) => c.Tk.by - 262], ['kiki', 'Hooray!', 15.0, 17.4, ...KB, 26]],
      sfx: [[6.8, 'beep', .25, .5], [7.6, 'beep', .25, .6], [8.4, 'beep', .25, .7], [9.2, 'beep', .2, .8], [10.6, 'honk', .3], [15.1, 'cheer', .25], [15.4, 'meow:1.2', .25, .1]] },

    // 5 – recap: FULL / EMPTY
    { d: 13, draw: (u, c) => {
        stage({ k: () => [1, 1, 1], bx: 560, kiki: (uu, cc) => kitten(KX, KY, cc.t, KS, { look: 1 }) })(u, c);
        recap(u, c.t);
      },
      big: NOTB([['Full and empty!', .8, 12.2, W / 2, 84, 56, '#f76707']]),
      sfx: [[1.4, 'chime:G5', .45, -.3], [4.6, 'chime:C6', .45, .3], [8.0, 'hopperthud', .25, 0]] },

    // 6 – bye-bye: Kiki waves, Toet drives on (all gone before the subscribe pill)
    { d: 14, draw: (u, c) => {
        stage({ k: () => [1, 1, 1], bx: () => lerp(560, 1300, ease(clamp((u - 5.6) / 3.6))),
          kiki: (uu, cc) => kitten(KX, KY - (uu > 3 && uu < 5 ? Math.abs(Math.sin((uu - 3) * 5)) * 12 : 0), cc.t, KS, { mouth: cc.talk('kiki'), look: 1, tail: 8 }),
          truck: uu => ({ moving: uu > 5.6 }) })(u, c);
      },
      says: [['kiki', 'Bye-bye, Toet!', .6, 3.0, ...KB, 26], ['toet', 'Bye-bye!', 3.2, 5.4, ...TB]],
      sfx: [[.8, 'meow:1.2', .25, -.1], [3.4, 'honk', .3], [5.8, 'honk', .3], [7.0, 'twinkle:G6', .3]] },
  ],
});
