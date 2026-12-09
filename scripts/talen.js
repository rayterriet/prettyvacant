#!/usr/bin/env node
/* Pretty Vacant, vindbaarheid.

   index.html is de Nederlandse pagina en het origineel. Dit script maakt daaruit:
   - en/index.html en de/index.html, met de teksten uit site.js al in de pagina,
     zodat Google de Engelse en Duitse site als eigen pagina's kent;
   - de lijst met komende optredens als vaste gegevens voor Google (MusicEvent),
     uit de TOUR in gegevens.js, in alle drie de pagina's;
   - de taalverwijzingen (hreflang) in de kop van elke pagina;
   - sitemap.xml met de datum van vandaag.

   Draait vanzelf op GitHub (.github/workflows/talen.yml) na elke wijziging en elke nacht.
   Zelf draaien: node scripts/talen.js
   Pas de Engelse of Duitse pagina dus nooit los aan: die wordt steeds opnieuw gemaakt. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const MAP = path.join(__dirname, '..');
const lees = (f) => fs.readFileSync(path.join(MAP, f), 'utf8');
const SITE = 'https://prettyvacant.nl';
const TALEN = ['nl', 'en', 'de'];
const URL = { nl: SITE + '/', en: SITE + '/en/', de: SITE + '/de/' };

/* ---------- Gegevens en teksten inlezen ---------- */
const ctx = {};
vm.createContext(ctx);
vm.runInContext(lees('gegevens.js') + '\n;this.TOUR = TOUR;', ctx);
const TOUR = ctx.TOUR || [];

const siteJs = lees('site.js');
const begin = siteJs.indexOf('var TEKSTEN = {');
const eind = siteJs.indexOf('\n  };', begin);
if (begin < 0 || eind < 0) throw new Error('TEKSTEN niet gevonden in site.js');
const TEKSTEN = vm.runInNewContext('(' + siteJs.slice(begin + 'var TEKSTEN = '.length, eind + 4) + ')');
const T = (taal, k) => (TEKSTEN[taal][k] != null ? TEKSTEN[taal][k] : TEKSTEN.nl[k]);
const V = (taal, obj, veld) => {
  if (taal === 'de' && obj[veld + '_de']) return obj[veld + '_de'];
  if ((taal === 'en' || taal === 'de') && obj[veld + '_en']) return obj[veld + '_en'];
  return obj[veld];
};

/* ---------- Kopteksten per taal ---------- */
const KOP = {
  nl: {
    lang: 'nl', locale: 'nl_NL',
    title: 'Pretty Vacant | Sex Pistols tribute band',
    description: 'Pretty Vacant is een Sex Pistols tributeband. Vier muzikanten spelen de punkklassiekers van de Sex Pistols live, 50 jaar na Never Mind the Bollocks. Tourdata, video, riders en boekingen.',
    ogDescription: "50 years of Never Mind the Bollocks. Tourdata, video's en boekingen.",
    keywords: 'Sex Pistols tribute, Sex Pistols tributeband, punk tributeband, Pretty Vacant, Never Mind the Bollocks, punkband boeken',
    band: 'Sex Pistols tribute band uit Nederland.',
    h1: 'Pretty Vacant, Sex Pistols tribute band',
    event: 'Pretty Vacant speelt de nummers van de Sex Pistols live, met het complete album Never Mind the Bollocks.',
  },
  en: {
    lang: 'en-GB', locale: 'en_GB',
    title: 'Pretty Vacant | Sex Pistols tribute band',
    description: 'Pretty Vacant is a Sex Pistols tribute band from the Netherlands. Four musicians play the punk classics of the Sex Pistols live, 50 years after Never Mind the Bollocks. Tour dates, video, riders and booking.',
    ogDescription: '50 years of Never Mind the Bollocks. Tour dates, videos and booking.',
    keywords: 'Sex Pistols tribute, Sex Pistols tribute band, punk tribute band, Pretty Vacant, Never Mind the Bollocks, book a punk band',
    band: 'Sex Pistols tribute band from the Netherlands.',
    h1: 'Pretty Vacant, Sex Pistols tribute band',
    event: 'Pretty Vacant plays the songs of the Sex Pistols live, including the complete Never Mind the Bollocks album.',
  },
  de: {
    lang: 'de', locale: 'de_DE',
    title: 'Pretty Vacant | Sex Pistols Tribute Band',
    description: 'Pretty Vacant ist eine Sex Pistols Tribute Band aus den Niederlanden. Vier Musiker spielen die Punk-Klassiker der Sex Pistols live, 50 Jahre nach Never Mind the Bollocks. Tourdaten, Video, Rider und Booking.',
    ogDescription: '50 Jahre Never Mind the Bollocks. Tourdaten, Videos und Booking.',
    keywords: 'Sex Pistols Tribute, Sex Pistols Tribute Band, Punk Tribute Band, Pretty Vacant, Never Mind the Bollocks, Punkband buchen',
    band: 'Sex Pistols Tribute Band aus den Niederlanden.',
    h1: 'Pretty Vacant, Sex Pistols Tribute Band',
    event: 'Pretty Vacant spielt die Songs der Sex Pistols live, mit dem kompletten Album Never Mind the Bollocks.',
  },
};

