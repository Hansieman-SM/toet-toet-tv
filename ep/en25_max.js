// Little Truck Toet – Toet's Helper Friends: Max the Tow Truck (English story episode, approved "Helper Friends" idea).
// A snowy December day. Little Truck Toet finds Lulu (new small original character: a round pink ELECTRIC little car with a
// lightning badge) stuck with her nose in a big snowdrift – her wheels spin, "vroom, vroom!". Toet tries to PUSH her from behind,
// but pushing only packs the snow tighter: "Oh no! Now I'm stuck even more!". Toet honks for a helper. Max the Tow Truck (new
// character, original design: an orange ELECTRIC tow truck – lightning badge, no exhaust, amber roof beacon, a boom with a pulley
// and a hook on a cable) reverses in ("beep, beep, beep"), lowers his hook and PULLS with his winch: "One! Two! Three!" – POP, Lulu is
// free. Pause question: "Is Max pushing or pulling?" – "Pulling!". Recap card PUSH / PULL, thank you, bye-bye.
// Learning moment: PUSH (away from you) and PULL (towards you), counting to three, asking for help.
// New music: towtruck_long (easy-going swung 'road shuffle' in C – clean twangy electric-guitar lead with tremolo + slap-back echo,
// palm-muted rhythm chugs, walking upright bass, brushes; new sfx 'winch', 'hookclink', 'spin').
const C = require('../lib/common'), T = require('../lib/toet');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, circ, rr, hash, INK } = C;
const { drive } = St;
const GY = T.ROAD + 46;                                   // ground line under all wheels (same as Toet)
const BX = 110;
const TB = [(u, c) => c.bx + 140, (u, c) => c.Tk.by - 262];
const M1 = T.motion([[0, 150], [5, 150], [8, 0]]), STOP = M1.distAt(8);
const NOTB = a => process.env.THUMBBG ? [] : a;
const blinkAt = (t, off = 0) => (t + off) % 4.2 > 4.05;
const cheeks = (cx, cy, r) => { x.fillStyle = 'rgba(255,110,120,.45)'; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); };

// ---------- layout (screen x when dist = STOP) ----------
const L0 = 448, LS = .9;                                   // Lulu centre + scale (spans L0 ± 75*LS)
const DX = 594, DRX = 116, DH0 = 70;                       // snowdrift centre, half width, height
const MX = 716, MS = .82;                                  // Max: rear end x + scale (front at MX + 250*MS)
const LULU_OUT = L0 + 104;                                 // where Lulu ends up after the pull
const BOOM = [MX + 8 * MS, GY - 150 * MS];                 // pulley at the boom tip
const ringOf = (lx, ang) => { const rx = lx - 45 * LS, ry = GY - 4; const dx = 120 * LS, dy = -28 * LS;   // front tow ring, rotated about the rear wheel
  return [rx + dx * Math.cos(ang) - dy * Math.sin(ang), ry + dx * Math.sin(ang) + dy * Math.cos(ang)]; };

// ---------- the snowdrift (h = height, wide = flattening 0..1) ----------
function drift(t, wx, h, o = {}) {
  const cx = DX + wx, rx = DRX + (o.spread || 0);
  if (h <= 1) return;
  x.save(); x.strokeStyle = 'rgba(110,140,180,.55)'; x.lineWidth = 2.5;
  const g = x.createLinearGradient(0, GY - h, 0, GY + 6); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#dde9f6');
  x.fillStyle = g; x.beginPath(); x.moveTo(cx - rx, GY + 6);
  x.bezierCurveTo(cx - rx * .7, GY - h * .7, cx - rx * .35, GY - h * 1.05, cx - rx * .05, GY - h);
  x.bezierCurveTo(cx + rx * .3, GY - h * .95, cx + rx * .55, GY - h * .8, cx + rx * .72, GY - h * .45);
  x.bezierCurveTo(cx + rx * .85, GY - h * .2, cx + rx * .95, GY, cx + rx, GY + 6); x.closePath(); x.fill(); x.stroke();
  // little sparkle dots on the snow
  for (let i = 0; i < 7; i++) { const px = cx - rx * .6 + i * rx * .2, py = GY - h * (.35 + .4 * hash(i + 3)) + 4;
    x.fillStyle = `rgba(160,200,240,${(.4 + .4 * Math.sin(t * 2 + i)).toFixed(3)})`; x.beginPath(); x.arc(px, py, 2, 0, 7); x.fill(); }
  x.restore();
}

