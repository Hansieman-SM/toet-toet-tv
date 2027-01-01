// Learning series #54 (THEMES #52) – Counting (January): 10 Little Icicles, with The Big Four.
// A still, sunny January afternoon on the snowy savanna. The friends stand in front of a little log cabin with a thick snowy roof.
// One by one ten little icicles (own original design: a long glassy drop shape in its own soft ice tint, a shiny highlight, two
// little eyes that open when it is finished and blink, a tiny smile) slowly GROW from the edge of the roof with a crystalline
// shimmer – then one drop falls from its tip with a glassy "plink", ten plinks going up the scale. Tray of 10 (icicle faces) at
// the top, big numeral + number word. At TEN the icicles drip a little original tune together, recap 1–10 (icicles under little
// snowy ledges), then the sun turns golden, the icicles close their eyes and the friends say bye-bye and walk off before the pill.
// New music icicles_long (lib/audio_icicles.py, SAMPLED): calm 3/4 in C – hammered dulcimer / pan flute lead, electric piano,
// contrabass, triangle + soft jingle; new sfx iceplink:NOTE, icegrow.
const C = require('../lib/common'), S = require('../lib/safari');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, rr, circ, hash } = C;

const ANI = { lion: S.lion, elephant: S.elephant, rhino: S.rhino, buffalo: S.buffalo };
const INK = '#22264a';
const TB = !!process.env.THUMBBG;
const NUM = ['ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE', 'TEN'];
const NOTES = ['C5', 'D5', 'E5', 'F5', 'G5', 'A5', 'B5', 'C6', 'D6', 'E6'];    // C major, matches the music
const TINT = ['#d0ebff', '#e5dbff', '#c3fae8', '#ffdeeb', '#fff3bf', '#d3f9d8', '#ffe8cc', '#dbe4ff', '#e3fafc', '#f3d9fa'];
const NCOL = ['#1c7ed6', '#7048e8', '#0ca678', '#d6336c', '#f08c00', '#2f9e44', '#e8590c', '#4263eb', '#1098ad', '#ae3ec9'];
const LEN = [72, 62, 80, 66, 78, 60, 76, 64, 84, 70];
const POS = { elephant: [96, .6, true], lion: [266, .62, true], rhino: [710, .58, false], buffalo: [866, .58, false] };
const ORDER = ['elephant', 'lion', 'rhino', 'buffalo'];
const BUBX = { elephant: 190, lion: 310, rhino: 680, buffalo: 790 }, BUBY = 330;
const SEG = 7, G0 = .3, GR = 2.6, DRIP = 2.9;
const EAVE = 214;
const SLOT = i => 100 + i * 84.4;

const walk = (u, a, b, x0, x1) => u < a ? x0 : u > b ? x1 : lerp(x0, x1, ease((u - a) / (b - a)));
const hop = (t, sp = 6, h = 8) => Math.abs(Math.sin(t * sp)) * h;

