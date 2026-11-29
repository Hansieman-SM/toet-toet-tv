// Learning series #22 (THEMES #12) – Counting: 10 Presents from Santa with The Big Four (December, savanna at a pink-blue dusk).
// The first stars come out over the savanna. The Big Four walk out and hear sleigh bells: Santa (our own design – round, red suit,
// white cloud beard, red hat bending back with a white pompom) flies in on his little red sleigh, pulled by one friendly reindeer
// (brown, small antlers, black nose, a gold bell on its collar). The sleigh hovers in the sky; one by one Santa tosses ten presents
// (each its own colour, ribbon, pattern and a little smiling face) out of his sack – they land on a growing present pyramid (4-3-2-1).
// Tray of 10 at the top, big numeral + number word and a rising chime per present. Then TEN!, recap 1–10, "Thank you, Santa!",
// "Merry Christmas!", the sleigh flies off past the moon and the camera tilts up into the starry sky (the ending stays clear of the
// subscribe pill). New music: presents_long (swung 'reindeer trot' in F – steel tongue drum lead, upright walking bass, felt piano,
// brushes, sleigh-bell shimmer).
const C = require('../lib/common'), S = require('../lib/safari');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, rr, circ, hash, mix } = C;

const G = S.GROUND, ANI = { lion: S.lion, elephant: S.elephant, rhino: S.rhino, buffalo: S.buffalo };
const INK = '#2a2440';
const TB = !!process.env.THUMBBG;
const NUM = ['ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE', 'TEN'];
const NOTES = ['F5', 'G5', 'A5', 'A#5', 'C6', 'D6', 'E6', 'F6', 'G6', 'A6'];   // F major, matches the music
// present colours, ribbon colours, patterns
const PC = ['#e63946', '#2f9bea', '#ffd23f', '#2fb35a', '#9b5de5', '#ff8c1a', '#ff6fae', '#14b8a6', '#f8f9fa', '#c92a2a'];
const RC = ['#ffd23f', '#ffffff', '#e63946', '#e63946', '#ffd23f', '#2f9bea', '#ffffff', '#ffd23f', '#2fb35a', '#2fb35a'];
const PAT = ['dots', 'none', 'stripes', 'dots', 'stars', 'none', 'stripes', 'dots', 'stars', 'none'];
const NCOL = ['#e63946', '#2f9bea', '#f2b705', '#2f9e44', '#9b5de5', '#ff8c1a', '#ff6fae', '#15aabf', '#74c0fc', '#e63946'];
const PW = 46, PH = 40;
// pyramid slots (box centres): bottom row of 4, then 3, 2, 1
const SLOTS = [[411, 442], [461, 442], [511, 442], [561, 442], [436, 402], [486, 402], [536, 402], [461, 362], [511, 362], [486, 322]];
const POS = { elephant: [115, .68, true], lion: [290, .72, true], rhino: [700, .66, false], buffalo: [865, .66, false] };
const ORDER = ['elephant', 'lion', 'rhino', 'buffalo'];
const BUBX = { elephant: 200, lion: 300, rhino: 690, buffalo: 820, santa: 330 }, BUBY = 300, SANTAY = 262;
const HV = [172, 198];                            // where the sleigh hovers
const SAY = [['lion', 'A red present!'], ['elephant', 'A blue one!'], ['rhino', 'Yellow!'], ['buffalo', 'A green present!'],
             ['lion', 'Purple! My favorite!'], ['elephant', 'It has a big bow!'], ['rhino', 'A pink one!'], ['buffalo', 'So many presents!'],
             ['lion', 'Almost at the top!'], ['elephant', 'The last one goes on top!']];
const SEG = 7, HOP = .4, LAND = 2.2;

const walk = (u, a, b, x0, x1) => u < a ? x0 : u > b ? x1 : lerp(x0, x1, ease((u - a) / (b - a)));
const hop = (t, sp = 6, h = 8) => Math.abs(Math.sin(t * sp)) * h;