// ---------- Lulu, the little pink electric car (original design). origin = ground under her middle, facing right ----------
function lulu(cx, s, t, o = {}) {
  const ang = o.tilt || 0, bob = o.moving ? Math.sin(t * 12) * 1.2 : 0, shake = o.spin ? Math.sin(t * 40) * 1.2 : 0;
  x.save(); x.translate(cx - 45 * s + shake, GY - 4 + bob); x.rotate(ang); x.translate(45 * s, 4); x.scale(s, s);
  x.lineJoin = 'round'; x.strokeStyle = INK; x.lineWidth = 3.5;
  x.fillStyle = 'rgba(0,0,0,.15)'; x.beginPath(); x.ellipse(0, 0, 82, 6, 0, 0, 7); x.fill();
  // body
  x.fillStyle = '#ff8fb3'; x.beginPath(); x.moveTo(-74, -16); x.lineTo(-74, -46); x.quadraticCurveTo(-74, -56, -62, -58);
  x.lineTo(-40, -58); x.quadraticCurveTo(-30, -96, 4, -96); x.quadraticCurveTo(36, -96, 46, -60); x.lineTo(66, -56);
  x.quadraticCurveTo(78, -52, 78, -40); x.lineTo(78, -16); x.closePath(); x.fill(); x.stroke();
  // windows: back window + windshield with eyes
  x.fillStyle = '#d8f3ff'; x.lineWidth = 3;
  x.beginPath(); x.moveTo(-30, -60); x.quadraticCurveTo(-24, -86, -4, -88); x.lineTo(-4, -60); x.closePath(); x.fill(); x.stroke();
  x.beginPath(); x.moveTo(4, -88); x.quadraticCurveTo(30, -88, 38, -60); x.lineTo(4, -60); x.closePath(); x.fill(); x.stroke();
  const lk = o.look ?? 1;
  if (blinkAt(t, .9)) { x.fillStyle = INK; x.fillRect(10, -73, 9, 2.6); x.fillRect(24, -73, 9, 2.6); }
  else [14, 28].forEach(ex => { circ(ex + lk, -73, 4.6, INK); circ(ex + lk + 1.4, -74.6, 1.6, '#fff'); });
  if (o.worried) { x.strokeStyle = INK; x.lineWidth = 2.5; x.beginPath(); x.moveTo(9, -82); x.lineTo(17, -80); x.moveTo(34, -82); x.lineTo(26, -80); x.stroke(); }
  // mouth on the front
  const m = o.mouth || 0; x.strokeStyle = INK; x.lineWidth = 3;
  if (m > .05) { x.fillStyle = INK; x.beginPath(); x.ellipse(64, -34, 5, 2.5 + m * 4, 0, 0, 7); x.fill(); }
  else if (o.worried) { x.beginPath(); x.arc(64, -28, 6, Math.PI + .5, -.5); x.stroke(); }
  else { x.beginPath(); x.arc(63, -40, 8, .3, Math.PI - .4); x.stroke(); }
  cheeks(72, -46, 4.5);
  // lightning badge on the door, headlight, tow ring
  circ(-30, -36, 11, '#2fb36a', INK, 2.5); T.bolt(-30, -36, .45, '#ffd23f');
  circ(76, -26, 4.5, '#fff6b0', INK, 2);
  x.strokeStyle = '#6c757d'; x.lineWidth = 3; x.beginPath(); x.arc(84, -24, 5, 0, 7); x.stroke();
  x.strokeStyle = 'rgba(255,255,255,.7)'; x.lineWidth = 3; x.beginPath(); x.moveTo(-60, -50); x.lineTo(-46, -50); x.stroke();
  // wheels
  [-45, 45].forEach(wx => { circ(wx, -14, 16, INK); circ(wx, -14, 7, '#dfe7ef');
    x.save(); x.translate(wx, -14); x.rotate(o.roll || 0); x.strokeStyle = INK; x.lineWidth = 2.5;
    for (let i = 0; i < 3; i++) { x.rotate(Math.PI * 2 / 3); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 6); x.stroke(); } x.restore(); });
  x.restore();
}
// snow puffs flying back from Lulu's spinning rear wheel
function spinPuffs(cx, t, a = 1) {
  const wx = cx - 45 * LS;
  for (let k = 0; k < 7; k++) { const age = (t * 1.8 + k / 7) % 1;
    x.fillStyle = `rgba(255,255,255,${(a * .85 * (1 - age)).toFixed(3)})`; x.strokeStyle = `rgba(120,150,190,${(a * .4 * (1 - age)).toFixed(3)})`; x.lineWidth = 1.5;
    x.beginPath(); x.arc(wx - 14 - age * 52, GY - 10 - age * 34 + Math.sin(k * 2.3) * 7, 4 + age * 6, 0, 7); x.fill(); x.stroke(); }
}