/* ---------- Hulpjes ---------- */
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const vervangTussen = (html, naam, inhoud) => {
  const re = new RegExp('(<!-- ' + naam + ':begin[^>]*-->)[\\s\\S]*?(<!-- ' + naam + ':end -->)');
  if (!re.test(html)) throw new Error('Markering ' + naam + ' niet gevonden in index.html');
  return html.replace(re, (m, a, b) => a + '\n' + inhoud + (inhoud ? '\n' : '') + b);
};
const zetAttr = (html, re, waarde) => {
  if (!re.test(html)) throw new Error('Niet gevonden: ' + re);
  return html.replace(re, (m, a, b) => a + esc(waarde) + b);
};
const vandaag = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Amsterdam' }));
const vandaagStr = vandaag.getFullYear() + '-' + String(vandaag.getMonth() + 1).padStart(2, '0') + '-' + String(vandaag.getDate()).padStart(2, '0');

/* ---------- Taalverwijzingen ---------- */
function talenBlok(taal) {
  const regels = TALEN.map((t) => '<link rel="alternate" hreflang="' + t + '" href="' + URL[t] + '">');
  regels.push('<link rel="alternate" hreflang="x-default" href="' + URL.nl + '">');
  if (taal === 'nl') {
    // Wie eerder zelf Engels of Duits koos, gaat meteen naar die pagina.
    regels.push("<script>try{var pvT=localStorage.getItem('pv-taal');if(pvT==='en'||pvT==='de')location.replace('/'+pvT+'/'+location.hash)}catch(e){}</script>");
  }
  return regels.join('\n');
}

