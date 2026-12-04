// Learning series #27 (THEMES #25) – Counting: 10 Cozy Mittens with The Big Four (December, snowy savanna afternoon).
// After playing in the snow the friends' mittens are all wet. Ella: "Let's hang them up to dry!" A long clothesline hangs between two
// snowy wooden posts; one by one ten mittens (each its own colour + pattern – plain, stripes, dots, hearts, zigzags, a snowflake,
// stars – with a thumb, a woolly cuff and a little smiling face) hop out of a wicker laundry basket in the middle and fly up to their
// own wooden peg on the line. Tray of 10 at the top, big numeral + number word next to each other between the tray and the line,
// a rising chime per mitten. Then TEN!, recap 1–10, the sun comes out and the friends wave bye-bye and walk off before the subscribe
// pill. New music: mittens_long (cosy 3/4 'woolly waltz' in A – ocarina lead, felt piano, soft tuba bass, brushes, sleigh-bell shimmer).
const C = require('../lib/common'), S = require('../lib/safari');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, rr, circ, hash } = C;

const G = S.GROUND, ANI = { lion: S.lion, elephant: S.elephant, rhino: S.rhino, buffalo: S.buffalo };
const INK = '#2a2440';
const TB = !!process.env.THUMBBG;
const NUM = ['ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE', 'TEN'];
const NOTES = ['A5', 'B5', 'C#6', 'D6', 'E6', 'F#6', 'G#6', 'A6', 'B6', 'C#7'];   // A major, matches the music
const MC = ['#e63946', '#3a86ff', '#ffc61a', '#2fb35a', '#9b5de5', '#ff8c1a', '#ff6fae', '#14b8a6', '#f8f9fa', '#c92a2a'];
const PAT = ['none', 'stripes', 'dots', 'none', 'hearts', 'zigzag', 'flake', 'stars', 'stripesR', 'dots'];
const NCOL = ['#e63946', '#2f7de1', '#e8a400', '#2f9e44', '#9b5de5', '#ff8c1a', '#ff5fa2', '#0ca59a', '#7c8a99', '#c92a2a'];
const POS = { elephant: [112, .66, true], lion: [272, .7, true], rhino: [700, .64, false], buffalo: [862, .64, false] };
const ORDER = ['elephant', 'lion', 'rhino', 'buffalo'];
const BUBX = { elephant: 190, lion: 290, rhino: 690, buffalo: 800 }, BUBY = 304;
const SAY = [['lion', 'A red mitten!'], ['elephant', 'Blue with stripes!'], ['rhino', 'Yellow with dots!'], ['buffalo', 'A green one!'],
             ['lion', 'Purple with hearts!'], ['elephant', 'Orange zigzags!'], ['rhino', 'A snowflake!'], ['buffalo', 'Little stars!'],
             ['lion', 'White and red!'], ['elephant', 'The last one!']];
const SEG = 7, HOP = .5, LAND = 2.2;
const L0 = [150, 196], L1 = [810, 196], LC = [480, 232];                 // the clothesline (quadratic)
const lineY = px => { const k = (px - L0[0]) / (L1[0] - L0[0]); return (1 - k) * (1 - k) * L0[1] + 2 * (1 - k) * k * LC[1] + k * k * L1[1]; };
const PEG = Array.from({ length: 10 }, (_, i) => { const px = 192 + i * 64; return [px, lineY(px)]; });
const BASKET = [480, 432];

const walk = (u, a, b, x0, x1) => u < a ? x0 : u > b ? x1 : lerp(x0, x1, ease((u - a) / (b - a)));
const hop = (t, sp = 6, h = 8) => Math.abs(Math.sin(t * sp)) * h;

