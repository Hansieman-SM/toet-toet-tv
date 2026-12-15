// Little Truck Toet – Toet's Helper Friends: Molly the Mixer (English story episode, approved "Helper Friends" idea).
// A mild winter day – the snow has melted. Little Truck Toet (electric) drives up to the dirt path to the park, where a big muddy
// puddle blocks the way. Kiki the kitten wants to go to the park: "But my paws get wet!". Toet: "We need a path! We need a helper!".
// Molly the Mixer (new character, original design: a purple ELECTRIC cement mixer truck – lightning badge, no exhaust, white drum
// with purple spiral stripes that turns round and round, a hopper and a fold-down chute at the back) reverses in and pours soft grey
// concrete into three round wooden moulds in the puddle: stepping stones ONE, TWO, THREE. Kiki pokes the first stone – "Wait! It is
// still SOFT!" – and leaves a little paw print. Wait… wait… (the sun moves across the sky, a little clock ticks, the stones dry);
// Molly taps a stone with her chute: "Knock, knock! Now it is HARD!". Pause question "Is the stone soft or hard?" – "Hard!". Kiki
// hops across the stones 1-2-3, thank you. Recap card SOFT / HARD, bye-bye.
// Learning moment: SOFT and HARD, waiting (patience), counting to three.
// New music mixer_long: rolling 6/8 'round and round' tune in G – bass-clarinet lead, agogo bells, cabasa shaker, upright bass;
// new sfx 'pour', 'knock', 'squish'.
const C = require('../lib/common'), T = require('../lib/toet');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, circ, ell, rr, hash, INK } = C;
const { drive } = St;
const GY = T.ROAD + 46;                                   // ground line under all wheels
const BX = 100;
const TB = [(u, c) => c.bx + 140, (u, c) => c.Tk.by - 262];
const M1 = T.motion([[0, 150], [5, 150], [8, 0]]), STOP = M1.distAt(8);
const NOTB = a => process.env.THUMBBG ? [] : a;
const blinkAt = (t, off = 0) => (t + off) % 4.2 > 4.05;
const cheeks = (cx, cy, r) => { x.fillStyle = 'rgba(255,110,120,.45)'; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); };
const ORANGE = '#ffa94d', STRIPE = '#e8782a';

// ---------- layout (screen x when dist = STOP) ----------
const PX = 515, PRX = 125, PY = GY - 10;                   // puddle centre, half width, centre y
const SX = [450, 515, 580], SY = GY - 12, SRX = 30, SRY = 10;   // stepping stones
const MS = .82, CHUTE = 75;                                // Molly scale; chute tip is CHUTE px left of her rear when pouring
const MXP = SX.map(s => s + CHUTE);                        // Molly's rear x while pouring stone i
const MXR = 700;                                           // Molly's rest position after the pours
const KX = 340;                                            // Kiki's spot (left of the puddle, in front of Toet)

