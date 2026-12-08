// Little Truck Toet – Toet's Helper Friends: Iggy the Ice Machine (English story episode, approved "Helper Friends" idea).
// A snowy December afternoon. Little Truck Toet stops at the frozen pond by the road where three little friends want to skate –
// Bunny, Duckling and Little Bear (new small original characters with skates and scarves). But the ice is full of lumps and
// scratches: Bunny wobbles "bump, bump, bump". Pause question: "Is the ice bumpy or smooth?" – "Bumpy!".
// Iggy the Ice Machine (new character, original design: a white-and-blue ELECTRIC ice resurfacer – lightning badge, no exhaust,
// a snow tank with her name, a soft squeegee at the back) drives over the ice three times – "One! Two! Three!" – and every pass
// leaves a smooth, shiny lane. Pause question again: "Is the ice bumpy or smooth?" – "Smooth!". The friends glide in loops,
// recap card BUMPY / SMOOTH, saying thank you, bye-bye. Learning moment: the opposites BUMPY and SMOOTH (+ counting to three).
// New music: iggy_long (gliding 3/4 'skating waltz' in D – koto-style plucked lead, tuba-like bass on 1, soft hand-claps on 2 + 3,
// ice-bell glints).
const C = require('../lib/common'), T = require('../lib/toet');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, circ, rr, hash, INK } = C;
const { drive } = St;
const BX = 110;
const TB = [(u, c) => c.bx + 140, (u, c) => c.Tk.by - 262];
const M1 = T.motion([[0, 150], [5, 150], [8, 0]]), STOP = M1.distAt(8);
const NOTB = a => process.env.THUMBBG ? [] : a;
const blinkAt = (t, off = 0) => (t + off) % 4.2 > 4.05;
const cheeks = (cx, cy, r) => { x.fillStyle = 'rgba(255,110,120,.45)'; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); };

// ---------- the pond (screen coords when dist = STOP) ----------
const POX = 610, POY = 390, PRX = 236, PRY = 44;
const BAND = [POY - 26, POY, POY + 26];                 // the three lanes Iggy drives along
const bandHW = y => PRX * Math.sqrt(Math.max(0, 1 - ((y - POY) / PRY) ** 2));
const LANE = r => { const hw = bandHW(BAND[r]) - 44; return [POX - hw, POX + hw]; };
const BANK = [[POX - 150, 340, 'bear'], [POX - 100, 337, 'duck']];   // friends waiting on the far bank (x, feet y, kind)
const LUMPS = (() => { const a = []; for (let i = 0; i < 26; i++) { const r = i % 3, [l, rgt] = LANE(r);
  a.push([lerp(l - 20, rgt + 20, hash(i + 11)), BAND[r] + (hash(i + 4) - .5) * 14, 5 + hash(i + 7) * 6, r]); } return a; })();
const SCRATCH = (() => { const a = []; for (let i = 0; i < 14; i++) { const r = i % 3, [l, rgt] = LANE(r);
  a.push([lerp(l, rgt, hash(i + 31)), BAND[r] + (hash(i + 37) - .5) * 12, 14 + hash(i + 41) * 18, (hash(i + 43) - .5) * .5, r]); } return a; })();

