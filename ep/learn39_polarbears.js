// Learning series #39 (THEMES #37) – Counting (December, winter): 10 Little Polar Bears with Little Truck Toet (icy bay).
// A pale blue winter afternoon by a calm icy bay: little icebergs with snow caps far out, floating ice floes, a snowy shore by the road.
// One by one ten little polar bear cubs (own original design: round cream-white body, small round ears, black button nose, blinking
// eyes, rosy cheeks, each its own coloured knitted headband) swim in from the right – only the head above the water, little paddle
// ripples – climb out onto the shore with a hop and shake the water off (droplets fly) at their own place in the line.
// Tray of 10 at the top, big numeral + number word, rising chime per cub. At TEN they all shake together; recap 1–10; the sky turns
// to a soft evening with gentle northern-light ribbons, the cubs wave bye-bye while Toet quietly rolls away before the subscribe pill.
// New music polarbears_long (lib/audio_polarbears.py): gentle 3/4 'paddle waltz' in A – warm hollow-body jazz-guitar lead (new),
// tuned water-glass chords (new), soft brushed frame-drum pulse (new), pizzicato bass. New sfx: shake (fur shake), paddle (soft splashes).
const C = require('../lib/common'), T = require('../lib/toet');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, rr, circ, hash, INK } = C;

const TB = !!process.env.THUMBBG;
const NUM = ['ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE', 'TEN'];
const NOTES = ['A5', 'B5', 'C#6', 'D6', 'E6', 'F#6', 'G#6', 'A6', 'B6', 'C#7'];   // A major, matches the music
const BX = 98;
const SKY = .5;
const WL = 352;                                   // where the cubs swim (water line for their heads)
const SLOTS = [[384, 404], [468, 404], [552, 404], [636, 404], [720, 404], [426, 434], [510, 434], [594, 434], [678, 434], [762, 434]];
const BAND = ['#e63946', '#ff8c1a', '#ffd23f', '#40c057', '#22b8cf', '#3a86ff', '#9b5de5', '#ff6fae', '#20c997', '#a0522d'];
const NCOL = ['#e63946', '#f08c00', '#e0a800', '#2f9e44', '#1098ad', '#3a86ff', '#9b5de5', '#e64980', '#0ca678', '#a0522d'];
const SEG = 7, SWIM0 = .3, CLIMB = 2.3, LAND = 3.0;
const RS = 1.6;                                  // cub scale in the line

