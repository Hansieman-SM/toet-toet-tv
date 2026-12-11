// Learning series #33 (THEMES #31) – Counting (December): 10 Little Reindeer with Little Truck Toet (snowy hill at dusk).
// A soft pink-blue winter dusk with a sleepy crescent moon and the first stars. Little Truck Toet (electric) drives up to a snowy hill
// with a little pine wood on top. One by one ten little reindeer (own original design: round brown body, cream belly, small branching
// antlers, blinking eyes, rosy cheeks, each its own coloured scarf with a tiny golden bell) peek out between the pines and trot down
// the hill – clip, clop – to their own place in the line by the road. Tray of 10 at the top, big numeral + number word, rising chime
// per reindeer. At TEN they all nod and their bells jingle softly; recap 1–10, the sky gets a little darker, the reindeer hop and nod
// bye-bye while Toet quietly rolls away before the subscribe pill.
// New music: reindeer_long (gentle trotting 6/8 in G – bowed-psaltery lead (new), coconut-shell hoof clops (new), plucked bass,
// warm pad, a soft high bell shimmer every 4 bars).
const C = require('../lib/common'), T = require('../lib/toet');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, rr, circ, hash, INK } = C;

const TB = !!process.env.THUMBBG;
const NUM = ['ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE', 'TEN'];
const NOTES = ['G5', 'A5', 'B5', 'C6', 'D6', 'E6', 'F#6', 'G6', 'A6', 'B6'];   // G major, matches the music
const BX = 98;
const SKY = .5;
const PEAK = [886, 318];                          // where a reindeer peeks out between the pines
// slots by the road: back row first (left to right), then the front row
const SLOTS = [[384, 402], [468, 402], [552, 402], [636, 402], [720, 402], [426, 434], [510, 434], [594, 434], [678, 434], [762, 434]];
const SCARF = ['#e63946', '#ff8c1a', '#ffd23f', '#40c057', '#22b8cf', '#3a86ff', '#9b5de5', '#ff6fae', '#f8f9fa', '#2f9e44'];
const NCOL = ['#e63946', '#f08c00', '#e0a800', '#2f9e44', '#1098ad', '#3a86ff', '#9b5de5', '#e64980', '#5c7cfa', '#2f9e44'];
const SEG = 7, POP = .8, LAND = 3.0;
const RS = 1.5;                                   // reindeer scale in the line