// smooth = per lane [from, to] in screen x (empty = [0,0])
function pond(t, smooth, wx = 0, shine = 0) {
  x.save(); x.translate(wx, 0);
  // snowy bank
  x.fillStyle = '#f7faff'; x.beginPath(); x.ellipse(POX, POY - 2, PRX + 40, PRY + 16, 0, 0, 7); x.fill();
  x.strokeStyle = 'rgba(120,150,190,.35)'; x.lineWidth = 2; x.stroke();
  // ice
  x.save(); x.beginPath(); x.ellipse(POX, POY, PRX, PRY, 0, 0, 7); x.clip();
  x.fillStyle = '#b9d3e6'; x.fillRect(POX - PRX, POY - PRY, PRX * 2, PRY * 2);
  // dull, scratched ice
  x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 2; x.lineCap = 'round';
  SCRATCH.forEach(([sx, sy, len, a, r]) => { const [f, to] = smooth[r]; if (sx >= f && sx <= to) return;
    x.beginPath(); x.moveTo(sx - Math.cos(a) * len / 2, sy - Math.sin(a) * len / 2); x.lineTo(sx + Math.cos(a) * len / 2, sy + Math.sin(a) * len / 2); x.stroke(); });
  // smooth shiny lanes
  [[POY - PRY, POY - 13], [POY - 13, POY + 13], [POY + 13, POY + PRY]].forEach(([y0, y1], r) => { const [f, to] = smooth[r]; if (to <= f) return;
    const g = x.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#e6f6ff'); g.addColorStop(1, '#cfeafc');
    x.fillStyle = g; x.fillRect(f, y0 - 1, to - f, y1 - y0 + 2); });
  // shine streaks on the smooth parts
  for (let i = 0; i < 9; i++) { const r = i % 3, sx = POX - 180 + i * 44 + Math.sin(t * .6 + i) * 6, sy = BAND[r] - 4, [f, to] = smooth[r];
    if (sx < f || sx > to) continue; x.strokeStyle = `rgba(255,255,255,${(.6 + .3 * Math.sin(t * 2 + i)).toFixed(3)})`; x.lineWidth = 3;
    x.beginPath(); x.moveTo(sx - 16, sy + 3); x.lineTo(sx + 16, sy - 3); x.stroke(); }
  // snow lumps (bumps) where the ice is not smooth yet
  LUMPS.forEach(([lx, ly, lr, r]) => { const [f, to] = smooth[r]; if (lx >= f && lx <= to) return;
    x.fillStyle = '#ffffff'; x.strokeStyle = 'rgba(90,120,160,.6)'; x.lineWidth = 1.6;
    x.beginPath(); x.ellipse(lx, ly, lr * 1.4, lr * .75, 0, Math.PI, 0); x.closePath(); x.fill(); x.stroke(); });
  x.restore();
  x.strokeStyle = '#7fa6c4'; x.lineWidth = 3; x.beginPath(); x.ellipse(POX, POY, PRX, PRY, 0, 0, 7); x.stroke();
  if (shine > 0) C.sparkles(POX, POY - 4, t, 12, 170, `rgba(255,255,255,${shine.toFixed(3)})`);
  x.restore();
}
const NONE = [[0, 0], [0, 0], [0, 0]], ALL = [[0, W], [0, W], [0, W]];

// ---------- little skating friends (original designs). feet at gy ----------
const KIND = {
  bunny: { body: '#f6f3ff', belly: '#ffffff', scarf: '#e63946' },
  duck: { body: '#ffd84d', belly: '#fff1a8', scarf: '#3a86ff' },
  bear: { body: '#b07a4f', belly: '#e8c39e', scarf: '#2f9e44' } };