// ---------- winter sky with a low soft sun, snowy land ----------
function sky(t, gold = 0) {
  const g = x.createLinearGradient(0, 0, 0, 400);
  g.addColorStop(0, C.mix('#8ec5ff', '#f4a98a', gold * .5)); g.addColorStop(.6, C.mix('#cfe6ff', '#ffd6a8', gold)); g.addColorStop(1, C.mix('#f1f6ff', '#ffe9cc', gold));
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  const sx = 86, sy = 128 + 30 * gold;
  circ(sx, sy, 50, `rgba(255,236,170,${(.18 + .1 * gold).toFixed(3)})`); circ(sx, sy, 36, 'rgba(255,236,170,.3)'); circ(sx, sy, 26, C.mix('#fff3bf', '#ffc078', gold), '#f2c94c', 2);
  [[230, 112, 1], [820, 96, .8]].forEach(([cx, cy, s], k) => { const dx = Math.sin(t * .05 + k) * 12; x.fillStyle = 'rgba(255,255,255,.85)';
    [[0, 0, 26], [24, -8, 22], [46, 2, 20], [-22, 4, 18]].forEach(([a, b, r]) => { x.beginPath(); x.arc(cx + dx + a * s, cy + b * s, r * s, 0, 7); x.fill(); }); });
}
function land(t) {
  S.setT(t);
  S.mountain();
  x.fillStyle = '#dbe6f7'; x.beginPath(); x.moveTo(0, 344); for (let i = 0; i <= W; i += 12) x.lineTo(i, 334 + Math.sin(i * .011 + .4) * 9); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  x.fillStyle = '#f3f7fd'; x.beginPath(); x.moveTo(0, 398); for (let i = 0; i <= W; i += 12) x.lineTo(i, 388 + Math.sin(i * .007 + 2) * 8); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  C.ell(W / 2, S.GROUND + 12, 640, 40, '#f8fafe');
}
// the little log cabin: wall with two warm windows, a thick snowy roof whose edge (EAVE) runs right across the picture
function cabin(t, gold = 0) {
  x.save(); x.lineJoin = 'round';
  x.fillStyle = '#c98b5e'; x.fillRect(22, EAVE - 4, W - 44, 372 - EAVE); x.strokeStyle = INK; x.lineWidth = 3; x.strokeRect(22, EAVE - 4, W - 44, 372 - EAVE);
  x.strokeStyle = 'rgba(90,50,25,.35)'; x.lineWidth = 2; for (let y = EAVE + 24; y < 372; y += 22) { x.beginPath(); x.moveTo(24, y); x.lineTo(W - 24, y); x.stroke(); }
  [[392, 270], [568, 270]].forEach(([wx, wy]) => { x.fillStyle = C.mix('#ffe8a3', '#ffc46b', gold); x.strokeStyle = INK; x.lineWidth = 3; rr(wx - 34, wy - 26, 68, 56, 6); x.fill(); x.stroke();
    x.beginPath(); x.moveTo(wx, wy - 26); x.lineTo(wx, wy + 30); x.moveTo(wx - 34, wy + 2); x.lineTo(wx + 34, wy + 2); x.stroke();
    x.fillStyle = '#f8f9fa'; rr(wx - 40, wy + 28, 80, 9, 4); x.fill(); x.lineWidth = 2; x.stroke(); });
  // roof (shingles) + thick snow with soft lumps hanging over the edge
  x.fillStyle = '#b5523f'; x.fillRect(10, EAVE - 26, W - 20, 24); x.strokeStyle = INK; x.lineWidth = 3; x.strokeRect(10, EAVE - 26, W - 20, 24);
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(6, EAVE - 16);
  for (let px = 6; px <= W - 6; px += 10) x.lineTo(px, EAVE - 40 - Math.abs(Math.sin(px * .021)) * 6);
  for (let px = W - 6; px >= 6; px -= 10) x.lineTo(px, EAVE - 4 + Math.max(0, Math.sin(px * .045 + 1)) * 5);
  x.closePath(); x.fill(); x.strokeStyle = 'rgba(34,38,74,.45)'; x.lineWidth = 2; x.stroke();
  // chimney with a little snow hat (no smoke)
  x.fillStyle = '#8f4a3a'; x.strokeStyle = INK; x.lineWidth = 3; rr(736, EAVE - 74, 30, 40, 3); x.fill(); x.stroke();
  x.fillStyle = '#fff'; x.beginPath(); x.ellipse(751, EAVE - 76, 20, 7, 0, 0, 7); x.fill();
  x.restore();
}
function snowfall(t, n = 14, a = .6) {
  for (let i = 0; i < n; i++) { const sp = 8 + hash(i + 3) * 10, r = 1.2 + hash(i + 9) * 1.6;
    const py = ((hash(i + 7) * (H + 30) + t * sp) % (H + 30)) - 15, px = ((hash(i) * W + Math.sin(t * .6 + i * 1.7) * 14) % W + W) % W;
    x.fillStyle = `rgba(255,255,255,${(a * (.6 + hash(i + 1) * .4)).toFixed(3)})`; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); }
}