// ---------- Kiki the kitten (same design as en07): origin = ground under her paws ----------
function kitten(px, gy, t, s, o = {}) {
  x.save(); x.translate(px, gy); x.scale(s * (o.flip ? -1 : 1), s);
  const wag = Math.sin(t * (o.tail || 2.4));
  x.lineCap = 'round'; x.lineJoin = 'round';
  const tailPath = () => { x.beginPath(); x.moveTo(16, -8); x.quadraticCurveTo(42, -10, 40 + wag * 4, -34); x.quadraticCurveTo(38 + wag * 8, -50, 30 + wag * 10, -52); };
  tailPath(); x.strokeStyle = INK; x.lineWidth = 13; x.stroke(); tailPath(); x.strokeStyle = ORANGE; x.lineWidth = 7.5; x.stroke();
  ell(0, -24, 22, 24, ORANGE, INK, 3);
  ell(0, -18, 12, 15, '#fff3e0');
  x.strokeStyle = STRIPE; x.lineWidth = 3; [[-19, -30], [19, -30], [-20, -20], [20, -20]].forEach(([a, b]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(a + (a < 0 ? 6 : -6), b + 1); x.stroke(); });
  // paws (the right one can reach out to poke)
  ell(-9, -3, 7, 5, '#fff3e0', INK, 2.5);
  const pk = o.poke || 0; ell(9 + pk * 34, -3 - Math.sin(pk * Math.PI) * 8, 7, 5, '#fff3e0', INK, 2.5);
  x.save(); x.translate(0, -58); x.rotate((o.look || 0) * .12);
  [-1, 1].forEach(d => { x.fillStyle = ORANGE; x.strokeStyle = INK; x.lineWidth = 3; x.beginPath(); x.moveTo(d * 21, -6); x.lineTo(d * 17, -29); x.lineTo(d * 4, -17); x.closePath(); x.fill(); x.stroke();
    x.fillStyle = '#ffc2d1'; x.beginPath(); x.moveTo(d * 17, -9); x.lineTo(d * 16, -22); x.lineTo(d * 9, -15); x.closePath(); x.fill(); });
  ell(0, 0, 25, 21, ORANGE, INK, 3);
  x.strokeStyle = STRIPE; x.lineWidth = 3; [-6, 0, 6].forEach(d => { x.beginPath(); x.moveTo(d, -19); x.lineTo(d, -12); x.stroke(); });
  ell(0, 9, 11, 7, '#fff3e0');
  const lk = (o.look || 0) * 2;
  [-9, 9].forEach(ex => {
    if (blinkAt(t, 1.3)) { x.fillStyle = INK; x.fillRect(ex - 5, -3, 10, 2.5); }
    else { circ(ex, -2, 5.2, '#7bd389', INK, 2); circ(ex + lk, -2, 3, INK); circ(ex + lk + 1.2, -3.6, 1.2, '#fff'); }
  });
  if (o.worried) { x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.moveTo(-14, -11); x.lineTo(-5, -9); x.moveTo(14, -11); x.lineTo(5, -9); x.stroke(); }
  x.fillStyle = '#ff8fab'; x.beginPath(); x.moveTo(-3.5, 5); x.lineTo(3.5, 5); x.lineTo(0, 9); x.closePath(); x.fill();
  x.strokeStyle = INK; x.lineWidth = 2;
  if ((o.mouth || 0) > .05) { x.fillStyle = '#c2405a'; x.beginPath(); x.ellipse(0, 13, 4, 2 + o.mouth * 3.5, 0, 0, 7); x.fill(); x.stroke(); }
  else { x.beginPath(); x.moveTo(0, 9); x.quadraticCurveTo(-3, 13, -6, 11); x.moveTo(0, 9); x.quadraticCurveTo(3, 13, 6, 11); x.stroke(); }
  x.lineWidth = 1.5; [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(([d, e]) => { x.beginPath(); x.moveTo(d * 12, 8 + e * 1.5); x.lineTo(d * 27, 6 + e * 4); x.stroke(); });
  cheeks(-15, 7, 3.5); cheeks(15, 7, 3.5);
  x.restore();
  x.restore();
}

// ---------- the dirt path to the park, the puddle, the sign + a little slide in the background ----------
function path(wx) {
  x.fillStyle = '#c9a77c'; x.beginPath(); x.moveTo(352 + wx, T.ROAD); x.quadraticCurveTo(338 + wx, T.ROAD + 35, 352 + wx, T.ROAD + 70); x.lineTo(W + 400, T.ROAD + 70); x.lineTo(W + 400, T.ROAD); x.closePath(); x.fill();
  x.fillStyle = 'rgba(140,100,60,.35)'; for (let i = 0; i < 26; i++) { const px = 320 + wx + hash(i + 40) * 900, py = T.ROAD + 8 + hash(i + 60) * 56; x.beginPath(); x.ellipse(px, py, 4 + hash(i) * 5, 2, 0, 0, 7); x.fill(); }
}
function puddle(t, wx, a = 1) {
  if (a <= 0) return;
  x.save(); x.globalAlpha = a;
  x.fillStyle = '#7a5a3a'; x.beginPath(); x.ellipse(PX + wx, PY, PRX + 6, 26, 0, 0, 7); x.fill();
  const g = x.createLinearGradient(0, PY - 22, 0, PY + 22); g.addColorStop(0, '#8d6e52'); g.addColorStop(1, '#a5825f');
  x.fillStyle = g; x.beginPath(); x.ellipse(PX + wx, PY, PRX, 21, 0, 0, 7); x.fill();
  x.strokeStyle = 'rgba(255,255,255,.35)'; x.lineWidth = 2;
  for (let i = 0; i < 3; i++) { const k = ((t * .4 + i / 3) % 1); x.globalAlpha = a * (1 - k) * .8;
    x.beginPath(); x.ellipse(PX - 70 + i * 66 + wx, PY + 2, 8 + k * 26, 2 + k * 6, 0, 0, 7); x.stroke(); }
  x.globalAlpha = a; x.fillStyle = 'rgba(200,225,255,.35)'; x.beginPath(); x.ellipse(PX - 40 + wx, PY - 8, 50, 4, 0, 0, 7); x.fill();
  x.restore();
}
function behind(wx, t) {
  // a little slide in the park
  const sx = 840 + wx;
  x.strokeStyle = INK; x.lineWidth = 3; x.fillStyle = '#ff6b6b';
  rr(sx - 6, 340, 10, 76, 3); x.fill(); x.stroke(); rr(sx + 30, 340, 10, 76, 3); x.fill(); x.stroke();
  x.fillStyle = '#ffd23f'; rr(sx - 10, 334, 56, 10, 4); x.fill(); x.stroke();
  x.strokeStyle = '#495057'; x.lineWidth = 3; for (let k = 0; k < 4; k++) { x.beginPath(); x.moveTo(sx - 6, 352 + k * 16); x.lineTo(sx + 4, 352 + k * 16); x.stroke(); }
  x.fillStyle = '#4dabf7'; x.strokeStyle = INK; x.lineWidth = 3; x.beginPath(); x.moveTo(sx + 40, 336); x.quadraticCurveTo(sx + 80, 350, sx + 110, 412); x.lineTo(sx + 96, 414); x.quadraticCurveTo(sx + 70, 360, sx + 40, 352); x.closePath(); x.fill(); x.stroke();
  // park sign
  const px = 660 + wx;
  x.fillStyle = '#8d5a3b'; rr(px - 5, 344, 10, 72, 3); x.fill(); x.stroke();
  x.fillStyle = '#fff6e5'; rr(px - 46, 318, 92, 36, 8); x.fill(); x.stroke();
  x.fillStyle = '#2f9e44'; x.font = C.FONT(24); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('PARK', px, 337);
}

// ---------- the stepping stones: f = fill 0..1, dry 0..1, print = paw print on it ----------
function stone(i, wx, f, dry, o = {}) {
  const cx = SX[i] + wx, cy = SY;
  // wooden mould ring
  if (o.mould !== false) { x.strokeStyle = '#8d5a3b'; x.lineWidth = 6; x.beginPath(); x.ellipse(cx, cy, SRX + 4, SRY + 4, 0, 0, 7); x.stroke();
    x.strokeStyle = INK; x.lineWidth = 1.5; x.beginPath(); x.ellipse(cx, cy, SRX + 7, SRY + 7, 0, 0, 7); x.stroke(); }
  if (f <= 0) return;
  const col = C.mix('#6f7680', '#c9ccd1', dry);
  x.fillStyle = col; x.strokeStyle = INK; x.lineWidth = 2.5;
  x.beginPath(); x.ellipse(cx, cy, SRX * f, SRY * f, 0, 0, 7); x.fill(); if (f > .9) x.stroke();
  if (dry < .6) { x.fillStyle = `rgba(255,255,255,${(.45 * (1 - dry / .6)).toFixed(3)})`; x.beginPath(); x.ellipse(cx - 8 * f, cy - 4 * f, 10 * f, 2.5 * f, -.1, 0, 7); x.fill(); }
  if (dry > .5) for (let k = 0; k < 6; k++) { x.fillStyle = `rgba(90,95,105,${((dry - .5) * .9).toFixed(3)})`; x.beginPath(); x.arc(cx - 20 + hash(k + i * 7) * 40, cy - 5 + hash(k + i * 7 + 3) * 10, 1.4, 0, 7); x.fill(); }
  if (o.print) { const pa = o.print; x.fillStyle = `rgba(60,64,72,${(.8 * pa).toFixed(3)})`; const qx = cx - 10, qy = cy + 1;
    x.beginPath(); x.ellipse(qx, qy, 5, 3.2, 0, 0, 7); x.fill(); [[-6, -4], [-2, -6], [2, -6], [6, -4]].forEach(([a, b]) => { x.beginPath(); x.ellipse(qx + a, qy + b, 1.8, 1.4, 0, 0, 7); x.fill(); }); }
  if (o.num && f > .9) { x.save(); x.font = C.FONT(18); x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = 4; x.strokeStyle = INK; x.strokeText(String(i + 1), cx + 12, cy + 1);
    x.fillStyle = '#fff'; x.fillText(String(i + 1), cx + 12, cy + 1); x.restore(); }
}

// ---------- Molly the Mixer (original design). origin = ground under her rear end, facing right ----------
// o.drum: drum rotation phase; o.chute: [tx, ty] chute tip in screen coords (null = folded); o.pour: 0..1 concrete stream
function molly(rx, s, t, o = {}) {
  const bob = o.moving ? Math.sin(t * 11) * 1.2 : 0;
  x.save(); x.translate(rx, GY + bob); x.scale(s, s); x.lineJoin = 'round'; x.strokeStyle = INK; x.lineWidth = 4;
  x.fillStyle = 'rgba(0,0,0,.16)'; x.beginPath(); x.ellipse(125, -2, 132, 8, 0, 0, 7); x.fill();
  // chassis + name plate
  x.fillStyle = '#495057'; rr(-4, -42, 256, 22, 7); x.fill(); x.stroke();
  // drum supports
  x.fillStyle = '#6c757d'; x.beginPath(); x.moveTo(18, -42); x.lineTo(30, -42); x.lineTo(40, -90); x.lineTo(28, -92); x.closePath(); x.fill(); x.stroke();
  x.beginPath(); x.moveTo(130, -42); x.lineTo(144, -42); x.lineTo(150, -84); x.lineTo(136, -86); x.closePath(); x.fill(); x.stroke();
  // the drum: white with purple spiral stripes that turn
  x.save(); x.translate(84, -100); x.rotate(.2);
  x.beginPath(); x.ellipse(0, 0, 84, 46, 0, 0, 7); x.fillStyle = '#ffffff'; x.fill();
  x.save(); x.clip(); x.fillStyle = '#9b5de5';
  const ph = ((o.drum || 0) % 1 + 1) % 1;
  for (let k = -4; k < 6; k++) { const sx0 = -120 + (k + ph) * 44;
    x.beginPath(); x.moveTo(sx0, -50); x.lineTo(sx0 + 18, -50); x.lineTo(sx0 + 46, 50); x.lineTo(sx0 + 28, 50); x.closePath(); x.fill(); }
  const sh = x.createLinearGradient(0, -46, 0, 46); sh.addColorStop(0, 'rgba(255,255,255,.35)'); sh.addColorStop(.5, 'rgba(255,255,255,0)'); sh.addColorStop(1, 'rgba(40,20,70,.22)');
  x.fillStyle = sh; x.fillRect(-90, -50, 180, 100);
  x.restore();
  x.beginPath(); x.ellipse(0, 0, 84, 46, 0, 0, 7); x.stroke();
  // ring band + opening at the back
  x.strokeStyle = 'rgba(29,53,87,.5)'; x.lineWidth = 3; x.beginPath(); x.ellipse(-30, 0, 10, 44, 0, 0, 7); x.stroke();
  x.fillStyle = '#5a189a'; x.strokeStyle = INK; x.lineWidth = 3; x.beginPath(); x.ellipse(-82, 0, 7, 20, 0, 0, 7); x.fill(); x.stroke();
  x.restore();
  // hopper (funnel) above the opening
  x.fillStyle = '#7b2cbf'; x.beginPath(); x.moveTo(-14, -150); x.lineTo(26, -150); x.lineTo(14, -124); x.lineTo(-2, -124); x.closePath(); x.fill(); x.stroke();
  // cab
  x.fillStyle = '#9b5de5'; x.beginPath(); x.moveTo(160, -40); x.lineTo(160, -124); x.quadraticCurveTo(160, -134, 170, -134); x.lineTo(214, -134);
  x.quadraticCurveTo(230, -134, 236, -114); x.lineTo(250, -70); x.quadraticCurveTo(254, -60, 254, -50); x.lineTo(254, -40); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = '#d8f3ff'; x.lineWidth = 3; x.beginPath(); x.moveTo(174, -122); x.lineTo(214, -122); x.quadraticCurveTo(222, -122, 226, -110); x.lineTo(236, -82); x.lineTo(174, -82); x.closePath(); x.fill(); x.stroke();
  const lk = o.look ?? 2;
  if (blinkAt(t, 1.7)) { x.fillStyle = INK; x.fillRect(188, -102, 12, 3); x.fillRect(210, -102, 12, 3); }
  else [194, 216].forEach(ex => { circ(ex + lk, -101, 6.5, INK); circ(ex + lk + 2, -103, 2.2, '#fff'); });
  // eyelashes (Molly)
  x.strokeStyle = INK; x.lineWidth = 2; [194, 216].forEach(ex => { x.beginPath(); x.moveTo(ex - 5, -109); x.lineTo(ex - 8, -114); x.moveTo(ex + 1, -110); x.lineTo(ex + 1, -115); x.stroke(); });
  const m = o.mouth || 0; x.strokeStyle = INK; x.lineWidth = 3;
  if (m > .05) { x.fillStyle = INK; x.beginPath(); x.ellipse(236, -56, 7, 3 + m * 5, 0, 0, 7); x.fill(); }
  else { x.beginPath(); x.arc(232, -62, 11, .3, Math.PI - .4); x.stroke(); }
  cheeks(246, -70, 5);
  circ(184, -62, 13, '#2fb36a', INK, 3); T.bolt(184, -62, .55, '#ffd23f');
  circ(250, -46, 5.5, '#fff6b0', INK, 2);
  // name on the chassis
  // wheels
  [40, 96, 210].forEach(wx => { circ(wx, -20, 20, INK); circ(wx, -20, 9, '#dfe7ef');
    x.save(); x.translate(wx, -20); x.rotate(o.roll || 0); x.strokeStyle = INK; x.lineWidth = 3;
    for (let i = 0; i < 3; i++) { x.rotate(Math.PI * 2 / 3); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 8); x.stroke(); } x.restore(); });
  x.restore();
  // chute (screen coords): pivot under the hopper
  const pvx = rx + 0 * s, pvy = GY - 118 * s + bob;
  const [tx, ty] = o.chute || [rx - 26 * s, GY - 168 * s + bob];
  x.strokeStyle = INK; x.lineWidth = 13 * s / .82; x.lineCap = 'round'; x.beginPath(); x.moveTo(pvx, pvy); x.lineTo(tx, ty); x.stroke();
  x.strokeStyle = '#ffb347'; x.lineWidth = 7 * s / .82; x.beginPath(); x.moveTo(pvx, pvy); x.lineTo(tx, ty); x.stroke();
  x.lineCap = 'butt';
  // concrete stream
  if (o.pour > 0 && o.chute) { const [gx, gy] = o.target || [tx, GY - 12];
    x.strokeStyle = '#6f7680'; x.lineWidth = 8 * Math.sin(Math.PI * clamp(o.pour)) + 2; x.lineCap = 'round';
    x.beginPath(); x.moveTo(tx, ty + 2); for (let k = 1; k <= 6; k++) { const q = k / 6; x.lineTo(lerp(tx, gx, q) + Math.sin(t * 9 + k) * 1.5, lerp(ty + 2, gy, q)); } x.stroke(); x.lineCap = 'butt';
    for (let k = 0; k < 3; k++) circ(gx - 12 + k * 12, gy - 2 - Math.abs(Math.sin(t * 7 + k)) * 5, 3, '#6f7680'); }
}