// ---------- dusk sky (pan = camera tilt: the horizon moves down) ----------
function sky(t, pan = 0) {
  const hz = 340 + pan;
  const g = x.createLinearGradient(0, hz - 600, 0, hz); g.addColorStop(0, '#1f2366'); g.addColorStop(.45, '#3e3a8c'); g.addColorStop(.78, '#9a6bb0'); g.addColorStop(1, '#ffb894');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  // stars (more of them higher up)
  for (let i = 0; i < 70; i++) {
    const sx = hash(i + 11) * W, sy = hash(i + 29) * (hz - 90) - pan * .15;
    if (sy < -10 || sy > hz - 70) continue;
    const tw = .55 + .45 * Math.sin(t * (1.5 + hash(i) * 2) + i), r = .9 + hash(i + 3) * 1.8;
    const a = clamp(1 - sy / (hz - 60)) * tw;
    circ(sx, sy, r * 2.4, `rgba(255,250,220,${(.12 * a).toFixed(3)})`); circ(sx, sy, r, `rgba(255,252,235,${(.9 * a).toFixed(3)})`);
  }
  // crescent moon with a sleepy smile
  const mx = 884, my = 128 + pan * .35;
  circ(mx, my, 62, 'rgba(255,240,190,.12)'); circ(mx, my, 44, 'rgba(255,240,190,.16)');
  x.save(); x.beginPath(); x.rect(0, 0, W, H); x.arc(mx + 15, my - 9, 25, 0, 7); x.clip('evenodd'); circ(mx, my, 30, '#fff1b8'); x.restore();
  x.strokeStyle = INK; x.lineWidth = 2; x.lineCap = 'round';
  x.beginPath(); x.arc(mx - 14, my - 2, 4, .2, Math.PI - .2); x.stroke();
  x.beginPath(); x.arc(mx - 12, my + 12, 5, .4, Math.PI - .6); x.stroke();
}
function acaciaDusk(px, py, s) {
  x.save(); x.translate(px, py); x.scale(s, s); x.fillStyle = '#5b4a78'; x.strokeStyle = '#5b4a78'; x.lineCap = 'round';
  x.lineWidth = 9; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(-4, -40, 4, -70); x.stroke();
  x.lineWidth = 5; x.beginPath(); x.moveTo(2, -55); x.quadraticCurveTo(-20, -70, -40, -82); x.moveTo(3, -62); x.quadraticCurveTo(25, -72, 42, -84); x.stroke();
  x.beginPath(); x.ellipse(0, -92, 78, 15, 0, 0, 7); x.ellipse(-14, -100, 56, 11, 0, 0, 7); x.fill();
  x.restore();
}
function land(t) {
  S.setT(t);
  x.fillStyle = '#c4917a'; x.beginPath(); x.moveTo(0, 340);
  for (let i = 0; i <= W; i += 10) x.lineTo(i, 328 + Math.sin(i * .008 + 1) * 10 + Math.sin(i * .02) * 4); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  acaciaDusk(96, 352, .62); acaciaDusk(760, 346, .5); acaciaDusk(930, 356, .4);
  x.fillStyle = '#c48a5c'; x.beginPath(); x.moveTo(0, 382);
  for (let i = 0; i <= W; i += 10) x.lineTo(i, 374 + Math.sin(i * .007 + 2) * 8); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  x.fillStyle = '#b97c48'; x.beginPath(); x.ellipse(W / 2, G + 10, 620, 38, 0, 0, 7); x.fill();
  S.grass(370, 16, 0, '#9c6c3a');
}
function front() {
  x.fillStyle = '#a86e3a'; x.fillRect(0, 500, W, 40);
  S.grass(540, 40, 50, '#8a5a2c'); S.grass(540, 30, 90, '#b07a40');
}

