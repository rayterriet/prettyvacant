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

svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {B} {H}" width="{B}" height="{H}">
<defs>
  <filter id="ruw" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter>
  <filter id="korrel"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="3" seed="7"/><feColorMatrix values="0 0 0 0 .1  0 0 0 0 .08  0 0 0 0 .06  0 0 0 .55 -.2"/></filter>
  <filter id="vlek"><feTurbulence type="fractalNoise" baseFrequency=".006" numOctaves="3" seed="11"/><feColorMatrix values="0 0 0 0 .45  0 0 0 0 .33  0 0 0 0 .18  0 0 0 .5 -.12"/></filter>
  <pattern id="arcering" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><line x1="0" y1="0" x2="0" y2="9" stroke="#8f8370" stroke-width="1.3" stroke-opacity=".45"/></pattern>
  <pattern id="golf" width="46" height="20" patternUnits="userSpaceOnUse"><path d="M2 12 q 5.5 -6 11 0 t 11 0" fill="none" stroke="#5d7680" stroke-width="1.4" stroke-opacity=".35"/></pattern>
</defs>
<rect width="{B}" height="{H}" fill="#b8c6c3"/>
<rect width="{B}" height="{H}" fill="url(#golf)"/>
<g filter="url(#ruw)">
  <path d="{pad(buur)}" fill="#ddd2b9" stroke="#3a332b" stroke-width="2" stroke-linejoin="round"/>
  <path d="{pad(buur)}" fill="url(#arcering)"/>
  <path d="{pad(nl, .25)}" fill="#f4ecd6" stroke="#1a1714" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="{pad(meren, .25)}" fill="#b8c6c3" stroke="#1a1714" stroke-width="1.6"/>
  <path d="{pad(prov, .4)}" fill="none" stroke="#6b6155" stroke-width="1.4" stroke-dasharray="2 6" stroke-linecap="round"/>
  <path d="{pad(rivs, .4)}" fill="none" stroke="#5d7a86" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".8"/>
  <path d="{pad(nl.boundary.intersection(buur.buffer(.01)), .25)}" fill="none" stroke="#1a1714" stroke-width="3.2" stroke-dasharray="14 6 3 6" stroke-linecap="round"/>
</g>
<rect width="{B}" height="{H}" filter="url(#vlek)" opacity=".55"/>
<rect width="{B}" height="{H}" filter="url(#korrel)" opacity=".35"/>
</svg>'''
open(UIT, 'w').write(svg)
print(UIT, B, H, round(len(svg) / 1024), 'kB', 'S=', S, 'KX=', KX)
