"""Maakt img/kaart.svg, de tourkaart van Nederland met een stukje Duitsland en België.
Nodig: shapely en de Natural Earth geojson-bestanden (10m) in de map die je als argument meegeeft:
ne_10m_admin_0_countries, ne_10m_lakes, ne_10m_admin_1_states_provinces_lines, ne_10m_rivers_lake_centerlines.
De grenzen (KAART in site.js) moeten gelijk blijven aan WEST/OOST/ZUID/NOORD hieronder."""
import json, math, sys, os
from shapely.geometry import shape, box, mapping
from shapely.ops import unary_union
from shapely import affinity

GEO = sys.argv[1] if len(sys.argv) > 1 else '/tmp/geo'
UIT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(__file__), '..', 'img', 'kaart.svg')
WEST, OOST, ZUID, NOORD = 3.3, 7.6, 50.72, 53.58
KX = math.cos(math.radians((ZUID + NOORD) / 2))
B = 1000
S = B / ((OOST - WEST) * KX)
H = round((NOORD - ZUID) * S)

def proj(g):
    g = affinity.translate(g, -WEST, -NOORD)
    return affinity.scale(g, KX * S, -S, origin=(0, 0))

def lees(naam):
    return json.load(open(os.path.join(GEO, naam + '.geojson')))['features']

vak = box(WEST - .3, ZUID - .3, OOST + .3, NOORD + .3)
def pad(g, tol=.35):
    g = proj(g.intersection(vak)).simplify(tol, preserve_topology=True)
    d = []
    def ring(c):
        pts = list(c)
        if len(pts) < 2: return
        d.append('M' + ' L'.join(f'{x:.1f},{y:.1f}' for x, y in pts))
    def rec(g):
        t = g.geom_type
        if t == 'Polygon':
            ring(g.exterior.coords); [ring(i.coords) for i in g.interiors]; d[-1:] = [d[-1] + 'Z'] if d else d
        elif t == 'LineString': ring(g.coords)
        elif t in ('MultiPolygon', 'MultiLineString', 'GeometryCollection'):
            [rec(x) for x in g.geoms]
    rec(g)
    return ' '.join(d)

landen = {}
for f in lees('ne_10m_admin_0_countries'):
    a3 = f['properties'].get('ADM0_A3')
    if a3 in ('NLD', 'DEU', 'BEL', 'LUX', 'FRA'):
        landen[a3] = shape(f['geometry']).buffer(0)
nl = landen['NLD']
buur = unary_union([landen[k] for k in ('DEU', 'BEL', 'LUX', 'FRA')])
meren = unary_union([shape(f['geometry']).buffer(0) for f in lees('ne_10m_lakes') if shape(f['geometry']).intersects(vak)])
prov = unary_union([shape(f['geometry']) for f in lees('ne_10m_admin_1_states_provinces_lines')
                    if f['properties'].get('ADM0_A3') == 'NLD' and shape(f['geometry']).intersects(vak)])
rivs = unary_union([shape(f['geometry']) for f in lees('ne_10m_rivers_lake_centerlines')
                    if shape(f['geometry']).intersects(vak) and (f['properties'].get('scalerank') or 9) <= 9])
rivs = rivs.difference(meren)

import random
rnd = random.Random(1977)
kras = []
for _ in range(38):
    x, y = rnd.uniform(0, B), rnd.uniform(0, H)
    l, hoek = rnd.uniform(25, 160), rnd.uniform(-1.2, 1.2)
    x2, y2 = x + l * math.cos(hoek), y + l * math.sin(hoek)
    cx, cy = (x + x2) / 2 + rnd.uniform(-12, 12), (y + y2) / 2 + rnd.uniform(-12, 12)
    kras.append(f'<path d="M{x:.0f},{y:.0f} Q{cx:.0f},{cy:.0f} {x2:.0f},{y2:.0f}" stroke="{rnd.choice(["#fff6e0", "#fff6e0", "#2a1c10"])}" stroke-opacity="{rnd.uniform(.18, .45):.2f}" stroke-width="{rnd.uniform(.6, 1.6):.1f}" fill="none"/>')
spikkels = ''.join(f'<circle cx="{rnd.uniform(0, B):.0f}" cy="{rnd.uniform(0, H):.0f}" r="{rnd.uniform(.6, 2.2):.1f}" fill="#2a1c10" fill-opacity="{rnd.uniform(.15, .45):.2f}"/>' for _ in range(160))

svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {B} {H}" width="{B}" height="{H}">
<defs>
  <filter id="ruw" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter>
  <filter id="rand" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="3" seed="9"/><feDisplacementMap in="SourceGraphic" scale="22"/></filter>
  <filter id="korrel"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" seed="7"/><feColorMatrix values="0 0 0 0 .16  0 0 0 0 .11  0 0 0 0 .06  0 0 0 .7 -.22"/></filter>
  <filter id="vlek"><feTurbulence type="fractalNoise" baseFrequency=".005" numOctaves="4" seed="11"/><feColorMatrix values="0 0 0 0 .42  0 0 0 0 .28  0 0 0 0 .12  0 0 0 1.1 -.42"/></filter>
  <filter id="vlek2"><feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="2" seed="23"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 .97  0 0 0 0 .88  0 0 0 1.4 -.78"/></filter>
  <filter id="kring"><feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="9"/><feGaussianBlur stdDeviation="1.2"/></filter>
  <radialGradient id="vignet" cx="50%" cy="48%" r="72%"><stop offset="55%" stop-color="#3a2410" stop-opacity="0"/><stop offset="85%" stop-color="#3a2410" stop-opacity=".28"/><stop offset="100%" stop-color="#26170a" stop-opacity=".62"/></radialGradient>
  <linearGradient id="vouwV" x1="0" x2="1"><stop offset="0" stop-color="#2a1a0c" stop-opacity="0"/><stop offset=".46" stop-color="#2a1a0c" stop-opacity=".22"/><stop offset=".5" stop-color="#fff4dc" stop-opacity=".55"/><stop offset=".56" stop-color="#2a1a0c" stop-opacity=".1"/><stop offset="1" stop-color="#2a1a0c" stop-opacity="0"/></linearGradient>
  <linearGradient id="vouwH" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2a1a0c" stop-opacity="0"/><stop offset=".44" stop-color="#2a1a0c" stop-opacity=".2"/><stop offset=".5" stop-color="#fff4dc" stop-opacity=".5"/><stop offset=".57" stop-color="#2a1a0c" stop-opacity=".1"/><stop offset="1" stop-color="#2a1a0c" stop-opacity="0"/></linearGradient>
  <pattern id="arcering" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><line x1="0" y1="0" x2="0" y2="9" stroke="#6e5638" stroke-width="1.3" stroke-opacity=".4"/></pattern>
  <pattern id="golf" width="46" height="20" patternUnits="userSpaceOnUse"><path d="M2 12 q 5.5 -6 11 0 t 11 0" fill="none" stroke="#d9d2bd" stroke-width="1.4" stroke-opacity=".3"/></pattern>
</defs>
<rect width="{B}" height="{H}" fill="#5f6d7c"/>
<rect width="{B}" height="{H}" fill="url(#golf)"/>
<g filter="url(#ruw)">
  <path d="{pad(buur)}" fill="#c9b48c" stroke="#3a2a1a" stroke-width="2" stroke-linejoin="round"/>
  <path d="{pad(buur)}" fill="url(#arcering)"/>
  <path d="{pad(nl, .25)}" fill="#ecdfbd" stroke="#24170c" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="{pad(meren, .25)}" fill="#6a7887" stroke="#24170c" stroke-width="1.6"/>
  <path d="{pad(prov, .4)}" fill="none" stroke="#7a5f42" stroke-width="1.4" stroke-dasharray="2 6" stroke-linecap="round"/>
  <path d="{pad(rivs, .4)}" fill="none" stroke="#5a6e7e" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".85"/>
  <path d="{pad(nl.boundary.intersection(buur.buffer(.01)), .25)}" fill="none" stroke="#8e2a22" stroke-width="3" stroke-dasharray="14 6 3 6" stroke-linecap="round" stroke-opacity=".85"/>
</g>
<rect width="{B}" height="{H}" fill="#c89b52" opacity=".16" style="mix-blend-mode:multiply"/>
<rect width="{B}" height="{H}" filter="url(#vlek)"/>
<rect width="{B}" height="{H}" filter="url(#vlek2)" opacity=".5"/>
<g filter="url(#kring)" fill="none" stroke="#6b4417">
  <ellipse cx="{B*.80:.0f}" cy="{H*.86:.0f}" rx="88" ry="84" stroke-width="5" stroke-opacity=".28"/>
  <ellipse cx="{B*.80:.0f}" cy="{H*.86:.0f}" rx="80" ry="77" stroke-width="2" stroke-opacity=".18"/>
  <ellipse cx="{B*.13:.0f}" cy="{H*.20:.0f}" rx="60" ry="56" stroke-width="4" stroke-opacity=".2"/>
</g>
<rect x="{B/2-30:.0f}" y="0" width="60" height="{H}" fill="url(#vouwV)"/>
<rect x="0" y="{H*.5-30:.0f}" width="{B}" height="60" fill="url(#vouwH)"/>
<rect x="0" y="{H*.25-24:.0f}" width="{B}" height="48" fill="url(#vouwH)" opacity=".55"/>
<rect x="0" y="{H*.75-24:.0f}" width="{B}" height="48" fill="url(#vouwH)" opacity=".55"/>
{''.join(kras)}
{spikkels}
<rect width="{B}" height="{H}" filter="url(#korrel)" opacity=".55"/>
<rect width="{B}" height="{H}" fill="url(#vignet)"/>
<rect x="-6" y="-6" width="{B+12}" height="{H+12}" fill="none" stroke="#e6d9b8" stroke-width="30" filter="url(#rand)"/>
</svg>"""
open(UIT, 'w').write(svg)
print(UIT, B, H, round(len(svg) / 1024), 'kB', 'S=', S, 'KX=', KX)