// ---------- a little polar bear cub (origin = feet, sitting, faces left a bit; o.shake 0..1, o.wave 0..1, o.wet) ----------
function cub(px, py, i, t, o = {}) {
  const s = (o.s ?? RS), a = o.alpha ?? 1;
  if (a <= 0) return;
  const sh = (o.shake || 0) * Math.sin(t * 26 + i) * .18;
  x.save(); x.globalAlpha *= a; x.translate(px, py - (o.bob || 0)); x.scale(s, s);
  x.lineJoin = 'round'; x.lineCap = 'round'; x.strokeStyle = INK; x.lineWidth = 1.8;
  if (!o.noShadow) { x.fillStyle = 'rgba(40,70,120,.18)'; x.beginPath(); x.ellipse(0, 1, 20, 4, 0, 0, 7); x.fill(); }
  x.rotate(sh);
  // back feet (soles out)
  [-1, 1].forEach(d => { x.fillStyle = '#fbf8f0'; x.beginPath(); x.ellipse(d * 12, -5, 8, 6, 0, 0, 7); x.fill(); x.stroke();
    x.fillStyle = '#c9b8a8'; x.beginPath(); x.ellipse(d * 13, -5, 4, 3.5, 0, 0, 7); x.fill(); });
  // body
  x.fillStyle = '#fbf8f0'; x.beginPath(); x.ellipse(0, -22, 18, 19, 0, 0, 7); x.fill(); x.stroke();
  x.fillStyle = 'rgba(200,215,235,.5)'; x.beginPath(); x.ellipse(4, -18, 10, 11, 0, 0, 7); x.fill();
  // arms (one waves)
  x.fillStyle = '#fbf8f0';
  x.beginPath(); x.ellipse(-15, -20, 5.5, 10, .3, 0, 7); x.fill(); x.stroke();
  x.save(); x.translate(14, -28); x.rotate(.3 - (o.wave || 0) * (2.2 + .4 * Math.sin(t * 9 + i))); x.beginPath(); x.ellipse(0, 9, 5.5, 10, 0, 0, 7); x.fill(); x.stroke(); x.restore();
  // head
  x.save(); x.translate(-2, -46); x.rotate(Math.sin(t * 1.3 + i) * .04 + sh * .8);
  [-1, 1].forEach(d => { x.fillStyle = '#fbf8f0'; x.beginPath(); x.arc(d * 11, -11, 5.5, 0, 7); x.fill(); x.stroke(); circ(d * 11, -11, 2.6, '#f2c4c4'); });
  x.fillStyle = '#fbf8f0'; x.beginPath(); x.ellipse(0, 0, 15, 13.5, 0, 0, 7); x.fill(); x.stroke();
  // knitted headband in the cub's colour
  x.save(); x.beginPath(); x.ellipse(0, 0, 15, 13.5, 0, 0, 7); x.clip();
  x.fillStyle = BAND[i]; x.fillRect(-16, -11, 32, 5.5);
  x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 1; for (let k = -14; k < 16; k += 4) { x.beginPath(); x.moveTo(k, -11); x.lineTo(k + 2, -5.5); x.stroke(); }
  x.restore();
  x.strokeStyle = INK; x.lineWidth = 1.8;
  // snout
  x.fillStyle = '#fffdf7'; x.beginPath(); x.ellipse(-2, 5, 7, 5, 0, 0, 7); x.fill(); x.stroke();
  circ(-2, 2.6, 2.4, '#2b2b3a');
  x.lineWidth = 1.3; x.beginPath(); x.arc(-2, 5.5, 2.6, .3, Math.PI - .3); x.stroke();
  const bl = o.sleep || (t + i * .77) % 4.4 > 4.25;
  [-7, 4].forEach(ex => { if (bl) { x.lineWidth = 1.4; x.beginPath(); x.arc(ex, -2, 2, .2, Math.PI - .2); x.stroke(); }
    else { circ(ex, -2, 2.2, INK); circ(ex - .6, -2.8, .8, '#fff'); } });
  x.fillStyle = 'rgba(255,120,140,.5)'; [-11, 8].forEach(cx => { x.beginPath(); x.arc(cx, 4, 2.4, 0, 7); x.fill(); });
  x.restore();
  x.restore();
  // drops flying off while shaking / drips when wet
  if (o.shake > 0) for (let k = 0; k < 8; k++) { const ang = k / 8 * Math.PI * 2 + t * 3, rr2 = (22 + ((t * 60 + k * 9) % 18)) * s;
    circ(px + Math.cos(ang) * rr2, py - 30 * s + Math.sin(ang) * rr2 * .8, 2.2, `rgba(120,190,245,${.85 * o.shake})`); }
  if (o.wet > 0) for (let k = 0; k < 3; k++) { const q = ((t * 1.4 + k / 3) % 1); circ(px + (k - 1) * 12 * s, py - 6 * s + q * 8, 1.8, `rgba(120,190,245,${o.wet * (1 - q)})`); }
}
// a swimming cub: only head + ears above the water, paddle ripples behind
function swimmer(px, i, t, a = 1) {
  x.save(); x.beginPath(); x.rect(px - 60, WL - 90, 120, 90 + 3); x.clip();
  cub(px, WL + 42, i, t, { alpha: a, noShadow: true, bob: Math.sin(t * 5) * 1.5 });
  x.restore();
  x.strokeStyle = `rgba(255,255,255,${.75 * a})`; x.lineWidth = 2;
  for (let k = 0; k < 3; k++) { const q = ((t * 1.2 + k / 3) % 1); x.beginPath(); x.ellipse(px + 14 + q * 40, WL + 2, 10 + q * 16, 2 + q * 2.5, 0, 0, 7); x.globalAlpha = 1 - q; x.stroke(); x.globalAlpha = 1; }
}