function dots(s, y, col) { return ['•', '• •', '• • •'].map((d, k) => [d, s + .8 + k * .8, s + 3.4, W / 2, y, 60, col]); }
function splashes(cx, k) {  // little mud drops around a wheel, k = 0..1 age
  if (k <= 0 || k >= 1) return;
  for (let i = 0; i < 6; i++) { const a = -Math.PI * (.15 + .7 * i / 5), d = 30 * ease(k);
    circ(cx + Math.cos(a) * d, GY - 8 + Math.sin(a) * d * 1.2 + k * k * 30, 3.5, `rgba(122,90,58,${(1 - k).toFixed(3)})`); }
}
function clock(cx, cy, r, u, a) {   // little clock whose hand goes round
  if (a <= 0) return;
  x.save(); x.globalAlpha = a; circ(cx, cy, r, '#fff6e5', INK, 4);
  for (let k = 0; k < 12; k++) { const an = k / 12 * Math.PI * 2; circ(cx + Math.cos(an) * r * .78, cy + Math.sin(an) * r * .78, 2.2, INK); }
  x.strokeStyle = INK; x.lineCap = 'round'; x.lineWidth = 5; const h = u * .5 - Math.PI / 2, mm = u * 6 - Math.PI / 2;
  x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(h) * r * .45, cy + Math.sin(h) * r * .45); x.stroke();
  x.strokeStyle = '#e8590c'; x.lineWidth = 3.5; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(mm) * r * .7, cy + Math.sin(mm) * r * .7); x.stroke();
  circ(cx, cy, 4, INK); x.restore();
}