// ---------- a smiling present (centre cx, cy) ----------
function present(cx, cy, i, t, o = {}) {
  const a = o.a ?? 1, s = o.s ?? 1; if (a <= 0 || s <= 0) return;
  x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s); x.rotate(o.rot || 0);
  if (o.glow) circ(0, 0, 40, `rgba(255,235,150,${(.5 * o.glow).toFixed(3)})`);
  const w = PW, h = PH, col = PC[i], rc = RC[i];
  x.lineJoin = 'round';
  // box
  x.fillStyle = col; x.strokeStyle = INK; x.lineWidth = 2.6; rr(-w / 2, -h / 2, w, h, 4); x.fill();
  x.save(); rr(-w / 2, -h / 2, w, h, 4); x.clip();
  const pc = col === '#f8f9fa' ? 'rgba(116,192,252,.8)' : 'rgba(255,255,255,.55)';
  x.fillStyle = pc;
  if (PAT[i] === 'dots') for (let k = 0; k < 6; k++) circ(-w / 2 + 7 + (k % 3) * 16 + (k > 2 ? 8 : 0), -h / 2 + 8 + (k > 2 ? 24 : 0), 2.6, pc);
  if (PAT[i] === 'stripes') { x.save(); x.rotate(-.6); for (let k = -4; k <= 4; k++) x.fillRect(k * 13, -40, 5, 80); x.restore(); }
  if (PAT[i] === 'stars') [[-14, -10], [14, 10], [-12, 12], [13, -11]].forEach(([sx, sy]) => { x.beginPath();
    for (let k = 0; k < 10; k++) { const an = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 1.6 : 4; x.lineTo(sx + Math.cos(an) * r, sy + Math.sin(an) * r); } x.fill(); });
  // lid shadow
  x.fillStyle = 'rgba(0,0,0,.12)'; x.fillRect(-w / 2, -h / 2 + 9, w, 3);
  x.restore();
  rr(-w / 2, -h / 2, w, h, 4); x.stroke();
  // ribbon cross
  x.fillStyle = rc; x.fillRect(-4, -h / 2, 8, h); x.strokeStyle = 'rgba(42,36,64,.35)'; x.lineWidth = 1; x.strokeRect(-4, -h / 2, 8, h);
  // bow on top
  x.fillStyle = rc; x.strokeStyle = INK; x.lineWidth = 2;
  [-1, 1].forEach(sd => { x.beginPath(); x.ellipse(sd * 9, -h / 2 - 6, 9, 6, sd * .5, 0, 7); x.fill(); x.stroke(); });
  circ(0, -h / 2 - 4, 4, rc, INK, 2);
  // face (on the right half of the front, next to the ribbon)
  const fx = 11, fy = 4, bl = o.sleep || (t + i * .83) % 4.2 > 4.05;
  x.strokeStyle = INK; x.lineWidth = 1.7; x.lineCap = 'round';
  [-4.5, 4.5].forEach(ex => { if (bl) { x.beginPath(); x.moveTo(fx + ex - 2.4, fy - 2); x.lineTo(fx + ex + 2.4, fy - 2); x.stroke(); } else circ(fx + ex, fy - 2, 2, INK); });
  x.beginPath(); x.arc(fx, fy + 2, 3.6, .3, Math.PI - .3); x.stroke();
  x.fillStyle = 'rgba(255,110,140,.5)'; [-8, 8].forEach(ex => { x.beginPath(); x.arc(fx + ex, fy + 3, 2, 0, 7); x.fill(); });
  x.restore();
}
function pile(n, t, cur = -1, glow = 0) {
  for (let i = 0; i < n; i++) { const [sx, sy] = SLOTS[i]; present(sx, sy, i, t, { glow: i === cur ? glow : 0 }); }
}