// ---------- the icy bay ----------
function iceberg(px, py, w, h) {
  x.fillStyle = '#e6f2fb'; x.strokeStyle = '#a9c4de'; x.lineWidth = 2;
  x.beginPath(); x.moveTo(px - w, py); x.lineTo(px - w * .5, py - h * .7); x.lineTo(px - w * .1, py - h); x.lineTo(px + w * .4, py - h * .6); x.lineTo(px + w, py); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = 'rgba(160,195,230,.45)'; x.beginPath(); x.moveTo(px - w * .1, py - h); x.lineTo(px + w * .4, py - h * .6); x.lineTo(px + w, py); x.lineTo(px + w * .1, py); x.closePath(); x.fill();
}
function bay(t) {
  // far snowy glacier hills (cover the land behind the bay)
  x.fillStyle = '#e3ecf8'; x.strokeStyle = '#b7c8e0'; x.lineWidth = 2.5;
  x.beginPath(); x.moveTo(0, 302); x.lineTo(0, 200); x.quadraticCurveTo(110, 196, 230, 232); x.quadraticCurveTo(330, 196, 470, 226); x.quadraticCurveTo(600, 186, 730, 222);
  x.quadraticCurveTo(850, 200, 960, 228); x.lineTo(960, 302); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = 'rgba(183,200,224,.45)'; [[150, 262, 90], [420, 258, 120], [760, 256, 110]].forEach(([a, b, w]) => { x.beginPath(); x.ellipse(a, b, w, 10, 0, 0, 7); x.fill(); });
  // water
  const g = x.createLinearGradient(0, 300, 0, 384); g.addColorStop(0, '#9fc8ea'); g.addColorStop(1, '#6fa7d8');
  x.fillStyle = g; x.fillRect(0, 300, W, 86);
  iceberg(120, 312, 46, 30); iceberg(520, 310, 34, 22); iceberg(800, 314, 56, 36);
  // floating ice floes (gentle bob)
  [[300, 330, 40], [640, 336, 30], [900, 340, 34], [190, 360, 26]].forEach(([fx, fy, w], k) => { const b = Math.sin(t * 1.3 + k) * 1.2;
    x.fillStyle = '#f4f9ff'; x.beginPath(); x.ellipse(fx, fy + b, w, 6, 0, 0, 7); x.fill(); x.strokeStyle = '#a9c4de'; x.lineWidth = 1.5; x.stroke();
    x.fillStyle = 'rgba(160,195,230,.5)'; x.fillRect(fx - w * .8, fy + b + 3, w * 1.6, 3); });
  // ripple lines
  for (let i = 0; i < 14; i++) { const a = (hash(i + 300) * W + t * 8) % W, b = 318 + hash(i + 330) * 60, w = 14 + hash(i + 360) * 20;
    x.strokeStyle = 'rgba(255,255,255,.35)'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(a - w / 2, b); x.lineTo(a + w / 2, b); x.stroke(); }
  // snowy shore up to the road
  x.fillStyle = '#f6f9ff'; x.strokeStyle = '#b7cbe2'; x.lineWidth = 3;
  x.beginPath(); x.moveTo(0, 384); for (let px = 0; px <= W; px += 48) x.quadraticCurveTo(px + 24, 376 + (px / 48 % 2) * 6, px + 48, 384); x.lineTo(W, 442); x.lineTo(0, 442); x.closePath(); x.fill();
  x.beginPath(); x.moveTo(0, 384); for (let px = 0; px <= W; px += 48) x.quadraticCurveTo(px + 24, 376 + (px / 48 % 2) * 6, px + 48, 384); x.stroke();
  x.fillStyle = 'rgba(170,195,225,.3)'; [[300, 420, 80], [640, 414, 110], [880, 424, 70]].forEach(([a, b, w]) => { x.beginPath(); x.ellipse(a, b, w, 7, 0, 0, 7); x.fill(); });
}
function aurora(t, k) {
  if (k <= 0) return;
  for (let b = 0; b < 3; b++) { x.save(); x.globalAlpha = k * (.38 - b * .08);
    const g = x.createLinearGradient(0, 40, 0, 220); g.addColorStop(0, 'rgba(120,255,200,0)'); g.addColorStop(.5, b === 1 ? '#b197fc' : '#8ce99a'); g.addColorStop(1, 'rgba(120,255,200,0)');
    x.fillStyle = g; x.beginPath(); x.moveTo(0, 120 + b * 24);
    for (let px = 0; px <= W; px += 40) x.lineTo(px, 100 + b * 24 + Math.sin(px * .01 + t * .4 + b) * 30);
    for (let px = W; px >= 0; px -= 40) x.lineTo(px, 170 + b * 24 + Math.sin(px * .012 + t * .3 + b * 2) * 24);
    x.closePath(); x.fill(); x.restore(); }
}
function snowfall(t, n = 24, a = .6) {
  for (let i = 0; i < n; i++) { const sp = 12 + hash(i + 3) * 16, r = 1.3 + hash(i + 9) * 2;
    const py = ((hash(i + 7) * (H + 30) + t * sp) % (H + 30)) - 15, px = (hash(i + 1) * (W + 40) + Math.sin(t * .8 + i) * 14) % (W + 40) - 20;
    x.fillStyle = `rgba(255,255,255,${a * (.55 + hash(i + 5) * .45)})`; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); }
}
function scene(t, o = {}) {
  return T.world({ t, dist: o.dist || 0, skyP: o.skyP ?? SKY, near: 'trees', snow: 1, afterSky: () => aurora(t, o.aurora || 0), behindRoad: () => bay(t), onRoad: () => {
    x.fillStyle = '#eef3fa'; for (let k = 0; k < 16; k++) { x.beginPath(); x.ellipse(k * 64 + hash(k) * 20, T.ROAD + 2, 30, 6, 0, 0, 7); x.fill(); } } });
}
function tray(n, glow = 0, t = 0) {
  const w = 640, x0 = W / 2 - w / 2;
  x.save(); x.fillStyle = 'rgba(255,255,255,.92)'; x.strokeStyle = INK; x.lineWidth = 4; rr(x0, 22, w, 64, 30); x.fill(); x.stroke();
  for (let i = 0; i < 10; i++) { const cx = x0 + 44 + i * 61, cy = 56;
    if (i < n) { if (i === n - 1 && glow > 0) circ(cx, cy, 27, `rgba(255,210,63,${.6 * glow})`); cub(cx, cy + 24, i, t, { s: .66, noShadow: true }); }
    else { x.setLineDash([5, 5]); circ(cx, cy, 18, null, 'rgba(29,53,87,.35)', 3); x.setLineDash([]); } }
  x.restore();
}
function truck(t, o = {}) { return T.truck(Object.assign({ t, dist: o.dist || 0, moving: false, bx: BX, happy: true }, o)); }