const stage = (o = {}) => drive({ segs: [[0, 0], [60, 0]], dist0: STOP, bx: o.bx || BX, noLeaves: true, near: 'trees', skyP: o.skyP ?? .07,
  behind: (u, c) => behind(0, c.t), onRoad: (u, c) => { path(0); puddle(c.t, 0, o.puddle ?? 1); },
  beforeTruck: (u, c) => { if (o.scene) o.scene(u, c); },
  truck: (u, c) => Object.assign({ happy: true }, o.truck ? o.truck(u, c) : {}),
  front: (u, c) => { if (o.front) o.front(u, c); } });

// ---------- shot 2: the pours ----------
const POURS = [1.4, 8.0, 14.6], PD = 3.2, MOVE = 2.4;
function pourState(u) {     // -> { mx, i (stone being poured or -1), pk (pour progress), fills[3], moving, chuteDown }
  const fills = [0, 0, 0]; let mx = MXP[0], moving = false, i = -1, pk = 0;
  POURS.forEach((p, j) => { fills[j] = ease(clamp((u - p - .4) / (PD - .6))); if (u >= p && u < p + PD) { i = j; pk = (u - p) / PD; } });
  for (let j = 1; j < 3; j++) { const m0 = POURS[j] - MOVE - .3, k = ease(clamp((u - m0) / MOVE)); if (k > 0) mx = lerp(MXP[j - 1], MXP[j], k); if (k > 0 && k < 1) moving = true; }
  const mr = ease(clamp((u - 19.0) / 2.2)); if (mr > 0) { mx = lerp(MXP[2], MXR, mr); if (mr < 1) moving = true; }
  const down = POURS.reduce((a, p) => Math.max(a, clamp((u - p + .6) / .5) * clamp((p + PD + .3 - u) / .5)), 0);
  return { mx, i, pk, fills, moving, down };
}
const chuteAt = (mx, down, ty = GY - 52, tx = mx - CHUTE) => { const rest = [mx - 26 * MS, GY - 168 * MS]; return [lerp(rest[0], tx, down), lerp(rest[1], ty, down)]; };

