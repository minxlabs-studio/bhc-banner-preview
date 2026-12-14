#!/usr/bin/env python3
"""BHC ESG banner artwork v109: NET ZERO globe, concentric orbits, value-chain badges.
Pure vector SVG (text converted to outlines, SF Pro). Map: Natural Earth 10m, Vietnam point of view
(ne_10m_admin_0_countries_vnm) incl. QĐ. Hoàng Sa + QĐ. Trường Sa. Public domain.
usage: gen.py a|b out.svg   (a = BHC greens only, b = accent badges like the reference poster)"""
import json, math, sys, random
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

V = sys.argv[1]; OUT = sys.argv[2]
W, H = 1200, 700
CX, CY, R = 610, 350, 220
LON0, LAT0 = 92, 16
G = json.load(open('geo.json'))
FONTS = {'r': TTFont('sfr.woff2'), 'b': TTFont('sfb.woff2')}

def text(s, x, y, size, w='b', anchor='middle', track=0.0):
    f = FONTS[w]; gs = f.getGlyphSet(); cmap = f.getBestCmap(); upm = f['head'].unitsPerEm
    sc = size / upm; names = [cmap.get(ord(c), '.notdef') for c in s]
    adv = [gs[n].width * sc + track * size for n in names]
    tw = sum(adv) - (track * size if s else 0)
    x0 = x - tw / 2 if anchor == 'middle' else (x - tw if anchor == 'end' else x)
    d = ''; cx = x0
    for n, a in zip(names, adv):
        pen = SVGPathPen(gs)
        gs[n].draw(TransformPen(pen, (sc, 0, 0, -sc, cx, y)))
        d += pen.getCommands(); cx += a
    return d, tw

def proj(lon, lat):
    l, p, l0, p0 = map(math.radians, (lon, lat, LON0, LAT0))
    x = math.cos(p) * math.sin(l - l0)
    y = math.cos(p0) * math.sin(p) - math.sin(p0) * math.cos(p) * math.cos(l - l0)
    z = math.sin(p0) * math.sin(p) + math.cos(p0) * math.cos(p) * math.cos(l - l0)
    if z < 0:
        n = math.hypot(x, y) or 1; x, y = x / n, y / n
    return CX + x * R, CY - y * R, z

def ringpath(pts):
    P = [proj(a, b) for a, b in pts]
    if max(p[2] for p in P) <= 0: return ''
    return 'M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y, _ in P) + 'Z'

def arc(r, a0, a1):
    p = lambda a: (CX + r * math.cos(math.radians(a)), CY + r * math.sin(math.radians(a)))
    (x0, y0), (x1, y1) = p(a0), p(a1)
    return f'M{x0:.1f} {y0:.1f}A{r} {r} 0 {1 if (a1 - a0) % 360 > 180 else 0} 1 {x1:.1f} {y1:.1f}'

