// Little Truck Toet – Toet's Helper Friends: Cleo the Crane (English story episode, approved "Helper Friends" idea).
// A snowy December day. Little Truck Toet brings everything for the big Christmas tree by the road – a string of lights, three
// baubles and a big star – but the tree is far too tall for him. Cleo the Crane (new character, original design: a yellow ELECTRIC
// mobile crane – lightning badge, no exhaust – with a telescopic boom, a red hook block and four little outrigger feet) comes to help.
// Learning moment: UP and DOWN – every round the hook goes "Down, down, down!" into Toet's cargo box and "Up, up, up!" to the tree;
// before the star there is a 3-dot pause: "Where does the star go?" – "UP! To the top!". Then the lights switch on in the dusk,
// a recap card UP / DOWN, saying thank you, and bye-bye. New music: crane_long (bouncy 'building site' 6/8 in E-flat – steel-pan lead,
// pizzicato bass, woodblock + soft shaker, warm string pad, little celesta runs).
const C = require('../lib/common'), T = require('../lib/toet');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, circ, rr, hash, INK } = C;
const { drive } = St;
const BX = 200, ROAD = T.ROAD;
const TB = [(u, c) => c.bx + 140, (u, c) => c.Tk.by - 262];
const M1 = T.motion([[0, 150], [4, 150], [7, 0]]), STOP = M1.distAt(7);
const PGY = ROAD + 20, CS = .85;                          // Cleo: road contact like Toet, scale
const NOTB = a => process.env.THUMBBG ? [] : a;
const blinkAt = (t, off = 0) => (t + off) % 4.2 > 4.05;
const YEL = '#ffc21a', YEL2 = '#e09a00';
const cheeks = (cx, cy, r) => { x.fillStyle = 'rgba(255,110,120,.45)'; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); };
const CB = [(u, c) => clamp((c.rx ?? 830) - 60, 340, 800), 236];  // Cleo's speech bubble
const TX = 575, TGY = 432, TTOP = 168;                    // the Christmas tree: trunk x, ground, top of the green
const CRX = 830;                                          // Cleo's parking spot
const BOXI = [BX + 25, 318];                              // where things sit in Toet's cargo box (centre)
const PARK = [430, 150];                                  // where the hook waits between rounds
const BULB = ['#ff4d4d', '#ffd23f', '#3ddc84', '#4dabf7', '#ff8cc6', '#ff9f43'];