// ---------- shot 3: soft, wait, hard ----------
const POKE = 1.0, WAIT0 = 9.0, WAIT1 = 17.0, KNOCK = 17.8;
// ---------- shot 4: Kiki hops across ----------
const HOPS = [3.6, 4.8, 6.0, 7.2];
const HOPX = [KX, SX[0] - 4, SX[1] - 4, SX[2] - 4, 670];
function kikiHop(u) {
  let px = HOPX[0], lift = 0;
  HOPS.forEach((h, j) => { const k = clamp((u - h) / .7); if (k > 0) { px = lerp(HOPX[j], HOPX[j + 1], ease(k)); lift = k < 1 ? Math.sin(k * Math.PI) * 40 : 0; } });
  const py = px > SX[0] - 30 && px < SX[2] + 26 ? SY + 2 : GY - 2;
  return [px, py - lift];
}

// recap icons
function softIcon(cx, cy, t) {   // a squishy dough blob with a finger dent that squashes
  const k = .5 - .5 * Math.cos(t * 2.4);
  x.fillStyle = '#e9ecef'; x.strokeStyle = INK; x.lineWidth = 3; rr(cx - 100, cy + 34, 200, 10, 5); x.fill(); x.stroke();
  x.fillStyle = '#ffc9de'; x.lineWidth = 4; x.beginPath(); x.ellipse(cx, cy + 8 + k * 6, 72 + k * 12, 28 - k * 6, 0, Math.PI, 0); x.lineTo(cx + 72 + k * 12, cy + 34); x.lineTo(cx - 72 - k * 12, cy + 34); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = 'rgba(200,90,130,.35)'; x.beginPath(); x.ellipse(cx, cy - 8 + k * 14, 14, 5 + k * 3, 0, 0, 7); x.fill();
  // finger poking down
  x.fillStyle = '#ffd8a8'; x.strokeStyle = INK; x.lineWidth = 3; rr(cx - 11, cy - 74 + k * 18, 22, 60, 11); x.fill(); x.stroke();
  circ(cx - 7, cy - 22 + k * 10, 2.5, '#fff'); circ(cx + 7, cy - 22 + k * 10, 2.5, '#fff');
  x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.arc(cx, cy - 4, 12, .3, Math.PI - .3); x.stroke();
}
function hardIcon(cx, cy, t) {   // a grey stone that gets knocked: knock lines
  x.fillStyle = '#e9ecef'; x.strokeStyle = INK; x.lineWidth = 3; rr(cx - 100, cy + 34, 200, 10, 5); x.fill(); x.stroke();
  x.fillStyle = '#c9ccd1'; x.lineWidth = 4; x.beginPath(); x.moveTo(cx - 64, cy + 34); x.lineTo(cx - 70, cy); x.quadraticCurveTo(cx - 60, cy - 30, cx - 10, cy - 32);
  x.quadraticCurveTo(cx + 50, cy - 34, cx + 66, cy - 6); x.lineTo(cx + 64, cy + 34); x.closePath(); x.fill(); x.stroke();
  for (let k = 0; k < 7; k++) circ(cx - 44 + hash(k + 3) * 90, cy - 14 + hash(k + 9) * 38, 2, 'rgba(90,95,105,.6)');
  const kn = (t * 1.2) % 1, hit = kn < .18;
  x.save(); x.translate(cx + 34, cy - 60 + (hit ? 10 : 0)); x.rotate(hit ? .3 : -.2);
  x.fillStyle = '#ffd8a8'; x.strokeStyle = INK; x.lineWidth = 3; x.beginPath(); x.arc(0, 0, 14, 0, 7); x.fill(); x.stroke(); x.restore();   // a little knocking fist
  if (hit || kn < .4) { x.strokeStyle = '#e8590c'; x.lineWidth = 4; x.lineCap = 'round';
    [[-1, -.6], [0, -1], [1, -.6]].forEach(([a, b]) => { x.beginPath(); x.moveTo(cx + 34 + a * 22, cy - 38 + b * 18); x.lineTo(cx + 34 + a * 34, cy - 38 + b * 30); x.stroke(); }); x.lineCap = 'butt'; }
}

