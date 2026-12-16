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
NAMEN_EN_RUIS = set("""
sex pistols pistol never mind bollocks here band punk
with from after their about over into this that what when will have been
were they them your just more than news year years still says said
voor naar door over zijn hebben heeft werd wordt deze niet maar nieuwe nieuw
eine einer einem einen nach über sind wird wurde haben ihre neue neuen nicht
""".split())

# Hetzelfde begrip in het Engels, Nederlands en Duits telt als één woord,
# zodat ook een Duitse en een Engelse kop over hetzelfde verhaal herkend
# worden. Een woord hoeft het stukje alleen te bevatten ('bandwohnung').
BEGRIPPEN = {
    'ZIEK': ['hospital', 'krankenhaus', 'klinik', 'ziekenhuis', 'notfall',
             'illness', 'krankheit', 'erkrank', 'ziek', 'ill', 'sorge', 'health'],
    'AFGEZEGD': ['cancel', 'absag', 'abgesagt', 'afgelast', 'afgezegd',
                 'postpone', 'verschob', 'uitgesteld', 'unterbrech', 'scrap'],
    'OPTREDEN': ['concert', 'konzert', 'show', 'gig', 'tour', 'optreden'],
    'GITARIST': ['guitar', 'gitar'],
    'WONING': ['flat', 'apartment', 'wohnung', 'woning', 'appartement', 'house'],
    'STUDIO': ['studio', 'hub', 'bühne', 'buhne', 'podium', 'artists', 'space'],
    'BASSIST': ['bass'],
    'ZANGER': ['singer', 'sänger', 'zanger', 'frontman', 'vocal'],
}


def woorden(titel):
    uit = set()
    for x in re.findall(r'[a-zà-ÿß0-9]+', titel.lower()):
        begrip = next((k for k, delen in BEGRIPPEN.items()
                       if any(d in x if len(d) > 3 else x == d for d in delen)), None)
        if begrip:
            uit.add(begrip)
        elif (len(x) >= 4 or x.isdigit()) and x not in NAMEN_EN_RUIS:
            # Eerste 6 letters: 'lydons' en 'lydon' tellen als hetzelfde.
            uit.add(x[:6])
    return uit


def zelfde_verhaal(a, b):
    """Twee berichten gaan over hetzelfde als ze binnen 3 dagen
    verschenen en minstens twee kenmerkende woorden delen."""
    da = datetime.strptime(a['datum'], '%Y-%m-%d')
    db = datetime.strptime(b['datum'], '%Y-%m-%d')
    dagen = abs((da - db).days)
    if dagen > 3:
        return False
    samen = woorden(a['titel']) & woorden(b['titel'])
    if len(samen) >= 2:
        return True
    # Rond dezelfde dag is één specifiek woord genoeg ('birmingham', 'woning').
    return dagen <= 1 and bool(samen - ALGEMEEN)


# Begrippen die in veel verschillende verhalen voorkomen.
ALGEMEEN = {'ZIEK', 'AFGEZEGD', 'OPTREDEN', 'GITARIST', 'BASSIST', 'ZANGER', 'STUDIO'}

def haal(zoek, hl, gl, ceid):
    url = 'https://news.google.com/rss/search?' + urllib.parse.urlencode(
        {'q': zoek, 'hl': hl, 'gl': gl, 'ceid': ceid})
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (prettyvacant.nl nieuws)'})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()


def vertaal(tekst, naar):
    """Vertaalt een kop met Google Translate. Geeft (vertaling, brontaal)
    terug, of None als het niet lukt; dan blijft de originele kop staan."""
    url = 'https://translate.googleapis.com/translate_a/single?' + urllib.parse.urlencode(
        {'client': 'gtx', 'sl': 'auto', 'tl': naar, 'dt': 't', 'q': tekst})
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (prettyvacant.nl nieuws)'})
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            j = json.loads(r.read().decode('utf-8'))
        uit = ''.join(deel[0] for deel in j[0] if deel and deel[0]).strip()
        # Bandnamen niet vertalen ('de Pistolen').
        uit = re.sub(r'\bPistolen\b', 'Pistols', uit)
        return (uit or tekst), (j[2] if len(j) > 2 else None)
    except Exception as e:
        print(f'vertalen mislukt ({e}): {tekst[:60]}', file=sys.stderr)
        return None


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
        # Er is ook een worstelaar die Sid Vicious heet; die willen we niet.
        if re.search(r'sid vicious', titel, re.I) and not re.search(
                r'pistol|punk|nancy|bass|my way', titel, re.I):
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
        if lijst is None:
            lijst = [dict(x, titel=x.get('origineel', x['titel'])) for x in oud.get(taal, [])]
        samen += lijst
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
        # Een kop als alleen "Sex Pistols" zegt niets, die slaan we over.
        if len(woorden(x['titel'])) < 2:
            continue
        dubbel = any(zelfde_verhaal(x, y) for y in gezien)
        gezien.append(x)
        if not dubbel:
            gedeeld.append(x)
    gedeeld = gedeeld[:MAX]
    # Elke taal krijgt dezelfde berichten, met de kop vertaald in de taal
    # van de pagina. De link blijft naar het artikel in de originele taal.
    # Vertalingen van eerdere dagen hergebruiken we (op link).
    eerder = {taal: {x['link']: x for x in oud.get(taal, []) if x.get('origineel')}
              for taal in FEEDS}
    uit = {'bijgewerkt': oud.get('bijgewerkt')}
    veranderd = False
    for taal in FEEDS:
        lijst = []
        for x in gedeeld:
            origineel = x.get('origineel', x['titel'])
            vorig = eerder[taal].get(x['link'])
            if vorig and vorig['origineel'] == origineel and vorig.get('vertaald'):
                titel, gelukt = re.sub(r'\bPistolen\b', 'Pistols', vorig['titel']), True
            else:
                v = vertaal(origineel, taal)
                titel, gelukt = (v[0], True) if v else (origineel, False)
            lijst.append({'titel': titel, 'origineel': origineel, 'vertaald': gelukt,
                          'bron': x['bron'], 'link': x['link'], 'datum': x['datum']})
        uit[taal] = lijst
        if uit[taal] != oud.get(taal):
            veranderd = True
    if veranderd or not uit['bijgewerkt']:
        uit['bijgewerkt'] = datetime.now(timezone.utc).strftime('%Y-%m-%d')
    UIT.write_text(json.dumps(uit, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    print(f'{len(gedeeld)} koppen, gelijk voor ' + ', '.join(FEEDS))


if __name__ == '__main__':
    main()