// ---------- Max the Tow Truck (original design). origin = ground under his rear end, facing right ----------
// o.cable: [x, y] target in screen coords for the hook (null = hook hanging short)
function max(rx, s, t, o = {}) {
  const bob = o.moving ? Math.sin(t * 11) * 1.2 : 0;
  x.save(); x.translate(rx, GY + bob); x.scale(s, s); x.lineJoin = 'round'; x.strokeStyle = INK; x.lineWidth = 4;
  x.fillStyle = 'rgba(0,0,0,.16)'; x.beginPath(); x.ellipse(125, -2, 132, 8, 0, 0, 7); x.fill();
  // chassis
  x.fillStyle = '#495057'; rr(-4, -42, 256, 22, 7); x.fill(); x.stroke();
  // flat bed with the winch drum
  x.fillStyle = '#ffb347'; rr(0, -66, 158, 28, 8); x.fill(); x.stroke();
  x.save(); x.translate(80, -52); x.scale(1, 1); x.fillStyle = '#ffffff'; x.font = C.FONT(24); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('MAX', 0, 2); x.restore();
  x.fillStyle = '#6c757d'; rr(116, -92, 30, 26, 6); x.fill(); x.stroke();
  x.save(); x.translate(131, -79); x.rotate(o.winch || 0); x.strokeStyle = '#dee2e6'; x.lineWidth = 3;
  x.beginPath(); x.moveTo(-8, 0); x.lineTo(8, 0); x.moveTo(0, -8); x.lineTo(0, 8); x.stroke(); x.restore();
  // boom: from the bed up and back to the pulley
  x.fillStyle = '#ff8c1a'; x.beginPath(); x.moveTo(104, -66); x.lineTo(118, -66); x.lineTo(16, -148); x.lineTo(2, -144); x.closePath(); x.fill(); x.stroke();
  x.strokeStyle = 'rgba(29,53,87,.35)'; x.lineWidth = 2; for (let i = 1; i < 4; i++) { const k = i / 4; x.beginPath(); x.moveTo(lerp(104, 2, k) + 3, lerp(-66, -144, k)); x.lineTo(lerp(118, 16, k) - 3, lerp(-66, -148, k)); x.stroke(); }
  x.strokeStyle = INK; x.lineWidth = 4; circ(8, -150, 9, '#adb5bd', INK, 3); circ(8, -150, 3, INK);
  // cab
  x.fillStyle = '#ff9f1c'; x.beginPath(); x.moveTo(160, -40); x.lineTo(160, -124); x.quadraticCurveTo(160, -134, 170, -134); x.lineTo(214, -134);
  x.quadraticCurveTo(230, -134, 236, -114); x.lineTo(250, -70); x.quadraticCurveTo(254, -60, 254, -50); x.lineTo(254, -40); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = '#d8f3ff'; x.lineWidth = 3; x.beginPath(); x.moveTo(174, -122); x.lineTo(214, -122); x.quadraticCurveTo(222, -122, 226, -110); x.lineTo(236, -82); x.lineTo(174, -82); x.closePath(); x.fill(); x.stroke();
  const lk = o.look ?? 2;
  if (blinkAt(t, 2.3)) { x.fillStyle = INK; x.fillRect(188, -102, 12, 3); x.fillRect(210, -102, 12, 3); }
  else [194, 216].forEach(ex => { circ(ex + lk, -101, 6.5, INK); circ(ex + lk + 2, -103, 2.2, '#fff'); });
  const m = o.mouth || 0; x.strokeStyle = INK; x.lineWidth = 3;
  if (m > .05) { x.fillStyle = INK; x.beginPath(); x.ellipse(236, -56, 7, 3 + m * 5, 0, 0, 7); x.fill(); }
  else { x.beginPath(); x.arc(232, -62, 11, .3, Math.PI - .4); x.stroke(); }
  cheeks(246, -70, 5);
  // lightning badge on the door, headlight, amber roof beacon
  circ(184, -62, 13, '#2fb36a', INK, 3); T.bolt(184, -62, .55, '#ffd23f');
  circ(250, -46, 5.5, '#fff6b0', INK, 2);
  x.fillStyle = INK; x.fillRect(188, -140, 22, 7);
  circ(199, -146, 8, C.mix('#ffb000', '#ffe066', .5 + .5 * Math.sin(t * 6)), INK, 2.5);
  // wheels
  [48, 206].forEach(wx => { circ(wx, -20, 20, INK); circ(wx, -20, 9, '#dfe7ef');
    x.save(); x.translate(wx, -20); x.rotate(o.roll || 0); x.strokeStyle = INK; x.lineWidth = 3;
    for (let i = 0; i < 3; i++) { x.rotate(Math.PI * 2 / 3); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 8); x.stroke(); } x.restore(); });
  x.restore();
  // cable + hook (screen coords)
  const px = rx + 8 * s, py = GY - 150 * s + bob;
  const [hx, hy] = o.cable || [px, py + 46 * s * (o.hookLen ?? 1)];
  x.strokeStyle = '#343a40'; x.lineWidth = 2.5 * s / .82; x.beginPath(); x.moveTo(px, py + 8 * s);
  if (o.cable && o.slack) x.quadraticCurveTo((px + hx) / 2, Math.max(py, hy) + o.slack, hx, hy); else x.lineTo(hx, hy); x.stroke();
  x.save(); x.translate(hx, hy); x.strokeStyle = '#495057'; x.lineWidth = 3.5;
  x.beginPath(); x.arc(0, 6, 6, -Math.PI / 2, Math.PI * .9); x.stroke(); x.restore();
}