// ---------- decorations ----------
function star(cx, cy, r, t, o = {}) {
  x.save(); x.translate(cx, cy); x.rotate(o.rot || 0);
  if (o.glow) { circ(0, 0, r * 2.1, `rgba(255,236,140,${(.25 * o.glow).toFixed(3)})`); circ(0, 0, r * 1.5, `rgba(255,236,140,${(.35 * o.glow).toFixed(3)})`); }
  x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .5 : r; x.lineTo(Math.cos(a) * q, Math.sin(a) * q); } x.closePath();
  x.fillStyle = '#ffd23f'; x.fill(); x.strokeStyle = INK; x.lineWidth = Math.max(2, r * .09); x.lineJoin = 'round'; x.stroke();
  const bl = (t + 1.1) % 4 > 3.85, s = r / 30;
  [-8, 8].forEach(d => bl ? (x.fillStyle = INK, x.fillRect(d * s - 3 * s, 0, 6 * s, 1.8 * s)) : circ(d * s, 1 * s, 2.6 * s, INK));
  x.strokeStyle = INK; x.lineWidth = 2 * s; x.beginPath(); x.arc(0, 5 * s, 5 * s, .3, Math.PI - .3); x.stroke();
  cheeks(-13 * s, 6 * s, 3 * s); cheeks(13 * s, 6 * s, 3 * s);
  x.restore();
}
function bauble(cx, cy, r, col, t, ph = 0) {
  x.fillStyle = '#c9a227'; x.strokeStyle = INK; x.lineWidth = 2; x.fillRect(cx - r * .3, cy - r - 5, r * .6, 6); x.strokeRect(cx - r * .3, cy - r - 5, r * .6, 6);
  circ(cx, cy, r, col, INK, 2.4);
  circ(cx - r * .35, cy - r * .35, r * .22, 'rgba(255,255,255,.7)');
  const bl = (t + ph) % 4.4 > 4.25, s = r / 14;
  [-4.5, 4.5].forEach(d => bl ? (x.fillStyle = INK, x.fillRect(cx + d * s - 2 * s, cy + 1 * s, 4 * s, 1.4 * s)) : circ(cx + d * s, cy + 1.5 * s, 1.8 * s, INK));
  x.strokeStyle = INK; x.lineWidth = 1.6; x.beginPath(); x.arc(cx, cy + 4 * s, 3 * s, .3, Math.PI - .3); x.stroke();
}
// string of lights coiled up (when carried)
function lightsCoil(cx, cy, t) {
  x.strokeStyle = '#2f6b3a'; x.lineWidth = 3;
  for (let k = 0; k < 3; k++) { x.beginPath(); x.ellipse(cx, cy + k * 3, 30 - k * 3, 14, 0, 0, 7); x.stroke(); }
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, px = cx + Math.cos(a) * 29, py = cy + Math.sin(a) * 13 + 3;
    x.fillStyle = BULB[i % 6]; x.strokeStyle = INK; x.lineWidth = 1.4; x.beginPath(); x.ellipse(px, py, 4, 5.5, 0, 0, 7); x.fill(); x.stroke(); }
}
// three baubles on a little ring bar (when carried)
function baubleBar(cx, cy, t) {
  x.strokeStyle = '#8a6a2a'; x.lineWidth = 4; x.lineCap = 'round'; x.beginPath(); x.moveTo(cx - 34, cy - 18); x.lineTo(cx + 34, cy - 18); x.stroke();
  [['#e63946', -24], ['#3a86ff', 0], ['#ffc61a', 24]].forEach(([col, dx], i) => {
    x.strokeStyle = INK; x.lineWidth = 1.5; x.beginPath(); x.moveTo(cx + dx, cy - 18); x.lineTo(cx + dx, cy - 6 + (i === 1 ? 6 : 0)); x.stroke();
    bauble(cx + dx, cy + 6 + (i === 1 ? 6 : 0), 11, col, t, i); });
}
const ITEM = [
  { draw: (cx, cy, t) => lightsCoil(cx, cy, t), top: 16, name: 'The lights!', target: [TX, 300] },
  { draw: (cx, cy, t) => baubleBar(cx, cy, t), top: 22, name: 'The baubles!', target: [TX, 336] },
  { draw: (cx, cy, t) => star(cx, cy, 24, t), top: 24, name: 'The star!', target: [TX, TTOP - 10] }];
const BOXPOS = [[BOXI[0] - 58, BOXI[1] + 4], [BOXI[0] + 4, BOXI[1]], [BOXI[0] + 62, BOXI[1] - 2]];

// ---------- the Christmas tree (dec: lights 0/1, baubles 0/1, star 0/1; on = lights switched on 0..1) ----------
const LIGHTPTS = (() => { const p = [];
  [[TTOP + 70, 44], [TTOP + 140, 70], [TTOP + 210, 96]].forEach(([yy, hw], row) => { for (let i = 0; i <= 6; i++) { const k = i / 6;
    p.push([TX - hw + 2 * hw * k, yy - 14 + Math.sin(k * Math.PI) * 18 + row * 2, row * 7 + i]); } }); return p; })();
