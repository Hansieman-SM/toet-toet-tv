// Little Truck Toet – Toet's Helper Friends: Polly the Post Van (English story episode, approved "Helper Friends" idea).
// A snowy December day. Polly the Post Van (new character, original design: a red ELECTRIC post van – lightning badge, no exhaust –
// with a round roof light, a letter-and-heart emblem and a big sack of colourful winter letters) has far too many letters to deliver.
// Little Truck Toet helps: the letters hop into his cargo box and he delivers them in two little snowy streets. Learning moment:
// COLOURS – every letter goes to the door with the SAME colour: "Which door is blue?" – a 3-dot pause to answer – then the letter
// flies into the mail slot and a friend opens the door (bunny, kitten, puppy, little bear, mouse, duckling). Recap of all six colours,
// saying thank you, and bye-bye in the snowy evening. New music: postvan_long (cosy 'delivery round' shuffle in B-flat – muted trumpet lead,
// celesta answers, walking upright bass, brushes, sleigh-bell shimmer).
const C = require('../lib/common'), T = require('../lib/toet');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, circ, rr, hash, mix, INK } = C;
const { drive } = St;
const BX = 96, ROAD = T.ROAD;
const TB = [(u, c) => c.bx + 200, (u, c) => c.Tk.by - 262];
const M1 = T.motion([[0, 150], [4, 150], [7, 0]]), STOP = M1.distAt(7);
const PGY = ROAD + 20, PS = .85;                          // Polly: road contact like Toet, scale
const NOTB = a => process.env.THUMBBG ? [] : a;
const blinkAt = (t, off = 0) => (t + off) % 4.2 > 4.05;
const RED = '#e03131', RED2 = '#b02525';
const cheeks = (cx, cy, r) => { x.fillStyle = 'rgba(255,110,120,.45)'; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); };
const PB = [(u, c) => clamp((c.rx ?? 800) - 40, 300, 800), 236];   // Polly's speech bubble

// colours
const COL = { red: '#e63946', blue: '#3a86ff', yellow: '#ffc61a', green: '#2f9e44', orange: '#ff8c1a', purple: '#9b5de5' };
const STREETS = [
  { doors: ['red', 'yellow', 'blue'], ask: [2, 0, 1], friends: ['bunny', 'kitten', 'puppy'] },
  { doors: ['green', 'purple', 'orange'], ask: [1, 0, 2], friends: ['bear', 'mouse', 'duck'] }];
const HX = [470, 650, 830], HGY = 428, HSC = 1.35;                    // houses: centre x, ground y
const ENV0 = [150, 292];                                  // where a letter hovers above Toet's box
const R = 10.5;                                           // one delivery round
const RT = { pop: 0, q: .9, d1: 3.7, d2: 4.5, d3: 5.3, fly: 6.2, land: 7.6 };

// ---------- an envelope with a little face (centre) ----------
function envelope(cx, cy, w, col, t, o = {}) {
  const h = w * .66, a = o.alpha ?? 1; if (a <= 0) return;
  x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.rotate(o.rot || 0);
  if (o.glow) circ(0, 0, w * .9, `rgba(255,240,170,${.5 * o.glow})`);
  x.fillStyle = col; x.strokeStyle = INK; x.lineWidth = Math.max(2, w * .045); x.lineJoin = 'round';
  rr(-w / 2, -h / 2, w, h, w * .08); x.fill(); x.stroke();
  x.strokeStyle = 'rgba(255,255,255,.85)'; x.lineWidth = Math.max(1.5, w * .035);
  x.beginPath(); x.moveTo(-w / 2 + w * .06, -h / 2 + h * .1); x.lineTo(0, h * .08); x.lineTo(w / 2 - w * .06, -h / 2 + h * .1); x.stroke();
  // little heart seal
  x.fillStyle = '#fff'; x.save(); x.translate(0, h * .1); x.scale(w / 110, w / 110);
  x.beginPath(); x.moveTo(0, 7); x.bezierCurveTo(-12, -2, -7, -12, 0, -5); x.bezierCurveTo(7, -12, 12, -2, 0, 7); x.fill(); x.restore();
  // face
  if (w > 26) { const ey = h * .22, bl = (t + w) % 4.4 > 4.25;
    [-1, 1].forEach(sd => bl ? (x.fillStyle = INK, x.fillRect(sd * w * .2 - w * .04, ey, w * .08, 2)) : circ(sd * w * .2, ey + 1, w * .035, INK));
    x.strokeStyle = INK; x.lineWidth = Math.max(1.4, w * .025); x.beginPath(); x.arc(0, ey + w * .02, w * .06, .3, Math.PI - .3); x.stroke(); }
  x.restore();
}