// ---------- a little reindeer (origin = feet, faces left; o.step = trot phase, o.nod 0..1) ----------
function reindeer(px, py, i, t, o = {}) {
  const s = (o.s ?? RS), a = o.alpha ?? 1;
  if (a <= 0) return;
  x.save(); x.globalAlpha *= a; x.translate(px, py - (o.bob || 0)); x.scale(s * (o.flip ? -1 : 1), s);
  x.lineJoin = 'round'; x.lineCap = 'round';
  const st = o.step || 0, trot = o.trot ? 1 : 0;
  // shadow
  x.fillStyle = 'rgba(40,60,100,.18)'; x.beginPath(); x.ellipse(0, 1 + (o.bob || 0), 22, 4, 0, 0, 7); x.fill();
  // legs (back pair darker), hooves
  x.strokeStyle = INK; x.lineWidth = 1.8;
  [[-12, 0, '#8a5a3c'], [12, Math.PI, '#8a5a3c'], [-7, Math.PI, '#a06a45'], [16, 0, '#a06a45']].forEach(([lx, ph, col], k) => {
    const sw = trot * Math.sin(st + ph) * 5, lift = trot * Math.max(0, Math.sin(st + ph)) * 4;
    x.fillStyle = col; rr(lx - 3 + sw * .5 - (k > 1 ? 0 : 0), -20 - lift, 6, 18, 3); x.fill(); x.stroke();
    x.fillStyle = '#4a3428'; rr(lx - 3.5 + sw * .5, -4 - lift, 7, 4.5, 2); x.fill(); });
  // little tail
  x.fillStyle = '#fff6e8'; x.beginPath(); x.ellipse(21, -31, 5, 4, .4, 0, 7); x.fill(); x.stroke();
  // body + belly
  x.fillStyle = '#a06a45'; x.beginPath(); x.ellipse(2, -28, 22, 14, 0, 0, 7); x.fill(); x.stroke();
  x.fillStyle = '#f3dcc0'; x.beginPath(); x.ellipse(0, -22, 14, 7, 0, 0, 7); x.fill();
  // head on a short neck (nods)
  x.save(); x.translate(-14, -36); x.rotate((o.nod || 0) * .35 + Math.sin(t * 1.3 + i) * .03);
  x.fillStyle = '#a06a45'; x.strokeStyle = INK; x.lineWidth = 1.8;
  rr(-6, -14, 11, 16, 5); x.fill();
  // antlers (small, branching)
  x.strokeStyle = '#7a5230'; x.lineWidth = 2.6;
  [[-9, -1], [3, 1]].forEach(([ax, d]) => { x.beginPath(); x.moveTo(ax, -27); x.lineTo(ax + d * 3 - 1, -40); x.moveTo(ax + d * 1.5 - .5, -33); x.lineTo(ax + d * 7 - 3, -36);
    x.moveTo(ax + d * 2.4 - .8, -37); x.lineTo(ax - d * 3 - 1, -42); x.stroke(); });
  // ears
  x.strokeStyle = INK; x.lineWidth = 1.6; x.fillStyle = '#a06a45';
  [[-15, -.7], [5, .7]].forEach(([ex, r]) => { x.save(); x.translate(ex, -24); x.rotate(r + Math.sin(t * 2 + i + ex) * .08); x.beginPath(); x.ellipse(0, 0, 6, 3, 0, 0, 7); x.fill(); x.stroke(); x.restore(); });
  // head + snout
  x.fillStyle = '#a06a45'; x.beginPath(); x.arc(-5, -20, 10, 0, 7); x.fill(); x.stroke();
  x.fillStyle = '#f3dcc0'; x.beginPath(); x.ellipse(-13, -15, 7, 5.5, 0, 0, 7); x.fill(); x.stroke();
  circ(-17, -16, 2.4, '#4a3428');
  const bl = o.sleep || (t + i * .77) % 4.2 > 4.05;
  if (bl) { x.lineWidth = 1.5; x.beginPath(); x.arc(-6, -22, 2.2, .2, Math.PI - .2); x.stroke(); }
  else { circ(-6, -22, 2.4, INK); circ(-6.7, -23, .8, '#fff'); }
  x.fillStyle = 'rgba(255,120,140,.55)'; x.beginPath(); x.arc(-1, -16, 2.4, 0, 7); x.fill();
  x.lineWidth = 1.4; x.beginPath(); x.arc(-12, -13, 3, .3, Math.PI - .5); x.stroke();
  x.restore();
  // scarf + bell
  x.fillStyle = SCARF[i]; x.strokeStyle = INK; x.lineWidth = 1.6;
  x.save(); x.translate(-14, -32); x.rotate(-.5); rr(-9, -3, 18, 6, 3); x.fill(); x.stroke(); x.restore();
  x.save(); x.translate(-6, -30); x.rotate(.5 + Math.sin(t * 4 + i) * .15 + trot * Math.sin(st) * .2); rr(-2.5, 0, 5, 11, 2); x.fill(); x.stroke(); x.restore();
  const jg = (o.jingle || 0) * Math.sin(t * 22 + i) * .5;
  x.save(); x.translate(-17, -27); x.rotate(jg); circ(0, 3, 3.6, '#ffd23f', INK, 1.3); x.fillStyle = INK; x.fillRect(-.6, 4, 1.2, 2); x.restore();
  x.restore();
}