function xmasTree(t, dec = {}, wx = 0) {
  x.save(); x.translate(wx, 0); x.lineJoin = 'round';
  // snowy mound + trunk + pot
  x.fillStyle = '#f7faff'; x.beginPath(); x.ellipse(TX, TGY + 2, 110, 14, 0, 0, 7); x.fill();
  x.fillStyle = '#8a5a3c'; x.strokeStyle = INK; x.lineWidth = 3.5; x.fillRect(TX - 14, TGY - 40, 28, 40); x.strokeRect(TX - 14, TGY - 40, 28, 40);
  x.fillStyle = '#c0392b'; rr(TX - 34, TGY - 30, 68, 30, 6); x.fill(); x.stroke();
  x.fillStyle = '#ffd23f'; x.fillRect(TX - 34, TGY - 22, 68, 6);
  // three tiers
  [[TTOP + 210, 118, 120], [TTOP + 140, 92, 110], [TTOP + 70, 64, 100]].forEach(([by, hw, h]) => {
    x.fillStyle = '#2f9e57'; x.strokeStyle = INK; x.lineWidth = 3.5;
    x.beginPath(); x.moveTo(TX, by - h); x.lineTo(TX + hw, by); x.quadraticCurveTo(TX, by + 16, TX - hw, by); x.closePath(); x.fill(); x.stroke();
    x.fillStyle = '#f7faff'; x.beginPath(); x.moveTo(TX - hw + 6, by - 2); x.quadraticCurveTo(TX, by + 13, TX + hw - 6, by - 2); x.quadraticCurveTo(TX, by + 4, TX - hw + 6, by - 2); x.fill();
    x.fillStyle = 'rgba(255,255,255,.9)'; x.beginPath(); x.moveTo(TX, by - h); x.lineTo(TX + 14, by - h + 22); x.quadraticCurveTo(TX, by - h + 16, TX - 14, by - h + 22); x.closePath(); x.fill(); });
  // a friendly face on the middle tier
  const fy = TTOP + 112, bl = blinkAt(t, .6);
  [-14, 14].forEach(d => bl ? (x.fillStyle = INK, x.fillRect(TX + d - 5, fy, 10, 2.5)) : (circ(TX + d, fy + 1, 4.5, INK), circ(TX + d + 1.5, fy - 1, 1.5, '#fff')));
  x.strokeStyle = INK; x.lineWidth = 3; x.beginPath(); x.arc(TX, fy + 10, (dec.happy ? 10 : 7), .25, Math.PI - .25); x.stroke();
  cheeks(TX - 26, fy + 12, 5); cheeks(TX + 26, fy + 12, 5);
  // lights
  const la = dec.lights || 0;
  if (la > 0) { x.save(); x.globalAlpha *= la;
    [0, 1, 2].forEach(row => { const pts = LIGHTPTS.slice(row * 7, row * 7 + 7); x.strokeStyle = '#2f6b3a'; x.lineWidth = 2.5; x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke(); });
    LIGHTPTS.forEach(([a, b, k]) => { const col = BULB[k % 6], on = (dec.on || 0) * (.75 + .25 * Math.sin(t * 3 + k * 1.7));
      if (on > 0) { const n = parseInt(col.slice(1), 16); circ(a, b + 4, 13, `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${(.4 * on).toFixed(3)})`); }
      x.fillStyle = col; x.strokeStyle = INK; x.lineWidth = 1.4; x.beginPath(); x.ellipse(a, b + 4, 4.5, 6, 0, 0, 7); x.fill(); x.stroke(); });
    x.restore(); }
  // baubles
  const ba = dec.baubles || 0;
  if (ba > 0) { x.save(); x.globalAlpha *= ba;
    [[TX - 60, TTOP + 222, '#e63946'], [TX + 4, TTOP + 236, '#3a86ff'], [TX + 64, TTOP + 220, '#ffc61a'], [TX - 34, TTOP + 160, '#3a86ff'], [TX + 40, TTOP + 166, '#e63946'], [TX + 2, TTOP + 92, '#ffc61a']]
      .forEach(([a, b, col], i) => bauble(a, b + Math.sin(t * 1.6 + i) * 1.2, i < 3 ? 13 : 10, col, t, i * .7));
    x.restore(); }
  // star on top
  if (dec.star) star(TX, TTOP - 10, 26 * (dec.starS || 1), t, { glow: dec.on || 0, rot: Math.sin(t * 1.3) * .04 });
  x.restore();
}