// ---------- a little icicle hanging from (px, top); k = 0..1 grown, face 0..1, o.sleep, o.twinkle ----------
function icicle(px, top, i, t, k = 1, o = {}) {
  if (k <= 0) return;
  const L = LEN[i] * (o.s ?? 1) * k, w = 17 * (o.s ?? 1) * (.55 + .45 * k);
  x.save(); x.translate(px, top); x.lineJoin = 'round';
  if (o.glow > 0) { x.fillStyle = `rgba(255,236,150,${(.5 * o.glow).toFixed(3)})`; x.beginPath(); x.ellipse(0, L * .45, w + 12, L * .5 + 12, 0, 0, 7); x.fill(); }
  x.fillStyle = TINT[i]; x.strokeStyle = INK; x.lineWidth = 2.4;
  x.beginPath(); x.moveTo(-w, 0); x.quadraticCurveTo(-w, L * .35, -w * .45, L * .7); x.quadraticCurveTo(-w * .12, L * .96, 0, L);
  x.quadraticCurveTo(w * .12, L * .96, w * .45, L * .7); x.quadraticCurveTo(w, L * .35, w, 0); x.closePath(); x.fill(); x.stroke();
  x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 2.6; x.lineCap = 'round'; x.beginPath(); x.moveTo(-w * .5, 4); x.quadraticCurveTo(-w * .55, L * .35, -w * .25, L * .6); x.stroke();
  const f = o.face ?? 1;
  if (f > 0 && L > 24) {
    const ey = Math.min(20, L * .3) * (o.s ?? 1), bl = o.sleep || (t + i * .61) % 4.4 > 4.24;
    x.globalAlpha *= f;
    [-5.8, 5.8].forEach(e => { const ex = e * (o.s ?? 1);
      if (bl) { x.strokeStyle = INK; x.lineWidth = 1.8; x.beginPath(); x.arc(ex, ey, 2.6 * (o.s ?? 1), .2, Math.PI - .2); x.stroke(); }
      else { circ(ex, ey, 3.6 * (o.s ?? 1), INK); circ(ex + 1.1, ey - 1.2, 1.1 * (o.s ?? 1), '#fff'); } });
    x.strokeStyle = INK; x.lineWidth = 1.6; x.beginPath(); x.arc(0, ey + 4 * (o.s ?? 1), 3.2 * (o.s ?? 1), .3, Math.PI - .3); x.stroke();
    x.fillStyle = 'rgba(255,120,140,.45)'; [-8, 8].forEach(e => { x.beginPath(); x.arc(e * (o.s ?? 1), ey + 3 * (o.s ?? 1), 2 * (o.s ?? 1), 0, 7); x.fill(); });
  }
  x.restore();
  if (o.twinkle > 0) C.sparkles(px, top + L * .5, t + i, 4, 22, '#ffffff');
}
// a falling drop (q 0..1) under the tip, with a little ring when it lands in the snow bank of the roof-edge light
function drop(px, tipY, q, i) {
  if (q <= 0 || q >= 1) return;
  const y = tipY + 4 + q * q * 34, a = clamp((1 - q) / .35);
  x.save(); x.globalAlpha = a; x.fillStyle = TINT[i]; x.strokeStyle = INK; x.lineWidth = 1.8;
  x.beginPath(); x.moveTo(px, y - 7); x.quadraticCurveTo(px + 5, y, px, y + 5); x.quadraticCurveTo(px - 5, y, px, y - 7); x.fill(); x.stroke(); x.restore();
}
function row(n, t, f = () => ({})) { for (let i = 0; i < n; i++) icicle(SLOT(i), EAVE + 2, i, t, 1, f(i)); }