// cub i at time w inside its segment -> what to draw
function cubState(i, w) {
  const [ex, ey] = SLOTS[i];
  if (w < CLIMB) { const k = ease(clamp((w - SWIM0) / (CLIMB - SWIM0))); return { swim: true, px: lerp(1000, ex, k), alpha: clamp((w - SWIM0) / .3) }; }
  const k = clamp((w - CLIMB) / (LAND - CLIMB));
  return { swim: false, px: ex, py: lerp(WL + 30, ey, ease(k)), bob: Math.sin(k * Math.PI) * 26 };
}
function line(n, t, o = {}) {
  for (let i = 0; i < n; i++) { const [px, py] = SLOTS[i], hop = o.hop || 0;
    const me = o.cur === i;
    cub(px, py, i, t, { bob: hop * Math.abs(Math.sin(t * 4 + i * .8)) * 5, shake: me ? o.shake || 0 : o.allShake || 0, wet: me ? o.wet || 0 : 0, wave: o.wave ? o.wave * (.6 + .4 * Math.sin(t * 2 + i)) : 0 }); }
}

const COUNT_D = 10 * SEG + 1;
const countSfx = [];
for (let i = 0; i < 10; i++) {
  const s = i * SEG;
  countSfx.push([s + SWIM0 + .2, 'paddle', .3, .7], [s + CLIMB + .1, 'splash', .2, .2], [s + LAND, `chime:${NOTES[i]}`, .6, -.1], [s + LAND + .15, 'shake', .3, .1]);
}
const COUNT_SAYS = [['toet', 'Here comes the first one!', .3, 3.0], ['toet', 'Paddle, paddle!', SEG + 1.0, SEG + 3.6],
  ['toet', 'Shake, shake, shake!', 2 * SEG + 3.4, 2 * SEG + 6.0], ['toet', 'Hello, little bear!', 4 * SEG + 3.4, 4 * SEG + 6.2],
  ['toet', 'More and more bears!', 6 * SEG + 3.4, 6 * SEG + 6.2], ['toet', 'The last one!', 9 * SEG + .3, 9 * SEG + 2.8]].map(a => a.concat([292, 228, 26]));