// ---------- a little snowy house with a coloured door ----------
function house(hx, gy, door, t, open = 0, friend = null, glow = 0, wave = 0) {
  x.save(); x.lineJoin = 'round'; x.translate(hx, gy); x.scale(HSC, HSC); x.translate(-hx, -gy);
  // chimney + smoke
  x.fillStyle = '#b5654a'; x.strokeStyle = INK; x.lineWidth = 3; x.fillRect(hx + 22, gy - 150, 18, 34); x.strokeRect(hx + 22, gy - 150, 18, 34);
  x.fillStyle = '#f7faff'; rr(hx + 19, gy - 156, 24, 8, 4); x.fill(); x.stroke();
  for (let i = 0; i < 3; i++) { const k = ((t * .35 + i / 3) % 1); circ(hx + 31 + Math.sin(k * 6 + i) * 6 + k * 14, gy - 162 - k * 46, 5 + k * 7, `rgba(255,255,255,${.75 * (1 - k)})`); }
  // walls
  x.fillStyle = '#fff3e0'; x.strokeStyle = INK; x.lineWidth = 3.5; rr(hx - 56, gy - 86, 112, 86, 6); x.fill(); x.stroke();
  // roof with snow
  x.fillStyle = '#8a5a44'; x.beginPath(); x.moveTo(hx - 70, gy - 80); x.lineTo(hx, gy - 140); x.lineTo(hx + 70, gy - 80); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = '#f7faff'; x.beginPath(); x.moveTo(hx - 72, gy - 80); x.lineTo(hx, gy - 142); x.lineTo(hx + 72, gy - 80);
  for (let k = 0; k <= 6; k++) x.quadraticCurveTo(hx + 72 - k * 24 + 12, gy - 70 + (k % 2) * 6, hx + 72 - (k + 1) * 24 + 12 > hx - 72 ? hx + 72 - (k + 1) * 24 + 12 : hx - 72, gy - 80);
  x.closePath(); x.fill(); x.strokeStyle = '#9fb6cf'; x.lineWidth = 2; x.stroke();
  // windows (warm light)
  [-36, 36].forEach(dx => { x.fillStyle = '#ffe48a'; x.strokeStyle = INK; x.lineWidth = 2.5; rr(hx + dx - 11, gy - 66, 22, 22, 3); x.fill(); x.stroke();
    x.beginPath(); x.moveTo(hx + dx, gy - 66); x.lineTo(hx + dx, gy - 44); x.moveTo(hx + dx - 11, gy - 55); x.lineTo(hx + dx + 11, gy - 55); x.stroke();
    x.fillStyle = '#f7faff'; rr(hx + dx - 13, gy - 46, 26, 5, 2); x.fill(); });
  // doorway (dark inside) + friend + door swinging open
  const dw = 30, dh = 50, dx0 = hx - dw / 2, dy0 = gy - dh;
  if (glow > 0) { x.fillStyle = `rgba(255,236,150,${.7 * glow})`; rr(dx0 - 8, dy0 - 8, dw + 16, dh + 12, 10); x.fill(); }
  x.fillStyle = '#5a3d33'; rr(dx0, dy0, dw, dh, 12); x.fill();
  if (open > 0 && friend) animalHead(friend, hx, dy0 + 22, t, wave);
  const ow = dw * (1 - .78 * ease(open));
  x.fillStyle = COL[door]; x.strokeStyle = INK; x.lineWidth = 3; rr(dx0, dy0, ow, dh, Math.min(12, ow / 2)); x.fill(); x.stroke();
  if (open < .5) { x.fillStyle = INK; rr(hx - 8, dy0 + 18, 16, 4, 2); x.fill(); circ(hx + 9, dy0 + 32, 2.4, '#ffd23f', INK, 1.2); }
  // door step
  x.fillStyle = '#c9d3df'; x.fillRect(dx0 - 6, gy - 3, dw + 12, 5);
  x.restore();
}
// friends peeking out of the door
function animalHead(kind, cx, cy, t, wave = 0) {
  const bl = (t + cx * .01) % 3.8 > 3.66;
  const fur = { bunny: '#f1f3f5', kitten: '#ffa94d', puppy: '#d9a066', bear: '#a0714f', mouse: '#adb5bd', duck: '#ffd43b' }[kind];
  x.save(); x.translate(cx, cy + Math.sin(t * 3) * 1.2); x.strokeStyle = INK; x.lineWidth = 2;
  if (kind === 'bunny') { [-6, 6].forEach(d => { x.fillStyle = fur; x.beginPath(); x.ellipse(d, -18, 4.5, 11, d * .03, 0, 7); x.fill(); x.stroke(); }); }
  if (kind === 'kitten') { [-1, 1].forEach(d => { x.fillStyle = fur; x.beginPath(); x.moveTo(d * 11, -6); x.lineTo(d * 9, -18); x.lineTo(d * 2, -10); x.closePath(); x.fill(); x.stroke(); }); }
  if (kind === 'puppy') { [-1, 1].forEach(d => { x.fillStyle = '#8c5a3c'; x.beginPath(); x.ellipse(d * 12, -2, 5, 10, d * .3, 0, 7); x.fill(); x.stroke(); }); }
  if (kind === 'bear' || kind === 'mouse') { const r = kind === 'mouse' ? 7 : 5; [-1, 1].forEach(d => circ(d * 10, -10, r, fur, INK, 2)); }
  x.fillStyle = fur; x.beginPath(); x.arc(0, 0, 12, 0, 7); x.fill(); x.stroke();
  if (kind === 'duck') { x.fillStyle = '#ff922b'; x.beginPath(); x.ellipse(0, 4, 7, 3.5, 0, 0, 7); x.fill(); x.stroke(); }
  else { circ(0, 3, 2.4, INK); }
  [-5, 5].forEach(d => bl ? (x.fillStyle = INK, x.fillRect(d - 2, -3, 4, 1.6)) : circ(d, -2, 2, INK));
  if (kind !== 'duck') { x.beginPath(); x.arc(0, 4, 4, .3, Math.PI - .3); x.stroke(); }
  cheeks(-8, 3, 2.2); cheeks(8, 3, 2.2);
  // waving paw
  if (wave > 0) { x.save(); x.translate(13, 8); x.rotate(-.8 + Math.sin(t * 9) * .5 * wave); x.fillStyle = fur; x.beginPath(); x.ellipse(0, -8, 4, 8, 0, 0, 7); x.fill(); x.stroke(); x.restore(); }
  x.restore();
}