// ---------- the friends ----------
const sayLevel = (c, who) => { const v = c.talk(who); return v > 0 ? (who === 'elephant' ? .12 + v * .04 : v * .45) : 0; };
function friends(c, st = {}) {
  ORDER.forEach((k, i) => { const [px0, sc, fl] = POS[k], X = st.x || {}, M = st.mv || {}, L = st.lift || {};
    S.actor(ANI[k], X[k] ?? px0, !!M[k], sayLevel(c, k), sc, { flip: st.flipX ? st.flipX[k] : fl, blinkOff: i * .8, phase: i, lift: L[k] || 0 }); });
}
function tray(n, glow = 0, t = 0) {
  const w = 640, x0 = W / 2 - w / 2;
  x.save(); x.fillStyle = 'rgba(255,255,255,.94)'; x.strokeStyle = INK; x.lineWidth = 4; rr(x0, 18, w, 68, 30); x.fill(); x.stroke();
  for (let i = 0; i < 10; i++) { const cx = x0 + 44 + i * 61, cy = 52;
    if (i < n) { if (i === n - 1 && glow > 0) circ(cx, cy, 27, `rgba(255,210,63,${(.6 * glow).toFixed(3)})`);
      x.strokeStyle = 'rgba(34,38,74,.5)'; x.lineWidth = 2; x.beginPath(); x.moveTo(cx - 16, 30); x.lineTo(cx + 16, 30); x.stroke();
      x.save(); x.translate(cx, 30); icicle(0, 0, i, t, 1, { s: 42 / LEN[i] }); x.restore(); }
    else { x.setLineDash([5, 5]); circ(cx, cy, 18, null, 'rgba(34,38,74,.35)', 3); x.setLineDash([]); } }
  x.restore();
}

// ---------- counting timeline ----------
const COUNT_D = 10 * SEG + 1;
const SAY = { 0: ['lion', 'Look, a little icicle!', DRIP + .6], 1: ['buffalo', 'Plink!', DRIP + .6], 3: ['elephant', 'It is so shiny!', DRIP + .6], 4: ['rhino', 'Here comes one more!', .3],
              6: ['lion', 'So many icicles!', DRIP + .6], 7: ['elephant', 'Who is next?', .3], 9: ['buffalo', 'The last one!', .3] };
const countSfx = [], countSays = [];
for (let i = 0; i < 10; i++) { const s = i * SEG, pan = (SLOT(i) - 480) / 600;
  countSfx.push([s + G0 + .1, 'icegrow:' + (GR - G0 + .1).toFixed(2), .35, pan], [s + DRIP, `iceplink:${NOTES[i]}`, .55, pan]);
  if (SAY[i]) { const [who, txt, a] = SAY[i]; countSays.push([who, txt, s + a, s + a + 2.7, BUBX[who], BUBY, 26]); } }
// the icicles' own little drip tune at TEN (original; icicle number 1..10, beat)
const TUNE = [[1, 0], [3, 1], [5, 2], [8, 3], [6, 5], [5, 6], [3, 7], [4, 9], [6, 10], [5, 11], [3, 12], [2, 13], [1, 15], [5, 16], [8, 17], [10, 18], [9, 19], [8, 20]];
const TB0 = 1.0, TBE = .5;
const tuneAt = u => i => { let r = 0; for (const [n, b] of TUNE) if (n === i + 1) { const d = u - (TB0 + b * TBE); if (d >= 0 && d < .9) r = Math.max(r, 1 - d / .9); } return r; };