function skater(cx, gy, s, kind, t, o = {}) {
  const K = KIND[kind], ph = { bunny: 0, duck: 1.3, bear: 2.6 }[kind];
  x.save(); x.translate(cx, gy); x.rotate(o.tilt || 0); x.scale(s * (o.flip ? -1 : 1), s);
  x.strokeStyle = INK; x.lineWidth = 3; x.lineJoin = 'round'; x.lineCap = 'round';
  x.fillStyle = 'rgba(0,0,0,.14)'; x.beginPath(); x.ellipse(0, 2, 30, 5, 0, 0, 7); x.fill();
  // skates: boots + blades
  [-11, 11].forEach(d => { x.fillStyle = '#ffffff'; rr(d - 9, -16, 18, 13, 5); x.fill(); x.stroke();
    x.strokeStyle = '#8a99ad'; x.lineWidth = 3; x.beginPath(); x.moveTo(d - 11, 0); x.lineTo(d + 10, 0); x.quadraticCurveTo(d + 14, 0, d + 13, -4); x.stroke(); x.strokeStyle = INK; x.lineWidth = 3; });
  // body + arms
  const wv = o.wave ? Math.sin(t * 7 + ph) * .5 : 0;
  [[-1, -.5], [1, .5 + (o.wave ? -1.9 + wv : (o.arms || 0))]].forEach(([sd, a]) => { x.save(); x.translate(sd * 20, -44); x.rotate(sd < 0 ? -(o.arms || 0) - .4 : a);
    x.fillStyle = K.body; x.beginPath(); x.ellipse(0, 12, 7, 15, 0, 0, 7); x.fill(); x.stroke(); x.restore(); });
  x.fillStyle = K.body; x.beginPath(); x.ellipse(0, -36, 24, 26, 0, 0, 7); x.fill(); x.stroke();
  x.fillStyle = K.belly; x.beginPath(); x.ellipse(0, -30, 14, 16, 0, 0, 7); x.fill();
  // head + ears
  if (kind === 'bunny') [-10, 10].forEach(d => { x.save(); x.translate(d, -96); x.rotate(d * .02 + Math.sin(t * 2 + d) * .05);
    x.fillStyle = K.body; x.beginPath(); x.ellipse(0, -12, 8, 21, 0, 0, 7); x.fill(); x.stroke();
    x.fillStyle = '#ffb3c7'; x.beginPath(); x.ellipse(0, -12, 4, 14, 0, 0, 7); x.fill(); x.restore(); });
  if (kind === 'bear') [-17, 17].forEach(d => { circ(d, -94, 9, K.body, INK, 3); circ(d, -94, 4.5, K.belly); });
  x.fillStyle = K.body; x.beginPath(); x.arc(0, -76, 24, 0, 7); x.fill(); x.stroke();
  if (kind === 'duck') { x.fillStyle = K.body; x.beginPath(); x.moveTo(-3, -99); x.quadraticCurveTo(2, -112, 8, -104); x.quadraticCurveTo(4, -102, 3, -98); x.fill(); x.stroke(); }
  if (kind === 'bear') { x.fillStyle = K.belly; x.beginPath(); x.ellipse(0, -66, 11, 8, 0, 0, 7); x.fill(); }
  // face
  const bl = blinkAt(t, ph), lk = o.look || 0;
  [-9, 9].forEach(d => bl ? (x.fillStyle = INK, x.fillRect(d - 4, -80, 8, 2.4)) : (circ(d + lk, -79, 3.8, INK), circ(d + lk + 1.2, -80.5, 1.3, '#fff')));
  const m = o.mouth || 0;
  if (kind === 'duck') { x.fillStyle = '#ff9f1c'; x.beginPath(); x.ellipse(0, -68 + m * 2, 9, 4.5 + m * 3, 0, 0, 7); x.fill(); x.stroke(); }
  else if (m > .05) { x.fillStyle = INK; x.beginPath(); x.ellipse(0, -67, 4, 2 + m * 4, 0, 0, 7); x.fill(); }
  else if (o.worried) { x.beginPath(); x.arc(0, -62, 5, Math.PI + .5, -.5); x.stroke(); }
  else { x.beginPath(); x.arc(0, -70, 6, .3, Math.PI - .3); x.stroke(); }
  if (kind === 'bear') circ(0, -72, 3, INK);
  if (kind === 'bunny') circ(0, -73, 2.4, '#ff8fab');
  cheeks(-17, -70, 4); cheeks(17, -70, 4);
  // scarf
  x.fillStyle = K.scarf; rr(-20, -58, 40, 9, 4); x.fill(); x.stroke();
  x.save(); x.translate(10, -52); x.rotate(.3 + Math.sin(t * 3 + ph) * .15); rr(-4, 0, 9, 20, 3); x.fill(); x.stroke(); x.restore();
  x.restore();
}

