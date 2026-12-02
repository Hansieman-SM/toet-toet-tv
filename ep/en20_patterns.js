// The Big Four – What Comes Next? (English story episode). Early December on the savanna: Ella wants to make the big acacia tree festive
// for a little winter party. Each friend strings a garland with a PATTERN: Leo's red–yellow flag bunting, Nico's blue–green paper chain,
// Boris's star–heart ornaments (he hangs a heart in the wrong place – everybody giggles kindly, "Oops! Let's fix it!") and Ella's round
// paper lanterns red–blue–yellow (an ABC pattern). Every time the big question pops up: "What comes next?" + slow 3-dot pause, then the
// answer flies in. Ella lifts a star to the top of the tree with her trunk; at dusk the garlands glow; recap of the four patterns; bye-bye.
// Learning moments: patterns (AB / ABC), colours, shapes, predicting "what comes next", it's okay to make a mistake – just fix it.
// New music: patterns_long (lilting 6/8 in A – handpan ostinato (new), kora-style harp-lute arpeggios (new), warm clarinet lead, shaker).
const C = require('../lib/common'), S = require('../lib/safari');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, hash, rr } = C;
const ANI = { lion: S.lion, elephant: S.elephant, rhino: S.rhino, buffalo: S.buffalo };
const INK = '#3a2414', G = S.GROUND;
const TB = !!process.env.THUMBBG;
const NOTB = a => TB ? [] : a;

const SC = { elephant: .64, lion: .6, rhino: .6, buffalo: .6 };
const HOFF = { elephant: 82, lion: 58, rhino: 78, buffalo: 74 };          // head offset (animal units) in front of the body
const HEADY = { elephant: 334, lion: 372, rhino: 366, buffalo: 360 };     // head centre (world y) when standing
// close-up positions (Ella + Leo on the left facing right, Nico + Boris on the right facing left)
const CP = { elephant: [150, true], lion: [340, true], rhino: [640, false], buffalo: [820, false] };
// wide shots (whole tree)
const WP = { lion: [120, true], elephant: [280, true], rhino: [650, false], buffalo: [820, false] };
const headX = (who, px, flip) => px + (flip ? 1 : -1) * HOFF[who] * SC[who];
const BY = 300, EBY = 262;                                               // bubble heights (Ella is taller)

// ---------- colours, garlands ----------
const COL = { R: '#e63946', Y: '#ffd23f', B: '#1c7ed6', G: '#40c057', S: '#ffc928', H: '#ff5c8a' };
const WORD = { R: 'red', Y: 'yellow', B: 'blue', G: 'green', S: 'star', H: 'heart' };
const GAR = {
  flags: { kind: 'flag', items: 'RYRYRYRY' },
  chain: { kind: 'ring', items: 'BGBGBGBG' },
  shapes: { kind: 'orn', items: 'SHSHSHSH' },
  lanterns: { kind: 'lan', items: 'RBYRBYRB' },
};
// strings: close-up (one garland at a time) and on the whole tree (tree-local coordinates)
const CL = { x0: 130, x1: 830, y0: TB ? 170 : 118, d: 50 };
const ON_TREE = {
  flags: { x0: 90, x1: 870, y0: 100, d: 44 }, chain: { x0: 170, x1: 790, y0: 104, d: 96 },
  shapes: { x0: 240, x1: 720, y0: 104, d: 140 }, lanterns: { x0: 310, x1: 650, y0: 104, d: 176 },
};
const SLOT = i => (i + .5) / 8;
const pt = (s, k) => [lerp(s.x0, s.x1, k), s.y0 + s.d * 4 * k * (1 - k)];
const slope = (s, k) => Math.atan2(s.d * 4 * (1 - 2 * k), s.x1 - s.x0);