// ---------- Cleo the Crane (original design, faces left). origin = road contact under the middle ----------
// boom: pivot on the turret at the back; tip = [x, y] in screen coords (null = folded along the truck); hook hangs from the tip
function cleo(rx, gy, t, o = {}) {
  const bob = o.moving ? Math.sin(t * 13) * 1.4 : 0;
  const L = (px, py) => [rx + px * CS, gy + bob + py * CS];          // local -> screen
  x.save(); x.translate(rx, gy + bob); x.scale(CS, CS);
  x.fillStyle = 'rgba(0,0,0,.18)'; x.beginPath(); x.ellipse(0, 26, 160, 9, 0, 0, 7); x.fill();
  x.strokeStyle = INK; x.lineWidth = 4; x.lineJoin = 'round';
  // outrigger feet (slide down when lifting)
  const og = o.legs || 0;
  [-96, 112].forEach(lx => { x.fillStyle = '#6c757d'; x.fillRect(lx - 5, -20, 10, 12 + 26 * og); x.strokeRect(lx - 5, -20, 10, 12 + 26 * og);
    if (og > .05) { x.fillStyle = '#495057'; rr(lx - 16, -10 + 26 * og, 32, 9, 3); x.fill(); x.stroke(); } });
  // chassis
  x.fillStyle = '#495057'; rr(-132, -34, 280, 26, 6); x.fill(); x.stroke();
  // cab at the front (left)
  x.fillStyle = YEL; x.beginPath(); x.moveTo(-136, -12); x.lineTo(-136, -70); x.quadraticCurveTo(-134, -84, -118, -96); x.lineTo(-104, -122);
  x.quadraticCurveTo(-98, -132, -84, -132); x.lineTo(-40, -132); x.quadraticCurveTo(-28, -132, -28, -120); x.lineTo(-28, -12); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = '#d8f3ff'; x.lineWidth = 3; x.beginPath(); x.moveTo(-90, -122); x.lineTo(-40, -122); x.lineTo(-40, -86); x.lineTo(-116, -86); x.lineTo(-100, -114); x.quadraticCurveTo(-96, -122, -90, -122); x.closePath(); x.fill(); x.stroke();
  x.strokeStyle = 'rgba(255,255,255,.85)'; x.lineWidth = 4; x.beginPath(); x.moveTo(-60, -116); x.lineTo(-52, -100); x.stroke();
  const lk = o.look ?? -2;
  if (blinkAt(t, 2.1)) { x.fillStyle = INK; x.fillRect(-98, -104, 12, 3); x.fillRect(-74, -104, 12, 3); }
  else { [-92, -68].forEach(ex => { circ(ex + lk, -103, 6.5, INK); circ(ex + lk - 2, -105, 2.2, '#fff'); });
    x.strokeStyle = INK; x.lineWidth = 2.5; x.lineCap = 'round'; [-92, -68].forEach(ex => { x.beginPath(); x.arc(ex, -111, 9, Math.PI + .7, -.7); x.stroke(); }); }
  const m = o.mouth || 0; x.strokeStyle = INK; x.lineWidth = 3;
  if (m > .05) { x.fillStyle = INK; x.beginPath(); x.ellipse(-118, -50, 7, 3 + m * 5, 0, 0, 7); x.fill(); }
  else { x.beginPath(); x.arc(-116, -60, 11, .5, Math.PI - .2); x.stroke(); }
  cheeks(-130, -64, 5); cheeks(-100, -64, 5);
  circ(-70, -48, 13, '#2fb36a', INK, 3); T.bolt(-70, -48, .55, '#ffd23f');
  // headlight + roof beacon (soft amber blink)
  circ(-133, -26, 5, '#fff6b0', INK, 2);
  circ(-64, -138, 7, C.mix('#ffb000', '#ffe066', .5 + .5 * Math.sin(t * 6)), INK, 2.5);
  // body behind the cab with the name + yellow/black stripes at the back
  x.fillStyle = YEL; rr(-24, -70, 172, 40, 6); x.fill(); x.stroke();
  x.save(); rr(118, -70, 30, 40, 6); x.clip(); x.fillStyle = INK; for (let k = -2; k < 6; k++) { x.beginPath(); x.moveTo(110 + k * 14, -30); x.lineTo(124 + k * 14, -70); x.lineTo(131 + k * 14, -70); x.lineTo(117 + k * 14, -30); x.fill(); } x.restore();
  rr(118, -70, 30, 40, 6); x.stroke();
  x.fillStyle = INK; x.font = C.FONT(30); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('CLEO', 50, -50);
  // turret
  x.fillStyle = YEL2; x.beginPath(); x.moveTo(52, -70); x.lineTo(60, -112); x.lineTo(128, -112); x.lineTo(136, -70); x.closePath(); x.fill(); x.stroke();
  circ(100, -104, 12, '#495057', INK, 3);
  // wheels
  [-96, -10, 112].forEach(wx => { circ(wx, 0, 21, INK); circ(wx, 0, 10, '#dfe7ef');
    x.save(); x.translate(wx, 0); x.rotate(-(o.roll || 0)); x.strokeStyle = INK; x.lineWidth = 3;
    for (let i = 0; i < 3; i++) { x.rotate(Math.PI * 2 / 3); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 9); x.stroke(); } x.restore(); });
  x.restore();
  // boom (screen coords)
  const [px, py] = L(100, -104);
  const tip = o.tip || L(-150, -150);
  const dx = tip[0] - px, dy = tip[1] - py, len = Math.hypot(dx, dy), ang = Math.atan2(dy, dx);
  x.save(); x.translate(px, py); x.rotate(ang); x.lineJoin = 'round';
  const base = Math.min(240, len * .55);
  x.fillStyle = YEL2; x.strokeStyle = INK; x.lineWidth = 3; rr(base - 20, -8, len - base + 26, 16, 5); x.fill(); x.stroke();   // inner (telescopic) section
  x.fillStyle = YEL; rr(-14, -13, base, 26, 6); x.fill(); x.stroke();                                                       // outer section
  x.save(); rr(base - 40, -13, 26, 26, 4); x.clip(); x.fillStyle = INK; for (let k = -2; k < 4; k++) { x.beginPath(); x.moveTo(base - 44 + k * 12, 13); x.lineTo(base - 36 + k * 12, -13); x.lineTo(base - 31 + k * 12, -13); x.lineTo(base - 39 + k * 12, 13); x.fill(); } x.restore();
  circ(len, 0, 8, '#495057', INK, 2.5);                                                                                     // pulley at the tip
  x.restore();
  circ(px, py, 9, '#495057', INK, 3);
  // rope + hook block
  if (o.hook) { const [hx, hy] = o.hook;
    x.strokeStyle = '#3d3d4a'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(tip[0] - 3, tip[1]); x.lineTo(hx - 3, hy - 22); x.moveTo(tip[0] + 3, tip[1]); x.lineTo(hx + 3, hy - 22); x.stroke();
    x.fillStyle = '#e03131'; x.strokeStyle = INK; x.lineWidth = 2.5; rr(hx - 12, hy - 26, 24, 16, 4); x.fill(); x.stroke();
    x.strokeStyle = '#495057'; x.lineWidth = 4.5; x.lineCap = 'round'; x.beginPath(); x.moveTo(hx, hy - 10); x.lineTo(hx, hy - 2); x.arc(hx - 5, hy - 2, 5, 0, Math.PI * .9); x.stroke(); }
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
const cTalk = c => c.talk('cleo');
function boxItems(t, from = 0, dy = 0) { for (let i = from; i < 3; i++) ITEM[i].draw(BOXPOS[i][0], BOXPOS[i][1] + dy, t); }