// ---------- Iggy the Ice Machine (original design). origin = ground contact under the middle; dir -1 faces left, +1 right ----------
function iggy(rx, gy, s, t, o = {}) {
  const dir = o.dir || -1, bob = o.moving ? Math.sin(t * 11) * 1.2 : 0;
  x.save(); x.translate(rx, gy + bob); x.scale(s * -dir, s * (o.squash || 1)); x.lineJoin = 'round';
  // local: front (face) at negative x
  x.fillStyle = 'rgba(0,0,0,.16)'; x.beginPath(); x.ellipse(0, 22, 140, 9, 0, 0, 7); x.fill();
  x.strokeStyle = INK; x.lineWidth = 4;
  // squeegee at the back + conditioner box
  x.fillStyle = '#495057'; rr(98, -46, 30, 34, 6); x.fill(); x.stroke();
  x.fillStyle = '#4dabf7'; rr(104, -14, 30, 16, 5); x.fill(); x.stroke();
  // chassis
  x.fillStyle = '#495057'; rr(-124, -34, 236, 24, 7); x.fill(); x.stroke();
  // main body
  x.fillStyle = '#eef7ff'; rr(-118, -122, 222, 96, 18); x.fill(); x.stroke();
  // snow tank on top with the name
  x.fillStyle = '#3a9bdc'; rr(-30, -156, 126, 40, 12); x.fill(); x.stroke();
  x.save(); x.translate(33, -136); x.scale(-dir, 1); x.fillStyle = '#ffffff'; x.font = C.FONT(30); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('IGGY', 0, 2); x.restore();
  // blue stripe + little snowflake dots
  x.fillStyle = '#3a9bdc'; x.fillRect(-116, -46, 218, 9);
  // windshield with eyes
  x.fillStyle = '#d8f3ff'; x.lineWidth = 3; rr(-110, -114, 76, 44, 12); x.fill(); x.stroke();
  x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 4; x.beginPath(); x.moveTo(-50, -108); x.lineTo(-42, -94); x.stroke();
  const lk = o.look ?? -2;
  if (blinkAt(t, 1.7)) { x.fillStyle = INK; x.fillRect(-98, -94, 12, 3); x.fillRect(-74, -94, 12, 3); }
  else { [-92, -68].forEach(ex => { circ(ex + lk, -93, 6.5, INK); circ(ex + lk - 2, -95, 2.2, '#fff'); }); }
  const m = o.mouth || 0; x.strokeStyle = INK; x.lineWidth = 3;
  if (m > .05) { x.fillStyle = INK; x.beginPath(); x.ellipse(-80, -57, 7, 3 + m * 5, 0, 0, 7); x.fill(); }
  else { x.beginPath(); x.arc(-80, -64, 10, .4, Math.PI - .4); x.stroke(); }
  cheeks(-106, -60, 5); cheeks(-54, -60, 5);
  // lightning badge, headlight, roof beacon
  circ(10, -82, 14, '#2fb36a', INK, 3); T.bolt(10, -82, .6, '#ffd23f');
  circ(-116, -30, 5, '#fff6b0', INK, 2);
  circ(-60, -124, 7, C.mix('#ffb000', '#ffe066', .5 + .5 * Math.sin(t * 6)), INK, 2.5);
  // panel lines
  x.strokeStyle = 'rgba(29,53,87,.35)'; x.lineWidth = 2; x.beginPath(); x.moveTo(40, -112); x.lineTo(40, -52); x.moveTo(72, -112); x.lineTo(72, -52); x.stroke();
  // wheels
  [-80, 64].forEach(wx => { circ(wx, -2, 19, INK); circ(wx, -2, 9, '#dfe7ef');
    x.save(); x.translate(wx, -2); x.rotate(o.roll || 0); x.strokeStyle = INK; x.lineWidth = 3;
    for (let i = 0; i < 3; i++) { x.rotate(Math.PI * 2 / 3); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 8); x.stroke(); } x.restore(); });
  x.restore();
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
const talkOf = who => c => c.talk(who);
function bankFriends(t, c, o = {}) { BANK.forEach(([bx, by, k], i) => skater(bx + (o.wx || 0), by - (o.hop ? Math.abs(Math.sin(t * 5 + i)) * 5 : 0), .5, k, t, { mouth: c.talk(k), wave: o.wave, arms: o.cheer ? .9 : 0, look: 2 })); }
function dots(s, y, col) { return ['•', '• •', '• • •'].map((d, k) => [d, s + .8 + k * .8, s + 3.4, W / 2, y, 60, col]); }