// ---------- snowy savanna ----------
function sky(t, sun = 0) {
  const g = x.createLinearGradient(0, 0, 0, 380); g.addColorStop(0, C.mix('#9fc3e6', '#7ec0f2', sun)); g.addColorStop(1, C.mix('#e6eef7', '#dff1ff', sun));
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  if (sun > 0) { const sx = 880, sy = 120; circ(sx, sy, 70, `rgba(255,236,150,${(.25 * sun).toFixed(3)})`); circ(sx, sy, 38, `rgba(255,214,90,${sun.toFixed(3)})`, `rgba(42,36,64,${sun.toFixed(3)})`, 3); }
  [[120, 120, 1], [420, 92, .8], [700, 140, .9]].forEach(([cx, cy, s], i) => { const px = (cx + t * 4 * (i + 1)) % (W + 200) - 100;
    x.fillStyle = `rgba(255,255,255,${(.9 - .4 * sun).toFixed(3)})`; x.beginPath(); x.ellipse(px, cy, 60 * s, 20 * s, 0, 0, 7); x.ellipse(px - 30 * s, cy + 4, 36 * s, 16 * s, 0, 0, 7); x.ellipse(px + 34 * s, cy + 5, 34 * s, 14 * s, 0, 0, 7); x.fill(); });
}
function acaciaSnow(px, py, s) {
  x.save(); x.translate(px, py); x.scale(s, s); x.strokeStyle = '#7a5a43'; x.lineCap = 'round';
  x.lineWidth = 9; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(-4, -40, 4, -70); x.stroke();
  x.lineWidth = 5; x.beginPath(); x.moveTo(2, -55); x.quadraticCurveTo(-20, -70, -40, -82); x.moveTo(3, -62); x.quadraticCurveTo(25, -72, 42, -84); x.stroke();
  x.fillStyle = '#5f8f5a'; x.beginPath(); x.ellipse(0, -92, 78, 15, 0, 0, 7); x.ellipse(-14, -100, 56, 11, 0, 0, 7); x.fill();
  x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(-6, -104, 60, 7, 0, 0, 7); x.ellipse(20, -100, 40, 6, 0, 0, 7); x.fill();
  x.restore();
}
function land(t) {
  S.setT(t);
  x.fillStyle = '#e9f1f8'; x.beginPath(); x.moveTo(0, 340);
  for (let i = 0; i <= W; i += 10) x.lineTo(i, 330 + Math.sin(i * .008 + 1) * 10 + Math.sin(i * .02) * 4); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  acaciaSnow(60, 350, .55); acaciaSnow(905, 352, .5);
  x.fillStyle = '#f7fbff'; x.beginPath(); x.moveTo(0, 382);
  for (let i = 0; i <= W; i += 10) x.lineTo(i, 374 + Math.sin(i * .007 + 2) * 8); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  x.fillStyle = 'rgba(160,190,220,.35)'; x.beginPath(); x.ellipse(W / 2, G + 10, 620, 38, 0, 0, 7); x.fill();
  // a few dry grass tips poking out of the snow
  x.strokeStyle = '#c9a66b'; x.lineWidth = 2; x.lineCap = 'round';
  for (let i = 0; i < 40; i++) { const gx = hash(i + 5) * W, gy = 384 + hash(i + 9) * 50; x.beginPath(); x.moveTo(gx, gy); x.lineTo(gx - 3 + hash(i) * 6, gy - 8 - hash(i + 2) * 8); x.stroke(); }
}
function front() {
  x.fillStyle = '#ffffff'; x.fillRect(0, 500, W, 40);
  x.fillStyle = 'rgba(160,190,220,.3)'; for (let i = 0; i < 8; i++) { x.beginPath(); x.ellipse(60 + i * 125, 506, 50, 6, 0, 0, 7); x.fill(); }
}
function snowfall(t, n = 40, a = .85) {
  for (let i = 0; i < n; i++) {
    const sp = 18 + hash(i + 3) * 22, r = 1.4 + hash(i + 9) * 2.2;
    const py = ((hash(i + 7) * (H + 30) + t * sp) % (H + 30)) - 15;
    const px = ((hash(i) * W + Math.sin(t * .7 + i * 1.7) * 16 - t * 5) % W + W) % W;
    x.fillStyle = `rgba(255,255,255,${(a * (.6 + hash(i + 1) * .4)).toFixed(3)})`; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill();
  }
}
// ---------- posts + line + pegs ----------
function post(px) {
  x.fillStyle = '#9a6b45'; x.strokeStyle = INK; x.lineWidth = 3; rr(px - 7, L0[1] - 14, 14, 420 - L0[1] + 14, 4); x.fill(); x.stroke();
  x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(px, L0[1] - 15, 11, 5, 0, 0, 7); x.fill(); x.lineWidth = 1.5; x.strokeStyle = '#9fb6cf'; x.stroke();
  x.fillStyle = 'rgba(160,190,220,.4)'; x.beginPath(); x.ellipse(px, 420, 22, 5, 0, 0, 7); x.fill();
}
function clothesline() {
  post(L0[0]); post(L1[0]);
  x.strokeStyle = '#f1e3c6'; x.lineWidth = 3.5; x.beginPath(); x.moveTo(L0[0], L0[1]); x.quadraticCurveTo(LC[0], LC[1], L1[0], L1[1]); x.stroke();
  x.strokeStyle = 'rgba(42,36,64,.45)'; x.lineWidth = 1; x.stroke();
}
function peg(px, py) { x.fillStyle = '#d9a86c'; x.strokeStyle = INK; x.lineWidth = 1.8; rr(px - 3.5, py - 9, 7, 20, 2.5); x.fill(); x.stroke(); }