function star5(r1, r2) { x.beginPath(); for (let j = 0; j < 10; j++) { const a = -Math.PI / 2 + j * Math.PI / 5, r = j % 2 ? r2 : r1; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); }
function heart(r) { x.beginPath(); x.moveTo(0, r * .9); x.bezierCurveTo(-r * 1.5, -r * .1, -r * .8, -r * 1.2, 0, -r * .45); x.bezierCurveTo(r * .8, -r * 1.2, r * 1.5, -r * .1, 0, r * .9); x.closePath(); }
// outline path of an item (for drawing and for the dashed "?" slot)
function itemPath(kind, code) {
  if (kind === 'flag') { x.beginPath(); x.moveTo(-25, 0); x.lineTo(25, 0); x.lineTo(0, 54); x.closePath(); }
  else if (kind === 'ring') { x.beginPath(); x.ellipse(0, 12, 42, 19, 0, 0, 7); }
  else if (kind === 'orn') { x.translate(0, 40); if (code === 'H') heart(22); else if (code === 'S') star5(25, 11); else { x.beginPath(); x.arc(0, 0, 24, 0, 7); } }
  else { x.beginPath(); x.ellipse(0, 36, 25, 27, 0, 0, 7); }
}
// one hanging item at (px, py) on the string
function item(kind, code, px, py, sc, ang, o = {}) {
  x.save(); x.translate(px, py); x.rotate(kind === 'ring' ? ang : ang * .3); x.scale(sc, sc);
  if (o.alpha !== undefined) x.globalAlpha = o.alpha;
  const col = COL[code], t = o.t || 0;
  if (o.slot) {                                       // dashed outline + "?" for the missing one
    const p = 1 + Math.sin(t * 5) * .06;
    x.save(); if (kind === 'orn') { x.strokeStyle = '#1d3557'; x.lineWidth = 2; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 15); x.stroke(); }
    x.save(); x.scale(p, p);
    x.fillStyle = 'rgba(255,255,255,.75)'; x.strokeStyle = '#1d3557'; x.lineWidth = 3.5; x.setLineDash([7, 6]);
    if (kind === 'orn') { x.translate(0, 40); x.beginPath(); x.arc(0, 0, 25, 0, 7); } else itemPath(kind, code);
    if (kind === 'ring') { x.save(); x.setLineDash([]); x.lineWidth = 12; x.strokeStyle = 'rgba(255,255,255,.75)'; x.stroke(); x.restore(); } else x.fill();
    x.stroke(); x.setLineDash([]); x.restore();
    const qy = kind === 'flag' ? 20 : kind === 'ring' ? 13 : kind === 'orn' ? 41 : 37;
    x.font = C.FONT(34); x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
    x.lineWidth = 6; x.strokeStyle = '#ffffff'; x.strokeText('?', 0, qy); x.fillStyle = '#1d3557'; x.fillText('?', 0, qy);
    x.restore(); x.restore(); return;
  }
  if (kind === 'flag') {
    itemPath(kind); x.fillStyle = col; x.fill(); x.strokeStyle = INK; x.lineWidth = 3; x.lineJoin = 'round'; x.stroke();
    x.fillStyle = 'rgba(255,255,255,.35)'; x.beginPath(); x.moveTo(-17, 5); x.lineTo(-4, 5); x.lineTo(-6, 26); x.closePath(); x.fill();
    if (o.glow) { x.fillStyle = `rgba(255,250,210,${.5 + .4 * Math.sin(t * 4 + px)})`; x.beginPath(); x.arc(0, 18, 5, 0, 7); x.fill(); }
  } else if (kind === 'ring') {
    x.lineWidth = 15; x.strokeStyle = INK; itemPath(kind); x.stroke();
    x.lineWidth = 9.5; x.strokeStyle = col; x.stroke();
    x.lineWidth = 2.5; x.strokeStyle = 'rgba(255,255,255,.45)'; x.beginPath(); x.ellipse(0, 12, 42, 19, 0, 3.6, 4.9); x.stroke();
  } else if (kind === 'orn') {
    x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 16); x.stroke();
    if (o.glow) { x.save(); x.translate(0, 40); const g = x.createRadialGradient(0, 0, 4, 0, 0, 44); g.addColorStop(0, 'rgba(255,240,170,.75)'); g.addColorStop(1, 'rgba(255,240,170,0)'); x.fillStyle = g; x.beginPath(); x.arc(0, 0, 44, 0, 7); x.fill(); x.restore(); }
    itemPath(kind, code); x.fillStyle = col; x.fill(); x.strokeStyle = INK; x.lineWidth = 3; x.lineJoin = 'round'; x.stroke();
    x.fillStyle = 'rgba(255,255,255,.5)'; x.beginPath(); x.ellipse(-7, -7, 5, 3, -.6, 0, 7); x.fill();
  } else {                                            // round paper lantern
    if (o.glow) { const g = x.createRadialGradient(0, 36, 6, 0, 36, 62); g.addColorStop(0, 'rgba(255,236,170,.9)'); g.addColorStop(1, 'rgba(255,236,170,0)'); x.fillStyle = g; x.beginPath(); x.arc(0, 36, 62, 0, 7); x.fill(); }
    x.fillStyle = '#5a3a20'; x.strokeStyle = INK; x.lineWidth = 2.5; rr(-9, 2, 18, 9, 3); x.fill(); x.stroke(); rr(-8, 60, 16, 7, 3); x.fill(); x.stroke();
    itemPath(kind); x.fillStyle = col; x.fill(); x.strokeStyle = INK; x.lineWidth = 3; x.stroke();
    if (o.glow) { const g = x.createRadialGradient(-4, 30, 2, 0, 36, 26); g.addColorStop(0, 'rgba(255,255,230,.85)'); g.addColorStop(1, 'rgba(255,255,230,0)'); x.fillStyle = g; itemPath(kind); x.fill(); }
    x.strokeStyle = 'rgba(58,36,20,.45)'; x.lineWidth = 2;
    [-13, 0, 13].forEach(rx => { x.beginPath(); x.ellipse(0, 36, Math.abs(rx) + .5, 26, 0, rx < 0 ? Math.PI / 2 : -Math.PI / 2, rx < 0 ? Math.PI * 1.5 : Math.PI / 2); x.stroke(); });
    x.strokeStyle = COL[code]; x.lineWidth = 3; x.beginPath(); x.moveTo(0, 67); x.lineTo(0, 80); x.stroke();
    x.fillStyle = 'rgba(255,255,255,.4)'; x.beginPath(); x.ellipse(-11, 26, 4, 8, .2, 0, 7); x.fill();
  }
  x.restore();
}
function twine(s, glow = 0, t = 0) {
  x.strokeStyle = '#7a5230'; x.lineWidth = 2.5; x.beginPath();
  for (let k = 0; k <= 1.0001; k += .05) { const [px, py] = pt(s, k); x.lineTo(px, py); } x.stroke();
  if (glow) for (let k = 0; k < 24; k++) { const [px, py] = pt(s, (k + .25) / 24), tw = .5 + .5 * Math.sin(t * 3 + k * 1.7);
    C.ell(px, py + 2, 6 * glow, 6 * glow, `rgba(255,235,150,${.35 * tw})`); C.ell(px, py + 2, 2.4, 2.4, ['#fff3b0', '#ffd8e4', '#c8f0ff'][k % 3]); }
}
// a whole garland; st(i) -> null (hidden) | { k: 0..1 pop, slot: bool }
function garland(s, g, sc, t, st, o = {}) {
  twine(s, o.glow, t);
  for (let i = 0; i < 8; i++) { const v = st ? st(i) : { k: 1 }; if (!v) continue;
    const k = SLOT(i), [px, py] = pt(s, k), ang = slope(s, k);
    if (v.slot) { item(g.kind, g.items[i], px, py, sc, ang, { slot: true, t }); continue; }
    const pop = v.k >= 1 ? 1 : .6 + .4 * ease(v.k) + Math.sin(clamp(v.k) * Math.PI) * .25;
    item(g.kind, v.code || g.items[i], px, py, sc * pop, ang + (v.wob || 0), { glow: o.glow, t, alpha: v.alpha }); }
}

