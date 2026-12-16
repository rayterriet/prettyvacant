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


# Woorden die in bijna elke kop staan of niets over het verhaal zeggen.
# Wat overblijft gebruiken we om hetzelfde bericht van verschillende
# bronnen te herkennen.
NAMEN_EN_RUIS = set("""
sex pistols john lydon johnny rotten steve jones paul cook glen matlock sid
vicious frank carter malcolm mclaren never mind bollocks here band punk
with from after their about over into this that what when will have been
were they them your just more than news live gig gigs year years
voor naar door over zijn hebben heeft werd wordt deze niet maar nieuwe nieuw
eine einer einem einen nach über sind wird wurde haben ihre neue neuen nicht
""".split())


def woorden(titel):
    w = re.findall(r'[a-zà-ÿß0-9]+', titel.lower())
    # Eerste 6 letters, zodat 'concert' en 'concerts' of 'hospital' en
    # 'hospitalized' als hetzelfde woord tellen.
    return {x[:6] for x in w if (len(x) >= 4 or x.isdigit()) and x not in NAMEN_EN_RUIS}


def zelfde_verhaal(a, b):
    """Twee koppen gaan over hetzelfde als ze minstens twee
    kenmerkende woorden delen (bijv. 'pistol house', 'london flat')."""
    return len(woorden(a) & woorden(b)) >= 2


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
    # Hetzelfde verhaal van meerdere bronnen tonen we maar één keer:
    # de nieuwste kop blijft staan, de rest valt weg.
    # We vergelijken ook met koppen die al wegvielen, zodat een verhaal
    # dat steeds anders verwoord wordt toch als één bericht telt.
    gedeeld, gezien, links = [], [], set()
    for x in samen:
        if x['link'] in links:
            continue
        links.add(x['link'])
        dubbel = any(zelfde_verhaal(x['titel'], t) for t in gezien)
        gezien.append(x['titel'])
        if not dubbel:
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