rnd = random.Random(109)
o = []
A = o.append
A(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">')
A('''<defs>
<radialGradient id="ocean" cx=".40" cy=".36" r=".72"><stop offset="0" stop-color="#2E9C4A"/><stop offset=".6" stop-color="#127E3E"/><stop offset="1" stop-color="#075A2C"/></radialGradient>
<linearGradient id="landg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D6EC9E"/><stop offset=".45" stop-color="#A9D467"/><stop offset="1" stop-color="#6DAE45"/></linearGradient>
<radialGradient id="shade" cx=".36" cy=".30" r=".85"><stop offset=".45" stop-color="#03331A" stop-opacity="0"/><stop offset="1" stop-color="#03331A" stop-opacity=".55"/></radialGradient>
<radialGradient id="halo" cx=".5" cy=".5" r=".5"><stop offset=".72" stop-color="#C8F08A" stop-opacity=".28"/><stop offset="1" stop-color="#C8F08A" stop-opacity="0"/></radialGradient>
<linearGradient id="lg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0F8A44"/><stop offset=".5" stop-color="#54A147"/><stop offset="1" stop-color="#91C749"/></linearGradient>
<linearGradient id="txt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9FFC8" stop-opacity=".62"/><stop offset="1" stop-color="#E9FFC8" stop-opacity=".30"/></linearGradient>
<filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="glow2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="sh" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#03331A" flood-opacity=".45"/></filter>
''' + f'<clipPath id="cp"><circle cx="{CX}" cy="{CY}" r="{R}"/></clipPath>')
# badge gradients
BADGE_COL = {
 'a': {'AGRIC': ('#91C749', '#0F8A44'), 'PROC': ('#B5DB6E', '#54A147'), 'COMC': ('#54A147', '#0A6B35')},
 'b': {'AGRIC': ('#91C749', '#0F8A44'), 'PROC': ('#FFB347', '#E8541E'), 'COMC': ('#4FA8F0', '#1B4FB5')},
}[V]
for k, (c0, c1) in BADGE_COL.items():
    A(f'<radialGradient id="bg{k}" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="{c0}"/><stop offset="1" stop-color="{c1}"/></radialGradient>')
A('<radialGradient id="bgs" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#DDF0BE"/></radialGradient>')
A('<linearGradient id="fadeg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".12" stop-color="#fff"/><stop offset=".88" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>'+f'<mask id="fade" maskUnits="userSpaceOnUse" x="0" y="0" width="{W}" height="{H}"><rect width="{W}" height="{H}" fill="url(#fadeg)"/></mask>')
A('</defs>')
A('<g mask="url(#fade)">')

# ---- concentric orbit system (behind globe)
O1, O2, O3 = R + 95, R + 172, R + 262
A('<g fill="none" stroke="#E9FFC8">')
for rr, op, w, dash in [(R + 48, .22, 1, ''), (R + 64, .35, 1, '2 7'), (O1, .30, 1.2, ''), (O1 + 22, .14, 1, ''),
                        (O2, .28, 1.2, ''), (O2 + 26, .12, 1, '3 9'), (O3, .22, 1.1, ''), (O3 + 40, .10, 1, '')]:
    A(f'<circle cx="{CX}" cy="{CY}" r="{rr}" stroke-opacity="{op}" stroke-width="{w}"' + (f' stroke-dasharray="{dash}"' if dash else '') + '/>')
A('</g>')
# bright comet arcs on orbits
A('<g fill="none" stroke="#E9FFC8" stroke-linecap="round" filter="url(#glow)">')
for rr, a0, a1, w in [(O1, 200, 250, 2.2), (O1, 20, 70, 2.2), (O2, 150, 185, 2), (O2, 300, 335, 2), (O3, 352, 15, 1.8), (R + 48, 110, 160, 1.6), (R + 48, 290, 330, 1.6)]:
    A(f'<path d="{arc(rr, a0, a1)}" stroke-width="{w}" stroke-opacity=".9"/>')
A('</g>')
# glowing dots on orbits
A('<g fill="#D9F7A6" filter="url(#glow)">')
for rr in (O1, O1 + 22, O2, O2 + 26, O3, O3 + 40, R + 64):
    for _ in range(4):
        a = rnd.uniform(0, 2 * math.pi); x, y = CX + rr * math.cos(a), CY + rr * math.sin(a)
        if 6 < y < H - 6 and 6 < x < W - 6:
            A(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{rnd.uniform(2.6, 4.2):.1f}"/>')
A('</g>')

A('</g>')
# ---- globe
A(f'<circle cx="{CX}" cy="{CY}" r="{R + 40}" fill="url(#halo)"/>')
A(f'<circle cx="{CX}" cy="{CY}" r="{R}" fill="url(#ocean)" filter="url(#sh)"/>')
A('<g clip-path="url(#cp)">')
# graticule
gr = []
for lon in range(0, 360, 20):
    pts = [proj(lon, la) for la in range(-90, 91, 3)]
    seg = ''; on = False
    for x, y, z in pts:
        if z > 0: seg += ('L' if on else 'M') + f'{x:.1f} {y:.1f}'; on = True
        else: on = False
    gr.append(seg)
for la in range(-60, 61, 20):
    pts = [proj(lo, la) for lo in range(0, 361, 3)]
    seg = ''; on = False
    for x, y, z in pts:
        if z > 0: seg += ('L' if on else 'M') + f'{x:.1f} {y:.1f}'; on = True
        else: on = False
    gr.append(seg)
A(f'<path d="{"".join(gr)}" fill="none" stroke="#E9FFC8" stroke-opacity=".14" stroke-width="1"/>')
A(f'<path d="{"".join(ringpath(r) for r in G["land"])}" fill="url(#landg)" fill-opacity=".92"/>')
A(f'<path d="{"".join(ringpath(r) for r in G["vn"])}" fill="#FFFFFF" stroke="#FFFFFF" stroke-width=".9" stroke-linejoin="round"/>')
A(f'<circle cx="{CX}" cy="{CY}" r="{R}" fill="url(#shade)"/>')
A('</g>')

# islands markers + labels (Vietnam sovereignty, Natural Earth VNM view)
for (lon, lat), name, dx, dy, anc in [((112.0, 16.5), 'QĐ. Hoàng Sa', 10, -6, 'start'), ((114.4, 10.2), 'QĐ. Trường Sa', 10, 12, 'start')]:
    x, y, _ = proj(lon, lat)
    A(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="7" fill="none" stroke="#FFFFFF" stroke-opacity=".85" stroke-width="1.2"/>')
    d, _ = text(name, x + dx, y + dy, 13, 'b', anc)
    A(f'<path d="{d}" fill="#FFFFFF" fill-opacity=".95"/>')

# rim + highlight
A(f'<circle cx="{CX}" cy="{CY}" r="{R}" fill="none" stroke="#F2FFD9" stroke-opacity=".7" stroke-width="1.6"/>')
A(f'<path d="{arc(R - 10, 200, 262)}" fill="none" stroke="#FFFFFF" stroke-opacity=".45" stroke-width="4" stroke-linecap="round" filter="url(#glow)"/>')
# inner bright ring with gaps (like poster)
A('<g fill="none" stroke="#F2FFD9" stroke-linecap="round" filter="url(#glow)">')
for a0, a1 in [(-62, 48), (66, 160), (176, 284)]:
    A(f'<path d="{arc(R + 20, a0, a1)}" stroke-width="3.2" stroke-opacity=".9"/>')
A('</g>')

# NET ZERO, sunk into the globe
d1, w1 = text('NET', CX, CY - 2, 126, 'b', track=0.04)
d2, w2 = text('ZERO', CX, CY + 112, 126, 'b', track=0.04)
A(f'<path d="{d1}{d2}" fill="url(#txt)" stroke="#FFFFFF" stroke-opacity=".55" stroke-width="1.4"/>')
# two leaves above NET
def leaf(x, y, s, rot, filled):
    return (f'<g transform="translate({x} {y}) rotate({rot}) scale({s})">'
            f'<path d="M0 0 C-14 -14 -14 -40 0 -56 C14 -40 14 -14 0 0Z" fill="{"#E9FFC8" if filled else "none"}" fill-opacity=".55" stroke="#FFFFFF" stroke-opacity=".85" stroke-width="2"/>'
            f'<path d="M0 -2 V-46" stroke="#FFFFFF" stroke-opacity=".7" stroke-width="1.6" fill="none"/></g>')
A(leaf(CX - 6, CY - 120, .95, -38, False))
A(leaf(CX + 6, CY - 120, 1.1, 40, True))

# ---- badges
def badge(name, ang, rr, big):
    x = CX + rr * math.cos(math.radians(ang)); y = CY + rr * math.sin(math.radians(ang))
    br = 60 if big else 33
    A(f'<g transform="translate({x:.1f} {y:.1f})">')
    A(f'<circle r="{br + 16}" fill="#E9FFC8" fill-opacity=".10"/>')
    if big:
        A(f'<circle r="{br + 10}" fill="none" stroke="#E9FFC8" stroke-opacity=".35" stroke-width="1"/>')
        # tick band (lower right) like the poster
        ticks = ''
        for t in range(0, 23):
            a = math.radians(-10 + t * 4.5)
            ticks += f'M{(br + 4) * math.cos(a):.1f} {(br + 4) * math.sin(a):.1f}L{(br + 12) * math.cos(a):.1f} {(br + 12) * math.sin(a):.1f}'
        A(f'<path d="{ticks}" stroke="#E9FFC8" stroke-opacity=".8" stroke-width="1.6"/>')
        A(f'<circle r="{br}" fill="url(#bg{name})" filter="url(#sh)"/>')
        A(f'<circle r="{br}" fill="none" stroke="#FFFFFF" stroke-width="3.5" filter="url(#glow)"/>')
        A(f'<circle r="{br - 9}" fill="none" stroke="#FFFFFF" stroke-opacity=".45" stroke-width="1"/>')
        A(f'<path d="M{-br * .62:.1f} {-br * .42:.1f}A{br * .78} {br * .78} 0 0 1 {br * .2:.1f} {-br * .74:.1f}" fill="none" stroke="#FFFFFF" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/>')
        d, _ = text(name, 0, 9, 25, 'b', track=0.02)
        A(f'<path d="{d}" fill="#FFFFFF"/>')
        A(f'<ellipse cx="0" cy="25" rx="17" ry="4.5" fill="none" stroke="#FFFFFF" stroke-opacity=".5" stroke-width="1.2"/>')
    else:
        A(f'<circle r="{br + 6}" fill="none" stroke="#D9F7A6" stroke-width="2" stroke-dasharray="3 4" filter="url(#glow)"/>')
        A(f'<circle r="{br}" fill="url(#bgs)" filter="url(#sh)"/>')
        A(f'<circle r="{br}" fill="none" stroke="url(#lg)" stroke-width="3"/>')
        fs = 9.6 if len(name) > 6 else (11 if len(name) > 5 else 12.5)
        d, _ = text(name, 0, fs * .36, fs, 'b', track=0.03)
        A(f'<path d="{d}" fill="#0F6B35"/>')
    A('</g>')

badge('AGTECH', 236, O1, False)
badge('FOODTECH', 141, O1, False)
badge('ESG', -6, O1, False)
badge('FINTECH', 52, O1, False)
badge('AGRIC', 188, O2, True)
badge('PROC', -30, O2, True)
badge('COMC', 19, O3, True)
A('</svg>')
open(OUT, 'w').write('\n'.join(o))
print(OUT, sum(len(x) for x in o) // 1024, 'KB')