// falling snow (deterministic, light)
function snowfall(t, n = 40, a = .8) {
  for (let i = 0; i < n; i++) {
    const sp = 18 + hash(i + 3) * 22, r = 1.4 + hash(i + 9) * 2.2;
    const py = ((hash(i + 7) * (H + 30) + t * sp) % (H + 30)) - 15;
    const px = ((hash(i) * W + Math.sin(t * .7 + i * 1.7) * 18 - t * 6) % W + W) % W;
    x.fillStyle = `rgba(255,255,255,${a * (.6 + hash(i + 1) * .4)})`; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill();
  }
}
function dots(s, y, col) { return ['•', '• •', '• • •'].map((d, k) => [d, s + .8 + k * .8, s + 3.4, W / 2, y, 60, col]); }
function puff(cx, cy, k, n = 10, r = 70) {   // snow burst, k = 0..1 age
  if (k <= 0 || k >= 1) return;
  for (let i = 0; i < n; i++) { const a = -Math.PI * (.1 + .8 * i / (n - 1)), d = r * ease(k) * (.6 + .4 * hash(i + 21));
    x.fillStyle = `rgba(255,255,255,${(1 - k).toFixed(3)})`; x.strokeStyle = `rgba(120,150,190,${(.5 * (1 - k)).toFixed(3)})`; x.lineWidth = 1.5;
    x.beginPath(); x.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d * .7, 6 + 8 * k, 0, 7); x.fill(); x.stroke(); }
}