St.episode({
  title: ['10 Little Icicles', 70], sub: 'Count with The Big Four', accent: '#1c7ed6', cardBg: '#f1f7ff',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'icicles', shift: 0 },
  shots: [
    // 1 – the friends come to the little snowy cabin
    { d: 14, draw: (u, c) => {
        sky(c.t); land(c.t); cabin(c.t);
        const X = { elephant: walk(u, 1.2, 5.4, -170, POS.elephant[0]), lion: walk(u, 1.6, 5.6, -120, POS.lion[0]), rhino: walk(u, 1.4, 5.4, W + 140, POS.rhino[0]), buffalo: walk(u, 1.7, 5.7, W + 170, POS.buffalo[0]) };
        friends(c, { x: X, mv: { elephant: u > 1.2 && u < 5.4, lion: u > 1.6 && u < 5.6, rhino: u > 1.4 && u < 5.4, buffalo: u > 1.7 && u < 5.7 } });
        snowfall(c.t); if (u > 12.0) tray(0, 0, c.t);
      },
      says: [['elephant', 'What a snowy roof!', 6.0, 8.8, BUBX.elephant + 30, BUBY, 28], ['buffalo', 'The sun is warm today.', 9.0, 11.4, BUBX.buffalo - 20, BUBY, 28], ['lion', "Let's count icicles!", 11.6, 13.9, BUBX.lion, BUBY, 28]],
      sfx: [[6.1, 'trumpet', .1], [9.1, 'bellow', .08], [11.6, 'roar', .06]] },

    // 2 – counting: an icicle grows from the roof edge, opens its eyes, and a drop falls – plink!
    { d: COUNT_D, draw: (u, c) => {
        const cur = Math.floor(u / SEG), w = u - cur * SEG, i = Math.min(cur, 9), on = cur <= 9;
        const L = {}; if (on && w >= DRIP && w < DRIP + .5) ORDER.forEach((k, j) => { if (j === i % 4) L[k] = Math.sin((w - DRIP) / .5 * Math.PI) * 9; });
        sky(c.t); land(c.t); cabin(c.t);
        friends(c, { lift: L });
        row(on ? i : 10, c.t);
        if (on && w > G0) { const k = ease(clamp((w - G0) / (GR - G0))), face = clamp((w - GR) / .3);
          icicle(SLOT(i), EAVE + 2, i, c.t, k, { face, glow: w > DRIP ? clamp(1 - (w - DRIP) / 3) : 0, twinkle: w > G0 && w < GR ? 1 : 0 });
          drop(SLOT(i), EAVE + 2 + LEN[i], (w - DRIP) / .9, i); }
        snowfall(c.t, 12);
        tray(on ? i + (w >= DRIP ? 1 : 0) : 10, on && w >= DRIP ? clamp(1 - (w - DRIP) / 4) : 0, c.t);
        if (on) { const kk = win(w, DRIP, SEG - .5, .3); C.bigText(String(i + 1), 480 - 84, 142, kk, 80, NCOL[i]); C.bigText(NUM[i], 480 + 78, 144, kk, 46, '#ffffff'); }
      },
      says: countSays, sfx: countSfx },

    // 3 – TEN little icicles drip a little tune together
    { d: 14, draw: (u, c) => {
        const r = tuneAt(u), all = u > TB0 + 21 * TBE ? clamp((13.4 - u) / .5) : 0;
        sky(c.t); land(c.t); cabin(c.t);
        const L = {}; ORDER.forEach((k, j) => { L[k] = u > 1 && u < 11.6 ? hop(c.t + j * .7, 3.14, 5) : 0; });
        friends(c, { lift: L });
        row(10, c.t, i => { const q = TB ? (i % 3 === 0 ? .8 : 0) : Math.max(r(i), all); return { glow: q, twinkle: q > .5 ? 1 : 0 }; });
        if (!TB) for (const [n, b] of TUNE) { const q = (u - (TB0 + b * TBE)) / .9; drop(SLOT(n - 1), EAVE + 2 + LEN[n - 1], q, n - 1); }
        snowfall(c.t, 12);
        if (!TB) { tray(10, clamp(1 - u / 3), c.t); C.bigText('10', 480 - 74, 142, win(u, .2, 13.6, .3), 80, NCOL[0]); C.bigText('TEN', 480 + 80, 144, win(u, .2, 13.6, .3), 46, '#ffffff'); }
      },
      says: TB ? [] : [['buffalo', 'Ten little icicles!', .9, 3.9, BUBX.buffalo - 30, BUBY, 28], ['lion', 'Listen! Plink, plink!', 4.6, 7.8, BUBX.lion, BUBY, 28]],
      sfx: TUNE.map(([n, b], k) => [TB0 + b * TBE, `iceplink:${NOTES[n - 1]}:0.7`, .45, (n - 5.5) / 8, k ? 0 : 10]).concat([[11.6, 'iceplink:C5:0.6', .3, -.4], [11.65, 'iceplink:G5:0.6', .28, 0], [11.7, 'iceplink:E6:0.6', .24, .4]]) },

    // 4 – recap: count 1..10 again
    { d: 17, draw: (u, c) => {
        const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f1f7ff'); g.addColorStop(1, '#dde9ff'); x.fillStyle = g; x.fillRect(0, 0, W, H);
        C.bigText("Let's count again!", W / 2, 70, win(u, .4, 16.6, .4), 54, '#1c7ed6');
        for (let i = 0; i < 10; i++) { const t0 = 2 + i * 1.25, k = clamp((u - t0) / .35), on = u >= t0 && u < t0 + 1.25; if (k <= 0) continue;
          const cx = 110 + (i % 5) * 180, cy = 160 + Math.floor(i / 5) * 160;
          if (on) circ(cx, cy + 44, 58 * ease(k), 'rgba(255,215,90,.45)');
          x.save(); x.globalAlpha = k; x.fillStyle = '#ffffff'; x.strokeStyle = 'rgba(34,38,74,.55)'; x.lineWidth = 2; rr(cx - 36, cy - 12, 72, 14, 7); x.fill(); x.stroke(); x.restore();
          x.save(); x.globalAlpha = k; icicle(cx, cy, i, c.t, 1, { s: 1.15 * (.6 + .4 * ease(k)), glow: on ? .8 : 0 }); x.restore();
          C.bigText(String(i + 1), cx + 60, cy + 40, k, 46, NCOL[i]); }
        C.bigText('Well done!', W / 2, 478, win(u, 14.6, 16.8, .3), 48, '#2f9e44');
      },
      sfx: Array.from({ length: 10 }, (_, i) => [2 + i * 1.25, `iceplink:${NOTES[i]}:0.7`, .5]).concat([[14.6, 'cheer', .3]]) },

    // 5 – golden afternoon: the icicles close their eyes, the friends say bye-bye and walk off
    { d: 17, draw: (u, c) => {
        const gold = clamp(u / 9);
        sky(c.t, gold); land(c.t); cabin(c.t, gold);
        const ex = ease(clamp((u - 7.0) / 4.2)), exm = u > 7.0 && ex < 1;
        friends(c, { x: { elephant: lerp(POS.elephant[0], -260, ex), lion: lerp(POS.lion[0], -200, ex), rhino: lerp(POS.rhino[0], 1160, ex), buffalo: lerp(POS.buffalo[0], 1240, ex) },
          mv: { elephant: exm, lion: exm, rhino: exm, buffalo: exm }, flipX: { elephant: false, lion: false, rhino: true, buffalo: true } });
        row(10, c.t, i => ({ sleep: u > 5.2 + i * .15, twinkle: u > 1.2 && u < 4.6 && (i + Math.floor(c.t * 2)) % 3 === 0 ? 1 : 0 }));
        snowfall(c.t, 10, .5);
      },
      says: [['elephant', 'Bye-bye, little icicles!', .8, 3.8, BUBX.elephant + 70, BUBY, 28], ['rhino', 'Plink, plink!', 4.2, 6.6, BUBX.rhino, BUBY, 28]],
      sfx: [[1.0, 'twinkle', .2], [3.4, 'iceplink:G5:0.5', .25, -.3], [3.6, 'iceplink:E5:0.5', .22, .3], [7.2, 'crunch', .22, -.5], [7.8, 'crunch', .22, .5], [8.4, 'crunch', .2, -.5], [9.0, 'crunch', .2, .5], [11.0, 'twinkle:C7', .2, .2]] },
  ],
});