// ---------- a smiling mitten (top-centre of the cuff at (cx, cy)) ----------
function mitten(cx, cy, i, t, o = {}) {
  const a = o.a ?? 1, s = o.s ?? 1; if (a <= 0 || s <= 0) return;
  x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s); x.rotate(o.rot || 0);
  if (o.glow) circ(0, 28, 38, `rgba(255,235,150,${(.55 * o.glow).toFixed(3)})`);
  const col = MC[i], light = col === '#f8f9fa';
  x.lineJoin = 'round'; x.strokeStyle = INK; x.lineWidth = 2.4;
  // hand + thumb (one path)
  const body = () => { x.beginPath(); x.moveTo(-15, 12); x.lineTo(-16, 40); x.quadraticCurveTo(-17, 62, 0, 62); x.quadraticCurveTo(17, 62, 16, 42);
    x.lineTo(16, 34); x.quadraticCurveTo(27, 30, 26, 20); x.quadraticCurveTo(25, 13, 17, 19); x.lineTo(16, 12); x.closePath(); };
  body(); x.fillStyle = col; x.fill();
  x.save(); body(); x.clip();
  const pc = light ? '#e63946' : 'rgba(255,255,255,.6)'; x.fillStyle = pc; x.strokeStyle = pc;
  const p = PAT[i];
  if (p === 'stripes' || p === 'stripesR') for (let k = 0; k < 4; k++) x.fillRect(-20, 20 + k * 11, 50, 4.5);
  if (p === 'dots') for (let k = 0; k < 7; k++) circ(-9 + (k % 3) * 9 + (Math.floor(k / 3) % 2) * 4, 22 + Math.floor(k / 3) * 13, 2.6, pc);
  if (p === 'hearts') [[-7, 28], [7, 44], [-6, 54]].forEach(([hx, hy]) => { x.beginPath(); x.moveTo(hx, hy + 4); x.bezierCurveTo(hx - 6, hy, hx - 4, hy - 5, hx, hy - 2); x.bezierCurveTo(hx + 4, hy - 5, hx + 6, hy, hx, hy + 4); x.fill(); });
  if (p === 'zigzag') { x.lineWidth = 3.2; [24, 40].forEach(zy => { x.beginPath(); for (let k = 0; k <= 8; k++) x.lineTo(-18 + k * 5, zy + (k % 2 ? 4 : -2)); x.stroke(); }); }
  if (p === 'flake') { x.lineWidth = 2.2; x.lineCap = 'round'; for (let k = 0; k < 3; k++) { const an = k * Math.PI / 3; x.beginPath(); x.moveTo(-Math.cos(an) * 9, 40 - Math.sin(an) * 9); x.lineTo(Math.cos(an) * 9, 40 + Math.sin(an) * 9); x.stroke(); } }
  if (p === 'stars') [[-8, 26], [8, 36], [-5, 52]].forEach(([sx, sy]) => { x.beginPath(); for (let k = 0; k < 10; k++) { const an = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 1.7 : 4.2; x.lineTo(sx + Math.cos(an) * r, sy + Math.sin(an) * r); } x.fill(); });
  x.restore();
  x.strokeStyle = INK; x.lineWidth = 2.4; body(); x.stroke();
  // woolly cuff
  x.fillStyle = light ? '#e63946' : '#ffffff'; rr(-18, 0, 36, 14, 5); x.fill(); x.stroke();
  x.strokeStyle = light ? 'rgba(255,255,255,.7)' : 'rgba(42,36,64,.25)'; x.lineWidth = 1.4;
  for (let k = -12; k <= 12; k += 6) { x.beginPath(); x.moveTo(k, 2); x.lineTo(k, 12); x.stroke(); }
  // face
  const fy = 36, bl = o.sleep || (t + i * .83) % 4.2 > 4.05;
  x.strokeStyle = INK; x.lineWidth = 1.8; x.lineCap = 'round';
  const fx = p === 'flake' ? 0 : 0, fyy = p === 'flake' ? 54 : fy;
  [-5, 5].forEach(ex => { if (bl) { x.beginPath(); x.moveTo(fx + ex - 2.4, fyy - 2); x.lineTo(fx + ex + 2.4, fyy - 2); x.stroke(); } else { circ(fx + ex, fyy - 2, 2.2, INK); circ(fx + ex + .7, fyy - 2.8, .7, '#fff'); } });
  x.beginPath(); x.arc(fx, fyy + 2, 3.6, .3, Math.PI - .3); x.stroke();
  x.fillStyle = 'rgba(255,110,140,.5)'; [-9, 9].forEach(ex => { x.beginPath(); x.arc(fx + ex, fyy + 3, 2, 0, 7); x.fill(); });
  x.restore();
}
// a hung mitten sways gently on its peg
function hung(i, t, glow = 0) { const [px, py] = PEG[i]; mitten(px, py - 4, i, t, { rot: Math.sin(t * 1.3 + i) * .05, glow, s: 1.2 }); peg(px, py); }
function line(n, t, cur = -1, glow = 0) { clothesline(); for (let i = 0; i < n; i++) hung(i, t, i === cur ? glow : 0); }
function basket(t, full = 1) {
  const [bx, by] = BASKET;
  x.fillStyle = 'rgba(160,190,220,.4)'; x.beginPath(); x.ellipse(bx, by + 4, 62, 8, 0, 0, 7); x.fill();
  // a few woolly tops peeking out
  if (full > 0) [['#9b5de5', -24], ['#14b8a6', 0], ['#ff8c1a', 22]].forEach(([c, dx], k) => { if (k < Math.ceil(full * 3)) { x.fillStyle = c; x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.ellipse(bx + dx, by - 40, 14, 9, 0, 0, 7); x.fill(); x.stroke(); } });
  x.fillStyle = '#d4a15e'; x.strokeStyle = INK; x.lineWidth = 3; x.beginPath(); x.moveTo(bx - 56, by - 38); x.lineTo(bx + 56, by - 38); x.lineTo(bx + 46, by); x.lineTo(bx - 46, by); x.closePath(); x.fill(); x.stroke();
  x.strokeStyle = 'rgba(122,79,46,.6)'; x.lineWidth = 2;
  for (let k = 0; k < 3; k++) { x.beginPath(); x.moveTo(bx - 53 + k * 2, by - 28 + k * 10); x.lineTo(bx + 53 - k * 2, by - 28 + k * 10); x.stroke(); }
  for (let k = -4; k <= 4; k++) { x.beginPath(); x.moveTo(bx + k * 12, by - 38); x.lineTo(bx + k * 10, by); x.stroke(); }
  x.fillStyle = '#c48a4a'; x.strokeStyle = INK; x.lineWidth = 3; rr(bx - 60, by - 44, 120, 10, 5); x.fill(); x.stroke();
}