// ---------- the snowy hill with the little pine wood, dusk sky extras ----------
function pine(px, py, s, t, k) {
  x.save(); x.translate(px, py); x.scale(s, s);
  x.fillStyle = '#6b4a34'; x.fillRect(-4, -12, 8, 12);
  [[0, 34, 26], [-20, 28, 21], [-38, 21, 15]].forEach(([dy, w, h], j) => {
    x.fillStyle = j % 2 ? '#2f7a55' : '#286b4b'; x.beginPath(); x.moveTo(-w, dy - 10); x.lineTo(0, dy - 10 - h * 1.6); x.lineTo(w, dy - 10); x.closePath(); x.fill();
    x.fillStyle = '#f4f8ff'; x.beginPath(); x.moveTo(-w * .55, dy - 10 - h * .7); x.lineTo(0, dy - 10 - h * 1.6); x.lineTo(w * .55, dy - 10 - h * .7);
    x.quadraticCurveTo(0, dy - 10 - h * .95, -w * .55, dy - 10 - h * .7); x.fill(); });
  x.restore();
}
const PINES = [[812, 330, .9], [846, 316, 1.05], [930, 312, 1.1], [968, 328, .95], [878, 300, .8], [912, 296, .75]];
function hill(t) {
  x.save();
  x.fillStyle = '#f6f9ff'; x.strokeStyle = '#a9bfd8'; x.lineWidth = 3;
  x.beginPath(); x.moveTo(600, 414); x.bezierCurveTo(690, 380, 770, 320, 880, 314); x.bezierCurveTo(930, 312, 960, 318, 990, 326);
  x.lineTo(990, 414); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = 'rgba(160,190,225,.32)'; x.beginPath(); x.ellipse(910, 380, 70, 26, -.2, 0, 7); x.fill();
  PINES.filter(p => p[1] < 310).forEach((p, k) => pine(p[0], p[1], p[2], t, k));
  // hoofprints down the hill
  x.fillStyle = 'rgba(120,140,175,.35)';
  for (let k = 0; k < 9; k++) { const q = k / 8, px = lerp(860, 700, q), py = lerp(330, 404, q * q * .3 + q * .7);
    x.beginPath(); x.ellipse(px + (k % 2) * 6, py + (k % 2) * 3, 3, 1.8, 0, 0, 7); x.fill(); }
  x.restore();
}
function frontPines(t) { PINES.filter(p => p[1] >= 310).forEach((p, k) => pine(p[0], p[1], p[2], t, k)); }
function duskSky(t) {
  // soft pink glow low in the sky, a sleepy crescent moon and a few twinkling stars
  const g = x.createLinearGradient(0, 200, 0, 412); g.addColorStop(0, 'rgba(255,170,200,0)'); g.addColorStop(1, 'rgba(255,170,200,.35)');
  x.fillStyle = g; x.fillRect(0, 200, W, 212);
  for (let i = 0; i < 22; i++) { const tw = .45 + .55 * Math.abs(Math.sin(t * 1.4 + i * 1.7)), sx = 40 + hash(i + 40) * 880, sy = 100 + hash(i + 70) * 150;
    x.fillStyle = `rgba(255,255,235,${(.8 * tw).toFixed(3)})`; x.beginPath(); x.arc(sx, sy, 1.4 + hash(i + 3) * 1.2, 0, 7); x.fill(); }
  const mx = 770, my = 150;
  circ(mx, my, 34, 'rgba(255,246,214,.25)'); circ(mx, my, 24, '#fff4c9');
  x.fillStyle = '#c7b9d6'; x.beginPath(); x.arc(mx + 11, my - 6, 21, 0, 7); x.fill();
  x.strokeStyle = INK; x.lineWidth = 1.6; x.beginPath(); x.arc(mx - 13, my + 1, 2.4, .2, Math.PI - .2); x.stroke();
}
function snowfall(t, n = 30, a = .7) {
  for (let i = 0; i < n; i++) { const sp = 14 + hash(i + 3) * 18, r = 1.3 + hash(i + 9) * 2;
    const py = ((hash(i + 7) * (H + 30) + t * sp) % (H + 30)) - 15, px = (hash(i + 1) * (W + 40) + Math.sin(t * .8 + i) * 14) % (W + 40) - 20;
    x.fillStyle = `rgba(255,255,255,${a * (.55 + hash(i + 5) * .45)})`; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); }
}
function scene(t, o = {}) {
  return T.world({ t, dist: o.dist || 0, skyP: o.skyP ?? SKY, near: 'trees', snow: 1, afterSky: () => duskSky(t), behindRoad: () => hill(t), onRoad: () => {
    x.fillStyle = '#eef3fa'; for (let k = 0; k < 16; k++) { x.beginPath(); x.ellipse(k * 64 + hash(k) * 20, T.ROAD + 2, 30, 6, 0, 0, 7); x.fill(); } } });
}
function tray(n, glow = 0, t = 0) {
  const w = 640, x0 = W / 2 - w / 2;
  x.save(); x.fillStyle = 'rgba(255,255,255,.92)'; x.strokeStyle = INK; x.lineWidth = 4; rr(x0, 22, w, 64, 30); x.fill(); x.stroke();
  for (let i = 0; i < 10; i++) { const cx = x0 + 44 + i * 61, cy = 56;
    if (i < n) { if (i === n - 1 && glow > 0) circ(cx, cy, 27, `rgba(255,210,63,${.6 * glow})`); reindeer(cx + 2, cy + 22, i, t, { s: .62 }); }
    else { x.setLineDash([5, 5]); circ(cx, cy, 18, null, 'rgba(29,53,87,.35)', 3); x.setLineDash([]); } }
  x.restore();
}
function truck(t, o = {}) { return T.truck(Object.assign({ t, dist: o.dist || 0, moving: false, bx: BX, happy: true }, o)); }