/* ---------- Optredens voor Google ---------- */
function optredensBlok(taal) {
  const komend = TOUR.filter((g) => g && g.datum && !g.voorbeeld && (g.einddatum || g.datum) >= vandaagStr)
    .sort((a, b) => a.datum.localeCompare(b.datum));
  if (!komend.length) return '';
  const events = komend.map((g) => {
    const plaats = String(V(taal, g, 'plaats') || g.plaats || '').replace(/\s*\(.*\)$/, '');
    const naam = taal === 'de' ? 'Pretty Vacant, Sex Pistols Tribute' : 'Pretty Vacant, Sex Pistols tribute';
    const adres = { '@type': 'PostalAddress' };
    if (g.adres) adres.streetAddress = g.adres;
    if (g.postcode) adres.postalCode = g.postcode;
    adres.addressLocality = String(g.plaats || '').replace(/\s*\(.*\)$/, '');
    adres.addressCountry = g.land || 'NL';
    const ev = {
      '@type': 'MusicEvent',
      name: naam + (g.zaal ? ' @ ' + g.zaal + ', ' + plaats : ', ' + plaats),
      startDate: g.datum + (g.tijd ? 'T' + g.tijd + ':00+' + (zomertijd(g.datum) ? '02:00' : '01:00') : ''),
      endDate: g.einddatum || g.datum,
      eventStatus: 'https://schema.org/EventScheduled',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      location: { '@type': 'Place', name: g.zaal || plaats, address: adres },
      image: [SITE + '/img/deelbeeld.jpg', SITE + '/img/tourposter.jpg'],
      description: KOP[taal].event,
      performer: { '@type': 'PerformingGroup', '@id': SITE + '/#band', name: 'Pretty Vacant', url: SITE + '/' },
      organizer: { '@type': 'Organization', name: g.zaal || 'Pretty Vacant', url: g.tickets || URL[taal] },
      url: g.tickets || URL[taal] + '#tour',
    };
    if (g.ligging && g.ligging.length === 2) ev.location.geo = { '@type': 'GeoCoordinates', latitude: g.ligging[0], longitude: g.ligging[1] };
    if (g.tickets || g.status === 'gratis' || g.prijs != null) {
      ev.offers = {
        '@type': 'Offer',
        url: g.tickets || URL[taal] + '#tour',
        price: g.status === 'gratis' ? 0 : Number(g.prijs),
        priceCurrency: 'EUR',
        availability: g.status === 'uitverkocht' ? 'https://schema.org/SoldOut' : 'https://schema.org/InStock',
        validFrom: '2026-10-01',
      };
      if (g.prijs == null && g.status !== 'gratis') delete ev.offers.price;
      if (g.status === 'gratis') ev.isAccessibleForFree = true;
    }
    return ev;
  });
  const json = ('{"@context": "https://schema.org", "@graph": [\n' + events.map((e) => JSON.stringify(e)).join(',\n') + '\n]}').replace(/</g, '\\u003c');
  return '<script type="application/ld+json">\n' + json + '\n</script>';
}
// Zomertijd in Europa: laatste zondag van maart t/m laatste zondag van oktober.
function zomertijd(d) {
  const [j, m, dag] = d.split('-').map(Number);
  const laatsteZondag = (maand) => { const x = new Date(Date.UTC(j, maand, 0)); return x.getUTCDate() - x.getUTCDay(); };
  if (m < 3 || m > 10) return false;
  if (m > 3 && m < 10) return true;
  return m === 3 ? dag >= laatsteZondag(3) : dag < laatsteZondag(10);
}