// ---------- lifting rounds ----------
const RD = [13, 13, 16], R0 = [1.0, 14.0, 27.0];       // durations + starts inside the rounds shot
const QP = [0, 0, 3];                                    // extra pause before 'up' (question for the star)
const tipFor = (hx, hy) => [hx, Math.min(126, hy - 30)];
function hookState(u) {   // -> {round, hook:[x,y], carry:i|-1, placed:[0/1 x3], placeT:[t since placed]}
  const placed = [0, 0, 0], since = [99, 99, 99]; let hook = PARK, carry = -1, round = -1;
  for (let r = 0; r < 3; r++) {
    const w = u - R0[r], q = QP[r], it = ITEM[r], bp = [BOXPOS[r][0], BOXPOS[r][1] - it.top - 6], tg = [it.target[0], it.target[1] - it.top - 6];
    if (w >= 9.3 + q) { placed[r] = 1; since[r] = w - (9.3 + q); }
    if (w < 0 || w > RD[r]) continue; round = r;
    if (w < 3.0) { const k = ease(w / 3.0); hook = [lerp(PARK[0], bp[0], k), lerp(PARK[1], bp[1], k)]; }
    else if (w < 3.8 + q) { hook = [bp[0], bp[1] - (w > 3.2 ? 0 : 0)]; carry = w >= 3.2 ? r : -1; }
    else if (w < 8.3 + q) { const k = (w - 3.8 - q) / 4.5, top = 150;
      hook = [lerp(bp[0], tg[0], ease(clamp((k - .2) / .8))), lerp(bp[1], top, ease(clamp(k / .45)))]; carry = r; }
    else if (w < 9.3 + q) { const k = ease((w - 8.3 - q) / 1.0); hook = [tg[0], lerp(150, tg[1], k)]; carry = r; }
    else if (w < 10 + q) hook = tg;
    else { const k = ease(clamp((w - 10 - q) / 2.6)); hook = [lerp(tg[0], PARK[0], k), lerp(tg[1], PARK[1], k)]; }
  }
  return { round, hook, carry, placed, since };
}
function roundsDraw(u, c) {
  const hs = hookState(u);
  drive({ segs: [[0, 0], [60, 0]], dist0: STOP, bx: BX, noLeaves: true, near: 'trees', snow: 1,
    behind: (uu, cc) => xmasTree(cc.t, { lights: hs.placed[0], baubles: hs.placed[1], star: hs.placed[2], starS: 1 + .25 * Math.sin(clamp(hs.since[2] / .5) * Math.PI) }),
    truck: () => ({ happy: true }),
    beforeTruck: (uu, cc) => { cc.rx = CRX; },
    front: (uu, cc) => {
      for (let i = 0; i < 3; i++) if (!hs.placed[i] && hs.carry !== i && !(hs.round > i)) ITEM[i].draw(BOXPOS[i][0], BOXPOS[i][1], cc.t);
      cleo(CRX, PGY, cc.t, { mouth: cTalk(cc), legs: 1, look: -3, tip: tipFor(...hs.hook), hook: hs.hook });
      if (hs.carry >= 0) { const it = ITEM[hs.carry]; it.draw(hs.hook[0], hs.hook[1] + it.top + 6 + Math.sin(cc.t * 2.4) * 1.5, cc.t); }
      for (let i = 0; i < 3; i++) if (hs.since[i] < 1) { const [a, b] = ITEM[i].target; C.sparkles(a, b, cc.t, 10, i === 2 ? 50 : 90, '#fff6c8'); }
      snowfall(cc.t, 40, .8); } })(u, c);
}
function roundsText() {
  const big = [], DN = '#1c7ed6', UPC = '#f76707';
  for (let r = 0; r < 3; r++) { const s = R0[r], q = QP[r];
    big.push(['Down, down, down!', s + .2, s + 3.4, 320, 62, 52, DN]);
    if (r === 2) { big.push(['Where does the star go?', s + 3.6, s + 6.8, 320, 62, 46, '#e8a400']);
      ['•', '• •', '• • •'].forEach((d, k) => big.push([d, s + 4.4 + k * .8, s + 6.8, 440, 112, 60, '#e8a400'])); }
    big.push([r === 2 ? 'UP! To the top!' : 'Up, up, up!', s + 3.9 + q, s + 8.2 + q, 320, 62, 52, UPC]);
    big.push([ITEM[r].name, s + 9.5 + q, s + RD[r] - .3, TX, 494, 44, ['#2f9e44', '#e63946', '#e8a400'][r]]); }
  return NOTB(big);
}
function roundsSfx() {
  const ev = [];
  for (let r = 0; r < 3; r++) { const s = R0[r], q = QP[r];
    ev.push([s + .1, 'whirr', .25, .3], [s + 3.2, 'clank', .3, -.5], [s + 3.25, 'pop', .25, -.5], [s + 3.9 + q, 'whirr', .25, .2], [s + 4.0 + q, 'whoosh', .15, 0],
      [s + 9.3 + q, `chime:${['E6', 'G6', 'C7'][r]}`, .55, .2], [s + 9.35 + q, 'twinkle:G6', .25, .2]);
    if (r === 2) ev.push([s + 4.4, 'tick', .3], [s + 5.2, 'tick', .3], [s + 6.0, 'tick', .3]); }
  return ev;
}

