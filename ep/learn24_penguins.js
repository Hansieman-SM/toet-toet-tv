// Learning series #24 (THEMES #22) – Counting: 10 Little Penguins with Little Truck Toet (December, snowy hill by the road).
// A crisp, sunny winter day. Little Truck Toet (electric) parks by a big snowy hill with a shiny ice slide that ends on a little
// frozen pond. One by one ten little penguins (each with its own coloured scarf, some with a bobble hat or earmuffs) pop up on top of
// the hill, flop onto their tummies and slide down – wheee! – across the ice to their place in the line, then hop up and flap.
// A tray of 10 at the top fills up; every penguin gets a big numeral + number word and a rising chime. Then: TEN!, recap 1–10,
// the sun turns pink, all ten penguins do a little waddle dance and wave bye-bye while Toet quietly rolls away.
// New music: penguins_long (bouncy 'waddle' march in C – bassoon lead (new), toy-piano answers (new), pizzicato bass, woodblock steps).
const C = require('../lib/common'), T = require('../lib/toet');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, rr, circ, hash, mix, INK } = C;

const TB = !!process.env.THUMBBG;
const NUM = ['ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE', 'TEN'];
const NOTES = ['C5', 'D5', 'E5', 'F5', 'G5', 'A5', 'B5', 'C6', 'D6', 'E6'];   // C major, matches the music
const BX = 98;
const PEAK = [872, 262];                         // top of the hill where a penguin pops up
const RINK = [500, 416, 178, 28];                // frozen pond: centre x, y, rx, ry
// slots on the pond: back row first (left to right), then the front row
const SLOTS = [[388, 404], [446, 404], [504, 404], [562, 404], [620, 404], [359, 434], [417, 434], [475, 434], [533, 434], [591, 434]];
const SCARF = ['#e63946', '#ff8c1a', '#ffd23f', '#40c057', '#22b8cf', '#3a86ff', '#9b5de5', '#ff6fae', '#e63946', '#2f9e44'];
const HAT = ['bobble', null, 'muffs', null, 'bobble', null, null, 'muffs', 'bobble', null];
const HATC = ['#3a86ff', null, '#ff6fae', null, '#ffd23f', null, null, '#40c057', '#ff8c1a', null];
const NCOL = ['#e63946', '#f08c00', '#e0a800', '#2f9e44', '#1098ad', '#3a86ff', '#9b5de5', '#e64980', '#e63946', '#2f9e44'];
const SEG = 7, POP = .7, LAND = 2.9;
const PS = 1.3;                                   // penguin scale on the pond