// ---------- the friends ----------
function sayLevel(c, who) { const v = c.talk(who); return v > 0 ? (who === 'elephant' ? .12 + v * .04 : v * .45) : 0; }
function friends(c, st = {}) {
  ORDER.forEach((k, i) => {
    const [px0, sc, fl] = POS[k], X = st.x || {}, M = st.mv || {}, L = st.lift || {}, A = st.act || {};
    S.actor(ANI[k], X[k] ?? px0, !!M[k], Math.max(A[k] || 0, sayLevel(c, k)), sc, { flip: X[k] !== undefined && st.flipX && st.flipX[k] !== undefined ? st.flipX[k] : fl, blinkOff: i * .8, phase: i, lift: L[k] || 0 });
  });
}
function tray(n, glow = 0, t = 0) {
  const w = 640, x0 = W / 2 - w / 2;
  x.save(); x.fillStyle = 'rgba(255,255,255,.92)'; x.strokeStyle = INK; x.lineWidth = 4; rr(x0, 18, w, 70, 30); x.fill(); x.stroke();
  for (let i = 0; i < 10; i++) { const cx = x0 + 44 + i * 61, cy = 53;
    if (i < n) { if (i === n - 1 && glow > 0) circ(cx, cy, 27, `rgba(255,210,63,${(.6 * glow).toFixed(3)})`); mitten(cx, cy - 25, i, t, { s: .78 }); }
    else { x.setLineDash([5, 5]); circ(cx, cy, 19, null, 'rgba(42,36,64,.35)', 3); x.setLineDash([]); } }
  x.restore();
}
// flying mitten i at time w inside its segment -> [x, y, rot, alpha, scale]
function flyPos(i, w) {
  const p0 = [BASKET[0], BASKET[1] - 70], [ex, ey] = PEG[i];
  if (w < HOP) { const k = ease(clamp(w / HOP)); return [p0[0], p0[1] + 30 - 40 * k, 0, clamp(w / .15), .5 + .5 * k]; }
  const k = ease(clamp((w - HOP) / (LAND - HOP)));
  return [lerp(p0[0], ex, k), lerp(p0[1] - 10, ey - 4, k) - Math.sin(k * Math.PI) * 26, Math.sin(k * Math.PI * 2) * .4 * (1 - k), 1, lerp(1, 1.2, k)];
}