// ---------- shot 0: the bumpy pond ----------
const BUN0 = [POX - 190, POX + 10];                       // Bunny's wobbly skate across the middle lane, 14.0 .. 19.0
function bunny0(u) { const k = clamp((u - 14.0) / 5.0), px = lerp(BUN0[0], BUN0[1], ease(k));
  const bump = k > 0 && k < 1 ? Math.abs(Math.sin(k * Math.PI * 6)) * 6 : 0;
  return { px, py: BAND[1] + 4 - bump, tilt: k > 0 && k < 1 ? Math.sin(k * Math.PI * 6) * .16 : 0 }; }

// ---------- shot 2: three passes ----------
const P0 = [1.0, 10.0, 19.0], PT = 7.0;
function passState(u) {   // -> {px, py, dir, smooth, squash, moving}
  const smooth = [[0, 0], [0, 0], [0, 0]]; let px, py, dir = 1, moving = false, squash = 1;
  for (let r = 0; r < 3; r++) { const [l, rgt] = LANE(r), d = r % 2 ? -1 : 1, w = u - P0[r];
    if (w >= PT) smooth[r] = [0, W];
    else if (w >= 0) { const k = ease(w / PT), p = d > 0 ? lerp(l, rgt, k) : lerp(rgt, l, k);
      smooth[r] = d > 0 ? [0, p - 40] : [p + 40, W]; } }
  // position
  const r = u < P0[1] ? 0 : u < P0[2] ? 1 : 2, w = u - P0[r], d = r % 2 ? -1 : 1, [l, rgt] = LANE(r);
  if (w < 0) { px = l; py = BAND[0]; }
  else if (w < PT) { const k = ease(w / PT); px = d > 0 ? lerp(l, rgt, k) : lerp(rgt, l, k); py = BAND[r]; dir = d; moving = true; }
  else { const endX = d > 0 ? rgt : l; dir = d;
    if (r < 2) { const k = ease(clamp((w - PT - .2) / 1.6)), [l2, r2] = LANE(r + 1), startX = d > 0 ? r2 : l2;
      px = lerp(endX, startX, k); py = lerp(BAND[r], BAND[r + 1], k); if (k > .5) dir = -d; squash = 1 - Math.sin(k * Math.PI) * .06; moving = k > 0 && k < 1; }
    else { px = endX; py = BAND[r]; } }
  return { px, py, dir, smooth, squash, moving };
}

// ---------- shot 3: skating loops on the smooth ice ----------
function loopPos(i, u) { const a = u * .55 + i * Math.PI * 2 / 3;
  return { px: POX - 30 + Math.cos(a) * 150, py: POY + 4 + Math.sin(a) * 22, flip: Math.sin(a) > 0, tilt: Math.cos(a) * .08 }; }
const LOOPK = ['bunny', 'duck', 'bear'];
function skatersLoop(t, u, c) {
  LOOPK.map((k, i) => ({ k, i, ...loopPos(i, u) })).sort((a, b) => a.py - b.py)
    .forEach(p => skater(p.px, p.py, .55, p.k, t, { flip: p.flip, tilt: p.tilt, mouth: c.talk(p.k), arms: .8 }));
}
const IGGY_PARK = [POX + 196, BAND[0] - 2];

// recap card icons
function bumpyIcon(cx, cy, t) {
  x.fillStyle = '#b9d3e6'; x.strokeStyle = INK; x.lineWidth = 4; rr(cx - 90, cy - 20, 180, 60, 14); x.fill(); x.stroke();
  x.fillStyle = '#ffffff'; x.lineWidth = 3;
  [-60, -20, 20, 60].forEach((d, i) => { const h = 16 + (i % 2) * 6; x.beginPath(); x.ellipse(cx + d, cy - 20, 20, h, 0, Math.PI, 0); x.closePath(); x.fill(); x.stroke(); });
  const k = (t * .5) % 1, bx = cx - 70 + k * 140, by = cy - 46 - Math.abs(Math.sin(k * Math.PI * 4)) * 22;
  circ(bx, by, 11, '#e63946', INK, 3);
}
function smoothIcon(cx, cy, t) {
  const g = x.createLinearGradient(0, cy - 20, 0, cy + 40); g.addColorStop(0, '#f2fbff'); g.addColorStop(1, '#bfe3fa');
  x.fillStyle = g; x.strokeStyle = INK; x.lineWidth = 4; rr(cx - 90, cy - 20, 180, 60, 14); x.fill(); x.stroke();
  x.strokeStyle = '#ffffff'; x.lineWidth = 4; x.lineCap = 'round'; [[-50, 0], [10, 14], [50, -2]].forEach(([d, e]) => { x.beginPath(); x.moveTo(cx + d - 16, cy + e + 4); x.lineTo(cx + d + 16, cy + e - 4); x.stroke(); });
  const k = (t * .5) % 1; circ(cx - 70 + k * 140, cy - 32, 11, '#3a86ff', INK, 3);
  C.sparkles(cx, cy - 6, t, 6, 70, '#ffffff');
}

