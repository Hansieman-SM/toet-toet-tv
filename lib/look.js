// LOOK=2 – "next level" render layer (prototype, opt-in via env LOOK=2).
// Works on every existing scene without changing scene code:
//  • tracks the bounding box of each path, and after every solid fill adds soft toy-like shading
//    (light from the top-left: highlight on top, gentle shade at the bottom, small specular spot);
//  • outlines drawn in the old navy INK become a darker tone of the shape's own colour (softer, more modern);
//  • a gentle warm vignette over the finished frame.
// Big background fills (sky, ground) and translucent fills are left alone.
const hexRgb = s => {
  if (typeof s !== 'string') return null;
  if (s[0] === '#') { if (s.length === 4) s = '#' + [...s.slice(1)].map(c => c + c).join(''); return [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)); }
  const m = s.match(/^rgba?\(([^)]+)\)/); if (!m) return null;
  const p = m[1].split(',').map(Number); if (p.length > 3 && p[3] < .98) return null; return p.slice(0, 3);
};
const shade = (c, k) => `rgb(${c.map(v => Math.round(v * k)).join(',')})`;

function install(x, W, H, INK) {
  let bb = null, lastFill = null;
  const ext = (px, py, r = 0) => { if (!bb) bb = [px - r, py - r, px + r, py + r]; else { bb[0] = Math.min(bb[0], px - r); bb[1] = Math.min(bb[1], py - r); bb[2] = Math.max(bb[2], px + r); bb[3] = Math.max(bb[3], py + r); } };
  const wrap = (name, f) => { const o = x[name].bind(x); x[name] = (...a) => { f(...a); return o(...a); }; };
  wrap('beginPath', () => { bb = null; });
  wrap('moveTo', (a, b) => ext(a, b));
  wrap('lineTo', (a, b) => ext(a, b));
  wrap('quadraticCurveTo', (a, b, c, d) => { ext(a, b); ext(c, d); });
  wrap('bezierCurveTo', (a, b, c, d, e, f) => { ext(a, b); ext(c, d); ext(e, f); });
  wrap('arcTo', (a, b, c, d) => { ext(a, b); ext(c, d); });
  wrap('arc', (a, b, r) => ext(a, b, r));
  wrap('ellipse', (a, b, rx, ry) => ext(a, b, Math.max(rx, ry)));
  wrap('rect', (a, b, w, h) => { ext(a, b); ext(a + w, b + h); });

  const oFill = x.fill.bind(x), oStroke = x.stroke.bind(x), oFillRect = x.fillRect.bind(x), oStrokeRect = x.strokeRect.bind(x);
  function shadeBox(b0, b1, b2, b3, clipFn) {
    const T = x.getTransform(), sc = Math.sqrt(Math.abs(T.a * T.d)) / (x.canvas.width / W);
    const w = (b2 - b0) * sc, h = (b3 - b1) * sc;
    if (w < 5 || h < 5 || w > W * .55 || h > H * .45) return;
    x.save(); clipFn();
    const g = x.createLinearGradient(0, b1, 0, b3);
    g.addColorStop(0, 'rgba(255,255,255,.30)'); g.addColorStop(.42, 'rgba(255,255,255,0)');
    g.addColorStop(.6, 'rgba(25,30,70,0)'); g.addColorStop(1, 'rgba(25,30,70,.26)');
    x.fillStyle = g; oFillRect(b0 - 1, b1 - 1, b2 - b0 + 2, b3 - b1 + 2);
    if (w > 14 && h > 14) {               // little specular spot, top-left
      const cx = b0 + (b2 - b0) * .3, cy = b1 + (b3 - b1) * .24, r = Math.min(b2 - b0, b3 - b1) * .32;
      const s = x.createRadialGradient(cx, cy, 0, cx, cy, r);
      s.addColorStop(0, 'rgba(255,255,255,.38)'); s.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = s; oFillRect(cx - r, cy - r, 2 * r, 2 * r);
    }
    x.restore();
  }
  x.fill = (...a) => {
    const r = oFill(...a);
    const c = hexRgb(x.fillStyle); lastFill = c;
    if (c && bb && x.globalAlpha > .95 && !a.length) shadeBox(bb[0], bb[1], bb[2], bb[3], () => x.clip());
    return r;
  };
  x.fillRect = (a, b, w, h) => {
    const r = oFillRect(a, b, w, h);
    const c = hexRgb(x.fillStyle); lastFill = c;
    if (c && x.globalAlpha > .95) shadeBox(a, b, a + w, b + h, () => { x.beginPath(); x.rect(a, b, w, h); x.clip(); });
    return r;
  };
  const inkify = f => (...a) => {
    if (typeof x.strokeStyle === 'string' && x.strokeStyle.toLowerCase() === INK.toLowerCase() && lastFill) {
      const keep = x.strokeStyle; x.strokeStyle = shade(lastFill, .55); const r = f(...a); x.strokeStyle = keep; return r;
    }
    return f(...a);
  };
  x.stroke = inkify(oStroke); x.strokeRect = inkify(oStrokeRect);

  // finished-frame grading: soft warm vignette
  return function post() {
    x.save(); x.setTransform(1, 0, 0, 1, 0, 0);
    const cw = x.canvas.width, ch = x.canvas.height;
    const v = x.createRadialGradient(cw / 2, ch * .45, ch * .45, cw / 2, ch * .5, ch * .95);
    v.addColorStop(0, 'rgba(40,20,60,0)'); v.addColorStop(1, 'rgba(40,20,60,.22)');
    x.fillStyle = v; oFillRect(0, 0, cw, ch);
    x.restore();
  };
}
module.exports = { install };