// ---------- counting timeline ----------
const COUNT_D = 10 * SEG + 1;
const countSfx = [], countSays = [];
for (let i = 0; i < 10; i++) {
  const s = i * SEG, who = SAY[i][0];
  countSfx.push([s + .05, 'boing', .14, 0], [s + HOP, 'whoosh', .14, (PEG[i][0] - 480) / 700], [s + LAND, `chime:${NOTES[i]}`, .55, (PEG[i][0] - 480) / 600], [s + LAND + .02, 'clave', .2, (PEG[i][0] - 480) / 600]);
  countSays.push([who, SAY[i][1], s + LAND + .3, s + LAND + 3.2, BUBX[who], BUBY, 26]);
}
countSfx.push([1 * SEG + LAND + .4, 'trumpet', .12], [3 * SEG + LAND + .4, 'bellow', .12], [4 * SEG + LAND + .4, 'roar', .09]);

St.episode({
  title: ['10 Cozy Mittens', 64], sub: 'Count with The Big Four', accent: '#2f7de1', cardBg: '#f2f8ff',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'mittens', shift: 0 },
  shots: [
    // 1 – snowy afternoon, the friends walk in; the laundry basket full of wet mittens
    { d: 14, draw: (u, c) => {
        sky(c.t); land(c.t); clothesline(); basket(c.t, 1);
        const X = { elephant: walk(u, 1.5, 5.5, -160, POS.elephant[0]), lion: walk(u, 1.8, 5.6, -120, POS.lion[0]),
                    rhino: walk(u, 1.6, 5.5, W + 140, POS.rhino[0]), buffalo: walk(u, 1.9, 5.8, W + 160, POS.buffalo[0]) };
        const M = { elephant: u > 1.5 && u < 5.5, lion: u > 1.8 && u < 5.6, rhino: u > 1.6 && u < 5.5, buffalo: u > 1.9 && u < 5.8 };
        friends(c, { x: X, mv: M }); front(); snowfall(c.t);
        if (u > 11.9 && !TB) tray(0, 0, c.t);
      },
      says: [['rhino', 'Our mittens are all wet!', 6.2, 9.0, BUBX.rhino, BUBY, 28], ['elephant', "Let's hang them up to dry!", 9.3, 11.8, BUBX.elephant + 60, BUBY, 28],
             ['lion', "Let's count them!", 12.0, 13.9, BUBX.lion, BUBY, 28]],
      sfx: [[6.4, 'snort', .12], [9.4, 'trumpet', .12], [12.0, 'roar', .08]] },

    // 2 – counting: ten mittens hop out of the basket onto the line
    { d: COUNT_D, draw: (u, c) => {
        const cur = Math.floor(u / SEG), w = u - cur * SEG, i = Math.min(cur, 9);
        const landed = cur > 9 ? 10 : i + (w >= LAND ? 1 : 0);
        const st = { lift: {}, act: {} };
        if (cur <= 9) { const who = SAY[i][0]; if (w >= LAND && w < LAND + .5) st.lift[who] = Math.sin((w - LAND) / .5 * Math.PI) * 9; }
        sky(c.t); land(c.t);
        line(landed, c.t, cur <= 9 && w >= LAND ? i : -1, cur <= 9 && w >= LAND ? clamp(1 - (w - LAND) / 2) : 0);
        basket(c.t, 1 - landed / 10);
        friends(c, st); front();
        if (cur <= 9 && w < LAND) { const [px, py, rot, a, s] = flyPos(i, w); mitten(px, py, i, c.t, { rot, a, s }); }
        if (cur <= 9 && w >= LAND && w < LAND + .9) { const [a, b] = PEG[i]; C.sparkles(a, b + 30, c.t, 8, 34, '#fff6c8'); }
        snowfall(c.t);
        if (!TB) tray(landed, cur <= 9 && w >= LAND ? clamp(1 - (w - LAND) / 4) : 0, c.t);
        if (cur <= 9 && !TB) { const kk = win(w, LAND, SEG - .5, .3);
          C.bigText(String(i + 1), W / 2 - 70, 140, kk, 84, NCOL[i]); C.bigText(NUM[i], W / 2 + 70, 142, kk, 46, '#1f3b73'); }
      },
      says: TB ? [] : countSays, sfx: countSfx },

    // 3 – TEN mittens!
    { d: 9, draw: (u, c) => {
        sky(c.t); land(c.t); line(10, c.t); basket(c.t, 0);
        const happy = u > .4 && u < 3.4, L = {};
        ORDER.forEach((k, j) => { L[k] = happy ? hop(c.t + j * .7, 4, 7) : 0; });
        friends(c, { lift: L }); front(); snowfall(c.t);
        if (!TB) { tray(10, clamp(1 - u / 3), c.t); C.bigText('10', W / 2 - 70, 140, win(u, .3, 8.4, .3), 84, NCOL[9]); C.bigText('TEN', W / 2 + 70, 142, win(u, .3, 8.4, .3), 46, '#1f3b73'); }
      },
      says: TB ? [] : [['buffalo', 'Ten cozy mittens! Hooray!', 1.0, 4.4, BUBX.buffalo - 40, BUBY, 28], ['lion', 'Well counted!', 4.8, 8.4, BUBX.lion, BUBY, 28]],
      sfx: [[.4, 'tada', .4], [.7, 'cheer', .25]] },

    // 4 – recap: count 1..10 again
    { d: 17, draw: (u, c) => {
        sky(c.t); land(c.t); line(10, c.t); friends(c); front();
        x.fillStyle = 'rgba(30,60,110,.9)'; x.fillRect(0, 0, W, H);
        C.bigText("Let's count again!", W / 2, 84, win(u, .4, 16.6, .4), 54, '#ffd23f');
        for (let i = 0; i < 10; i++) { const t0 = 2 + i * 1.25, k = clamp((u - t0) / .35), on = u >= t0 && u < t0 + 1.25;
          const cx = 120 + (i % 5) * 180, cy = 214 + Math.floor(i / 5) * 160;
          if (k <= 0) continue;
          if (on) circ(cx - 14, cy, 54 * ease(k), 'rgba(255,230,140,.3)');
          mitten(cx - 14, cy - 44, i, c.t, { s: 1.4 * (.5 + .5 * ease(k)) * (on ? 1.08 : 1), a: k, rot: on ? Math.sin(c.t * 3) * .08 : 0 });
          C.bigText(String(i + 1), cx + 54, cy + 6, k, 44, NCOL[i] === '#7c8a99' ? '#dee2e6' : NCOL[i]); }
        C.bigText('Well done!', W / 2, 500, win(u, 14.6, 16.8, .3), 44, '#ffd23f');
      },
      sfx: Array.from({ length: 10 }, (_, i) => [2 + i * 1.25, `chime:${NOTES[i]}`, .5]).concat([[14.6, 'cheer', .3]]) },

    // 5 – the sun comes out, the mittens dry; bye-bye – the friends walk off before the subscribe pill
    { d: 16, draw: (u, c) => {
        const sun = ease(clamp((u - .5) / 3));
        sky(c.t, sun); land(c.t); line(10, c.t); basket(c.t, 0);
        const wave = u > 4 && u < 9, A = {};
        if (wave) ORDER.forEach((k, j) => { A[k] = .3 + .3 * Math.sin(c.t * 6 + j); });
        const X = { elephant: walk(u, 9.4, 13, POS.elephant[0], -200), lion: walk(u, 9.6, 13, POS.lion[0], -180),
                    rhino: walk(u, 9.4, 13, POS.rhino[0], W + 200), buffalo: walk(u, 9.7, 13, POS.buffalo[0], W + 200) };
        const M = { elephant: u > 9.4 && u < 13, lion: u > 9.6 && u < 13, rhino: u > 9.4 && u < 13, buffalo: u > 9.7 && u < 13 };
        friends(c, { act: A, x: X, mv: M, flipX: u > 9.3 ? { elephant: false, lion: false, rhino: true, buffalo: true } : null }); front();
        snowfall(c.t, Math.round(40 * (1 - sun * .7)));
      },
      says: [['elephant', 'Look! The sun!', .8, 3.6, BUBX.elephant + 40, BUBY, 28], ['lion', 'Bye-bye!', 4.4, 6.6, BUBX.lion, BUBY, 28], ['rhino', 'See you soon!', 6.8, 9.2, BUBX.rhino, BUBY, 28]],
      sfx: [[1.0, 'twinkle:E6', .3], [4.6, 'roar', .08], [7.0, 'snort', .1], [9.6, 'trumpet', .1]] },
  ],
});