const bez = (p0, p1, p2, p3, k) => { const m = 1 - k; return m * m * m * p0 + 3 * m * m * k * p1 + 3 * m * k * k * p2 + k * k * k * p3; };
// reindeer i at time w inside its segment -> {px, py, alpha, bob, step, trot}
function trotPos(i, w) {
  const [ex, ey] = SLOTS[i];
  if (w < POP) { const k = ease(clamp(w / POP)); return { px: PEAK[0] + 14 * (1 - k), py: PEAK[1], alpha: clamp(w / .35), bob: 0, step: 0, trot: false, peek: true }; }
  const v = clamp((w - POP) / (LAND - POP)), k = ease(v), step = (w - POP) * 11;
  const bob = v < 1 ? Math.abs(Math.sin(step)) * 3 : 0;
  if (k < .6) { const q = k / .6; return { px: bez(PEAK[0], 820, 740, 700, q), py: bez(PEAK[1], 330, 380, 406, q), bob, step, trot: true }; }
  const q = (k - .6) / .4; return { px: lerp(700, ex, q), py: lerp(406, ey, q), bob, step, trot: v < 1 };
}
function line(n, t, o = {}) {
  for (let i = 0; i < n; i++) { const [px, py] = SLOTS[i], hop = o.hop || 0;
    const ph = t * 4 + i * .8;
    reindeer(px, py, i, t, { bob: (o.cur === i ? o.cheer || 0 : 0) * Math.abs(Math.sin(t * 7)) * 5 + hop * Math.abs(Math.sin(ph)) * 5,
      nod: (o.nod || 0) * (.5 + .5 * Math.sin(t * 5 + i * .5)) + (o.cur === i ? (o.cheer || 0) * .6 : 0), jingle: o.jingle || (o.cur === i ? o.cheer || 0 : 0) }); }
}