// ---------- a little penguin (origin = feet, faces right; o.lie: 0 upright .. 1 on its tummy) ----------
function penguin(px, py, i, t, o = {}) {
  const s = (o.s ?? PS), a = o.alpha ?? 1;
  if (a <= 0) return;
  x.save(); x.globalAlpha *= a; x.translate(px, py); x.scale(s * (o.flip ? -1 : 1), s);
  if (o.lie) { x.translate(0, -12 * o.lie); x.rotate(o.lie * Math.PI / 2 * .92 + (o.tilt || 0)); x.translate(0, 12 * o.lie); }
  x.rotate(o.rot || 0);
  const flap = o.flap || 0, bob = o.bob || 0;
  x.translate(0, -bob);
  // shadow
  if (!o.lie) { x.fillStyle = 'rgba(40,70,110,.18)'; x.beginPath(); x.ellipse(0, 1, 16, 4, 0, 0, 7); x.fill(); }
  // feet
  x.fillStyle = '#ff9f1c'; x.strokeStyle = INK; x.lineWidth = 1.8;
  [-7, 7].forEach(fx => { x.beginPath(); x.ellipse(fx, -1, 7, 3.4, 0, 0, 7); x.fill(); x.stroke(); });
  // flippers
  [-1, 1].forEach(sd => { x.save(); x.translate(sd * 15, -26); x.rotate(sd * (.25 + flap * .9));
    x.fillStyle = '#26324a'; x.beginPath(); x.ellipse(sd * 3, 9, 5, 13, 0, 0, 7); x.fill(); x.stroke(); x.restore(); });
  // body + belly
  x.fillStyle = '#26324a'; x.beginPath(); x.ellipse(0, -24, 17, 23, 0, 0, 7); x.fill(); x.stroke();
  x.fillStyle = '#fbfdff'; x.beginPath(); x.ellipse(1, -19, 11.5, 16, 0, 0, 7); x.fill();
  // head
  x.fillStyle = '#26324a'; x.beginPath(); x.arc(0, -47, 13, 0, 7); x.fill(); x.stroke();
  x.fillStyle = '#fbfdff'; x.beginPath(); x.ellipse(-4, -46, 5.5, 6.5, 0, 0, 7); x.ellipse(5, -46, 5.5, 6.5, 0, 0, 7); x.fill();
  const bl = o.sleep || (t + i * .83) % 4.0 > 3.86;
  if (bl) { x.strokeStyle = INK; x.lineWidth = 1.6; [-4, 5].forEach(ex => { x.beginPath(); x.arc(ex, -47, 2.4, .2, Math.PI - .2); x.stroke(); }); }
  else [-4, 5].forEach(ex => { circ(ex + 1, -47, 2.4, INK); circ(ex + .2, -48, .8, '#fff'); });
  x.fillStyle = 'rgba(255,120,140,.5)'; [-8, 9].forEach(cx => { x.beginPath(); x.arc(cx, -42, 2.2, 0, 7); x.fill(); });
  // beak (open a little when cheering)
  x.fillStyle = '#ff9f1c'; x.strokeStyle = INK; x.lineWidth = 1.4;
  x.beginPath(); x.moveTo(-1, -43); x.lineTo(9, -41 + (o.beak || 0) * 1.5); x.lineTo(-1, -39); x.closePath(); x.fill(); x.stroke();
  if (o.beak) { x.beginPath(); x.moveTo(-1, -39); x.lineTo(7, -36); x.lineTo(-1, -37.5); x.closePath(); x.fill(); x.stroke(); }
  // scarf
  x.fillStyle = SCARF[i]; x.strokeStyle = INK; x.lineWidth = 1.6;
  rr(-13, -37, 26, 6, 3); x.fill(); x.stroke();
  x.save(); x.translate(-9, -33); x.rotate(.25 + Math.sin(t * 5 + i) * .12); rr(-3, 0, 6, 13, 2); x.fill(); x.stroke(); x.restore();
  // hats
  if (HAT[i] === 'bobble') { x.fillStyle = HATC[i]; x.beginPath(); x.arc(0, -55, 11, Math.PI, 0); x.closePath(); x.fill(); x.stroke();
    x.fillStyle = '#fff'; rr(-12, -57, 24, 5, 2.5); x.fill(); x.stroke(); circ(0, -67, 4.2, '#fff', INK, 1.4); }
  if (HAT[i] === 'muffs') { x.strokeStyle = HATC[i]; x.lineWidth = 2.6; x.beginPath(); x.arc(0, -48, 15, Math.PI * 1.08, Math.PI * 1.92); x.stroke();
    [-13.5, 13.5].forEach(mx => circ(mx, -47, 5, HATC[i], INK, 1.3)); }
  x.restore();
}