// ---------- the big acacia tree (close-up coordinates; the wide shots scale it around its foot) ----------
const TS = .72, TFX = 480, TFY = 470;
function wide(fn) { x.save(); x.translate(TFX, TFY); x.scale(TS, TS); x.translate(-TFX, -TFY); fn(); x.restore(); }
const toWide = (px, py) => [TFX + (px - TFX) * TS, TFY + (py - TFY) * TS];
function tree(t) {
  // trunk + branches
  x.fillStyle = '#7a4e2a'; x.strokeStyle = INK; x.lineWidth = 4;
  x.beginPath(); x.moveTo(440, 474); x.quadraticCurveTo(458, 330, 462, 160); x.lineTo(498, 160); x.quadraticCurveTo(504, 330, 520, 474); x.closePath(); x.fill(); x.stroke();
  x.strokeStyle = 'rgba(58,36,20,.35)'; x.lineWidth = 3; [[470, 420, 466, 330], [494, 380, 490, 260], [478, 250, 474, 190]].forEach(([a, b, c2, d]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c2, d); x.stroke(); });
  x.lineCap = 'round';
  const br = [[466, 176, 330, 110, 190, 74, 15], [494, 176, 640, 106, 780, 72, 15], [480, 168, 470, 100, 486, 40, 13], [330, 110, 270, 60, 0, 0, 9], [640, 106, 700, 56, 0, 0, 9]];
  br.forEach(([a, b, c1, d1, c2, d2, w]) => { [[INK, w + 6], ['#7a4e2a', w]].forEach(([cl, lw]) => { x.strokeStyle = cl; x.lineWidth = lw; x.beginPath(); x.moveTo(a, b); if (c2) x.quadraticCurveTo(c1, d1, c2, d2); else x.lineTo(c1, d1); x.stroke(); }); });
  // little twigs that hold the close-up garland
  [[160, 70, 130, 118], [800, 70, 830, 118]].forEach(([a, b, c2, d]) => { [[INK, 9], ['#7a4e2a', 5]].forEach(([cl, lw]) => { x.strokeStyle = cl; x.lineWidth = lw; x.beginPath(); x.moveTo(a, b); x.lineTo(c2, d); x.stroke(); }); });
  // flat acacia crown
  C.ell(480, 62, 480, 30, '#3f6a26');
  C.ell(480, 30, 505, 64, '#4f7a2e', INK, 4);
  C.ell(466, 14, 450, 50, '#5f8a3a');
  [[290, -6, 190, 30], [660, 0, 210, 30], [480, -22, 250, 28], [150, 24, 110, 22], [820, 26, 110, 22]].forEach(([a, b, rx, ry]) => C.ell(a, b, rx, ry, '#76a646'));
  x.fillStyle = 'rgba(255,255,255,.18)'; [[360, -26, 90, 10], [610, -18, 80, 9]].forEach(([a, b, rx, ry]) => { x.beginPath(); x.ellipse(a, b, rx, ry, 0, 0, 7); x.fill(); });
  // a few leaf tufts hanging under the crown
  for (let i = 0; i < 9; i++) { const px = 80 + i * 100 + Math.sin(t * 1.2 + i) * 2; C.ell(px, 86, 26, 12, '#4f7a2e'); }
}
function topStar(px, py, s, t, glow = 0) {
  x.save(); x.translate(px, py); x.rotate(Math.sin(t * 2) * .06); x.scale(s, s);
  if (glow) { const g = x.createRadialGradient(0, 0, 6, 0, 0, 70); g.addColorStop(0, `rgba(255,236,150,${.8 * glow})`); g.addColorStop(1, 'rgba(255,236,150,0)'); x.fillStyle = g; x.beginPath(); x.arc(0, 0, 70, 0, 7); x.fill(); }
  star5(34, 15); x.fillStyle = '#ffd23f'; x.fill(); x.strokeStyle = INK; x.lineWidth = 3.5; x.lineJoin = 'round'; x.stroke();
  x.fillStyle = 'rgba(255,255,255,.55)'; x.beginPath(); x.ellipse(-8, -9, 6, 3.5, -.6, 0, 7); x.fill();
  x.restore();
}
const STAR_TOP = [480, -64];                                           // tree-local
// whole decorated tree for the wide shots
function wideTree(t, o = {}) {
  wide(() => { tree(t); if (o.deco && !o.glow) Object.keys(ON_TREE).forEach(k => garland(ON_TREE[k], GAR[k], .66, t)); });
}
function wideDeco(t, o = {}) {                                         // garlands + star (drawn after the dusk tint so they glow)
  wide(() => { if (o.deco && o.glow) Object.keys(ON_TREE).forEach(k => garland(ON_TREE[k], GAR[k], .66, t, null, { glow: 1 })); if (o.star) topStar(STAR_TOP[0], STAR_TOP[1], 1, t, o.glow ? 1 : 0); });
}
// a little party box with paper at the foot of the tree
function partyBox(px, py, s) {
  x.save(); x.translate(px, py); x.scale(s, s);
  [['#e63946', -26, -40], ['#1c7ed6', -6, -48], ['#40c057', 14, -42], ['#ffd23f', 28, -36]].forEach(([c2, a, b]) => { x.fillStyle = c2; x.strokeStyle = INK; x.lineWidth = 2; x.save(); x.translate(a, b); x.rotate(a * .01); x.fillRect(-7, 0, 14, 30); x.strokeRect(-7, 0, 14, 30); x.restore(); });
  x.fillStyle = '#c98a4c'; x.strokeStyle = INK; x.lineWidth = 3; rr(-40, -26, 80, 28, 5); x.fill(); x.stroke();
  x.fillStyle = '#ff5c8a'; x.fillRect(-6, -26, 12, 28); x.strokeRect(-6, -26, 12, 28);
  x.restore();
}