St.episode({
  title: ['10 Little Polar Bears', 60], sub: 'Count with Little Truck Toet', accent: '#1971c2', cardBg: '#e7f5ff',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'polarbears', shift: 0 },
  shots: [
    // 1 – Toet drives up to the icy bay
    { d: 14, draw: (u, c) => {
        const k = ease(clamp((u - 1.0) / 5)), bx = lerp(-330, BX, k), mv = u > 1.0 && u < 6.0;
        scene(c.t, { dist: k * 560 });
        truck(c.t, { bx, moving: mv, dist: k * 560, mouth: c.talk('toet') });
        snowfall(c.t, 22, .55);
        if (u > 11.0) tray(0, 0, c.t);
      },
      says: [['toet', 'Look! The icy sea!', 6.8, 9.8, 292, 228, 28], ["toet", "Let's count the polar bears!", 10.1, 13.6, 292, 228, 26]],
      sfx: [[6.4, 'honk', .4], [11.2, 'paddle', .25, .6]] },

    // 2 – counting: cubs swim in from the right, climb onto the shore and shake off the water
    { d: COUNT_D, draw: (u, c) => {
        const cur = Math.floor(u / SEG), v = u - cur * SEG, i = Math.min(cur, 9), w = cur > 9 ? SEG : v;
        const landed = cur > 9 ? 10 : i + (w >= LAND ? 1 : 0);
        scene(c.t);
        const st = cur <= 9 && w < LAND ? cubState(i, w) : null;
        if (st && st.swim && st.alpha > 0) swimmer(st.px, i, c.t, st.alpha);
        const sh = cur <= 9 && w >= LAND && w < LAND + 1.3 ? Math.sin(Math.PI * clamp((w - LAND) / 1.3)) : 0;
        line(landed, c.t, { cur: cur <= 9 && w >= LAND ? i : -1, shake: sh, wet: cur <= 9 && w >= LAND ? clamp(1 - (w - LAND) / 3) : 0 });
        if (st && !st.swim) cub(st.px, st.py, i, c.t, { bob: st.bob, wet: 1 });
        if (cur <= 9 && w >= LAND && w < LAND + .9) { const [a, b] = SLOTS[i]; C.sparkles(a, b - 40, c.t, 8, 34); }
        const wow = w >= LAND && w < LAND + 1.0 ? .5 : 0;
        truck(c.t, { mouth: Math.max(c.talk('toet'), wow) });
        snowfall(c.t, 18, .5);
        if (!TB) tray(landed, cur <= 9 && w >= LAND ? clamp(1 - (w - LAND) / 4) : 0, c.t);
        if (cur <= 9) { const kk = win(w, LAND, SEG - .5, .3), nx = 560, ny = TB ? 210 : 158;
          C.bigText(String(i + 1), nx, ny, kk, 112, NCOL[i]); C.bigText(NUM[i], nx, ny + 76, kk, 42, '#ffffff'); }
      },
      says: TB ? [] : COUNT_SAYS, sfx: countSfx },

    // 3 – TEN little polar bears! They all shake together
    { d: 8, draw: (u, c) => {
        scene(c.t);
        const sh = clamp(u / .4) * clamp((5.2 - u) / .6) * (.6 + .4 * Math.sin(u * 3));
        line(10, c.t, { allShake: sh });
        truck(c.t, { mouth: c.talk('toet'), hop: u < 1 ? Math.abs(Math.sin(u * 6)) * 5 : 0 });
        snowfall(c.t, 18, .5);
        tray(10, clamp(1 - u / 3), c.t); C.sparkles(560, 360, c.t, 12, 160);
      },
      says: [['toet', 'Ten little polar bears!', 1.0, 4.6, 292, 228, 26], ['toet', 'Shake, shake!', 4.9, 7.4, 292, 228, 28]],
      sfx: [[.4, 'tada', .4], [.9, 'shake', .3, .3], [2.2, 'shake', .25, .5], [3.5, 'shake', .25, .2]] },

    // 4 – recap: count 1..10 again
    { d: 17, draw: (u, c) => {
        scene(c.t); line(10, c.t); truck(c.t);
        x.fillStyle = 'rgba(231,245,255,.94)'; x.fillRect(0, 0, W, H);
        C.bigText("Let's count again!", W / 2, 84, win(u, .4, 16.6, .4), 54, '#1971c2');
        for (let i = 0; i < 10; i++) { const t0 = 2 + i * 1.25, k = clamp((u - t0) / .35), on = u >= t0 && u < t0 + 1.25;
          const cx = 120 + (i % 5) * 180, cy = 190 + Math.floor(i / 5) * 180;
          if (k <= 0) continue;
          if (on) circ(cx, cy, 52, 'rgba(255,210,63,.45)');
          cub(cx, cy + 50, i, c.t, { s: 1.55 * (.5 + .5 * ease(k)) * (on ? 1.08 : 1), alpha: k, wave: on ? 1 : 0, noShadow: true });
          C.bigText(String(i + 1), cx, cy + 86, k, 48, NCOL[i]); }
        C.bigText('Well done!', W / 2, 504, win(u, 14.6, 16.8, .3), 40, '#2f9e44');
      },
      sfx: Array.from({ length: 10 }, (_, i) => [2 + i * 1.25, `chime:${NOTES[i]}`, .55]).concat([[14.6, 'cheer', .35]]) },

    // 5 – evening: soft northern lights, the cubs wave bye-bye, Toet rolls away
    { d: 18, draw: (u, c) => {
        const p = lerp(SKY, .565, ease(clamp((u - .3) / 6)));
        const n = scene(c.t, { skyP: p, aurora: ease(clamp((u - 2) / 5)) });
        const wave = clamp((u - 4.8) / .6) * clamp((9.4 - u) / .6), hop = clamp((u - 1.0) / .6) * clamp((4.6 - u) / .6);
        line(10, c.t, { hop, wave });
        const dk = ease(clamp((u - 8.8) / 2.4));   // rolls away before the subscribe pill appears
        truck(c.t, { bx: BX + dk * 1100, moving: u > 8.8 && dk < 1, dist: dk * 1100, mouth: c.talk('toet'), night: n });
        snowfall(c.t, 20, .55);
      },
      says: [['toet', 'Look! Northern lights!', 1.4, 4.4, 292, 228, 26], ['toet', 'Bye-bye, polar bears!', 5.0, 8.4, 292, 228, 26]],
      sfx: [[2.0, 'paddle', .2, .3], [5.4, 'shake', .15], [8.8, 'honk', .25]] },
  ],
});