St.episode({
  title: ["Toet's Helper Friends", 60], sub: 'Cleo the Crane', accent: YEL2,
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'crane', shift: 0 },
  thumb: ['Cleo the Crane', 'Up and down!'],
  shots: [
    // 0 – snowy day: Toet drives in with the decorations and stops by the big bare Christmas tree – it is far too tall
    { d: 26, draw: drive({ segs: [[0, 150], [4, 150], [7, 0], [60, 0]], bx: BX, noLeaves: true, near: 'trees', snow: 1,
        truck: (u, c) => ({ happy: true, hop: u > 18.6 && u < 21.4 ? Math.abs(Math.sin((u - 18.6) * Math.PI / .7)) * 22 : 0 }),
        behind: (u, c) => xmasTree(c.t, {}, -(c.dist - STOP)),
        front: (u, c) => { boxItems(c.t, 0, c.Tk ? c.Tk.by - PGY : 0); snowfall(c.t, 50, .85); } }),
      says: NOTB([['toet', "Hi! I'm Little Truck Toet!", 4.6, 7.6, ...TB], ['toet', 'Look! A big Christmas tree!', 8.0, 11.2, ...TB],
             ['toet', 'I have lights, baubles and a star!', 11.6, 15.2, ...TB, 26], ['toet', 'But the tree is so tall!', 15.6, 18.4, ...TB],
             ['toet', 'I need a helper!', 22.0, 25.2, ...TB]]),
      big: NOTB([['Too tall!', 19.0, 21.8, 330, 110, 56, '#e03131']]),
      sfx: [[1.5, 'honk', .5], [8.2, 'twinkle:E6', .25, .3], [18.7, 'boing', .3], [19.4, 'boing', .3], [20.1, 'boing', .3], [22.2, 'honk', .35]] },

    // 1 – Cleo the Crane arrives, puts her feet down and raises her boom
    { d: 20, draw: drive({ segs: [[0, 0], [60, 0]], dist0: STOP, bx: BX, noLeaves: true, near: 'trees', snow: 1,
        truck: () => ({ happy: true }),
        behind: (u, c) => xmasTree(c.t, {}),
        beforeTruck: (u, c) => { const k = ease(clamp((u - .3) / 3.6)), rx = lerp(1220, CRX, k); c.rx = rx;
          const raise = ease(clamp((u - 9.0) / 3.0)), legs = ease(clamp((u - 7.6) / 1.2));
          const fold = [rx + -150 * CS, PGY + -150 * CS];
          const tip = raise > 0 ? [lerp(fold[0], tipFor(...PARK)[0], raise), lerp(fold[1], tipFor(...PARK)[1], raise)] : null;
          cleo(rx, PGY, c.t, { mouth: cTalk(c), moving: u < 3.9, roll: (rx - CRX) / 22, legs, look: -3, tip, hook: raise > .6 ? [tip[0], tip[1] + lerp(10, PARK[1] - tipFor(...PARK)[1], (raise - .6) / .4)] : null }); },
        front: (u, c) => { boxItems(c.t); snowfall(c.t, 50, .85); } }),
      says: [['cleo', "Hello! I'm Cleo the Crane!", 4.2, 7.4, ...CB, 26], ['cleo', 'I can lift things up high!', 8.0, 11.6, ...CB, 26],
             ['toet', 'Can you help me, Cleo?', 12.2, 15.2, ...TB], ['cleo', "Yes! Let's go down and up!", 15.8, 19.4, ...CB, 26]],
      sfx: [[.6, 'beep', .3, .6], [1.1, 'beep', .3, .6], [7.6, 'psss', .2, .5], [9.0, 'whirr', .3, .3], [12.4, 'honk', .3]] },

    // 2 – three rounds: down into the box, up to the tree (lights, baubles, star)
    { d: 44, draw: roundsDraw, big: roundsText(), sfx: roundsSfx() },

    // 3 – dusk: the lights switch on; recap UP / DOWN; thank you
    { d: 26, draw: (u, c) => {
        const on = ease(clamp((u - 1.0) / 1.5));
        drive({ segs: [[0, 0], [60, 0]], dist0: STOP, bx: BX, noLeaves: true, near: 'trees', snow: 1, skyP: lerp(.12, .5, ease(clamp(u / 2.5))),
          behind: (uu, cc) => xmasTree(cc.t, { lights: 1, baubles: 1, star: 1, on, happy: true }),
          truck: () => ({ happy: true }),
          beforeTruck: (uu, cc) => { cc.rx = CRX; },
          front: (uu, cc) => { cleo(CRX, PGY, cc.t, { mouth: cTalk(cc), legs: 1, look: -3, tip: tipFor(...PARK), hook: PARK }); snowfall(cc.t, 40, .8); } })(u, c);
        const ov = clamp((u - 6.2) / .5) * clamp((15.4 - u) / .5);
        if (ov > 0) { x.fillStyle = `rgba(255,248,240,${(.94 * ov).toFixed(3)})`; x.fillRect(0, 0, W, H);
          x.save(); x.globalAlpha = ov;
          // DOWN card (left) and UP card (right) with moving arrows
          [['DOWN', 300, '#1c7ed6', 1, 7.0], ['UP', 660, '#f76707', -1, 10.4]].forEach(([w, cx, col, dir, t0]) => {
            const k = clamp((u - t0) / .4); if (k <= 0) return;
            x.save(); x.globalAlpha *= k;
            x.fillStyle = '#fff'; x.strokeStyle = INK; x.lineWidth = 4; rr(cx - 120, 150, 240, 300, 26); x.fill(); x.stroke();
            const ay = 300 + dir * (Math.sin(c.t * 3) * 14), sh = (u >= t0 && u < t0 + 3.4) ? 1.08 : 1;
            x.save(); x.translate(cx, ay - 20); x.scale(sh, sh * dir);
            x.fillStyle = col; x.strokeStyle = INK; x.lineWidth = 4; x.beginPath(); x.moveTo(-22, -70); x.lineTo(22, -70); x.lineTo(22, 0); x.lineTo(50, 0); x.lineTo(0, 56); x.lineTo(-50, 0); x.lineTo(-22, 0); x.closePath(); x.fill(); x.stroke();
            x.restore();
            C.bigText(w, cx, 408, 1, 56, col);
            x.restore(); });
          x.restore(); }
      },
      big: NOTB([['Up and down!', 6.6, 15.2, W / 2, 84, 56, '#e8a400']]),
      says: [['toet', 'Hooray! It is so pretty!', 2.0, 5.6, ...TB], ['toet', 'Thank you, Cleo!', 16.0, 18.8, ...TB], ['cleo', "You're welcome, Toet!", 19.2, 22.6, ...CB, 26]],
      sfx: [[1.0, 'twinkle:C7', .35], [1.4, 'tada', .35], [2.2, 'cheer', .2], [7.0, 'chime:C6', .45], [10.4, 'chime:G6', .45], [16.2, 'honk', .3], [19.4, 'beep', .25, .5]] },

    // 4 – evening: Cleo folds her boom and drives off to the right, Toet drives home (both gone before the subscribe pill)
    { d: 15, draw: (u, c) => {
        const k = ease(clamp((u - 2.4) / 1.6)), rx = CRX + 700 * ease(clamp((u - 4.4) / 3.4));
        const fold = [rx - 150 * CS, PGY - 150 * CS], pk = tipFor(...PARK);
        drive({ segs: [[0, 0], [7.6, 0], [9.6, 140], [60, 140]], dist0: STOP, bx: uu => lerp(BX, 1260, ease(clamp((uu - 8.0) / 3.0))), noLeaves: true, near: 'trees', snow: 1, skyP: lerp(.5, .58, clamp(u / 12)),
          behind: (uu, cc) => xmasTree(cc.t, { lights: 1, baubles: 1, star: 1, on: 1, happy: true }, -(cc.dist - STOP)),
          truck: () => ({ happy: true }),
          beforeTruck: (uu, cc) => { cc.rx = Math.min(rx, CRX);
            if (rx < 1150) cleo(rx - (cc.dist - STOP), PGY, cc.t, { mouth: cTalk(cc), legs: 1 - k, moving: u > 4.4, roll: rx / 22, look: -1,
              tip: [lerp(pk[0], fold[0], k) + (rx - CRX) - (cc.dist - STOP), lerp(pk[1], fold[1], k)], hook: k < .4 ? [lerp(PARK[0], fold[0], k) + (rx - CRX) - (cc.dist - STOP), lerp(PARK[1], pk[1] + 10, k / .4)] : null }); },
          front: (uu, cc) => snowfall(cc.t, 40, .8) })(u, c);
      },
      says: [['cleo', 'Bye-bye, Toet!', .4, 2.4, (u, c) => 700, 236, 26], ['toet', 'Bye-bye, Cleo!', 2.6, 5.4, ...TB]],
      sfx: [[.6, 'beep', .3, .5], [2.4, 'whirr', .3, .4], [4.0, 'psss', .2, .5], [4.6, 'beep', .2, .6], [6.4, 'honk', .45], [8.2, 'honk', .3, .4], [11.0, 'twinkle:G6', .3]] },
  ],
});