// ---------- helpers ----------
function savanna(skyT, t) { S.setT(skyT); S.sky(); S.setT(t); S.land(); }
const say = (c, who, k = .45) => { const v = c.talk(who); return v > 0 ? (who === 'elephant' ? .12 + v * .04 : v * k) : 0; };
const hopH = (t, sp = 6, h = 8) => Math.abs(Math.sin(t * sp)) * h;
function actor(who, px, flip, c, o = {}) {
  S.actor(ANI[who], px, !!o.moving, o.act ?? say(c, who), o.sc || SC[who], { flip, blinkOff: o.blink || 0, phase: o.phase || 0, lift: o.lift || 0 });
}
const ORDER = ['elephant', 'lion', 'rhino', 'buffalo'];
const BLINK = { elephant: .8, lion: .2, rhino: 1.6, buffalo: 2.4 };
// source of a thrown item: the friend's head (Ella: the tip of her raised trunk)
function src(who, P) { const [px, fl] = P[who]; return who === 'elephant' ? [px + (fl ? 1 : -1) * 90, 331] : [headX(who, px, fl), HEADY[who] - 10]; }
function dusk(a) { x.fillStyle = `rgba(28,30,86,${a})`; x.fillRect(0, 0, W, H); }
function nightStars(t, a) { for (let i = 0; i < 26; i++) { const px = hash(i + 3) * W, py = 12 + hash(i + 40) * 150, tw = .5 + .5 * Math.sin(t * 2.4 + i * 2.3);
  x.fillStyle = `rgba(255,250,220,${a * (.4 + .6 * tw)})`; x.beginPath(); x.arc(px, py, 1.4 + tw * 1.2, 0, 7); x.fill(); } }
