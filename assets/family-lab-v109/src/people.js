// Flat vector people kit for BHC banners (v109). No AI imagery: every shape is drawn here.
// Coordinates are local: origin = centre of the shoulder line; head above (negative y).
const INK = '#2a2622';
function shade(hex, f) { // f<0 darker, f>0 lighter
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const t = f < 0 ? 0 : 255, p = Math.abs(f);
  r = Math.round((t - r) * p + r); g = Math.round((t - g) * p + g); b = Math.round((t - b) * p + b);
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}
function hair(o, back) {
  const h = o.hair, c = o.hairColor;
  if (back) {
    if (h === 'long') return `<path d="M-58,-110 Q-66,-20 -52,40 L52,40 Q66,-20 58,-110 Z" fill="${c}"/>`;
    if (h === 'ponytail') return `<path d="M30,-140 Q92,-130 84,-60 Q80,-20 60,0 Q70,-50 46,-96 Z" fill="${c}"/>`;
    if (h === 'bun') return `<circle cx="0" cy="-168" r="26" fill="${c}"/>`;
    return '';
  }
  if (h === 'short') return `<path d="M-54,-96 Q-62,-168 -4,-166 Q56,-170 56,-104 Q50,-128 28,-136 Q-10,-122 -40,-132 Q-50,-118 -54,-96 Z" fill="${c}"/>`;
  if (h === 'side') return `<path d="M-55,-92 Q-64,-170 2,-168 Q58,-166 55,-96 L50,-118 Q20,-150 -30,-126 Q-46,-118 -55,-92 Z" fill="${c}"/>`;
  if (h === 'long' || h === 'ponytail') return `<path d="M-56,-80 Q-66,-168 0,-166 Q62,-166 56,-80 Q48,-128 6,-140 Q-30,-112 -56,-80 Z" fill="${c}"/>`;
  if (h === 'bun') return `<path d="M-55,-88 Q-62,-162 0,-160 Q62,-162 55,-88 Q46,-130 0,-138 Q-46,-130 -55,-88 Z" fill="${c}"/><path d="M-30,-148 Q0,-160 30,-148" stroke="${shade(c, .25)}" stroke-width="3" fill="none" opacity=".6"/>`;
  if (h === 'kid') return `<path d="M-50,-88 Q-58,-160 0,-160 Q58,-160 50,-88 Q44,-124 16,-128 Q-4,-112 -24,-126 Q-44,-118 -50,-88 Z" fill="${c}"/>`;
  if (h === 'cap') return `<path d="M-60,-98 Q-66,-176 0,-174 Q66,-176 60,-98 Q62,-112 54,-116 L-54,-116 Q-62,-112 -60,-98 Z" fill="#eef3f5"/><path d="M-54,-116 Q0,-124 54,-116" stroke="#cfd8dc" stroke-width="5" fill="none"/><path d="M-40,-150 Q-10,-160 20,-148 M-30,-132 Q4,-142 40,-130" stroke="#d7e0e3" stroke-width="3" fill="none"/>`;
  return '';
}
function face(o) {
  const dx = o.faceDx || 0, s = shade(o.skin, -.28);
  let eyes;
  if (o.eyes === 'open') eyes = `<ellipse cx="${dx - 19}" cy="-96" rx="4.6" ry="5.6" fill="${INK}"/><ellipse cx="${dx + 19}" cy="-96" rx="4.6" ry="5.6" fill="${INK}"/>`;
  else eyes = `<path d="M${dx - 28},-94 q9,-9 18,0 M${dx + 10},-94 q9,-9 18,0" stroke="${INK}" stroke-width="4.2" stroke-linecap="round" fill="none"/>`;
  const brows = `<path d="M${dx - 30},-112 q11,-6 22,-1 M${dx + 8},-113 q11,-5 22,1" stroke="${shade(o.hairColor, .1)}" stroke-width="4" stroke-linecap="round" fill="none"/>`;
  const nose = `<path d="M${dx + 1},-86 q-5,12 3,14" stroke="${s}" stroke-width="3.2" stroke-linecap="round" fill="none"/>`;
  let mouth;
  if (o.mouth === 'open') mouth = `<path d="M${dx - 15},-60 Q${dx},-40 ${dx + 15},-60 Z" fill="#8c3a2f"/><path d="M${dx - 11},-59 Q${dx},-56 ${dx + 11},-59 L${dx + 9},-56 Q${dx},-53 ${dx - 9},-56 Z" fill="#fff"/>`;
  else mouth = `<path d="M${dx - 14},-58 Q${dx},-46 ${dx + 14},-58" stroke="#8c3a2f" stroke-width="4" stroke-linecap="round" fill="none"/>`;
  const blush = `<ellipse cx="${dx - 30}" cy="-70" rx="9" ry="5" fill="#e0806b" opacity=".14"/><ellipse cx="${dx + 30}" cy="-70" rx="9" ry="5" fill="#e0806b" opacity=".14"/>`;
  const lines = o.age ? `<path d="M${dx - 34},-82 q-4,6 -1,12 M${dx + 34},-82 q4,6 1,12" stroke="${s}" stroke-width="2" fill="none" opacity=".6"/>` : '';
  const glasses = o.glasses ? `<g stroke="${INK}" stroke-width="3" fill="rgba(255,255,255,.12)"><rect x="${dx - 36}" y="-108" width="30" height="24" rx="8"/><rect x="${dx + 6}" y="-108" width="30" height="24" rx="8"/><path d="M${dx - 6},-98 h12" fill="none"/></g>` : '';
  return brows + eyes + nose + mouth + blush + lines + glasses;
}
function torso(o) {
  const c = o.shirt, d = shade(c, -.14);
  const w = o.wide || 1;
  let t = `<path d="M${-98 * w},30 Q${-102 * w},-6 ${-58 * w},-14 L${58 * w},-14 Q${102 * w},-6 ${98 * w},30 L${110 * w},320 L${-110 * w},320 Z" fill="${c}"/>`;
  t += `<path d="M${-98 * w},30 Q${-102 * w},-6 ${-58 * w},-14 L${-40 * w},-14 Q${-70 * w},60 ${-74 * w},320 L${-110 * w},320 Z" fill="${d}" opacity=".55"/>`;
  if (o.collar === 'polo') t += `<path d="M-30,-16 L0,30 L30,-16 L44,-10 L22,28 L0,40 L-22,28 L-44,-10 Z" fill="${shade(c, -.2)}"/><path d="M-30,-16 L-8,26 L-26,34 L-48,-6 Z M30,-16 L8,26 L26,34 L48,-6 Z" fill="${shade(c, .12)}"/><path d="M0,40 v46" stroke="${shade(c, -.22)}" stroke-width="3"/><circle cx="0" cy="54" r="3.5" fill="${shade(c, .3)}"/><circle cx="0" cy="74" r="3.5" fill="${shade(c, .3)}"/>`;
  if (o.collar === 'round') t += `<path d="M-28,-14 Q0,22 28,-14" stroke="${shade(c, -.2)}" stroke-width="7" fill="none"/>`;
  if (o.collar === 'cardigan') t += `<path d="M-26,-14 L0,60 L26,-14" fill="${o.inner || '#f3ede2'}"/><path d="M-26,-14 L-4,64 L-4,320 M26,-14 L4,64 L4,320" stroke="${shade(c, -.22)}" stroke-width="5" fill="none"/><circle cx="-12" cy="110" r="4" fill="${shade(c, .35)}"/><circle cx="-12" cy="160" r="4" fill="${shade(c, .35)}"/>`;
  if (o.coat) {
    const k = '#f6f8f7', kd = '#dfe6e3';
    t += `<path d="M${-100 * w},32 Q${-104 * w},-6 ${-58 * w},-16 L-24,-16 L-8,90 L-14,320 L${-112 * w},320 Z" fill="${k}"/><path d="M${100 * w},32 Q${104 * w},-6 ${58 * w},-16 L24,-16 L8,90 L14,320 L${112 * w},320 Z" fill="${k}"/>`;
    t += `<path d="M${-100 * w},32 Q${-104 * w},-6 ${-58 * w},-16 L${-44 * w},-16 Q${-74 * w},60 ${-78 * w},320 L${-112 * w},320 Z" fill="${kd}" opacity=".8"/>`;
    t += `<path d="M-24,-16 L-50,40 L-30,52 L-8,90 Z M24,-16 L50,40 L30,52 L8,90 Z" fill="${kd}"/>`;
    t += `<rect x="${44 * w}" y="120" width="34" height="8" rx="3" fill="${kd}"/>`;
    if (o.badge) t += `<g transform="translate(${-70 * w},120)"><rect width="40" height="28" rx="5" fill="#fff" stroke="#cfd8d4" stroke-width="2"/><rect x="5" y="6" width="9" height="9" rx="2" fill="#54A147"/><rect x="18" y="7" width="17" height="3" rx="1.5" fill="#9aa6a1"/><rect x="18" y="13" width="12" height="3" rx="1.5" fill="#c3ccc8"/></g>`;
  }
  return t;
}
function head(o) {
  const s = o.skin;
  let h = '';
  h += hair(o, true);
  h += `<path d="M-19,-44 L-19,-6 Q0,8 19,-6 L19,-44 Z" fill="${shade(s, -.12)}"/>`;
  h += `<ellipse cx="-53" cy="-88" rx="10" ry="15" fill="${shade(s, -.06)}"/><ellipse cx="53" cy="-88" rx="10" ry="15" fill="${shade(s, -.06)}"/>`;
  h += `<path d="M-52,-100 Q-54,-162 0,-162 Q54,-162 52,-100 Q52,-54 26,-36 Q0,-24 -26,-36 Q-52,-54 -52,-100 Z" fill="${s}"/>`;
  h += hair(o, false);
  h += face(o);
  return h;
}
// arm: list of points [shoulder, elbow, wrist] in local coords; sleeve 'short' | 'long'
function arm(o, pts, opt = {}) {
  const [a, b, c] = pts; const sl = opt.sleeve || o.sleeve || 'short';
  const col = shade(o.coat ? '#eef2f0' : (opt.color || o.shirt), -.1);
  let g = '';
  if (sl === 'long') {
    g += `<path d="M${a[0]},${a[1]} L${b[0]},${b[1]} L${c[0]},${c[1]}" stroke="${shade(col, -.25)}" stroke-width="44" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity=".35"/><path d="M${a[0]},${a[1]} L${b[0]},${b[1]} L${c[0]},${c[1]}" stroke="${col}" stroke-width="40" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    g += `<path d="M${a[0]},${a[1]} L${b[0]},${b[1]} L${c[0]},${c[1]}" stroke="${shade(col, -.1)}" stroke-width="40" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity=".25" transform="translate(3,4)"/>`;
  } else {
    const mx = a[0] + (b[0] - a[0]) * .55, my = a[1] + (b[1] - a[1]) * .55;
    g += `<path d="M${b[0]},${b[1]} L${c[0]},${c[1]}" stroke="${o.skin}" stroke-width="28" stroke-linecap="round" fill="none"/>`;
    g += `<path d="M${mx},${my} L${b[0]},${b[1]}" stroke="${o.skin}" stroke-width="30" stroke-linecap="round" fill="none"/>`;
    g += `<path d="M${a[0]},${a[1]} L${mx},${my}" stroke="${shade(col, -.25)}" stroke-width="48" stroke-linecap="round" fill="none" opacity=".35"/><path d="M${a[0]},${a[1]} L${mx},${my}" stroke="${col}" stroke-width="44" stroke-linecap="round" fill="none"/>`;
  }
  if (!opt.noHand) g += `<ellipse cx="${c[0]}" cy="${c[1]}" rx="17" ry="15" fill="${o.skin}"/>`;
  return g;
}
function person(o) {
  // o: x,y,scale, skin, hair, hairColor, shirt, collar, coat, eyes, mouth, faceDx, tilt, armsBack[], armsFront[], held (svg string drawn before front arms)
  const sc = o.scale || 1;
  let g = `<g transform="translate(${o.x},${o.y}) scale(${sc})">`;
  g += (o.armsBack || []).map(p => arm(o, p.pts, p)).join('');
  g += torso(o);
  const hs = o.headScale || .8;
  g += `<g transform="rotate(${o.tilt || 0} 0 -14) translate(0,-6) scale(${hs})">${head(o)}</g>`;
  g += o.held || '';
  g += (o.armsFront || []).map(p => arm(o, p.pts, p)).join('');
  g += o.overHand || '';
  return g + '</g>';
}
function glass(x, y, s = 1, fill = '#fbf8ef') {
  return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-22,-70 L22,-70 L18,0 L-18,0 Z" fill="rgba(255,255,255,.55)" stroke="#d6dcd8" stroke-width="2.5"/><path d="M-20,-46 L20,-46 L17,-3 L-17,-3 Z" fill="${fill}"/><path d="M-14,-62 L-12,-8" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/></g>`;
}
