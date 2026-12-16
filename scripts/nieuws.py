#!/usr/bin/env python3
"""Haalt de laatste Sex Pistols-nieuwskoppen op via Google Nieuws (RSS)
en schrijft ze naar nieuws.json. Draait elke dag via GitHub Actions
(.github/workflows/nieuws.yml). De site toont alleen kop, bron en datum
en linkt door naar het oorspronkelijke artikel.

Zelf testen: python3 scripts/nieuws.py
"""
import email.utils
import json
import re
import sys
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from pathlib import Path

# Zoekopdrachten: de band, de (ex-)leden en het album.
# Steve Jones en Paul Cook zijn veelvoorkomende namen, die zoeken we
# alleen in combinatie met "Sex Pistols".
ZOEKEN = [
    '"Sex Pistols"',
    '"John Lydon" OR "Johnny Rotten" OR "Glen Matlock" OR "Sid Vicious" OR "Malcolm McLaren"',
    '"Never Mind the Bollocks"',
    '("Steve Jones" OR "Paul Cook" OR "Frank Carter") "Sex Pistols"',
]
# Een kop telt alleen mee als een van deze woorden erin staat.
RELEVANT = re.compile(r'pistols|lydon|rotten|matlock|sid vicious|mclaren|bollocks|steve jones|paul cook|frank carter', re.I)
FEEDS = {
    'nl': ('nl', 'NL', 'NL:nl'),
    'en': ('en-GB', 'GB', 'GB:en'),
    'de': ('de', 'DE', 'DE:de'),
}
MAX = 12         # aantal koppen op de site (gelijk voor alle talen)
UIT = Path(__file__).resolve().parent.parent / 'nieuws.json'


def haal(zoek, hl, gl, ceid):
    url = 'https://news.google.com/rss/search?' + urllib.parse.urlencode(
        {'q': zoek, 'hl': hl, 'gl': gl, 'ceid': ceid})
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (prettyvacant.nl nieuws)'})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()


def lees(*xml_bronnen):
    items = []
    its = [it for xb in xml_bronnen for it in ET.fromstring(xb).iter('item')]
    for it in its:
        titel = (it.findtext('title') or '').strip()
        link = (it.findtext('link') or '').strip()
        bron = (it.findtext('source') or '').strip()
        datum = it.findtext('pubDate') or ''
        if not titel or not link.startswith('https://'):
            continue
        # Google zet " - Bron" achter de kop; die halen we eraf.
        if bron and titel.endswith(' - ' + bron):
            titel = titel[: -len(' - ' + bron)].strip()
        elif not bron and ' - ' in titel:
            titel, bron = titel.rsplit(' - ', 1)
        # Alleen berichten waar de band, een (ex-)lid of het album in de kop staat.
        if not RELEVANT.search(titel):
            continue
        try:
            d = email.utils.parsedate_to_datetime(datum).astimezone(timezone.utc)
        except Exception:
            continue
        items.append({'titel': titel, 'bron': bron, 'link': link,
                      'datum': d.strftime('%Y-%m-%d')})
    items.sort(key=lambda x: x['datum'], reverse=True)
    uniek, gezien = [], set()
    for x in items:
        sleutel = re.sub(r'\W+', '', x['titel'].lower())[:60]
        if sleutel in gezien:
            continue
        gezien.add(sleutel)
        uniek.append(x)
    return uniek


def main():
    oud = {}
    if UIT.exists():
        try:
            oud = json.loads(UIT.read_text(encoding='utf-8'))
        except Exception:
            oud = {}
    per_taal = {}
    for taal, (hl, gl, ceid) in FEEDS.items():
        try:
            per_taal[taal] = lees(*[haal(z, hl, gl, ceid) for z in ZOEKEN])
        except Exception as e:
            print(f'{taal}: ophalen mislukt ({e}), oude koppen blijven staan', file=sys.stderr)
            per_taal[taal] = None
    # Alle talen krijgen dezelfde lijst: de nieuwste koppen uit de
    # Nederlandse, Engelse en Duitse feeds samen. Lukt een feed niet,
    # dan tellen de oude koppen mee zodat er niets wegvalt.
    samen = []
    for taal in FEEDS:
        lijst = per_taal[taal]
        samen += lijst if lijst is not None else oud.get(taal, [])
    samen.sort(key=lambda x: x['datum'], reverse=True)
    gedeeld, links, koppen = [], set(), set()
    for x in samen:
        sleutel = re.sub(r'\W+', '', x['titel'].lower())[:60]
        if x['link'] in links or sleutel in koppen:
            continue
        links.add(x['link']); koppen.add(sleutel)
        gedeeld.append(x)
    gedeeld = gedeeld[:MAX]
    uit = {'bijgewerkt': oud.get('bijgewerkt')}
    veranderd = False
    for taal in FEEDS:
        uit[taal] = gedeeld
        if uit[taal] != oud.get(taal):
            veranderd = True
    if veranderd or not uit['bijgewerkt']:
        uit['bijgewerkt'] = datetime.now(timezone.utc).strftime('%Y-%m-%d')
    UIT.write_text(json.dumps(uit, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    print(f'{len(gedeeld)} koppen, gelijk voor ' + ', '.join(FEEDS))


if __name__ == '__main__':
    main()