const COUNT_D = 10 * SEG + 1;
const countSfx = [];
for (let i = 0; i < 10; i++) {
  const s = i * SEG;
  countSfx.push([s + .2, 'rustle', .25, .6], [s + POP + .1, 'clops', .3, .5], [s + LAND, `chime:${NOTES[i]}`, .6, -.1], [s + LAND + .08, 'sleigh', .18, -.1]);
}
const COUNT_SAYS = [['toet', 'Here comes the first one!', .3, 3.0], ['toet', 'Clip, clop, clip, clop!', SEG + 1.0, SEG + 3.6],
  ['toet', 'A yellow scarf!', 2 * SEG + 3.4, 2 * SEG + 6.0], ['toet', 'Hello, little reindeer!', 4 * SEG + 3.4, 4 * SEG + 6.2],
  ['toet', 'More and more reindeer!', 6 * SEG + 3.4, 6 * SEG + 6.2], ['toet', 'The last one!', 9 * SEG + .3, 9 * SEG + 2.8]].map(a => a.concat([292, 228, 26]));

St.episode({
  title: ['10 Little Reindeer', 64], sub: 'Count with Little Truck Toet', accent: '#c2255c', cardBg: '#fff0f6',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'reindeer', shift: 0 },
  shots: [
    // 1 – Toet drives up to the snowy hill with the little pine wood
    { d: 14, draw: (u, c) => {
        const k = ease(clamp((u - 1.0) / 5)), bx = lerp(-330, BX, k), mv = u > 1.0 && u < 6.0;
        scene(c.t, { dist: k * 560 });
        frontPines(c.t);
        truck(c.t, { bx, moving: mv, dist: k * 560, mouth: c.talk('toet') });
        snowfall(c.t, 26, .65);
        if (u > 11.0) tray(0, 0, c.t);
      },
      says: [['toet', 'Look! A little pine wood!', 6.8, 9.8, 292, 228, 28], ["toet", "Let's count the reindeer!", 10.1, 13.6, 292, 228, 28]],
      sfx: [[6.4, 'honk', .4], [11.2, 'sleigh', .2, .6]] },

    // 2 – counting: reindeer peek out between the pines and trot down to their place by the road
    { d: COUNT_D, draw: (u, c) => {
        const cur = Math.floor(u / SEG), v = u - cur * SEG, i = Math.min(cur, 9), w = cur > 9 ? SEG : v;
        const landed = cur > 9 ? 10 : i + (w >= LAND ? 1 : 0);
        scene(c.t);
        const ch = cur <= 9 && w >= LAND && w < LAND + 1.4 ? 1 : 0;
        if (cur <= 9 && w < LAND) { const p = trotPos(i, w); if (p.peek) reindeer(p.px, p.py, i, c.t, { alpha: p.alpha }); }
        frontPines(c.t);
        line(landed, c.t, { cur: cur <= 9 && w >= LAND ? i : -1, cheer: ch });
        if (cur <= 9 && w < LAND) { const p = trotPos(i, w); if (!p.peek) reindeer(p.px, p.py, i, c.t, { bob: p.bob, step: p.step, trot: p.trot }); }
        if (cur <= 9 && w >= LAND && w < LAND + .9) { const [a, b] = SLOTS[i]; C.sparkles(a, b - 40, c.t, 8, 34); }
        const wow = w >= LAND && w < LAND + 1.0 ? .5 : 0;
        truck(c.t, { mouth: Math.max(c.talk('toet'), wow) });
        snowfall(c.t, 22, .55);
        if (!TB) tray(landed, cur <= 9 && w >= LAND ? clamp(1 - (w - LAND) / 4) : 0, c.t);
        if (cur <= 9) { const kk = win(w, LAND, SEG - .5, .3), nx = 560, ny = TB ? 210 : 158;
          C.bigText(String(i + 1), nx, ny, kk, 112, NCOL[i]); C.bigText(NUM[i], nx, ny + 76, kk, 42, '#ffffff'); }
      },
      says: TB ? [] : COUNT_SAYS, sfx: countSfx },

    // 3 – TEN little reindeer! They all nod and their bells jingle softly
    { d: 8, draw: (u, c) => {
        scene(c.t); frontPines(c.t);
        const nod = clamp(u / .4) * clamp((5.2 - u) / .6);
        line(10, c.t, { nod, jingle: nod });
        truck(c.t, { mouth: c.talk('toet'), hop: u < 1 ? Math.abs(Math.sin(u * 6)) * 5 : 0 });
        snowfall(c.t, 22, .55);
        tray(10, clamp(1 - u / 3), c.t); C.sparkles(530, 360, c.t, 12, 160);
      },
      says: [['toet', 'Ten little reindeer!', 1.0, 4.6, 292, 228, 28], ['toet', 'Jingle, jingle!', 4.9, 7.4, 292, 228, 28]],
      sfx: [[.4, 'tada', .4], [.9, 'sleigh', .3, .3], [1.9, 'sleigh', .25, .5], [2.9, 'sleigh', .25, .2], [3.9, 'sleigh', .2, .4]] },

    // 4 – recap: count 1..10 again
    { d: 17, draw: (u, c) => {
        scene(c.t); frontPines(c.t); line(10, c.t); truck(c.t);
        x.fillStyle = 'rgba(255,240,246,.93)'; x.fillRect(0, 0, W, H);
        C.bigText("Let's count again!", W / 2, 84, win(u, .4, 16.6, .4), 54, '#c2255c');
        for (let i = 0; i < 10; i++) { const t0 = 2 + i * 1.25, k = clamp((u - t0) / .35), on = u >= t0 && u < t0 + 1.25;
          const cx = 120 + (i % 5) * 180, cy = 190 + Math.floor(i / 5) * 180;
          if (k <= 0) continue;
          if (on) circ(cx, cy, 52, 'rgba(255,210,63,.45)');
          reindeer(cx + 6, cy + 56, i, c.t, { s: 1.6 * (.5 + .5 * ease(k)) * (on ? 1.08 : 1), alpha: k, nod: on ? .5 + .5 * Math.sin(u * 8) : 0, jingle: on ? 1 : 0 });
          C.bigText(String(i + 1), cx, cy + 86, k, 48, NCOL[i]); }
        C.bigText('Well done!', W / 2, 504, win(u, 14.6, 16.8, .3), 40, '#2f9e44');
      },
      sfx: Array.from({ length: 10 }, (_, i) => [2 + i * 1.25, `chime:${NOTES[i]}`, .55]).concat([[14.6, 'cheer', .35]]) },

    // 5 – the sky gets darker: the reindeer hop and nod bye-bye, Toet rolls away
    { d: 18, draw: (u, c) => {
        const p = lerp(SKY, .565, ease(clamp((u - .3) / 6)));
        const n = scene(c.t, { skyP: p }); frontPines(c.t);
        const hop = clamp((u - 1.0) / .6) * clamp((7.6 - u) / .6), nod = clamp((u - 7.6) / .5);
        line(10, c.t, { hop, nod, jingle: hop * .6 });
        const dk = ease(clamp((u - 8.8) / 2.4));   // rolls away before the subscribe pill appears
        truck(c.t, { bx: BX + dk * 1100, moving: u > 8.8 && dk < 1, dist: dk * 1100, mouth: c.talk('toet'), night: n });
        snowfall(c.t, 26, .65);
      },
      says: [['toet', 'Reindeer hop!', 1.4, 4.2, 292, 228, 28], ['toet', 'Bye-bye, reindeer!', 5.6, 8.6, 292, 228, 28]],
      sfx: [[1.0, 'clops', .25, .3], [2.2, 'sleigh', .2, .4], [5.8, 'sleigh', .2], [8.8, 'honk', .25]] },
  ],
});