function fireflies(t, a, n = 14) { for (let i = 0; i < n; i++) { const px = (hash(i) * W + Math.sin(t * .4 + i) * 60 + W) % W, py = 300 + hash(i + 9) * 170 + Math.sin(t * .9 + i * 1.3) * 24, b = .5 + .5 * Math.sin(t * 3 + i * 2);
  C.ell(px, py, 9, 9, `rgba(255,240,140,${a * .25 * b})`); C.ell(px, py, 2.6, 2.6, `rgba(255,250,190,${a * b})`); } }

// ---------- one pattern close-up ----------
// cfg: key, who, land[i] (landing time of slot i), q (question slot), qT, ansT, wrong {slot, code, at, off}, laugh [a, b], sky, words (slots that show their word)
const FLY = .55;
const KS = { flag: 1.25, ring: 1, orn: 1.3, lan: 1.15 };       // item size in the close-ups
function patternDraw(cfg) {
  const g = GAR[cfg.key];
  return (u, c) => {
    savanna(cfg.sky, c.t);
    tree(c.t);
    partyBox(560, 476, .8);
    // friends (behind the garland items that fly)
    const lastLand = cfg.land.filter(a => a <= u).pop() ?? -9;
    ORDER.forEach(k => { const [px, fl] = CP[k];
      let lift = 0, act;
      if (k === cfg.who && u - lastLand < .45) lift = Math.sin((u - lastLand) / .45 * Math.PI) * 12;
      if (cfg.laugh && u > cfg.laugh[0] && u < cfg.laugh[1]) { lift = hopH(c.t + BLINK[k], 6, 6); act = k === 'elephant' ? .14 : .6; }
      if (u > cfg.ansT && u < cfg.ansT + 1.6) lift = hopH(c.t + BLINK[k], 5, 7);
      if (k === 'elephant' && cfg.who === 'elephant') { const thr = cfg.land.some(a => u > a - FLY - .45 && u < a + .1); if (thr) act = .9; }
      actor(k, px, fl, c, { lift, act, blink: BLINK[k], phase: BLINK[k] }); });
    // the garland
    const st = i => {
      if (cfg.wrong && i === cfg.wrong.slot && u >= cfg.wrong.at - FLY && u < cfg.wrong.off + .8) {
        if (u < cfg.wrong.at) return null;
        if (u < cfg.wrong.off) return { k: clamp((u - cfg.wrong.at) / .3), code: cfg.wrong.code, wob: u > cfg.wrong.at + .4 ? Math.sin(c.t * 9) * .12 : 0 };
        return null;                                   // flying away (drawn below)
      }
      if (i === cfg.q && u >= cfg.qT && u < cfg.land[i]) return { slot: true };
      const a = cfg.land[i]; if (a === undefined || u < a) return null;
      return { k: clamp((u - a) / .3) };
    };
    garland(CL, g, KS[g.kind], c.t, st);
    // items in flight
    cfg.land.forEach((a, i) => { const w = (u - (a - FLY)) / FLY; if (w < 0 || w >= 1) return;
      const [sx0, sy0] = src(cfg.who, CP), k = SLOT(i), [tx, ty] = pt(CL, k), e = ease(w);
      item(g.kind, g.items[i], lerp(sx0, tx, e), lerp(sy0, ty, e) - Math.sin(w * Math.PI) * 70, lerp(.45, KS[g.kind], e), 0, {}); });
    if (cfg.wrong) { const wr = cfg.wrong, i = wr.slot, [tx, ty] = pt(CL, SLOT(i));
      const w0 = (u - (wr.at - FLY)) / FLY; if (w0 >= 0 && w0 < 1) { const [sx0, sy0] = src(cfg.who, CP), e = ease(w0); item(g.kind, wr.code, lerp(sx0, tx, e), lerp(sy0, ty, e) - Math.sin(w0 * Math.PI) * 70, lerp(.45, KS[g.kind], e), 0, {}); }
      const w1 = (u - wr.off) / .8; if (w1 >= 0 && w1 < 1) item(g.kind, wr.code, tx + w1 * 260, ty - Math.sin(w1 * Math.PI) * 60 + w1 * 40, KS[g.kind] * (1 - w1 * .5), w1 * 3, { alpha: 1 - w1 }); }
    if (u > cfg.ansT && u < cfg.ansT + 1.4) { const [tx, ty] = pt(CL, SLOT(cfg.q)); C.sparkles(tx, ty + 34, c.t, 10, 60); }
  };
}
// 3-dot pause under the question
function dotsAfter(cfg) {
  return (u, c) => {
    if (TB) return;
    const kp = clamp((u - cfg.qT - 1.5) / .3) * clamp((cfg.ansT - .1 - u) / .2);
    if (kp > 0) { x.save(); x.globalAlpha = kp; x.fillStyle = 'rgba(255,255,255,.92)'; x.strokeStyle = '#1d3557'; x.lineWidth = 3; rr(W / 2 - 62, 306, 124, 40, 20); x.fill(); x.stroke(); x.restore(); }
    for (let k = 0; k < 3; k++) { const a = cfg.qT + 1.6 + k * .8; if (u < a || u > cfg.ansT - .1) continue;
      const kk = clamp((u - a) / .25), r = 9 * (.6 + .4 * ease(kk)) * (1 + .1 * Math.sin(c.t * 6 + k));
      C.ell(W / 2 - 34 + k * 34, 326, r, r, '#1d3557'); }
  };
}
const QY = 274;
function patternBig(cfg) {
  const g = GAR[cfg.key], out = [];
  (cfg.words || []).forEach(i => { const a = cfg.land[i], cd = g.items[i]; out.push([WORD[cd], a, a + .95, W / 2, QY, 48, COL[cd]]); });
  out.push(['What comes next?', cfg.qT, cfg.ansT - .15, W / 2, QY, 54, '#ff922b']);
  const cd = g.items[cfg.q]; out.push([WORD[cd][0].toUpperCase() + WORD[cd].slice(1) + '!', cfg.ansT + .1, cfg.ansT + 2.5, W / 2, QY, 62, COL[cd]]);
  return NOTB(out);
}
function patternSfx(cfg, notes) {
  const g = GAR[cfg.key], out = [];
  cfg.land.forEach((a, i) => { const cd = g.items[i]; out.push([a - FLY, 'whoosh', .08, -.3 + i * .08], [a, `chime:${notes[cd]}`, i === cfg.q ? .55 : .45, -.4 + i * .11], [a, 'pop', .18]); });
  for (let k = 0; k < 3; k++) out.push([cfg.qT + 1.6 + k * .8, 'tick', .3]);
  out.push([cfg.qT, 'twinkle:E6', .25], [cfg.ansT + .1, 'tada', .35], [cfg.ansT + .3, 'cheer', .22]);
  return out;
}