const rink = (o = {}) => drive({ segs: [[0, 0], [60, 0]], dist0: STOP, bx: BX, noLeaves: true, near: 'trees', snow: 1, skyP: o.skyP,
  behind: (u, c) => { pond(c.t, o.smooth ? o.smooth(u) : NONE, 0, o.shine ? o.shine(u) : 0); if (o.bank) o.bank(u, c); },
  truck: (u, c) => Object.assign({ happy: true }, o.truck ? o.truck(u, c) : {}),
  beforeTruck: o.before, front: (u, c) => { if (o.front) o.front(u, c); snowfall(c.t, 36, .75); } });

St.episode({
  title: ["Toet's Helper Friends", 60], sub: 'Iggy the Ice Machine', accent: '#1c7ed6',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'iggy', shift: 0 },
  thumb: ['Iggy the Ice Machine', 'Bumpy or smooth?'],
  shots: [
    // 0 – Toet drives to the frozen pond; Bunny wobbles over the bumpy ice; "Is the ice bumpy or smooth?" – "Bumpy!"
    { d: 32, draw: drive({ segs: [[0, 150], [5, 150], [8, 0], [60, 0]], bx: BX, noLeaves: true, near: 'trees', snow: 1,
        truck: (u, c) => ({ happy: u < 22.8 }),
        behind: (u, c) => { const wx = -(c.dist - STOP); pond(c.t, NONE, wx);
          bankFriends(c.t, c, { wx });
          const b = bunny0(u); skater(b.px + wx, b.py, .55, 'bunny', c.t, { tilt: b.tilt, mouth: c.talk('bunny'), worried: u > 18.6 && u < 27, arms: u > 14 && u < 19 ? 1.1 : 0 }); },
        front: (u, c) => snowfall(c.t, 40, .8) }),
      says: NOTB([['toet', "Hi! I'm Little Truck Toet!", 5.2, 8.2, ...TB], ['toet', 'Look! A frozen pond!', 8.6, 11.4, ...TB],
             ['bunny', "Let's skate!", 11.8, 14.0, (u, c) => bunny0(u).px, 215, 26],
             ['bunny', 'Oh! Bump, bump, bump!', 15.0, 18.6, (u, c) => bunny0(u).px, 215, 26],
             ['toet', 'Oh no! We need a helper!', 27.0, 31.0, ...TB]]),
      big: NOTB([['Is the ice bumpy or smooth?', 19.2, 22.6, W / 2, 62, 42, '#1c7ed6'], ...dots(19.2, 118, '#1c7ed6'),
                 ['Bumpy!', 22.8, 26.6, W / 2, 84, 64, '#e8590c']]),
      sfx: [[1.5, 'honk', .5], [8.8, 'twinkle:E6', .25, .3], [12.0, 'squeak', .2, .3], [15.1, 'bump', .35, .2], [15.9, 'bump', .35, .25], [16.7, 'bump', .35, .3],
            [17.5, 'boing', .25, .3], [20.0, 'tick', .3], [20.8, 'tick', .3], [21.6, 'tick', .3], [22.8, 'boing', .35], [23.3, 'bump', .3], [27.2, 'honk', .35]] },

    // 1 – Iggy the Ice Machine arrives along the road
    { d: 20, draw: rink({ bank: (u, c) => { bankFriends(c.t, c); skater(BUN0[1], BAND[1] + 4, .55, 'bunny', c.t, { look: 3, mouth: c.talk('bunny') }); },
        before: (u, c) => { const k = ease(clamp((u - .3) / 4.0)), rx = lerp(1240, 720, k);
          iggy(rx, T.ROAD + 20, .85, c.t, { dir: -1, mouth: c.talk('iggy'), moving: u < 4.3, roll: rx / 18, look: -3 }); } }),
      says: [['iggy', "Hello! I'm Iggy the Ice Machine!", 4.8, 8.4, 700, 236, 26], ['iggy', 'I make bumpy ice smooth!', 8.8, 12.0, 700, 236, 26],
             ['toet', 'Can you help us, Iggy?', 12.4, 15.2, ...TB], ['iggy', 'Yes! Here I go!', 15.6, 18.6, 700, 236, 26]],
      sfx: [[.5, 'whirr', .25, .6], [4.4, 'beep', .3, .5], [12.6, 'honk', .3], [15.8, 'beep', .3, .5], [16.3, 'beep', .3, .5]] },

    // 2 – three passes over the ice: "One! Two! Three!" – every pass leaves a smooth shiny lane
    { d: 30, draw: (u, c) => { const ps = passState(u);
        rink({ smooth: () => ps.smooth,
          bank: (uu, cc) => { bankFriends(cc.t, cc, { hop: uu > 26.2, cheer: uu > 26.2 }); skater(POX + 150, 336, .5, 'bunny', cc.t, { mouth: cc.talk('bunny'), look: -2, arms: uu > 26.2 ? .9 : 0 });
            iggy(ps.px, ps.py, .48, cc.t, { dir: ps.dir, moving: ps.moving, squash: ps.squash, roll: ps.px / 9, look: ps.dir * 2 });
            if (ps.moving && ps.py === BAND[[0, 1, 2][uu < P0[1] ? 0 : uu < P0[2] ? 1 : 2]]) for (let k = 0; k < 5; k++) { const age = (cc.t * 2 + k / 5) % 1;
              x.fillStyle = `rgba(255,255,255,${(.7 * (1 - age)).toFixed(3)})`; x.beginPath(); x.arc(ps.px - ps.dir * (70 + age * 40), ps.py - 4 - age * 10 + Math.sin(k * 2) * 4, 3 + age * 2, 0, 7); x.fill(); } } })(u, c); },
      big: NOTB([['One!', P0[0] + 7.1, P0[1] - .3, W / 2, 96, 64, '#e8590c'], ['Two!', P0[1] + 7.1, P0[2] - .3, W / 2, 96, 64, '#e8590c'],
                 ['Three!', P0[2] + 7.1, 29.8, W / 2, 96, 64, '#e8590c']]),
      says: NOTB([['toet', 'Go, Iggy, go!', 3.2, 5.8, ...TB], ['bunny', 'Look! It is shiny!', 12.0, 15.0, POX + 150, 215, 26]]),
      sfx: [...P0.flatMap((s, r) => [[s, 'whirr', .22, r % 2 ? .4 : -.4], [s + 2.5, 'swish', .15, 0], [s + 5.0, 'swish', .15, 0], [s + 7.1, `chime:${['C6', 'E6', 'G6'][r]}`, .5, .2], [s + 7.15, 'twinkle:G6', .22, .2]]),
            [26.4, 'cheer', .25], [26.6, 'tada', .3]] },

    // 3 – "Is the ice bumpy or smooth?" – "Smooth!" – the friends glide in loops
    { d: 20, draw: rink({ smooth: () => ALL, shine: u => clamp((u - 4.6) / .6) * clamp((8.6 - u) / .6),
        bank: (u, c) => { iggy(...IGGY_PARK, .48, c.t, { dir: -1, look: -3, mouth: c.talk('iggy') }); skatersLoop(c.t, u, c); } }),
      big: NOTB([['Is the ice bumpy or smooth?', 1.0, 4.4, W / 2, 62, 42, '#1c7ed6'], ...dots(1.0, 118, '#1c7ed6'),
                 ['Smooth!', 4.6, 8.4, W / 2, 84, 64, '#1c7ed6']]),
      says: NOTB([['bunny', 'Wheee! So smooth!', 9.0, 12.0, (u, c) => clamp(loopPos(0, u).px, 260, 900), 215, 26],
             ['toet', 'Hooray! Look at them glide!', 12.6, 16.0, ...TB]]),
      sfx: [[1.8, 'tick', .3], [2.6, 'tick', .3], [3.4, 'tick', .3], [4.6, 'chime:E6', .5], [4.7, 'twinkle:C7', .3], [9.1, 'whoosh', .15], [13.0, 'honk', .3], [16.5, 'whoosh', .12]] },

    // 4 – recap: BUMPY / SMOOTH
    { d: 14, draw: (u, c) => {
        rink({ smooth: () => ALL, bank: (uu, cc) => { iggy(...IGGY_PARK, .48, cc.t, { dir: -1, look: -3 }); skatersLoop(cc.t, uu + 20, cc); } })(u, c);
        const ov = clamp((u - .4) / .5) * clamp((13.4 - u) / .5);
        if (ov > 0) { x.fillStyle = `rgba(255,248,240,${(.94 * ov).toFixed(3)})`; x.fillRect(0, 0, W, H);
          x.save(); x.globalAlpha = ov;
          [['BUMPY', 300, '#e8590c', 1.2, bumpyIcon], ['SMOOTH', 660, '#1c7ed6', 4.8, smoothIcon]].forEach(([w, cx, col, t0, icon]) => {
            const k = clamp((u - t0) / .4); if (k <= 0) return;
            x.save(); x.globalAlpha *= k;
            x.fillStyle = '#fff'; x.strokeStyle = INK; x.lineWidth = 4; rr(cx - 130, 150, 260, 300, 26); x.fill(); x.stroke();
            icon(cx, 280, c.t);
            C.bigText(w, cx, 400, 1, 52, col);
            x.restore(); });
          x.restore(); }
      },
      big: NOTB([['Bumpy and smooth!', .8, 13.2, W / 2, 84, 56, '#e8a400']]),
      sfx: [[1.2, 'chime:C6', .45], [1.4, 'bump', .3], [4.8, 'chime:G6', .45], [5.0, 'whoosh', .15]] },

    // 5 – thank you, bye-bye; Toet drives off to the right (gone before the subscribe pill)
    { d: 17, draw: (u, c) => {
        drive({ segs: [[0, 0], [7.6, 0], [9.4, 150], [60, 150]], dist0: STOP, bx: uu => lerp(BX, 1260, ease(clamp((uu - 7.8) / 2.6))), noLeaves: true, near: 'trees', snow: 1,
          skyP: lerp(.12, .3, clamp(u / 17)),
          behind: (uu, cc) => { const wx = -(cc.dist - STOP); pond(cc.t, ALL, wx);
            iggy(IGGY_PARK[0] + wx, IGGY_PARK[1], .48, cc.t, { dir: -1, look: -3, mouth: cc.talk('iggy') });
            LOOPK.forEach((k, i) => skater(POX - 120 + i * 80 + wx, POY + 6, .55, k, cc.t, { wave: uu > 6.0, mouth: cc.talk(k) })); },
          truck: () => ({ happy: true }),
          front: (uu, cc) => snowfall(cc.t, 36, .75) })(u, c);
      },
      says: [['toet', 'Thank you, Iggy!', .6, 3.4, ...TB], ['iggy', "You're welcome! Have fun!", 3.8, 7.0, IGGY_PARK[0] - 30, 250, 26],
             ['toet', 'Bye-bye, friends!', 7.2, 9.4, (u, c) => Math.min(c.bx + 140, 760), (u, c) => c.Tk.by - 262]],
      sfx: [[.8, 'honk', .3], [4.0, 'beep', .25, .5], [7.4, 'honk', .4], [8.2, 'cheer', .15], [11.0, 'twinkle:G6', .3]] },
  ],
});