// ---------- Santa on his sleigh with one reindeer (our own design) ----------
function santa(t, o = {}) {
  const talk = o.talk || 0, wave = o.wave || 0, toss = o.toss || 0;
  // sack behind him
  x.fillStyle = '#b5835a'; x.strokeStyle = INK; x.lineWidth = 2.5;
  x.beginPath(); x.moveTo(-58, -12); x.quadraticCurveTo(-70, -46, -46, -58); x.quadraticCurveTo(-30, -62, -24, -46); x.quadraticCurveTo(-18, -24, -26, -12); x.closePath(); x.fill(); x.stroke();
  x.strokeStyle = '#7a4f2e'; x.lineWidth = 3; x.beginPath(); x.moveTo(-50, -52); x.lineTo(-30, -50); x.stroke();
  // body
  circ(2, -26, 26, '#d62828', INK, 2.6);
  x.fillStyle = '#ffffff'; rr(-4, -50, 12, 36, 6); x.fill();
  // head + beard
  const hx = 4, hy = -60;
  x.fillStyle = '#ffffff'; x.strokeStyle = INK; x.lineWidth = 2.4; x.beginPath();
  [[-12, 6, 11], [0, 12, 13], [12, 6, 11], [-6, 18, 9], [7, 18, 9]].forEach(([a, b, r]) => { x.moveTo(hx + a + r, hy + b); x.arc(hx + a, hy + b, r, 0, 7); });
  x.fill(); x.stroke(); x.beginPath();
  [[-12, 6, 11], [0, 12, 13], [12, 6, 11], [-6, 18, 9], [7, 18, 9]].forEach(([a, b, r]) => { x.moveTo(hx + a + r - 1.5, hy + b); x.arc(hx + a, hy + b, r - 1.5, 0, 7); }); x.fill();
  circ(hx, hy - 4, 15, '#ffd9b8', INK, 2.4);
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(hx + 13, hy + 5); x.ellipse(hx + 6, hy + 5, 7, 4, 0, 0, 7); x.moveTo(hx + 1, hy + 5); x.ellipse(hx - 6, hy + 5, 7, 4, 0, 0, 7); x.fill();
  if (talk > 0) { x.fillStyle = '#8a2b3a'; x.beginPath(); x.ellipse(hx, hy + 11, 4, 1.5 + talk * 3.5, 0, 0, 7); x.fill(); }
  else { x.strokeStyle = INK; x.lineWidth = 1.6; x.beginPath(); x.arc(hx, hy + 8.5, 3.5, .3, Math.PI - .3); x.stroke(); }
  circ(hx, hy + 1, 3.4, '#f29a8a');
  x.fillStyle = 'rgba(255,120,130,.45)'; [-10, 10].forEach(e => { x.beginPath(); x.arc(hx + e, hy + 1, 3.2, 0, 7); x.fill(); });
  const bl = (t + .4) % 3.6 > 3.45;
  x.strokeStyle = INK; x.lineWidth = 1.8;
  [-5.5, 5.5].forEach(e => { if (bl) { x.beginPath(); x.moveTo(hx + e - 2.5, hy - 5); x.lineTo(hx + e + 2.5, hy - 5); x.stroke(); }
    else { circ(hx + e, hy - 5, 2.5, INK); circ(hx + e + .8, hy - 6, .8, '#ffffff'); } });
  // hat bending back with a pompom
  x.fillStyle = '#d62828'; x.strokeStyle = INK; x.lineWidth = 2.4;
  const sw = Math.sin(t * 2.2) * 3;
  x.beginPath(); x.moveTo(hx - 15, hy - 16); x.quadraticCurveTo(hx - 6, hy - 48, hx - 26 + sw, hy - 42); x.quadraticCurveTo(hx + 4, hy - 38, hx + 15, hy - 16); x.closePath(); x.fill(); x.stroke();
  circ(hx - 28 + sw, hy - 42, 6, '#ffffff', INK, 2);
  x.fillStyle = '#ffffff'; rr(hx - 17, hy - 21, 34, 9, 4.5); x.fill(); x.stroke();
  // waving / tossing arm (shoulder at 18, -36)
  const ang = toss > 0 ? lerp(.9, -1.5, Math.sin(toss * Math.PI)) : lerp(.9, -1.05 + Math.sin(t * 8) * .35, wave);
  x.save(); x.translate(20, -38); x.rotate(ang);
  x.strokeStyle = INK; x.lineWidth = 13; x.lineCap = 'round'; x.beginPath(); x.moveTo(0, 0); x.lineTo(22, 0); x.stroke();
  x.strokeStyle = '#d62828'; x.lineWidth = 9; x.beginPath(); x.moveTo(0, 0); x.lineTo(22, 0); x.stroke();
  x.fillStyle = '#ffffff'; x.fillRect(19, -6, 5, 12);
  circ(29, 0, 6.5, '#2d2d3a', INK, 1.6);
  x.restore();
}
function reindeer(t, o = {}) {
  const gal = Math.sin(t * 5);
  x.save(); x.translate(112, -8);
  // legs (tucked, gently 'running' in the air)
  x.strokeStyle = '#7a4a26'; x.lineWidth = 5; x.lineCap = 'round';
  [[-18, 1], [-10, -1], [14, 1], [22, -1]].forEach(([lx, ph]) => { const a = .9 + gal * .35 * ph; x.beginPath(); x.moveTo(lx, 8); x.lineTo(lx + Math.cos(a) * 16 * (lx < 0 ? -1 : 1), 8 + Math.sin(a) * 14); x.stroke(); });
  // body + tail
  x.fillStyle = '#a0693c'; x.strokeStyle = INK; x.lineWidth = 2.4; x.beginPath(); x.ellipse(0, 0, 32, 15, 0, 0, 7); x.fill(); x.stroke();
  x.fillStyle = '#f3e3cc'; x.beginPath(); x.ellipse(-32, -6, 6, 4, -.4, 0, 7); x.fill(); x.stroke();
  x.fillStyle = '#e9cfa8'; x.beginPath(); x.ellipse(4, 5, 18, 7, 0, 0, 7); x.fill();
  // collar with a gold bell
  x.strokeStyle = '#c92a2a'; x.lineWidth = 5; x.beginPath(); x.moveTo(22, -12); x.lineTo(30, 6); x.stroke();
  circ(31, 10, 4.5, '#ffd23f', INK, 1.6);
  // neck + head
  x.fillStyle = '#a0693c'; x.strokeStyle = INK; x.lineWidth = 2.4;
  x.beginPath(); x.moveTo(20, -8); x.quadraticCurveTo(30, -26, 38, -30); x.lineTo(46, -20); x.quadraticCurveTo(36, -10, 30, 4); x.closePath(); x.fill(); x.stroke();
  x.beginPath(); x.ellipse(46, -30, 14, 11, .2, 0, 7); x.fill(); x.stroke();
  x.fillStyle = '#c49066'; x.beginPath(); x.ellipse(57, -26, 7, 6, .2, 0, 7); x.fill(); x.stroke();
  circ(62, -27, 3.2, '#2d2d3a');
  // antlers
  x.strokeStyle = '#6b4423'; x.lineWidth = 3.2;
  [[40, -38, -1], [48, -40, 1]].forEach(([ax, ay, d]) => { x.beginPath(); x.moveTo(ax, ay); x.lineTo(ax - 6 + d * 3, ay - 16);
    x.moveTo(ax - 3 + d * 1.5, ay - 8); x.lineTo(ax - 12 + d * 2, ay - 12); x.moveTo(ax - 5 + d * 2.5, ay - 13); x.lineTo(ax + 2 + d * 4, ay - 20); x.stroke(); });
  // ear + eye
  x.fillStyle = '#a0693c'; x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.ellipse(36, -38, 7, 3.5, -.6, 0, 7); x.fill(); x.stroke();
  const bl = (t + 1.3) % 3.4 > 3.25;
  if (bl) { x.strokeStyle = INK; x.lineWidth = 1.8; x.beginPath(); x.moveTo(45, -33); x.lineTo(51, -33); x.stroke(); }
  else { circ(48, -33, 3, INK); circ(49, -34, 1, '#ffffff'); }
  x.fillStyle = 'rgba(255,120,130,.45)'; x.beginPath(); x.arc(52, -26, 3, 0, 7); x.fill();
  x.restore();
}
function sleigh(cx, cy, t, o = {}) {
  x.save(); x.translate(cx, cy); const s = o.s || 1; x.scale(s, s); x.rotate(o.rot || 0);
  // harness
  x.strokeStyle = '#ffd23f'; x.lineWidth = 2.4; x.beginPath(); x.moveTo(52, -14); x.quadraticCurveTo(80, -2, 112, -10); x.stroke();
  reindeer(t, o);
  santa(t, o);
  // sleigh body
  x.fillStyle = '#c1121f'; x.strokeStyle = INK; x.lineWidth = 2.8; x.lineJoin = 'round';
  x.beginPath(); x.moveTo(-66, -40); x.quadraticCurveTo(-78, -40, -76, -28); x.quadraticCurveTo(-74, 6, -50, 14); x.lineTo(40, 14);
  x.quadraticCurveTo(62, 12, 62, -8); x.quadraticCurveTo(62, -20, 52, -20); x.quadraticCurveTo(46, -10, 34, -10); x.lineTo(-40, -10); x.quadraticCurveTo(-54, -12, -56, -30); x.quadraticCurveTo(-58, -40, -66, -40); x.closePath(); x.fill(); x.stroke();
  x.strokeStyle = '#ffd23f'; x.lineWidth = 3; x.beginPath(); x.moveTo(-64, -2); x.quadraticCurveTo(-8, 8, 50, 0); x.stroke();
  circ(-10, 2, 3, '#ffd23f'); circ(16, 3, 3, '#ffd23f');
  // runners
  x.strokeStyle = '#e0a800'; x.lineWidth = 3.4; x.lineCap = 'round';
  x.beginPath(); x.moveTo(-56, 28); x.lineTo(52, 28); x.quadraticCurveTo(72, 28, 70, 14); x.quadraticCurveTo(68, 6, 60, 10); x.stroke();
  x.lineWidth = 3; x.beginPath(); x.moveTo(-36, 14); x.lineTo(-36, 28); x.moveTo(28, 14); x.lineTo(28, 28); x.stroke();
  x.restore();
  // a few sparkles trailing behind
  if (o.trail) for (let k = 0; k < 6; k++) { const px = cx - 80 * s - k * 16 * s, py = cy + 20 * s + Math.sin(t * 5 + k) * 6;
    circ(px, py, (3 - k * .4) * s, `rgba(255,240,170,${(.8 - k * .12).toFixed(2)})`); }
}
// sleigh hovering (gentle bob)
const hoverY = t => HV[1] + Math.sin(t * 1.4) * 5 + (TB ? 70 : 0);