// ---------- shot 0: the push ----------
const PUSH0 = 18.4, PUSH1 = 21.6;
function push0(u) {            // -> { tb: Toet bx, lx: Lulu x, tilt }
  const k = clamp((u - PUSH0) / (PUSH1 - PUSH0)), back = ease(clamp((u - 22.2) / 1.6));
  const fwd = ease(Math.min(k, 1)) * 58;                     // Toet rolls forward 58 px, touches Lulu after 41 px
  const tb = BX + fwd * (1 - back), lx = L0 + Math.max(0, fwd - 41);
  return { tb, lx, tilt: .07 + Math.max(0, fwd - 41) / 17 * .06 };
}
// ---------- shot 2: the pull ----------
const TUG = [2.0, 7.0, 12.0], POP = 16.6;
function pull2(u) {            // -> { lx, tilt, dh, winching, popK }
  let n = 0; TUG.forEach(s => { n += ease(clamp((u - s - .6) / .9)); });
  const pk = ease(clamp((u - POP) / .7));
  const lx = lerp(L0 + 17 + n * 16, LULU_OUT, pk);
  const tilt = lerp(.13 - n * .025, 0, pk) - Math.sin(clamp((u - POP) / .7) * Math.PI) * .08;
  const dh = lerp(DH0 - n * 9, 12, pk);
  const winching = TUG.some(s => u > s && u < s + 1.6);
  return { lx, tilt, dh, spread: pk * 40, winching, pk };
}
const MAXLOOK = -3;

const stage = (o = {}) => drive({ segs: [[0, 0], [60, 0]], dist0: STOP, bx: o.bx || BX, noLeaves: true, near: 'trees', snow: 1, skyP: o.skyP,
  beforeTruck: (u, c) => { if (o.scene) o.scene(u, c); },
  truck: (u, c) => Object.assign({ happy: true }, o.truck ? o.truck(u, c) : {}),
  front: (u, c) => { if (o.front) o.front(u, c); snowfall(c.t, 36, .75); } });

// recap icons
function crate(cx, cy, col) { x.fillStyle = col; x.strokeStyle = INK; x.lineWidth = 4; rr(cx - 30, cy - 30, 60, 60, 8); x.fill(); x.stroke();
  x.strokeStyle = 'rgba(29,53,87,.4)'; x.lineWidth = 3; x.beginPath(); x.moveTo(cx - 30, cy); x.lineTo(cx + 30, cy); x.moveTo(cx, cy - 30); x.lineTo(cx, cy + 30); x.stroke(); }
function arrow(x0, x1, y, col) { x.strokeStyle = col; x.fillStyle = col; x.lineWidth = 9; x.lineCap = 'round';
  x.beginPath(); x.moveTo(x0, y); x.lineTo(x1 - Math.sign(x1 - x0) * 10, y); x.stroke();
  const d = Math.sign(x1 - x0); x.beginPath(); x.moveTo(x1 + d * 6, y); x.lineTo(x1 - d * 18, y - 16); x.lineTo(x1 - d * 18, y + 16); x.closePath(); x.fill(); }
function pushIcon(cx, cy, t) {    // a hand-free bumper pushes the crate AWAY (to the right)
  const k = .5 - .5 * Math.cos(t * 2.2), off = k * 30;
  x.fillStyle = '#e9ecef'; x.strokeStyle = INK; x.lineWidth = 3; rr(cx - 100, cy + 32, 200, 10, 5); x.fill(); x.stroke();
  x.fillStyle = '#ffd23f'; x.lineWidth = 4; rr(cx - 98 + off, cy - 20, 34, 50, 8); x.fill(); x.stroke();
  crate(cx - 18 + off + 14, cy, '#ffb347');
  arrow(cx + 40 + off, cx + 86 + off * .3, cy - 50, '#e8590c');
}
function pullIcon(cx, cy, t) {    // a rope pulls the crate TOWARDS the puller (to the left)
  const k = .5 - .5 * Math.cos(t * 2.2), off = -k * 30;
  x.fillStyle = '#e9ecef'; x.strokeStyle = INK; x.lineWidth = 3; rr(cx - 100, cy + 32, 200, 10, 5); x.fill(); x.stroke();
  x.strokeStyle = '#343a40'; x.lineWidth = 4; x.beginPath(); x.moveTo(cx - 92, cy); x.lineTo(cx + 2 + off, cy); x.stroke();
  x.fillStyle = '#ff9f1c'; x.strokeStyle = INK; x.lineWidth = 4; rr(cx - 100, cy - 20, 18, 50, 6); x.fill(); x.stroke();
  crate(cx + 32 + off, cy, '#74c0fc');
  arrow(cx + 40 + off, cx - 30 + off * .3, cy - 50, '#1c7ed6');
}