// ---------- Polly the Post Van (original design, faces left). origin = road contact under the middle ----------
function polly(rx, gy, t, o = {}) {
  x.save(); x.translate(rx, gy + (o.moving ? Math.sin(t * 13) * 1.4 : 0)); x.scale(PS, PS);
  x.fillStyle = 'rgba(0,0,0,.18)'; x.beginPath(); x.ellipse(0, 26, 150, 9, 0, 0, 7); x.fill();
  x.strokeStyle = INK; x.lineWidth = 4; x.lineJoin = 'round';
  // body: one rounded van shape, nose to the left
  x.fillStyle = RED; x.beginPath(); x.moveTo(-120, -10); x.lineTo(-120, -50); x.quadraticCurveTo(-118, -64, -100, -76); x.lineTo(-76, -122);
  x.quadraticCurveTo(-70, -134, -54, -134); x.lineTo(118, -134); x.quadraticCurveTo(132, -134, 132, -120); x.lineTo(132, -10); x.closePath(); x.fill(); x.stroke();
  // windscreen
  x.fillStyle = '#d8f3ff'; x.lineWidth = 3; x.beginPath(); x.moveTo(-60, -122); x.lineTo(-20, -122); x.lineTo(-20, -80); x.lineTo(-96, -80); x.lineTo(-74, -116); x.quadraticCurveTo(-70, -122, -60, -122); x.closePath(); x.fill(); x.stroke();
  x.strokeStyle = 'rgba(255,255,255,.85)'; x.lineWidth = 4; x.beginPath(); x.moveTo(-50, -116); x.lineTo(-40, -98); x.stroke();
  // eyes in the windscreen
  const lk = o.look ?? -2;
  if (blinkAt(t, 1.3)) { x.fillStyle = INK; x.fillRect(-76, -100, 12, 3); x.fillRect(-52, -100, 12, 3); }
  else { [-70, -46].forEach(ex => { circ(ex + lk, -99, 6.5, INK); circ(ex + lk - 2, -101, 2.2, '#fff'); });
    x.strokeStyle = INK; x.lineWidth = 2.5; x.lineCap = 'round'; [-70, -46].forEach(ex => { x.beginPath(); x.arc(ex, -107, 9, Math.PI + .7, -.7); x.stroke(); }); }
  // mouth + cheeks on the nose
  const m = o.mouth || 0; x.strokeStyle = INK; x.lineWidth = 3;
  if (m > .05) { x.fillStyle = INK; x.beginPath(); x.ellipse(-100, -46, 7, 3 + m * 5, 0, 0, 7); x.fill(); }
  else { x.beginPath(); x.arc(-98, -56, 11, .5, Math.PI - .2); x.stroke(); }
  cheeks(-112, -60, 5); cheeks(-82, -60, 5);
  // white band + emblem (letter with a heart) + name
  x.fillStyle = '#fff'; x.fillRect(-16, -66, 146, 14);
  x.fillStyle = '#fff'; x.strokeStyle = INK; x.lineWidth = 3; rr(14, -118, 58, 40, 6); x.fill(); x.stroke();
  x.beginPath(); x.moveTo(18, -114); x.lineTo(43, -96); x.lineTo(68, -114); x.stroke();
  x.fillStyle = RED; x.save(); x.translate(43, -90); x.beginPath(); x.moveTo(0, 6); x.bezierCurveTo(-10, -2, -6, -10, 0, -4); x.bezierCurveTo(6, -10, 10, -2, 0, 6); x.fill(); x.restore();
  x.fillStyle = '#fff'; x.font = C.FONT(30); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('POLLY', 60, -34);
  // door line + lightning badge
  x.strokeStyle = RED2; x.lineWidth = 2.5; x.beginPath(); x.moveTo(-18, -122); x.lineTo(-18, -14); x.stroke();
  circ(-58, -38, 13, '#ffd23f', INK, 3); T.bolt(-58, -38, .55, INK);
  // roof rack with the letter sack (o.sack 0..1 = how full)
  const sk = o.sack ?? 1;
  x.strokeStyle = INK; x.lineWidth = 3; x.beginPath(); x.moveTo(0, -134); x.lineTo(0, -144); x.moveTo(110, -134); x.lineTo(110, -144); x.moveTo(-6, -144); x.lineTo(116, -144); x.stroke();
  if (sk > 0) { const sh = 20 + 40 * sk;
    x.fillStyle = '#d9b382'; x.beginPath(); x.moveTo(14, -144); x.quadraticCurveTo(8, -144 - sh, 40, -150 - sh); x.lineTo(84, -150 - sh); x.quadraticCurveTo(104, -144 - sh, 98, -144); x.closePath(); x.fill(); x.stroke();
    ['red', 'blue', 'yellow', 'green', 'purple', 'orange'].forEach((cn, k) => { if (k < Math.ceil(sk * 6)) envelope(30 + k * 11, -148 - sh - 4 + (k % 2) * 6, 22, COL[cn], t, { rot: -.3 + k * .12 }); });
    x.strokeStyle = INK; x.lineWidth = 3; x.beginPath(); x.moveTo(36, -150 - sh + 4); x.quadraticCurveTo(56, -142 - sh, 80, -150 - sh + 4); x.stroke(); }
  // round roof light (soft amber when driving)
  circ(-40, -140, 8, o.moving ? C.mix('#ffb000', '#ffe066', .5 + .5 * Math.sin(t * 7)) : '#ffc94d', INK, 2.5);
  // wheels
  [-74, 82].forEach(wx => { circ(wx, 2, 23, INK); circ(wx, 2, 11, '#dfe7ef');
    x.save(); x.translate(wx, 2); x.rotate(-(o.roll || 0)); x.strokeStyle = INK; x.lineWidth = 3;
    for (let i = 0; i < 3; i++) { x.rotate(Math.PI * 2 / 3); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 10); x.stroke(); } x.restore(); });
  x.restore();
}