// ---------- the friends ----------
function sayLevel(c, who) { const v = c.talk(who); return v > 0 ? (who === 'elephant' ? .12 + v * .04 : v * .45) : 0; }
function friends(c, st = {}) {
  ORDER.forEach((k, i) => {
    const [px0, sc, fl] = POS[k], X = st.x || {}, M = st.mv || {}, L = st.lift || {}, A = st.act || {};
    S.actor(ANI[k], X[k] ?? px0, !!M[k], Math.max(A[k] || 0, sayLevel(c, k)), sc, { flip: fl, blinkOff: i * .8, phase: i, lift: L[k] || 0 });
  });
}
function tray(n, glow = 0, t = 0) {
  const w = 640, x0 = W / 2 - w / 2;
  x.save(); x.fillStyle = 'rgba(255,255,255,.92)'; x.strokeStyle = INK; x.lineWidth = 4; rr(x0, 22, w, 64, 30); x.fill(); x.stroke();
  for (let i = 0; i < 10; i++) { const cx = x0 + 44 + i * 61, cy = 58;
    if (i < n) { if (i === n - 1 && glow > 0) circ(cx, cy - 2, 27, `rgba(255,210,63,${(.6 * glow).toFixed(3)})`); present(cx, cy, i, t, { s: .62 }); }
    else { x.setLineDash([5, 5]); circ(cx, cy - 4, 19, null, 'rgba(42,36,64,.35)', 3); x.setLineDash([]); } }
  x.restore();
}
// flying present i at time w inside its segment -> [x, y, rot, alpha, scale]
function flyPos(i, w, t) {
  const p0 = [HV[0] - 40, hoverY(t) - 52], [ex, ey] = SLOTS[i];
  if (w < HOP) { const k = ease(clamp(w / HOP)); return [p0[0], p0[1] - 18 * k, 0, clamp(w / .12), .5 + .5 * k]; }
  const k = ease(clamp((w - HOP) / (LAND - HOP)));
  return [lerp(p0[0], ex, k), lerp(p0[1] - 18, ey, k) - Math.sin(k * Math.PI) * 120, Math.sin(k * Math.PI * 2) * .5 * (1 - k), 1, 1];
}