// ---------- the snowy hill with an ice slide and the frozen pond (drawn behind the road) ----------
function hill(t) {
  x.save();
  // hill
  x.fillStyle = '#f6f9ff'; x.strokeStyle = '#a9bfd8'; x.lineWidth = 3;
  x.beginPath(); x.moveTo(600, 420); x.bezierCurveTo(690, 380, 760, 268, 870, 258); x.bezierCurveTo(930, 254, 960, 280, 990, 300);
  x.lineTo(990, 420); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = 'rgba(160,190,225,.35)'; x.beginPath(); x.ellipse(900, 360, 70, 40, -.2, 0, 7); x.fill();
  // ice slide lane (light blue, with shine stripes)
  x.strokeStyle = '#9fd3f5'; x.lineWidth = 18; x.lineCap = 'round';
  x.beginPath(); x.moveTo(862, 266); x.bezierCurveTo(770, 276, 700, 360, 640, 406); x.stroke();
  x.strokeStyle = 'rgba(255,255,255,.85)'; x.lineWidth = 3; x.setLineDash([16, 18]);
  x.beginPath(); x.moveTo(856, 264); x.bezierCurveTo(770, 272, 702, 352, 642, 400); x.stroke(); x.setLineDash([]);
  // little flag on top
  x.strokeStyle = INK; x.lineWidth = 2.5; x.beginPath(); x.moveTo(902, 258); x.lineTo(902, 212); x.stroke();
  x.fillStyle = '#e63946'; x.beginPath(); x.moveTo(902, 212); x.quadraticCurveTo(920, 216 + Math.sin(t * 4) * 4, 932, 220); x.lineTo(902, 230); x.closePath(); x.fill(); x.stroke();
  // frozen pond
  const [cx, cy, rx, ry] = RINK;
  x.fillStyle = '#bfe6fb'; x.strokeStyle = '#7cb8de'; x.lineWidth = 3; x.beginPath(); x.ellipse(cx, cy, rx, ry, 0, 0, 7); x.fill(); x.stroke();
  x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 3; x.lineCap = 'round';
  [[-90, -6, 40], [20, 8, 56], [70, -10, 30]].forEach(([dx, dy, l]) => { x.beginPath(); x.moveTo(cx + dx, cy + dy); x.lineTo(cx + dx + l, cy + dy - 4); x.stroke(); });
  x.restore();
}
// gentle falling snow (light)
function snowfall(t, n = 40, a = .85) {
  for (let i = 0; i < n; i++) { const sp = 16 + hash(i + 3) * 20, r = 1.3 + hash(i + 9) * 2;
    const py = ((hash(i + 7) * (H + 30) + t * sp) % (H + 30)) - 15, px = (hash(i + 1) * (W + 40) + Math.sin(t * .8 + i) * 14) % (W + 40) - 20;
    x.fillStyle = `rgba(255,255,255,${a * (.55 + hash(i + 5) * .45)})`; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); }
}
function scene(t, o = {}) {
  const n = T.world({ t, dist: o.dist || 0, skyP: o.skyP ?? .1, near: 'trees', snow: 1, behindRoad: () => hill(t), onRoad: () => {
    x.fillStyle = '#eef3fa'; for (let k = 0; k < 16; k++) { x.beginPath(); x.ellipse(k * 64 + hash(k) * 20, T.ROAD + 2, 30, 6, 0, 0, 7); x.fill(); } } });
  return n;
}
function tray(n, glow = 0, t = 0) {
  const w = 640, x0 = W / 2 - w / 2;
  x.save(); x.fillStyle = 'rgba(255,255,255,.92)'; x.strokeStyle = INK; x.lineWidth = 4; rr(x0, 22, w, 64, 30); x.fill(); x.stroke();
  for (let i = 0; i < 10; i++) { const cx = x0 + 44 + i * 61, cy = 56;
    if (i < n) { if (i === n - 1 && glow > 0) circ(cx, cy, 27, `rgba(255,210,63,${.6 * glow})`); penguin(cx, cy + 25, i, t, { s: .68 }); }
    else { x.setLineDash([5, 5]); circ(cx, cy, 18, null, 'rgba(29,53,87,.35)', 3); x.setLineDash([]); } }
  x.restore();
}
function truck(t, o = {}) { return T.truck(Object.assign({ t, dist: o.dist || 0, moving: false, bx: BX, happy: true }, o)); }

// cubic bezier helper for the slide lane
const bez = (p0, p1, p2, p3, k) => { const m = 1 - k; return m * m * m * p0 + 3 * m * m * k * p1 + 3 * m * k * k * p2 + k * k * k * p3; };
// penguin i at time w inside its segment -> {px, py, lie, alpha, flip, rot, bob}
function slidePos(i, w) {
  const [ex, ey] = SLOTS[i];
  if (w < POP) { const k = ease(clamp(w / POP)); return { px: PEAK[0], py: PEAK[1] + 30 * (1 - k), lie: 0, alpha: clamp(w / .2), flip: true, bob: Math.sin(k * Math.PI) * 8 }; }
  const v = (w - POP) / (LAND - POP);
  if (v < .55) { const k = clamp(v / .55), ke = k * k * (1.6 - .6 * k);            // speeding up down the slide
    return { px: bez(862, 770, 700, 640, ke), py: bez(266, 276, 360, 406, ke) - 4, lie: clamp(k * 4), flip: true, tilt: -.45 * Math.sin(ke * Math.PI * .8) }; }
  const k = ease(clamp((v - .55) / .45));                                             // gliding across the ice, slowing down
  return { px: lerp(640, ex, k), py: lerp(406, ey, k), lie: 1 - clamp((k - .82) / .18), flip: true, bob: k > .82 ? Math.sin((k - .82) / .18 * Math.PI) * 8 : 0 };
}
function onPond(n, t, o = {}) {
  // draw back row first, then front row (slots are already in that order)
  for (let i = 0; i < n; i++) { const [px, py] = SLOTS[i], dance = o.dance || 0;
    const ph = t * 5 + i * .7, bob = dance * Math.abs(Math.sin(ph)) * 5;
    penguin(px + dance * Math.sin(ph) * 4, py, i, t, { flip: i % 2 === 1 && !dance, flap: (i === o.cur ? o.flap || 0 : 0) + dance * (.5 + .5 * Math.sin(ph * 2)) + (o.wave || 0) * (.5 + .5 * Math.sin(t * 9 + i)),
      bob, rot: dance * Math.sin(ph) * .1, beak: i === o.cur && o.flap ? 1 : (o.beak || 0) }); }
}