// ---------- shot configs ----------
const P1 = { key: 'flags', who: 'lion', sky: 14, land: [3.8, 4.9, 6.0, 7.1, 8.2, 9.3, 15.4, 16.4], q: 6, qT: 10.2, ansT: 15.4, words: [0, 1, 2, 3, 4, 5] };
const P2 = { key: 'chain', who: 'rhino', sky: 15, land: [3.8, 4.8, 5.8, 6.8, 7.8, 8.8, 14.8, 15.6], q: 6, qT: 9.8, ansT: 14.8, words: [0, 1, 2, 3, 4, 5] };
const P3 = { key: 'shapes', who: 'buffalo', sky: 16, land: [3.8, 4.9, 6.0, 7.1, 13.0, 19.0, 19.8, 20.6], q: 5, qT: 14.0, ansT: 19.0, words: [0, 1, 2, 3, 4],
  wrong: { slot: 4, code: 'H', at: 8.4, off: 11.6 }, laugh: [8.8, 10.8] };
const P4 = { key: 'lanterns', who: 'elephant', sky: 17, land: [3.8, 4.8, 5.8, 7.0, 8.0, 9.0, 10.2, 16.2], q: 7, qT: 11.2, ansT: 16.2, words: [0, 1, 2, 3, 4, 5, 6] };
const NAB = { R: 'C6', Y: 'E6', B: 'G5', G: 'C6', S: 'A5', H: 'D6' };
const NABC = { R: 'C5', B: 'E5', Y: 'G5' };
const sayAt = (who, txt, a, b, P = CP, sz = 28) => { const [px, fl] = P[who]; return [who, txt, a, b, headX(who, px, fl), who === 'elephant' ? EBY : BY, sz]; };

// wide shots: friends at WP; lift/act overrides per friend
function wideFriends(c, o = {}) {
  ORDER.forEach(k => { const [px0, fl0] = WP[k], ov = (o[k] || {});
    actor(k, ov.x ?? px0, ov.flip ?? fl0, c, { lift: ov.lift || 0, act: ov.act, moving: ov.moving, blink: BLINK[k], phase: BLINK[k] }); });
}
const allHop = (c, on) => Object.fromEntries(ORDER.map(k => [k, { lift: on ? hopH(c.t + BLINK[k], 5, 8) : 0 }]));

// recap rows
const RECAP = ['flags', 'chain', 'shapes', 'lanterns'];
const RROW = i => 112 + i * 50, RT = i => 2.0 + i * 2.6;