// ---------- counting timeline ----------
const COUNT_D = 10 * SEG + 1;
const countSfx = [], countSays = [];
for (let i = 0; i < 10; i++) {
  const s = i * SEG, who = SAY[i][0];
  countSfx.push([s + .05, 'sleigh', .16, -.6], [s + HOP, 'whoosh', .16, -.3], [s + LAND, `chime:${NOTES[i]}`, .55, (SLOTS[i][0] - 480) / 600], [s + LAND + .02, 'bump', .12]);
  countSays.push([who, SAY[i][1], s + LAND + .3, s + LAND + 3.2, BUBX[who], BUBY, 26]);
}
countSfx.push([1 * SEG + LAND + .4, 'trumpet', .12], [3 * SEG + LAND + .4, 'bellow', .12], [4 * SEG + LAND + .4, 'roar', .09]);

St.episode({
  title: ['10 Presents from Santa', 62], sub: 'Count with The Big Four', accent: '#c1121f', cardBg: '#fff4f0',
  end: ['Merry Christmas!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'presents', shift: 0 },
  shots: [
    // 1 – dusk on the savanna, the friends walk out; sleigh bells – Santa flies in and hovers
    { d: 14, draw: (u, c) => {
        sky(c.t); land(c.t);
        const X = { elephant: walk(u, 1.5, 5.5, -160, POS.elephant[0]), lion: walk(u, 1.8, 5.6, -120, POS.lion[0]),
                    rhino: walk(u, 1.6, 5.5, W + 140, POS.rhino[0]), buffalo: walk(u, 1.9, 5.8, W + 160, POS.buffalo[0]) };
        const M = { elephant: u > 1.5 && u < 5.5, lion: u > 1.8 && u < 5.6, rhino: u > 1.6 && u < 5.5, buffalo: u > 1.9 && u < 5.8 };
        const look = u > 6 && u < 9 ? .25 : 0;
        friends(c, { x: X, mv: M, act: { lion: look, rhino: look } }); front();
        // sleigh: flies in from the top right in a gentle curve (5.6 – 9.2), then hovers
        const k = ease(clamp((u - 5.6) / 3.6));
        if (u > 5.6) { const sx = lerp(1080, HV[0], k), sy = lerp(70, hoverY(c.t), k) - Math.sin(k * Math.PI) * 40;
          sleigh(sx, sy, c.t, { trail: k < 1, rot: (1 - k) * .1, talk: c.talk('santa'), wave: u > 9 ? 1 : 0 }); }
        if (u > 11.9) tray(0, 0, c.t);
      },
      says: [['lion', 'Listen! Who is that?', 6.4, 9.0, BUBX.lion, BUBY, 28], ['santa', 'Ho, ho, ho! Presents for you!', 9.3, 11.8, BUBX.santa, SANTAY, 28],
             ['elephant', "Let's count them!", 12.0, 13.9, BUBX.elephant, BUBY, 28]],
      sfx: [[5.4, 'sleigh', .35, .6], [6.6, 'sleigh', .3, .2], [7.8, 'sleigh', .28, -.3], [9.2, 'twinkle:F6', .2, -.5], [12.0, 'trumpet', .12]] },

    // 2 – counting: Santa tosses ten presents out of his sack onto the pile
    { d: COUNT_D, draw: (u, c) => {
        const cur = Math.floor(u / SEG), w = u - cur * SEG, i = Math.min(cur, 9);
        const landed = cur > 9 ? 10 : i + (w >= LAND ? 1 : 0);
        const st = { lift: {}, act: {} };
        if (cur <= 9) { const who = SAY[i][0]; if (w >= LAND && w < LAND + .5) st.lift[who] = Math.sin((w - LAND) / .5 * Math.PI) * 9; }
        sky(c.t); land(c.t);
        pile(landed, c.t, cur <= 9 && w >= LAND ? i : -1, cur <= 9 && w >= LAND ? clamp(1 - (w - LAND) / 2) : 0);
        friends(c, st); front();
        sleigh(HV[0], hoverY(c.t), c.t, { toss: cur <= 9 && w < .8 ? w / .8 : 0, talk: c.talk('santa') });
        if (cur <= 9 && w < LAND) { const [px, py, rot, a, s] = flyPos(i, w, c.t); present(px, py, i, c.t, { rot, a, s }); }
        if (cur <= 9 && w >= LAND && w < LAND + .9) { const [a, b] = SLOTS[i]; C.sparkles(a, b, c.t, 8, 36, '#fff6c8'); }
        if (!TB) tray(landed, cur <= 9 && w >= LAND ? clamp(1 - (w - LAND) / 4) : 0, c.t);
        if (cur <= 9) { const kk = win(w, LAND, SEG - .5, .3), ny = 158;
          C.bigText(String(i + 1), W / 2 + 20, ny, kk, 110, NCOL[i]); C.bigText(NUM[i], W / 2 + 20, ny + 72, kk, 44, '#ffffff'); }
      },
      says: TB ? [] : countSays, sfx: countSfx },

    // 3 – TEN presents!
    { d: 9, draw: (u, c) => {
        sky(c.t); land(c.t); pile(10, c.t);
        const happy = u > .4 && u < 3.4, L = {};
        ORDER.forEach((k, j) => { L[k] = happy ? hop(c.t + j * .7, 4, 7) : 0; });
        friends(c, { lift: L }); front();
        sleigh(HV[0], hoverY(c.t), c.t, { talk: c.talk('santa'), wave: 1 });
        C.sparkles(486, 380, c.t, 12, 110, '#fff6c8');
        if (!TB) { tray(10, clamp(1 - u / 3), c.t); C.bigText('10', W / 2 + 20, 162, win(u, .3, 8.4, .3), 110, NCOL[9]); }
      },
      says: TB ? [] : [['buffalo', 'Ten presents! Hooray!', 1.0, 4.4, BUBX.buffalo, BUBY, 28], ['santa', 'Ho, ho, ho! Well counted!', 4.8, 8.4, BUBX.santa, SANTAY, 28]],
      sfx: [[.4, 'tada', .4], [.7, 'cheer', .25], [4.8, 'sleigh', .25, -.5]] },

    // 4 – recap: count 1..10 again
    { d: 17, draw: (u, c) => {
        sky(c.t); land(c.t); pile(10, c.t); friends(c); front();
        x.fillStyle = 'rgba(28,30,82,.9)'; x.fillRect(0, 0, W, H);
        C.bigText("Let's count again!", W / 2, 84, win(u, .4, 16.6, .4), 54, '#ffd23f');
        for (let i = 0; i < 10; i++) { const t0 = 2 + i * 1.25, k = clamp((u - t0) / .35), on = u >= t0 && u < t0 + 1.25;
          const cx = 120 + (i % 5) * 180, cy = 214 + Math.floor(i / 5) * 160;
          if (k <= 0) continue;
          if (on) circ(cx - 14, cy, 50 * ease(k), 'rgba(255,230,140,.3)');
          present(cx - 14, cy, i, c.t, { s: 1.35 * (.5 + .5 * ease(k)) * (on ? 1.08 : 1), a: k, rot: on ? Math.sin(c.t * 3) * .08 : 0 });
          C.bigText(String(i + 1), cx + 54, cy + 6, k, 44, NCOL[i]); }
        C.bigText('Well done!', W / 2, 500, win(u, 14.6, 16.8, .3), 44, '#ffd23f');
      },
      sfx: Array.from({ length: 10 }, (_, i) => [2 + i * 1.25, `chime:${NOTES[i]}`, .5]).concat([[14.6, 'cheer', .3]]) },

    // 5 – "Thank you, Santa!" – "Merry Christmas!" – the sleigh flies off past the moon; the camera tilts up into the starry sky
    { d: 18, draw: (u, c) => {
        const pan = 260 * ease(clamp((u - 9.4) / 2.2));
        sky(c.t, pan);
        x.save(); x.translate(0, pan);
        land(c.t); pile(10, c.t);
        const wave = u > .4 && u < 9.6, A = {};
        if (wave) ORDER.forEach((k, j) => { A[k] = .3 + .3 * Math.sin(c.t * 6 + j); });
        friends(c, { act: A }); front();
        x.restore();
        // sleigh: hovers, then flies off to the right, up past the moon (6.2 – 10.2)
        const k = ease(clamp((u - 6.2) / 4.0));
        if (k < 1) { const sx = lerp(HV[0], 1120, k), sy = lerp(hoverY(c.t), 40, k) - Math.sin(k * Math.PI) * 60 + pan * .35;
          sleigh(sx, sy, c.t, { s: 1 - .35 * k, trail: k > 0, rot: -.12 * Math.sin(k * Math.PI), talk: c.talk('santa'), wave: u > 3.4 ? 1 : 0 }); }
        // a shooting star once the camera looks at the sky
        const ss = clamp((u - 11.2) / 1.2);
        if (ss > 0 && ss < 1) { const sx = lerp(180, 560, ss), sy = lerp(290, 370, ss);
          x.strokeStyle = `rgba(255,248,220,${(.8 * Math.sin(ss * Math.PI)).toFixed(3)})`; x.lineWidth = 3; x.lineCap = 'round';
          x.beginPath(); x.moveTo(sx - 70, sy - 20); x.lineTo(sx, sy); x.stroke(); circ(sx, sy, 3.5, '#fffbe6'); }
      },
      says: [['elephant', 'Thank you, Santa!', .6, 3.4, BUBX.elephant, BUBY, 28], ['santa', 'Merry Christmas!', 3.6, 6.2, BUBX.santa, SANTAY, 28],
             ['lion', 'Bye-bye, Santa!', 6.8, 9.3, BUBX.lion, BUBY, 28]],
      sfx: [[.6, 'trumpet', .12], [6.2, 'sleigh', .35, -.3], [7.6, 'sleigh', .28, .3], [9.0, 'sleigh', .18, .7], [11.2, 'twinkle:C7', .25, -.3]] },
  ],
});