/* ---------- Pagina per taal ---------- */
function vertaal(html, taal) {
  const k = KOP[taal];
  html = html.replace(/<html lang="[^"]*" data-taal="[^"]*"/, '<html lang="' + k.lang + '" data-taal="' + taal + '"' + (taal === 'nl' ? '' : ' data-pad="../"'));
  html = html.replace(/<title>[^<]*<\/title>/, '<title>' + esc(k.title) + '</title>');
  html = zetAttr(html, /(<meta name="description" content=")[^"]*(")/, k.description);
  html = zetAttr(html, /(<meta name="keywords" content=")[^"]*(")/, k.keywords);
  html = zetAttr(html, /(<link rel="canonical" href=")[^"]*(")/, URL[taal]);
  html = zetAttr(html, /(<meta property="og:title" content=")[^"]*(")/, k.title);
  html = zetAttr(html, /(<meta property="og:description" content=")[^"]*(")/, k.ogDescription);
  html = zetAttr(html, /(<meta property="og:url" content=")[^"]*(")/, URL[taal]);
  html = html.replace(/<meta property="og:locale" content="[^"]*">\n(<meta property="og:locale:alternate" content="[^"]*">\n)*/,
    '<meta property="og:locale" content="' + k.locale + '">\n' +
    TALEN.filter((t) => t !== taal).map((t) => '<meta property="og:locale:alternate" content="' + KOP[t].locale + '">\n').join(''));
  html = html.replace(/("description": ")[^"]*(",\n  "url": ")[^"]*(")/, (m, a, b, c) => a + k.band + b + URL.nl + c);
  html = html.replace(/(<h1 class="sr-only">)[^<]*(<\/h1>)/, (m, a, b) => a + esc(k.h1) + b);
  html = vervangTussen(html, 'talen', talenBlok(taal));
  html = vervangTussen(html, 'optredens', optredensBlok(taal));
  if (taal === 'nl') return html;

  // Teksten met data-t (platte tekst), data-th (met opmaak) en data-ta (attribuut).
  html = html.replace(/<(\w+)([^>]*?\sdata-t="([^"]+)"[^>]*)>([\s\S]*?)<\/\1>/g, (m, tag, attrs, key, inhoud) =>
    /<\w/.test(inhoud) && !/\sdata-r\b/.test(attrs) ? m : '<' + tag + attrs + '>' + esc(T(taal, key)).replace(/&quot;/g, '"') + '</' + tag + '>');
  html = html.replace(/<(\w+)([^>]*?\sdata-th="([^"]+)"[^>]*)>([\s\S]*?)<\/\1>/g, (m, tag, attrs, key) =>
    '<' + tag + attrs + '>' + T(taal, key) + '</' + tag + '>');
  html = html.replace(/<(\w+)([^>]*?\sdata-ta="([^":]+):([^"]+)"[^>]*)>/g, (m, tag, attrs, attr, key) => {
    const nieuw = attrs.replace(new RegExp('(\\s' + attr + '=")[^"]*(")'), (x, a, b) => a + esc(T(taal, key)) + b);
    return '<' + tag + nieuw + '>';
  });
  // Bestanden staan een map hoger.
  const relatief = (u) => !/^(#|\/|[a-z]+:)/i.test(u) && u !== '';
  html = html.replace(/(\s(?:src|href|poster)=")([^"]*)(")/g, (m, a, u, b) => a + (relatief(u) ? '../' + u : u) + b);
  html = html.replace(/(\ssrcset=")([^"]*)(")/g, (m, a, lijst, b) =>
    a + lijst.split(',').map((d) => d.trim()).map((d) => (relatief(d) ? '../' + d : d)).join(', ') + b);
  return html;
}

/* ---------- Schrijven ---------- */
const bron = lees('index.html');
let veranderd = 0;
function schrijf(f, inhoud) {
  const vol = path.join(MAP, f);
  const oud = fs.existsSync(vol) ? fs.readFileSync(vol, 'utf8') : null;
  if (oud === inhoud) return;
  fs.mkdirSync(path.dirname(vol), { recursive: true });
  fs.writeFileSync(vol, inhoud);
  veranderd++;
  console.log('bijgewerkt: ' + f);
}
for (const taal of TALEN) {
  schrijf(taal === 'nl' ? 'index.html' : taal + '/index.html', vertaal(bron, taal));
}

// Sitemap: alleen een nieuwe datum als er echt iets veranderd is.
const sitemapOud = fs.existsSync(path.join(MAP, 'sitemap.xml')) ? lees('sitemap.xml') : '';
const oudeDatum = (sitemapOud.match(/<lastmod>([^<]+)<\/lastmod>/) || [])[1];
const datum = veranderd || !oudeDatum || !/hreflang/.test(sitemapOud) ? vandaagStr : oudeDatum;
const alternatieven = TALEN.map((t) => '    <xhtml:link rel="alternate" hreflang="' + t + '" href="' + URL[t] + '"/>').join('\n') +
  '\n    <xhtml:link rel="alternate" hreflang="x-default" href="' + URL.nl + '"/>';
schrijf('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
  TALEN.map((t) => '  <url>\n    <loc>' + URL[t] + '</loc>\n' + alternatieven + '\n    <lastmod>' + datum + '</lastmod>\n    <changefreq>weekly</changefreq>\n  </url>\n').join('') +
  '</urlset>\n');
if (!veranderd) console.log('Alles was al bij.');