// falling snow (deterministic, light)
function snowfall(t, n = 50, a = .85) {
  for (let i = 0; i < n; i++) {
    const sp = 20 + hash(i + 3) * 24, r = 1.5 + hash(i + 9) * 2.4;
    const py = ((hash(i + 7) * (H + 30) + t * sp) % (H + 30)) - 15;
    const px = ((hash(i) * W + Math.sin(t * .7 + i * 1.7) * 18 - t * 6) % W + W) % W;
    x.fillStyle = `rgba(255,255,255,${a * (.6 + hash(i + 1) * .4)})`; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill();
  }
}
const pTalk = c => c.talk('polly');
const truckBox = c => [c.bx + 25, c.Tk ? c.Tk.by - 64 : 396];

// ---------- delivery street: three houses, three rounds ----------
function streetState(s, u) {   // per house: open amount, glow (u in the street shot, rounds start at 3.0)
  const st = STREETS[s], res = [0, 1, 2].map(() => ({ open: 0, glow: 0, wave: 0 }));
  st.ask.forEach((h, r) => { const r0 = 3.0 + r * R, w = u - r0;
    if (w >= RT.fly) res[h].glow = clamp((w - RT.fly) / .3) * clamp((RT.land + .8 - w) / .4);
    if (w >= RT.land) { res[h].open = clamp((w - RT.land) / .6); res[h].wave = clamp((w - RT.land - .4) / .3) * clamp((RT.land + 2.6 - w) / .4); } });
  return res;
}
function envFly(s, u) {        // the letter of the current round -> {x, y, a, rot, w}
  const st = STREETS[s];
  for (let r = 0; r < 3; r++) { const r0 = 3.0 + r * R, w = u - r0; if (w < 0 || w > RT.land) continue;
    const h = st.ask[r], col = COL[st.doors[h]], tx = HX[h], ty = HGY - 32 * HSC;
    if (w < RT.q) { const k = ease(w / RT.q); return { x: lerp(ENV0[0] - 20, ENV0[0], k), y: lerp(380, ENV0[1], k), a: clamp(w / .2), rot: 0, w: 64, col }; }
    if (w < RT.fly) return { x: ENV0[0], y: ENV0[1] + Math.sin(w * 3) * 4, a: 1, rot: Math.sin(w * 2.2) * .06, w: 64, col };
    const k = ease((w - RT.fly) / (RT.land - RT.fly));
    return { x: lerp(ENV0[0], tx, k), y: lerp(ENV0[1], ty, k) - Math.sin(k * Math.PI) * 90, a: 1, rot: Math.sin(k * 7) * .2, w: lerp(64, 20, k), col }; }
  return null;
}
function street(s) {
  return drive({ segs: [[0, 0], [60, 0]], dist0: STOP + 900 * s, bx: BX, noLeaves: true, snow: 1,
    behind: (u, c) => { const st = streetState(s, u); STREETS[s].doors.forEach((d, i) => house(HX[i], HGY, d, c.t, st[i].open, STREETS[s].friends[i], st[i].glow, st[i].wave)); },
    truck: (u, c) => ({ happy: true }),
    front: (u, c) => { const e = envFly(s, u); if (e) envelope(e.x, e.y, e.w, e.col, c.t, { alpha: e.a, rot: e.rot });
      snowfall(c.t, 40, .8); } });
}
function streetText(s) {
  const st = STREETS[s], big = [];
  st.ask.forEach((h, r) => { const r0 = 3.0 + r * R, name = st.doors[h];
    big.push([`Which door is ${name}?`, r0 + RT.q, r0 + RT.fly + .2, W / 2, 92, 50, COL[name]]);
    ['•', '• •', '• • •'].forEach((d, k) => big.push([d, r0 + [RT.d1, RT.d2, RT.d3][k], k < 2 ? r0 + [RT.d2, RT.d3][k] : r0 + RT.fly + .2, W / 2, 150, 60, COL[name]]));
    big.push([name.toUpperCase() + '!', r0 + RT.land + .2, r0 + R - .3, HX[h], 184, 50, COL[name]]); });
  return NOTB(big);
}
function streetSfx(s) {
  const st = STREETS[s], ev = [];
  const NOTE = [['C6', 'E6', 'G6'], ['D6', 'F6', 'A6']][s];
  st.ask.forEach((h, r) => { const r0 = 3.0 + r * R;
    ev.push([r0 + .05, 'pop', .35, -.6], [r0 + RT.d1, 'tick', .3], [r0 + RT.d2, 'tick', .3], [r0 + RT.d3, 'tick', .3], [r0 + RT.fly, 'whoosh', .22, .1],
      [r0 + RT.land, `chime:${NOTE[r]}`, .55, (h - 1) * .5], [r0 + RT.land + .3, ['squeak', 'meow', 'tweet', 'tweet', 'squeak', 'quack'][s * 3 + h], .25, (h - 1) * .5]); });
  return ev;
}