St.episode({
  title: ["Toet's Helper Friends", 60], sub: 'Max the Tow Truck', accent: '#e8590c',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'towtruck', shift: 0 },
  thumb: ['Max the Tow Truck', 'Push or pull?'],
  shots: [
    // 0 – Toet finds Lulu stuck in the snowdrift; he tries to PUSH – she gets stuck even more
    { d: 32, draw: drive({ segs: [[0, 150], [5, 150], [8, 0], [60, 0]], bx: u => push0(u).tb, noLeaves: true, near: 'trees', snow: 1,
        truck: (u, c) => ({ happy: u < 21.8 || u > 30.5, moving: u > PUSH0 && u < 24 }),
        beforeTruck: (u, c) => { const wx = -(c.dist - STOP), p = push0(u), spin = (u > 9.0 && u < 12.2) || (u > 22.6 && u < 25.2);
          lulu(p.lx + wx, LS, c.t, { tilt: p.tilt, spin, worried: u > 8.4, mouth: c.talk('lulu'), roll: spin ? c.t * 20 : 0 });
          if (spin) spinPuffs(p.lx + wx, c.t);
          drift(c.t, wx, DH0 + Math.max(0, p.lx - L0) * .3); },
        front: (u, c) => snowfall(c.t, 40, .8) }),
      says: NOTB([['toet', "Hi! I'm Little Truck Toet!", 5.2, 8.2, ...TB],
             ['lulu', "Help! I'm stuck in the snow!", 8.6, 12.0, L0, 300, 26],
             ['toet', "Don't worry, Lulu!", 12.4, 15.0, ...TB], ['toet', 'I can push you out!', 15.2, 18.2, ...TB],
             ['lulu', "Oh no! Now I'm stuck even more!", 22.4, 26.0, L0 + 40, 300, 26],
             ['toet', 'Pushing does not help. We need a helper!', 26.4, 31.2, (u, c) => c.bx + 200, (u, c) => c.Tk.by - 262]]),
      big: NOTB([['PUSH!', PUSH0 + .3, 22.0, W / 2, 84, 64, '#e8590c']]),
      sfx: [[1.5, 'honk', .5], [9.0, 'spin', .35, .3], [12.6, 'honk', .25], [18.6, 'whirr', .18, -.2], [20.0, 'bump', .3, .1], [20.6, 'crunch', .4, .2],
            [21.2, 'crunch', .35, .2], [22.6, 'spin', .3, .3], [27.0, 'honk', .4], [28.0, 'honk', .35]] },

    // 1 – Max the Tow Truck reverses in, says hello and lowers his hook
    { d: 22, draw: stage({ scene: (u, c) => {
          const k = ease(clamp((u - .3) / 5.0)), rx = lerp(1110, MX, k), mov = u > .3 && u < 5.3;
          lulu(L0 + 17, LS, c.t, { tilt: .13, worried: u < 17, mouth: c.talk('lulu'), look: 2 });
          drift(c.t, 0, DH0 + 5);
          const hk = ease(clamp((u - 13.6) / 3.2));
          max(rx, MS, c.t, { moving: mov, roll: -rx / 20, mouth: c.talk('max'), look: MAXLOOK, hookLen: 1,
            cable: hk > 0 ? [lerp(BOOM[0], ringOf(L0 + 17, .13)[0], hk), lerp(BOOM[1] + 46 * MS, ringOf(L0 + 17, .13)[1], hk)] : null, slack: 10 * hk }); } }),
      says: [['max', "Hi! I'm Max the Tow Truck!", 6.0, 9.6, 780, 290, 26], ['max', 'I can PULL you out!', 10.0, 13.2, 780, 290, 26],
             ['toet', 'Go, Max, go!', 17.4, 20.4, ...TB]],
      sfx: [[.6, 'whirr', .2, .6], [1.0, 'beep', .25, .5], [1.8, 'beep', .25, .5], [2.6, 'beep', .25, .5], [3.4, 'beep', .25, .5], [4.2, 'beep', .25, .5],
            [10.2, 'beep', .2, .5], [13.8, 'winch', .3, .3], [16.9, 'hookclink', .45, -.1], [17.6, 'honk', .3]] },

    // 2 – the pull: "One! Two! Three!" – POP – "Is Max pushing or pulling?" – "Pulling!"
    { d: 28, draw: (u, c) => { const p = pull2(u);
        stage({ scene: (uu, cc) => {
          lulu(p.lx, LS, cc.t, { tilt: p.tilt, worried: uu < POP, spin: p.winching, mouth: cc.talk('lulu'), roll: p.winching ? cc.t * 14 : 0 });
          drift(cc.t, 0, p.dh, { spread: p.spread });
          puff(DX - 30, GY - 30, clamp((uu - POP) / 1.4), 12, 90);
          max(MX + (p.winching ? Math.sin(cc.t * 30) * .8 : 0), MS, cc.t, { mouth: cc.talk('max'), look: MAXLOOK, winch: uu * (p.winching ? 9 : 0) + Math.floor(uu / 5),
            cable: ringOf(p.lx, p.tilt), slack: p.winching ? 0 : (uu > POP + .7 ? 14 : 2) }); },
          truck: (uu) => ({ hop: uu > POP + .4 && uu < POP + 3 ? Math.abs(Math.sin((uu - POP) * 6)) * 8 : 0 }) })(u, c); },
      big: NOTB([['One!', TUG[0] + .6, TUG[1] - .4, W / 2, 96, 64, '#e8590c'], ['Two!', TUG[1] + .6, TUG[2] - .4, W / 2, 96, 64, '#e8590c'],
                 ['Three!', TUG[2] + .6, POP - .2, W / 2, 96, 64, '#e8590c'],
                 ['Is Max pushing or pulling?', 19.0, 23.4, W / 2, 62, 42, '#1c7ed6'], ...dots(19.0, 118, '#1c7ed6'),
                 ['Pulling!', 23.6, 27.6, W / 2, 84, 64, '#1c7ed6']]),
      says: NOTB([['max', 'Pull!', TUG[0] - .2, TUG[0] + 1.8, 780, 290, 26], ['max', 'Pull!', TUG[1] - .2, TUG[1] + 1.8, 780, 290, 26],
             ['max', 'Pull!', TUG[2] - .2, TUG[2] + 1.8, 780, 290, 26], ['lulu', "I'm out! I'm free!", POP + .6, POP + 2.4, LULU_OUT - 30, 300, 26]]),
      sfx: [...TUG.flatMap((s, r) => [[s, 'winch', .32, .3], [s + .9, 'crunch', .4, -.1], [s + 1.5, `chime:${['C6', 'E6', 'G6'][r]}`, .45, .1]]),
            [POP, 'poof', .5], [POP + .3, 'pop', .35], [POP + .6, 'tada', .3], [POP + 1.0, 'cheer', .22],
            [19.8, 'tick', .3], [20.6, 'tick', .3], [21.4, 'tick', .3], [23.6, 'chime:C7', .45], [23.7, 'twinkle:G6', .25]] },

    // 3 – Lulu is free: thank you; Max reels his cable in
    { d: 12, draw: stage({ scene: (u, c) => {
          lulu(LULU_OUT, LS, c.t, { mouth: c.talk('lulu'), look: 2 });
          drift(c.t, 0, 12, { spread: 40 });
          const rk = ease(clamp((u - 6.8) / 2.6));
          max(MX, MS, c.t, { mouth: c.talk('max'), look: MAXLOOK, winch: rk * 20, cable: rk < 1 ? [lerp(ringOf(LULU_OUT, 0)[0], BOOM[0], rk), lerp(ringOf(LULU_OUT, 0)[1], BOOM[1] + 46 * MS, rk)] : null, slack: 14 * (1 - rk) }); } }),
      says: [['lulu', 'Thank you, Max! Thank you, Toet!', .6, 3.8, LULU_OUT - 40, 300, 26], ['max', "You're welcome, Lulu!", 4.2, 7.0, 780, 290, 26],
             ['toet', 'Hooray!', 7.4, 9.8, ...TB]],
      sfx: [[4.4, 'beep', .2, .5], [6.9, 'winch', .25, .3], [7.6, 'honk', .35], [9.6, 'hookclink', .3, .2]] },

    // 4 – recap: PUSH / PULL
    { d: 14, draw: (u, c) => {
        stage({ scene: (uu, cc) => { lulu(LULU_OUT, LS, cc.t, { look: 2 }); drift(cc.t, 0, 12, { spread: 40 }); max(MX, MS, cc.t, { look: MAXLOOK }); } })(u, c);
        const ov = clamp((u - .4) / .5) * clamp((13.4 - u) / .5);
        if (ov > 0) { x.fillStyle = `rgba(255,248,240,${(.94 * ov).toFixed(3)})`; x.fillRect(0, 0, W, H);
          x.save(); x.globalAlpha = ov;
          [['PUSH', 300, '#e8590c', 1.2, pushIcon, 'away'], ['PULL', 660, '#1c7ed6', 4.8, pullIcon, 'towards']].forEach(([w, cx, col, t0, icon, sub]) => {
            const k = clamp((u - t0) / .4); if (k <= 0) return;
            x.save(); x.globalAlpha *= k;
            x.fillStyle = '#fff'; x.strokeStyle = INK; x.lineWidth = 4; rr(cx - 140, 150, 280, 310, 26); x.fill(); x.stroke();
            icon(cx, 270, c.t);
            C.bigText(w, cx, 388, 1, 52, col);
            x.fillStyle = '#495057'; x.font = C.FONT(26); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(sub, cx, 436);
            x.restore(); });
          x.restore(); }
      },
      big: NOTB([['Push and pull!', .8, 13.2, W / 2, 84, 56, '#e8a400']]),
      sfx: [[1.2, 'chime:C6', .45], [1.4, 'bump', .3], [4.8, 'chime:G6', .45], [5.0, 'winch', .2, .2]] },

    // 5 – bye-bye: Max and Lulu drive off to the right, then Toet (all gone before the subscribe pill)
    { d: 17, draw: (u, c) => {
        drive({ segs: [[0, 0], [9.0, 0], [10.8, 150], [60, 150]], dist0: STOP, bx: uu => lerp(BX, 1260, ease(clamp((uu - 9.2) / 2.6))), noLeaves: true, near: 'trees', snow: 1,
          skyP: lerp(.12, .3, clamp(u / 17)),
          beforeTruck: (uu, cc) => { const wx = -(cc.dist - STOP);
            const mk = ease(clamp((uu - 7.0) / 3.0)), lk = ease(clamp((uu - 7.6) / 3.0));
            drift(cc.t, wx, 12, { spread: 40 });
            if (lk < 1) lulu(lerp(LULU_OUT, 1240, lk) + wx, LS, cc.t, { mouth: cc.talk('lulu'), look: 2, moving: lk > 0 && lk < 1, roll: lk * 40 });
            if (mk < 1) max(lerp(MX, 1300, mk) + wx, MS, cc.t, { mouth: cc.talk('max'), look: MAXLOOK, moving: mk > 0 && mk < 1, roll: mk * 40 }); },
          truck: () => ({ happy: true }),
          front: (uu, cc) => snowfall(cc.t, 36, .75) })(u, c);
      },
      says: [['toet', 'Thank you, Max!', .6, 3.2, ...TB], ['max', 'Bye-bye! Drive safely!', 3.6, 6.6, 780, 290, 26],
             ['toet', 'Bye-bye, friends!', 7.2, 9.6, (u, c) => Math.min(c.bx + 140, 760), (u, c) => c.Tk.by - 262]],
      sfx: [[.8, 'honk', .3], [3.8, 'beep', .25, .5], [7.2, 'beep', .2, .6], [7.8, 'honk', .4], [9.4, 'honk', .3], [11.0, 'twinkle:G6', .3]] },
  ],
});