const COUNT_D = 10 * SEG + 1;
const countSfx = [];
for (let i = 0; i < 10; i++) {
  const s = i * SEG;
  countSfx.push([s + .1, 'peep', .3, .6], [s + POP + .05, 'slide', .3, .4], [s + POP + 1.0, 'swish', .2, 0], [s + LAND, `chime:${NOTES[i]}`, .6, -.1], [s + LAND + .1, 'squeak', .14, -.1]);
}
const NB = [0, 228];   // speech bubble anchor next to Toet
const COUNT_SAYS = [['toet', 'Here comes the first one!', .2, 2.8], ['toet', 'Wheee!', SEG + 1.0, SEG + 2.8],
  ['toet', 'Look! Earmuffs!', 2 * SEG + 3.2, 2 * SEG + 6.0], ['toet', 'So fast!', 4 * SEG + 1.0, 4 * SEG + 2.8],
  ['toet', 'More and more penguins!', 6 * SEG + 3.2, 6 * SEG + 6.2], ['toet', 'The last one!', 9 * SEG + .2, 9 * SEG + 2.6]].map(a => a.concat([292, 228, 26]));

St.episode({
  title: ['10 Little Penguins', 64], sub: 'Count with Little Truck Toet', accent: '#1971c2', cardBg: '#f1f8ff',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'penguins', shift: 0 },
  shots: [
    // 1 – Toet drives up to the snowy hill with the ice slide
    { d: 14, draw: (u, c) => {
        const k = ease(clamp((u - 1.0) / 5)), bx = lerp(-330, BX, k), mv = u > 1.0 && u < 6.0;
        scene(c.t, { dist: k * 560 });
        truck(c.t, { bx, moving: mv, dist: k * 560, mouth: c.talk('toet') });
        snowfall(c.t, 30, .7);
        if (u > 11.0) tray(0, 0, c.t);
      },
      says: [['toet', 'Look! An ice slide!', 6.8, 9.8, 292, 228, 28], ['toet', "Let's count the penguins!", 10.1, 13.6, 292, 228, 28]],
      sfx: [[6.4, 'honk', .4], [11.0, 'peep', .3, .6]] },

    // 2 – counting: penguins pop up on the hill and slide down onto the pond
    { d: COUNT_D, draw: (u, c) => {
        const cur = Math.floor(u / SEG), v = u - cur * SEG, i = Math.min(cur, 9), w = cur > 9 ? SEG : v;
        const landed = cur > 9 ? 10 : i + (w >= LAND ? 1 : 0);
        scene(c.t);
        const fl = cur <= 9 && w >= LAND && w < LAND + 1.4 ? Math.abs(Math.sin((w - LAND) * 7)) : 0;
        onPond(landed, c.t, { cur: cur <= 9 && w >= LAND ? i : -1, flap: fl });
        if (cur <= 9 && w < LAND) { const p = slidePos(i, w); penguin(p.px, p.py, i, c.t, { lie: p.lie, alpha: p.alpha ?? 1, flip: p.flip, tilt: p.tilt, bob: p.bob, flap: p.lie > .5 ? .9 : 0 }); }
        if (cur <= 9 && w >= LAND && w < LAND + .9) { const [a, b] = SLOTS[i]; C.sparkles(a, b - 30, c.t, 8, 34); }
        const wow = w >= LAND && w < LAND + 1.0 ? .5 : 0;
        truck(c.t, { mouth: Math.max(c.talk('toet'), wow) });
        snowfall(c.t, 24, .6);
        if (!TB) tray(landed, cur <= 9 && w >= LAND ? clamp(1 - (w - LAND) / 4) : 0, c.t);
        if (cur <= 9) { const kk = win(w, LAND, SEG - .5, .3), nx = 600, ny = TB ? 220 : 172;
          C.bigText(String(i + 1), nx, ny, kk, 112, NCOL[i]); C.bigText(NUM[i], nx, ny + 76, kk, 42, '#ffffff'); }
      },
      says: TB ? [] : COUNT_SAYS, sfx: countSfx },

    // 3 – TEN little penguins!
    { d: 8, draw: (u, c) => {
        scene(c.t); onPond(10, c.t, { wave: clamp(1 - Math.abs(u - 3) / 3), beak: u < 3 ? 1 : 0 });
        truck(c.t, { mouth: c.talk('toet'), hop: u < 1 ? Math.abs(Math.sin(u * 6)) * 5 : 0 });
        snowfall(c.t, 24, .6);
        tray(10, clamp(1 - u / 3), c.t); C.sparkles(RINK[0], 360, c.t, 12, 130);
      },
      says: [['toet', 'Ten little penguins!', 1.0, 4.6, 292, 228, 28], ['toet', 'Hello, penguins!', 4.9, 7.4, 292, 228, 28]],
      sfx: [[.4, 'tada', .4], [1.0, 'peep', .3, .4], [1.4, 'peep', .25, .1]] },

    // 4 – recap: count 1..10 again
    { d: 17, draw: (u, c) => {
        scene(c.t); onPond(10, c.t); truck(c.t);
        x.fillStyle = 'rgba(241,248,255,.93)'; x.fillRect(0, 0, W, H);
        C.bigText("Let's count again!", W / 2, 84, win(u, .4, 16.6, .4), 54, '#1971c2');
        for (let i = 0; i < 10; i++) { const t0 = 2 + i * 1.25, k = clamp((u - t0) / .35), on = u >= t0 && u < t0 + 1.25;
          const cx = 120 + (i % 5) * 180, cy = 190 + Math.floor(i / 5) * 172;
          if (k <= 0) continue;
          if (on) circ(cx, cy, 52, 'rgba(255,210,63,.45)');
          penguin(cx, cy + 44, i, c.t, { s: 1.5 * (.5 + .5 * ease(k)) * (on ? 1.08 : 1), alpha: k, flap: on ? Math.abs(Math.sin(u * 8)) : 0 });
          C.bigText(String(i + 1), cx, cy + 80, k, 48, NCOL[i]); }
        C.bigText('Well done!', W / 2, 504, win(u, 14.6, 16.8, .3), 40, '#2f9e44');
      },
      sfx: Array.from({ length: 10 }, (_, i) => [2 + i * 1.25, `chime:${NOTES[i]}`, .55]).concat([[14.6, 'cheer', .35]]) },

    // 5 – pink winter sunset: the penguins do a little waddle dance and wave bye-bye, Toet rolls away
    { d: 18, draw: (u, c) => {
        const p = lerp(.1, .42, ease(clamp((u - .3) / 6)));
        const n = scene(c.t, { skyP: p });
        const dance = clamp((u - 1.0) / .6) * clamp((9.6 - u) / .6), wave = clamp((u - 9.6) / .5);
        onPond(10, c.t, { dance, wave });
        if (n > 0) { x.fillStyle = `rgba(40,30,80,${n * .25})`; x.fillRect(0, 0, W, H); }
        const dk = ease(clamp((u - 10.6) / 2.4));   // rolls away before the subscribe pill appears
        truck(c.t, { bx: lerp(BX, -360, 0) + dk * 1100, moving: u > 10.6 && dk < 1, dist: dk * 1100, mouth: c.talk('toet'), night: n });
        snowfall(c.t, 30, .7);
      },
      says: [['toet', 'Penguin dance!', 1.4, 4.2, 292, 228, 28], ['toet', 'Bye-bye, penguins!', 7.2, 10.2, 292, 228, 28]],
      sfx: [[1.0, 'peep', .3, .3], [1.6, 'peep', .25, .5], [7.4, 'squeak', .2], [10.6, 'honk', .25]] },
  ],
});