// recap row of the six colours
const RECAP = ['red', 'yellow', 'blue', 'green', 'purple', 'orange'];

St.episode({
  title: ["Toet's Helper Friends", 60], sub: 'Polly the Post Van', accent: RED2,
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'postvan', shift: 0 },
  thumb: ['Polly the Post Van', 'Match the colors!'],
  shots: [
    // 0 – snowy day: Toet drives along and stops by Polly the Post Van, whose letter sack is overflowing
    { d: 27, draw: drive({ segs: [[0, 150], [4, 150], [7, 0], [60, 0]], bx: BX, noLeaves: true, snow: 1,
        truck: (u, c) => ({ happy: true }),
        beforeTruck: (u, c) => { const rx = 800 - (c.dist - STOP); c.rx = rx; polly(rx, PGY, c.t, { mouth: pTalk(c), sack: 1, look: 0 }); },
        front: (u, c) => snowfall(c.t, 50, .85) }),
      says: NOTB([['toet', "Hi! I'm Little Truck Toet!", 5.0, 8.2, ...TB], ['polly', "Hello! I'm Polly the Post Van!", 8.6, 12.0, ...PB, 26],
             ['polly', 'Oh dear! So many letters!', 12.4, 15.6, ...PB, 26], ['toet', 'I can help you, Polly!', 16.0, 19.2, ...TB],
             ['polly', 'Thank you! Match the colors!', 19.6, 23.0, ...PB, 26], ['polly', 'A red letter for the red door!', 23.2, 26.6, ...PB, 26]]),
      sfx: [[2, 'honk', .5], [9.0, 'beep', .25, .5], [12.6, 'rustle', .35, .5], [16.2, 'honk', .35], [19.8, 'chime:F6', .3]] },

    // 1 – the six letters hop from Polly's sack into Toet's cargo box
    { d: 9, draw: drive({ segs: [[0, 0], [60, 0]], dist0: STOP, bx: BX, noLeaves: true, snow: 1,
        truck: (u, c) => ({ happy: true }),
        beforeTruck: (u, c) => { c.rx = 800; const n = clamp(Math.floor((u - 1.0) / .9) + 1, 0, 6); polly(800, PGY, c.t, { mouth: pTalk(c), sack: 1 - n / 6, look: 0 }); },
        front: (u, c) => { for (let k = 0; k < 6; k++) { const a = 1.0 + k * .9, w = (u - a) / 1.1; if (w < 0 || w > 1) continue; const e = ease(w);
            const sx = 800 + (-30 + k * 11 - 6) * PS, sy = PGY - 200 * PS, [tx, ty] = truckBox(c);
            envelope(lerp(sx, tx, e), lerp(sy, ty - 40, e) - Math.sin(w * Math.PI) * 120, lerp(26, 44, Math.sin(w * Math.PI)), COL[RECAP[k]], c.t, { rot: w * 6 }); }
          snowfall(c.t, 50, .85); } }),
      says: [['toet', "Let's go!", 7.0, 8.8, ...TB]],
      sfx: [0, 1, 2, 3, 4, 5].flatMap(k => [[1.0 + k * .9, 'whoosh', .18, .4], [2.0 + k * .9, `xylo:${['C5', 'D5', 'E5', 'F5', 'G5', 'A5'][k]}`, .4, -.5]]).concat([[7.2, 'honk', .4]]) },

    // 2 – first street: red, yellow and blue doors
    { d: 3.0 + 3 * R + .5, draw: street(0),
      says: [['toet', 'Three houses!', .4, 2.8, ...TB]], big: streetText(0), sfx: streetSfx(0) },

    // 3 – drive to the next street
    { d: 7, draw: drive({ segs: [[0, 0], [1.5, 150], [5.5, 150], [7, 0]], dist0: STOP, bx: BX, noLeaves: true, snow: 1,
        front: (u, c) => snowfall(c.t, 50, .85) }),
      says: [['toet', 'Three more letters!', 2.0, 5.2, ...TB]], sfx: [[.4, 'honk', .4]] },

    // 4 – second street: green, purple and orange doors
    { d: 3.0 + 3 * R + .5, draw: street(1),
      says: [['toet', 'Here we are!', .4, 2.8, ...TB]], big: streetText(1), sfx: streetSfx(1) },

    // 5 – Polly comes along; recap of the six colours; thank you
    { d: 24, draw: (u, c) => {
        drive({ segs: [[0, 0], [60, 0]], dist0: STOP + 900, bx: BX, noLeaves: true, snow: 1,
          behind: (uu, cc) => STREETS[1].doors.forEach((d, i) => house(HX[i], HGY, d, cc.t, 1, STREETS[1].friends[i], 0, u > 15 ? 1 : 0)),
          truck: () => ({ happy: true }),
          beforeTruck: (uu, cc) => { const k = ease(clamp((u - .3) / 3.5)), rx = lerp(1200, 800, k); cc.rx = rx; polly(rx, PGY, cc.t, { mouth: pTalk(cc), sack: 0, moving: u < 3.8, roll: (rx - 800) / 22, look: 0 }); },
          front: (uu, cc) => snowfall(cc.t, 40, .8) })(u, c);
        const ov = clamp((u - 4.2) / .5) * clamp((14.6 - u) / .5);
        if (ov > 0) { x.fillStyle = `rgba(255,248,240,${.93 * ov})`; x.fillRect(0, 0, W, H);
          x.save(); x.globalAlpha = ov;
          RECAP.forEach((cn, i) => { const t0 = 5.4 + i * 1.3, k = clamp((u - t0) / .35), on = u >= t0 && u < t0 + 1.3, cx = 110 + i * 148;
            if (k <= 0) return;
            if (on) circ(cx, 250, 62, 'rgba(255,210,63,.4)');
            envelope(cx, 250, 92 * (.5 + .5 * ease(k)) * (on ? 1.06 : 1), COL[cn], c.t, { alpha: k });
            C.bigText(cn, cx, 340, k, 40, COL[cn]); });
          x.restore(); }
      },
      big: NOTB([['All the colors!', 4.6, 14.4, W / 2, 110, 56, '#e03131']]),
      says: [['polly', 'You did it, Toet!', 15.0, 17.8, ...PB, 26], ['polly', 'Thank you!', 18.0, 20.2, ...PB, 26], ['toet', "You're welcome, Polly!", 20.4, 23.6, ...TB]],
      sfx: [[.4, 'beep', .3, .6], ...RECAP.map((_, i) => [5.4 + i * 1.3, `chime:${['C6', 'D6', 'E6', 'F6', 'G6', 'A6'][i]}`, .45]), [4.6, 'tada', .35], [15.2, 'cheer', .25], [20.6, 'honk', .3]] },

    // 6 – evening: bye-bye – Polly drives off to the left, Toet drives home to the right (both gone before the subscribe pill)
    { d: 15, draw: drive({ segs: [[0, 0], [2.8, 0], [4.8, 140], [60, 140]], dist0: STOP + 1200, bx: u => lerp(BX, 1260, ease(clamp((u - 5.4) / 2.6))), noLeaves: true, snow: 1, skyP: u => lerp(.14, .45, clamp(u / 12)),
        beforeTruck: (u, c) => { const off = 700 * ease(clamp((u - 3.4) / 4.2)), rx = 800 - (c.dist - STOP - 1200) - off; c.rx = rx;
          if (rx > -200) polly(rx, PGY - 16 * ease(clamp((u - 3.4) / 1.2)), c.t, { mouth: pTalk(c), sack: 0, moving: off > 0 && off < 700, roll: rx / 22, look: -2 }); },
        front: (u, c) => snowfall(c.t, 40, .8) }),
      says: [['polly', 'Bye-bye, Toet!', .4, 2.4, ...PB, 26], ['toet', 'Bye-bye, Polly!', 2.6, 5.4, ...TB]],
      sfx: [[.6, 'beep', .3, .5], [1.0, 'beep', .3, .5], [2.8, 'honk', .45], [3.6, 'beep', .2, -.4], [5.6, 'honk', .3, .4], [11.0, 'twinkle:G6', .3]] },
  ],
});