St.episode({
  title: ['What Comes Next?', 72], sub: 'The Big Four', accent: '#e8590c', cardBg: '#fff6e8',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'patterns', shift: 0 },
  thumb: ['What Comes Next?', 'The Big Four'],
  shots: [
    // 0 – the friends gather under the big acacia tree: let's make it festive for a winter party!
    { d: 19, draw: (u, c) => {
        savanna(12 + u * .2, c.t);
        wideTree(c.t);
        partyBox(560, 476, .8);
        const o = {};
        ORDER.forEach((k, i) => { const [px, fl] = WP[k], a = 4.4 + i * .4, kk = ease(clamp((u - a) / 3.2)), from = fl ? -200 : 1160;
          o[k] = { x: lerp(from, px, kk), moving: kk > 0 && kk < 1, lift: u > 16.8 && u < 18.8 ? hopH(c.t + i, 5, 7) : 0 }; });
        wideFriends(c, o);
      },
      says: [sayAt('elephant', 'Look at our big tree!', 8.4, 11.0, WP), sayAt('elephant', "Let's make it festive!", 11.2, 13.8, WP),
             sayAt('lion', 'For our winter party!', 14.0, 16.6, WP), sayAt('rhino', 'Yay! A party!', 16.8, 18.8, WP)],
      sfx: [[4.6, 'tiptoe', .2], [5.4, 'bump', .2], [8.4, 'trumpet', .22], [14.0, 'roar', .15], [16.8, 'cheer', .3], [17.0, 'snort', .18]] },

    // 1 – Leo: red, yellow, red, yellow … What comes next?
    { d: 24.5, draw: patternDraw(P1), after: dotsAfter(P1), big: patternBig(P1),
      says: NOTB([sayAt('lion', 'My turn! Red and yellow flags!', .6, 3.4), sayAt('lion', 'Red, yellow, red, yellow!', 17.6, 20.4), sayAt('elephant', "That's a pattern!", 20.6, 23.6)]),
      sfx: [...patternSfx(P1, NAB), [.6, 'roar', .15], [20.6, 'trumpet', .2]] },

    // 2 – Nico: a blue–green paper chain
    { d: 21, draw: patternDraw(P2), after: dotsAfter(P2), big: patternBig(P2),
      says: [sayAt('rhino', "I'll make a paper chain!", .6, 3.4), sayAt('rhino', 'Blue, green, blue, green!', 16.8, 19.8)],
      sfx: [...patternSfx(P2, NAB), [.6, 'snort', .2]] },

    // 3 – Boris: star, heart … oops! a heart in the wrong place – everybody giggles, "Let's fix it!"
    { d: 28.2, draw: patternDraw(P3), after: dotsAfter(P3),
      big: NOTB([...patternBig(P3), ['Oops!', 8.9, 10.7, W / 2, QY, 62, '#e64980']]),
      says: [sayAt('buffalo', 'Stars and hearts for me!', .6, 3.4), sayAt('buffalo', "Oops! Let's fix it!", 11.0, 13.8),
             sayAt('buffalo', 'Star, heart, star, heart!', 21.6, 24.4), sayAt('elephant', 'Well done, Boris!', 24.6, 27.4)],
      sfx: [...patternSfx(P3, NAB), [.6, 'bellow', .18], [8.5, 'boing', .3], [9.0, 'laugh', .35], [9.6, 'laugh', .25, .4], [11.6, 'whoosh', .2, .5], [24.6, 'trumpet', .2]] },

    // 4 – Ella: round paper lanterns – red, blue, yellow (three colours repeat)
    { d: 24, draw: patternDraw(P4), after: dotsAfter(P4), big: patternBig(P4),
      says: NOTB([sayAt('elephant', 'Now three colors!', .6, 3.4), sayAt('elephant', 'Red, blue, yellow!', 17.8, 20.6), sayAt('rhino', 'Again and again!', 20.8, 23.4)]),
      sfx: [...patternSfx(P4, NABC), [.6, 'trumpet', .2]] },

    // 5 – the whole tree: Ella lifts a star to the top with her trunk
    { d: 13.5, draw: (u, c) => {
        savanna(24, c.t);
        wideTree(c.t, { deco: true });
        partyBox(560, 476, .8);
        const lit = u > 7.2;
        if (lit) wideDeco(c.t, { star: true });
        const raise = u > 3.2 && u < 7.4;
        wideFriends(c, { ...allHop(c, u > 7.4 && u < 9.4), elephant: { act: raise ? .9 : undefined, lift: u > 7.4 && u < 9.4 ? hopH(c.t, 5, 6) : 0 } });
        const [sx0, sy0] = src('elephant', WP), [tx, ty] = toWide(...STAR_TOP);
        if (u > 3.6 && u < 7.2) { let px = sx0, py = sy0 - 24, s = .85 * ease(clamp((u - 3.6) / .4));
          const w = (u - 5.6) / 1.6; if (w > 0) { const e = ease(w); px = lerp(sx0, tx, e); py = lerp(sy0 - 24, ty, e) - Math.sin(w * Math.PI) * 60; s = lerp(.85, TS, e); }
          else py += Math.sin(c.t * 4) * 3;
          topStar(px, py, s, c.t, .8); }
        if (u > 7.2 && u < 9.4) C.sparkles(tx, ty, c.t, 10, 50);
      },
      says: [sayAt('elephant', 'And a star on top!', .6, 3.4, WP), sayAt('lion', 'Hooray! So festive!', 8.2, 11.4, WP)],
      sfx: [[.6, 'trumpet', .22], [3.6, 'twinkle:G6', .3], [5.6, 'whoosh', .25], [7.2, 'chime:C6', .5], [7.3, 'tada', .4], [7.6, 'cheer', .35], [8.2, 'roar', .15]] },

    // 6 – dusk: the garlands glow, fireflies, first stars
    { d: 15, draw: (u, c) => {
        savanna(52 + u * .4, c.t);
        const a = clamp(.12 + u * .02, 0, .36);
        wideTree(c.t, { deco: true, glow: true });
        partyBox(560, 476, .8);
        wideFriends(c, allHop(c, u > 8.4 && u < 14.2));
        dusk(a); nightStars(c.t, clamp(u / 6));
        wideDeco(c.t, { deco: true, glow: true, star: true });
        fireflies(c.t, clamp((u - 1) / 3));
      },
      says: [sayAt('rhino', 'Look! It glows!', 2.0, 4.6, WP), sayAt('buffalo', 'Our winter party tree!', 5.0, 8.0, WP)],
      sfx: [[1.0, 'twinkle:E6', .3], [1.6, 'twinkle:G6', .25], [2.0, 'snort', .18], [5.0, 'bellow', .15], [8.4, 'cheer', .35], [8.6, 'laugh', .25], [11.0, 'trumpet', .2]] },

    // 7 – recap of the four patterns; bye-bye (everybody walks off before the subscribe pill)
    { d: 29, draw: (u, c) => {
        savanna(58, c.t);
        wideTree(c.t, { deco: true, glow: true });
        partyBox(560, 476, .8);
        const ex = ease(clamp((u - 19.0) / 3.0)), exm = u > 19.0 && ex < 1, o = {};
        ORDER.forEach((k, i) => { const [px, fl] = WP[k], left = fl;
          o[k] = { x: lerp(px, left ? px - 560 : px + 560, ex), flip: u > 19.0 ? !left : fl, moving: exm, lift: u > 17.0 && u < 19.0 ? hopH(c.t + i, 5, 7) : 0 }; });
        wideFriends(c, o);
        dusk(.36); nightStars(c.t, 1);
        wideDeco(c.t, { deco: true, glow: true, star: true });
        fireflies(c.t, 1);
      },
      after: (u, c) => {
        const k = win(u, .8, 14.0, .5); if (k <= 0) return;
        x.save(); x.globalAlpha = k; x.fillStyle = 'rgba(255,248,236,.97)'; x.strokeStyle = '#1d3557'; x.lineWidth = 4; rr(170, 20, 620, 276, 32); x.fill(); x.stroke(); x.restore();
        C.bigText('Patterns!', W / 2, 54, k, 44, '#e8590c');
        RECAP.forEach((key, r) => { const g = GAR[key], y0 = RROW(r) - 22, sc = key === 'lanterns' ? .5 : key === 'ring' ? .55 : .56;
          for (let i = 0; i < 6; i++) { const t0 = RT(r) + i * .3, kk = clamp((u - t0) / .3) * k; if (kk <= 0) continue;
            const px = 330 + i * 60, on = u > RT(r) && u < RT(r) + 2.4;
            x.save(); x.globalAlpha = kk; item(g.kind, g.items[i], px, y0 + (g.kind === 'ring' ? 10 : 0) + (on ? -Math.abs(Math.sin(c.t * 5 + i * .6)) * 3 : 0), (g.kind === 'ring' ? .62 : sc) * (.7 + .3 * ease(kk)), 0, {}); x.restore(); }
          const kd = clamp((u - RT(r) - 1.9) / .3) * k; if (kd > 0) C.bigText('...', 712, RROW(r) - 4, kd, 40, '#1d3557'); });
      },
      says: [sayAt('lion', 'We made patterns!', 14.4, 16.8, WP), sayAt('elephant', 'Bye-bye, friends!', 17.0, 19.4, WP)],
      sfx: [...RECAP.flatMap((key, r) => [0, 1, 2, 3, 4, 5].map(i => [RT(r) + i * .3, `chime:${(key === 'lanterns' ? NABC : NAB)[GAR[key].items[i]]}`, .32, -.4 + i * .16])),
            [14.4, 'roar', .15], [15.0, 'cheer', .3], [17.0, 'trumpet', .2], [17.4, 'laugh', .25], [19.2, 'tiptoe', .2], [20.0, 'tiptoe', .2]] },
  ],
});