St.episode({
  title: ["Toet's Helper Friends", 60], sub: 'Molly the Mixer', accent: '#7b2cbf',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'mixer', shift: 0 },
  thumb: ['Molly the Mixer', 'Soft or hard?'],
  shots: [
    // 0 – Toet arrives at the puddle; Kiki wants to go to the park but her paws get wet
    { d: 25, draw: drive({ segs: [[0, 150], [5, 150], [8, 0], [60, 0]], bx: BX, noLeaves: true, near: 'trees', skyP: .07,
        behind: (u, c) => behind(-(c.dist - STOP), c.t), onRoad: (u, c) => { const wx = -(c.dist - STOP); path(wx); puddle(c.t, wx); },
        truck: (u, c) => ({ happy: u < 15.6 || u > 23, moving: u < 8 }),
        beforeTruck: (u, c) => { const wx = -(c.dist - STOP);
          const dip = u > 13.0 && u < 14.6 ? Math.sin((u - 13.0) / 1.6 * Math.PI) : 0;
          kitten(KX + wx + dip * 8, GY - 2, c.t, .95, { mouth: c.talk('kiki'), worried: u > 12.4 && u < 23, look: u > 16 ? -1 : 1, poke: dip }); },
        front: (u, c) => { splashes(KX + 44, clamp((u - 13.6) / .8)); } }),
      says: NOTB([['toet', "Hi! I'm Little Truck Toet!", 5.2, 8.2, ...TB],
             ['kiki', 'Hi Toet! I want to go to the park!', 8.6, 12.2, KX + 60, 348, 26],
             ['kiki', 'But my paws get wet!', 12.6, 15.8, KX + 60, 348, 26],
             ['toet', 'What a big puddle!', 16.2, 18.8, ...TB],
             ['toet', 'We need a path! We need a helper!', 19.2, 24.0, (u, c) => c.bx + 200, (u, c) => c.Tk.by - 262]]),
      sfx: [[1.5, 'honk', .5], [8.8, 'meow', .3, .1], [13.7, 'splash', .35, .1], [14.2, 'meow:1.2', .25, .1], [20.6, 'honk', .4], [21.4, 'honk', .35]] },

    // 1 – Molly reverses in, says hello, her drum goes round and round; the three moulds pop into the puddle
    { d: 24, draw: stage({ scene: (u, c) => {
          const k = ease(clamp((u - .3) / 5.4)), rx = lerp(1120, MXP[0], k), mov = u > .3 && u < 5.7;
          const mk = j => ease(clamp((u - 19.4 - j * .8) / .4));
          [0, 1, 2].forEach(j => { if (mk(j) > 0) { x.save(); x.translate(SX[j], SY); x.scale(mk(j), mk(j)); x.translate(-SX[j], -SY); stone(j, 0, 0, 0); x.restore(); } });
          kitten(KX, GY - 2, c.t, .95, { mouth: c.talk('kiki'), look: 1 });
          const spin = u > 10 && u < 15.4 ? 1 : .25;
          molly(rx, MS, c.t, { moving: mov, roll: -rx / 20, mouth: c.talk('molly'), look: -2, drum: c.t * .35 * spin + (u > 10 ? (Math.min(u, 15.4) - 10) * .9 : 0) });
          if (mov && rx < PX + PRX) splashes(rx + 40 * MS, (c.t * 2) % 1); } }),
      says: [['molly', "Hi! I'm Molly the Mixer!", 6.2, 9.6, 690, 290, 26], ['molly', 'My drum goes round and round!', 10.0, 14.4, 660, 290, 26],
             ['toet', 'Can you make a path, Molly?', 15.0, 18.6, (u, c) => c.bx + 200, (u, c) => c.Tk.by - 262], ['molly', 'Yes! Stepping stones!', 19.0, 22.8, 690, 290, 26]],
      big: NOTB([['Round and round!', 10.4, 15.2, W / 2, 84, 60, '#7b2cbf']]),
      sfx: [[.6, 'whirr', .2, .6], [1.0, 'beep', .25, .5], [1.8, 'beep', .25, .5], [2.6, 'beep', .25, .5], [3.4, 'beep', .25, .5], [4.2, 'splash', .3, .2],
            [10.2, 'whirr', .25, .3], [12.4, 'whirr', .2, .3], [19.4, 'pop', .3, -.2], [20.2, 'pop', .3, 0], [21.0, 'pop', .3, .2]] },

    // 2 – the pours: ONE, TWO, THREE stepping stones
    { d: 24, draw: (u, c) => { const p = pourState(u);
        stage({ scene: (uu, cc) => {
          [0, 1, 2].forEach(j => stone(j, 0, p.fills[j], 0, { num: uu > POURS[j] + PD }));
          kitten(KX, GY - 2, cc.t, .95, { mouth: cc.talk('kiki'), look: 1 });
          const tip = chuteAt(p.mx, p.down);
          molly(p.mx, MS, cc.t, { moving: p.moving, roll: -p.mx / 20, mouth: cc.talk('molly'), look: -2, drum: cc.t * .5, chute: p.down > .02 ? tip : null,
            pour: p.i >= 0 ? clamp(p.pk * 1.3) * clamp((1 - p.pk) * 5) : 0, target: p.i >= 0 ? [SX[p.i], SY - 2] : null });
          if (p.moving) splashes(p.mx + 40 * MS, (cc.t * 2) % 1); } })(u, c); },
      big: NOTB([['One!', POURS[0] + PD - .4, POURS[1] - 1.2, W / 2, 84, 64, '#7b2cbf'], ['Two!', POURS[1] + PD - .4, POURS[2] - 1.2, W / 2, 84, 64, '#7b2cbf'],
                 ['Three!', POURS[2] + PD - .4, 20.8, W / 2, 84, 64, '#7b2cbf']]),
      says: NOTB([['molly', 'Three stepping stones!', 19.0, 21.8, 830, 290, 26], ['kiki', 'Yay! Let me go!', 21.4, 23.8, KX + 60, 348, 26]]),
      sfx: [...POURS.flatMap((s, r) => [[s - .4, 'whirr', .15, .3], [s + .2, 'pour', .45, .1], [s + PD - .3, `chime:${['G5', 'B5', 'D6'][r]}`, .45, 0]]),
            [POURS[1] - MOVE - .1, 'beep', .2, .4], [POURS[2] - MOVE - .1, 'beep', .2, .4], [19.0, 'beep', .2, .4]] },

    // 3 – Kiki pokes: still SOFT (paw print!); wait… wait…; knock, knock: now it is HARD; question: soft or hard? – Hard!
    { d: 33, draw: (u, c) => {
        const dry = ease(clamp((u - WAIT0) / (WAIT1 - WAIT0)));
        const pk = u > POKE && u < POKE + 1.6 ? Math.sin((u - POKE) / 1.6 * Math.PI) : 0;
        const kn = Math.max(0, ...[KNOCK, KNOCK + .32].map(s => u > s - .25 && u < s + .2 ? 1 - Math.abs(u - s) / .25 : 0));
        const cd = clamp((u - KNOCK + 1.0) / .6) * clamp((KNOCK + 2.2 - u) / .6);
        stage({ skyP: lerp(.07, .13, ease(clamp((u - WAIT0) / (WAIT1 - WAIT0)))), scene: (uu, cc) => {
          [0, 1, 2].forEach(j => stone(j, 0, 1, dry, { num: true, print: j === 0 ? clamp((uu - POKE - .7) / .3) : 0 }));
          kitten(KX + pk * 14, GY - 2, cc.t, .95, { mouth: cc.talk('kiki'), look: 1, poke: pk, worried: uu > 2 && uu < 9 });
          molly(MXR, MS, cc.t, { mouth: cc.talk('molly'), look: -2, drum: cc.t * .3, chute: cd > .02 ? chuteAt(MXR, cd, lerp(GY - 60, GY - 30 + kn * 6, cd), SX[2] + 14) : null }); },
          front: (uu, cc) => { if (uu > KNOCK - .2 && uu < KNOCK + 1.2) C.sparkles(SX[2], SY - 4, cc.t, 6, 40, '#ffd23f'); } })(u, c);
        clock(W / 2, 176, 40, (u - WAIT0) * 2, clamp((u - WAIT0 - .2) / .4) * clamp((WAIT1 - u) / .4));
      },
      big: NOTB([['SOFT', POKE + 2.6, 8.4, W / 2, 84, 70, '#e64980'],
                 ['Wait… wait…', WAIT0 + .3, WAIT1 - .2, W / 2, 76, 52, '#e8590c'],
                 ['HARD', KNOCK + 1.4, 23.2, W / 2, 84, 70, '#495057'],
                 ['Is the stone soft or hard?', 23.6, 28.4, W / 2, 62, 42, '#1c7ed6'], ...dots(23.6, 118, '#1c7ed6'),
                 ['Hard!', 28.6, 32.4, W / 2, 84, 64, '#1c7ed6']]),
      says: NOTB([['molly', 'Wait! It is still SOFT!', POKE + .6, POKE + 4.0, 780, 290, 26],
             ['kiki', 'Oops! A paw print!', 4.6, 7.8, KX + 60, 348, 26],
             ['molly', 'Knock, knock! Now it is HARD!', KNOCK + 1.0, KNOCK + 5.0, 740, 290, 26]]),
      sfx: [[POKE + .6, 'squish', .5, -.2], [POKE + .9, 'meow:1.2', .25, -.2], [WAIT0, 'tick', .25], [WAIT0 + 1.6, 'tick', .25], [WAIT0 + 3.2, 'tick', .25], [WAIT0 + 4.8, 'tick', .25],
            [WAIT0 + 6.4, 'tick', .25], [WAIT1 - .2, 'twinkle:G6', .3], [KNOCK - .1, 'knock', .6, .1], [KNOCK + 1.5, 'chime:D6', .4],
            [24.4, 'tick', .3], [25.2, 'tick', .3], [26.0, 'tick', .3], [28.6, 'chime:G6', .45], [28.7, 'twinkle:D7', .25]] },

    // 4 – Molly makes room, Kiki hops across 1-2-3, thank you
    { d: 19, draw: stage({ skyP: .13, scene: (u, c) => {
          [0, 1, 2].forEach(j => stone(j, 0, 1, 1, { num: true, print: j === 0 ? 1 : 0 }));
          const mk = ease(clamp((u - 1.0) / 2.0)), mx = lerp(MXR, 726, mk);
          molly(mx, MS, c.t, { mouth: c.talk('molly'), look: -2, drum: c.t * .3, moving: mk > 0 && mk < 1, roll: -mx / 20 });
          const [kx, ky] = kikiHop(u);
          kitten(kx, ky, c.t, .95, { mouth: c.talk('kiki'), look: u > 8 ? 1 : 0, tail: u > 7.8 ? 8 : 2.4 }); },
        truck: (u) => ({ hop: u > 14.2 && u < 16.6 ? Math.abs(Math.sin((u - 14.2) * 6)) * 8 : 0 }) }),
      big: NOTB([['One!', HOPS[0] + .5, HOPS[1] + .3, W / 2, 84, 60, '#7b2cbf'], ['Two!', HOPS[1] + .5, HOPS[2] + .3, W / 2, 84, 60, '#7b2cbf'], ['Three!', HOPS[2] + .5, HOPS[3] + 1.0, W / 2, 84, 60, '#7b2cbf']]),
      says: NOTB([['molly', 'Now you can cross, Kiki!', .4, 3.4, 820, 290, 26],
             ['kiki', 'I did it! Thank you, Molly!', 8.6, 11.8, 560, 348, 26], ['molly', "You're welcome, Kiki!", 12.2, 14.8, 860, 290, 26],
             ['toet', 'Hooray!', 14.6, 17.4, ...TB]]),
      sfx: [[1.0, 'beep', .2, .5], ...[0, 1, 2].map(j => [HOPS[j] + .55, `chime:${['G5', 'B5', 'D6'][j]}`, .4, -.2 + j * .2]), [HOPS[3] + .5, 'boing', .25, .3],
            [8.0, 'tada', .3], [8.4, 'meow:1.1', .3, .2], [14.6, 'honk', .35], [15.0, 'cheer', .2]] },

    // 5 – recap: SOFT / HARD
    { d: 14, draw: (u, c) => {
        stage({ skyP: .13, scene: (uu, cc) => { [0, 1, 2].forEach(j => stone(j, 0, 1, 1, { num: true, print: j === 0 ? 1 : 0 }));
          molly(726, MS, cc.t, { look: -2, drum: cc.t * .3 }); kitten(670, GY - 2, cc.t, .95, { look: -1 }); } })(u, c);
        const ov = clamp((u - .4) / .5) * clamp((13.4 - u) / .5);
        if (ov > 0) { x.fillStyle = `rgba(250,245,255,${(.94 * ov).toFixed(3)})`; x.fillRect(0, 0, W, H);
          x.save(); x.globalAlpha = ov;
          [['SOFT', 300, '#e64980', 1.2, softIcon, 'squishy'], ['HARD', 660, '#495057', 4.8, hardIcon, 'knock, knock']].forEach(([w, cx, col, t0, icon, sub]) => {
            const k = clamp((u - t0) / .4); if (k <= 0) return;
            x.save(); x.globalAlpha *= k;
            x.fillStyle = '#fff'; x.strokeStyle = INK; x.lineWidth = 4; rr(cx - 140, 150, 280, 310, 26); x.fill(); x.stroke();
            icon(cx, 270, c.t);
            C.bigText(w, cx, 388, 1, 52, col);
            x.fillStyle = '#495057'; x.font = C.FONT(26); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(sub, cx, 436);
            x.restore(); });
          x.restore(); }
      },
      big: NOTB([['Soft and hard!', .8, 13.2, W / 2, 84, 56, '#7b2cbf']]),
      sfx: [[1.2, 'chime:G5', .45], [1.4, 'squish', .35], [4.8, 'chime:D6', .45], [5.0, 'knock', .4, .2]] },

    // 6 – bye-bye: Molly drives off, Kiki runs into the park, then Toet drives away (all gone before the subscribe pill)
    { d: 17, draw: (u, c) => {
        drive({ segs: [[0, 0], [9.0, 0], [10.8, 150], [60, 150]], dist0: STOP, bx: uu => lerp(BX, 1260, ease(clamp((uu - 9.2) / 2.6))), noLeaves: true, near: 'trees',
          skyP: lerp(.13, .16, clamp(u / 17)),
          behind: (uu, cc) => behind(-(cc.dist - STOP), cc.t), onRoad: (uu, cc) => { const wx = -(cc.dist - STOP); path(wx); puddle(cc.t, wx);
            [0, 1, 2].forEach(j => stone(j, wx, 1, 1, { num: true, print: j === 0 ? 1 : 0 })); },
          beforeTruck: (uu, cc) => { const wx = -(cc.dist - STOP);
            const mk = ease(clamp((uu - 5.0) / 3.0)), kk = ease(clamp((uu - 7.0) / 2.2));
            if (mk < 1) molly(lerp(726, 1300, mk) + wx, MS, cc.t, { mouth: cc.talk('molly'), look: -2, drum: cc.t * .3, moving: mk > 0, roll: mk * 40 });
            if (kk < 1) kitten(lerp(670, 1060, kk) + wx, GY - 2 - (kk > 0 ? Math.abs(Math.sin(kk * Math.PI * 5)) * 16 : 0), cc.t, .95, { mouth: cc.talk('kiki'), look: -1, tail: 8 }); },
          truck: () => ({ happy: true }) })(u, c);
      },
      says: [['toet', 'Thank you, Molly!', .6, 3.0, ...TB], ['molly', 'Bye-bye! Round and round!', 3.2, 6.2, 820, 290, 26],
             ['kiki', 'Bye-bye, Toet!', 6.4, 8.8, 640, 348, 26]],
      sfx: [[.8, 'honk', .3], [3.6, 'beep', .25, .5], [5.2, 'whirr', .2, .6], [7.0, 'meow:1.2', .25, .4], [9.4, 'honk', .3], [11.0, 'twinkle:G6', .3]] },
  ],
});
