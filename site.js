/* Pretty Vacant, site-logica. Normaal hoef je hier niets aan te veranderen:
   alle inhoud staat in gegevens.js. Vaste teksten van de site (NL, UK en DE)
   staan hieronder in TEKSTEN. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  function el(tag, cls, tekst) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (tekst != null) e.textContent = tekst;
    return e;
  }

  /* ---------- Teksten ---------- */
  var TEKSTEN = {
    nl: {
      'nav.nieuws': 'Nieuws',
      'nieuws.kop': 'Sex Pistols nieuws',
      'nieuws.intro': 'Nieuws over de Sex Pistols, de (ex-)bandleden en Never Mind the Bollocks. De laatste koppen uit de pers, elke dag bijgewerkt. Klik door om het hele artikel bij de bron te lezen.',
      'nieuws.meer': 'Meer Sex Pistols-nieuws',
      'nieuws.leeg': 'Het nieuws wordt opgehaald. Kijk straks nog eens.',
      'nieuws.noot': 'Koppen via Google Nieuws. De artikelen zijn van de genoemde bronnen, Pretty Vacant is niet verbonden aan de Sex Pistols.',
      'nieuws.lees': 'Lees bij ',
      'contact.gigstarter': 'Boek via Gigstarter',
      'fotos.leeg': "Binnenkort hier de eerste livefoto's.<br>Volg ons intussen op <a class=\"ig-link\" href=\"#\">Instagram</a>.",
      'band.fotoalt': 'Pretty Vacant voor een versleten Union Jack. Van links naar rechts: Jurrien, Ronald, Ray en Arthur',
      'nav.muziek': 'Muziek',
      'muziek.kop': 'Muziek',
      'muziek.intro': "Wil je weten hoe wij klinken? Luister dan naar onze demo's, live opgenomen tijdens onze repetities, of luister ons op <a class=\"sc-link\" href=\"#\">SoundCloud</a>.",
      'muziek.live': 'Live spelen wij het enige echte album van de Sex Pistols, "Never Mind the Bollocks", aangevuld met unieke nummers en covers die de originele Sex Pistols ook gespeeld hebben.',
      'muziek.demo': 'Live', 'muziek.fotoalt': 'Onze handgeschreven setlijst, vastgeplakt op het podium naast een gitaarversterker en een effectpedaal',
      'muziek.legenda': "Live opgenomen demo's, druk op een nummer om te luisteren:",
      'muziek.speel': 'Speel demo: ', 'muziek.pauze': 'Pauzeer demo: ',
      'top': 'Pretty Vacant, naar boven',
      'menu': 'Hoofdmenu',
      'nav.fotos': "Foto's",
      'nav.boek': 'Boeken',
      'hero.intro': 'Vijftig jaar na het album dat alles op zijn kop zette, staan vier enthousiaste muzikanten op het podium met de nummers van de Sex Pistols. Hard, snel en luid, zoals het hoort.',
      'hero.boek': 'Boek de band',
      'hero.tour': 'Tourdata',
      'volgende': 'Eerstvolgende',
      'band.kop': 'De band',
      'band.intro': 'Vier enthousiaste en ervaren muzikanten die met veel passie en energie de muziek van de Sex Pistols laten herleven.',
      'tour.leeg': 'Nieuwe data volgen binnenkort. More to come…',
      'tour.meer': 'More to come… Jullie zaal erbij? <a href="#contact">Neem contact op</a>.',
      'tour.eerder': 'Eerder gespeeld',
      'tour.poster': 'Vergroot de tourposter',
      'tour.postertitel': 'Tourposter',
      'kaart.kop': 'Waar we spelen', 'kaart.uitleg': 'Klik op een vlaggetje voor datum, tijd en adres.', 'kaart.legenda.komt': 'Komt eraan', 'kaart.legenda.gespeeld': 'Gespeeld',
      'kaart.route': 'Route', 'kaart.gespeeld': 'Gespeeld', 'kaart.sluit': 'Sluiten', 'kaart.label': 'Tourkaart van Nederland en een stukje Duitsland',
      'kaart.zee': 'Noordzee', 'kaart.nl': 'Nederland', 'kaart.de': 'Duitsland', 'kaart.be': 'België', 'kaart.optredens': 'optredens in', 'kaart.optreden': 'optreden in',
      'uur': ' uur',
      'voorprogramma': 'Voorprogramma',
      'chip.voorbeeld': 'Voorbeeld', 'chip.uitverkocht': 'Uitverkocht', 'chip.gratis': 'Gratis', 'chip.besloten': 'Besloten', 'chip.tickets': 'Tickets', 'chip.prijs': 'Entree € {p}',
      'video.binnenkort': 'Binnenkort',
      'video.leeg': 'De eerste livebeelden komen hier te staan.<br>Volg ons intussen op <a class="ig-link" href="#">Instagram</a>.',
      'video.speel': 'Speel video af: ',
      'hero.geluid_aan': 'Geluid aan', 'hero.geluid_uit': 'Geluid uit',
      'fotos.kop': "Foto's",
      'fotos.vergroot': 'Vergroot: ',
      'riders.intro': 'Voor organisatoren en technici. Staat er iets niet bij of heb je een vraag over de techniek? Mail ons gerust.',
      'riders.download': 'Download PDF',
      'riders.aanvraag': 'Op aanvraag',
      'contact.kop': 'Boeken & contact',
      'contact.intro': 'Café, club, festival of feest: we komen graag langs. Stuur een mail met datum, plaats en een idee van de zaal, dan reageren we snel.',
      'contact.mail': 'Mail',
      'contact.volg': 'Volg ons',
      'contact.persoon': 'Contactpersoon',
      'kopieer': 'Kopieer', 'gekopieerd': 'Gekopieerd', 'geselecteerd': 'Geselecteerd',
      'voet': 'Een tribute, geen officiële Sex Pistols-band.',
      'sluit': 'Sluiten',
      'maanden': ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'],
      'dagen': ['zo', 'ma', 'di', 'wo', 'do', 'vr', 'za']
    },
    en: {
      'nav.nieuws': 'News',
      'nieuws.kop': 'Sex Pistols news',
      'nieuws.intro': "News about the Sex Pistols, the (former) members and Never Mind the Bollocks. The latest headlines from the press, updated every day. Click through to read the full story at the source.",
      'nieuws.meer': 'More Sex Pistols news',
      'nieuws.leeg': 'Fetching the news. Check back soon.',
      'nieuws.noot': 'Headlines via Google News. Articles belong to the sources shown; Pretty Vacant is not affiliated with the Sex Pistols.',
      'nieuws.lees': 'Read at ',
      'contact.gigstarter': 'Book via Gigstarter',
      'fotos.leeg': 'Live photos coming soon.<br>In the meantime, follow us on <a class="ig-link" href="#">Instagram</a>.',
      'band.fotoalt': 'Pretty Vacant in front of a worn Union Jack. From left to right: Jurrien, Ronald, Ray and Arthur',
      'nav.muziek': 'Music',
      'muziek.kop': 'Music',
      'muziek.intro': 'Want to know what we sound like? Then listen to our demos, recorded live at our rehearsals, or find us on <a class="sc-link" href="#">SoundCloud</a>.',
      'muziek.live': 'Live, we play the one and only real Sex Pistols album, "Never Mind the Bollocks", plus rare songs and covers the original Sex Pistols played too.',
      'muziek.demo': 'Live', 'muziek.fotoalt': 'Our handwritten setlist, taped to the stage next to a guitar amp and an effects pedal',
      'muziek.legenda': 'Demos recorded live, hit a song to listen:',
      'muziek.speel': 'Play demo: ', 'muziek.pauze': 'Pause demo: ',
      'top': 'Pretty Vacant, back to top',
      'menu': 'Main menu',
      'nav.fotos': 'Photos',
      'nav.boek': 'Booking',
      'hero.intro': 'Fifty years after the album that turned everything upside down, four enthusiastic musicians take the stage with the songs of the Sex Pistols. Loud, fast and raw, the way it should be.',
      'hero.boek': 'Book the band',
      'hero.tour': 'Tour dates',
      'volgende': 'Next up',
      'band.kop': 'The band',
      'band.intro': 'Four enthusiastic and experienced musicians bringing the music of the Sex Pistols back to life with plenty of passion and energy.',
      'tour.leeg': 'New dates coming soon. More to come…',
      'tour.meer': 'More to come… Want us at your venue? <a href="#contact">Get in touch</a>.',
      'tour.eerder': 'Previous shows',
      'tour.poster': 'Enlarge the tour poster',
      'tour.postertitel': 'Tour poster',
      'kaart.kop': 'Where we play', 'kaart.uitleg': 'Click a flag for date, time and address.', 'kaart.legenda.komt': 'Coming up', 'kaart.legenda.gespeeld': 'Played',
      'kaart.route': 'Directions', 'kaart.gespeeld': 'Played', 'kaart.sluit': 'Close', 'kaart.label': 'Tour map of the Netherlands and part of Germany',
      'kaart.zee': 'North Sea', 'kaart.nl': 'Netherlands', 'kaart.de': 'Germany', 'kaart.be': 'Belgium', 'kaart.optredens': 'shows in', 'kaart.optreden': 'show in',
      'uur': '',
      'voorprogramma': 'Support',
      'chip.voorbeeld': 'Example', 'chip.uitverkocht': 'Sold out', 'chip.gratis': 'Free entry', 'chip.besloten': 'Private', 'chip.tickets': 'Tickets', 'chip.prijs': 'Entry € {p}',
      'video.binnenkort': 'Coming soon',
      'video.leeg': 'Our first live footage will appear here.<br>In the meantime, follow us on <a class="ig-link" href="#">Instagram</a>.',
      'video.speel': 'Play video: ',
      'hero.geluid_aan': 'Sound on', 'hero.geluid_uit': 'Sound off',
      'fotos.kop': 'Photos',
      'fotos.vergroot': 'Enlarge: ',
      'riders.intro': 'For promoters and technicians. Missing something, or got a question about the tech? Just drop us a line.',
      'riders.download': 'Download PDF',
      'riders.aanvraag': 'On request',
      'contact.kop': 'Booking & contact',
      'contact.intro': "Pub, club, festival or party: we'd love to come and play. Send us an email with the date, the place and a bit about the venue, and we'll get back to you quickly.",
      'contact.mail': 'Email',
      'contact.volg': 'Follow us',
      'contact.persoon': 'Contact person',
      'kopieer': 'Copy', 'gekopieerd': 'Copied', 'geselecteerd': 'Selected',
      'voet': 'A tribute, not an official Sex Pistols band.',
      'sluit': 'Close',
      'maanden': ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      'dagen': ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    },
    de: {
      'nav.nieuws': 'News',
      'nieuws.kop': 'Sex Pistols News',
      'nieuws.intro': 'News über die Sex Pistols, die (Ex-)Mitglieder und Never Mind the Bollocks. Die neuesten Schlagzeilen aus der Presse, jeden Tag aktualisiert. Klickt weiter, um den ganzen Artikel bei der Quelle zu lesen.',
      'nieuws.meer': 'Mehr Sex-Pistols-News',
      'nieuws.leeg': 'Die News werden geladen. Schaut bald wieder vorbei.',
      'nieuws.noot': 'Schlagzeilen über Google News. Die Artikel gehören den genannten Quellen; Pretty Vacant ist nicht mit den Sex Pistols verbunden.',
      'nieuws.lees': 'Lesen bei ',
      'contact.gigstarter': 'Über Gigstarter buchen',
      'fotos.leeg': 'Livefotos folgen bald.<br>Folgt uns bis dahin auf <a class="ig-link" href="#">Instagram</a>.',
      'band.fotoalt': 'Pretty Vacant vor einem verschlissenen Union Jack. Von links nach rechts: Jurrien, Ronald, Ray und Arthur',
      'nav.muziek': 'Musik',
      'muziek.kop': 'Musik',
      'muziek.intro': 'Ihr wollt wissen, wie wir klingen? Dann hört euch unsere Demos an, live aufgenommen bei unseren Proben, oder hört uns auf <a class="sc-link" href="#">SoundCloud</a>.',
      'muziek.live': 'Live spielen wir das einzige echte Album der Sex Pistols, „Never Mind the Bollocks“, ergänzt um seltene Songs und Coverversionen, die auch die originalen Sex Pistols gespielt haben.',
      'muziek.demo': 'Live', 'muziek.fotoalt': 'Unsere handgeschriebene Setlist, auf die Bühne geklebt neben einem Gitarrenverstärker und einem Effektpedal',
      'muziek.legenda': 'Live aufgenommene Demos, auf einen Song drücken zum Anhören:',
      'muziek.speel': 'Demo abspielen: ', 'muziek.pauze': 'Demo pausieren: ',
      'top': 'Pretty Vacant, nach oben',
      'menu': 'Hauptmenü',
      'nav.fotos': 'Fotos',
      'nav.boek': 'Buchen',
      'hero.intro': 'Fünfzig Jahre nach dem Album, das alles auf den Kopf stellte, stehen vier begeisterte Musiker mit den Songs der Sex Pistols auf der Bühne. Hart, schnell und laut, so wie es sich gehört.',
      'hero.boek': 'Band buchen',
      'hero.tour': 'Tourdaten',
      'volgende': 'Nächster Gig',
      'band.kop': 'Die Band',
      'band.intro': 'Vier begeisterte und erfahrene Musiker, die die Musik der Sex Pistols mit viel Leidenschaft und Energie wieder aufleben lassen.',
      'tour.leeg': 'Neue Termine folgen bald. More to come…',
      'tour.meer': 'More to come… Wollt ihr uns in eurem Laden? <a href="#contact">Meldet euch</a>.',
      'tour.eerder': 'Bisherige Konzerte',
      'tour.poster': 'Tourposter vergrößern',
      'tour.postertitel': 'Tourposter',
      'kaart.kop': 'Wo wir spielen', 'kaart.uitleg': 'Klick auf ein Fähnchen für Datum, Uhrzeit und Adresse.', 'kaart.legenda.komt': 'Demnächst', 'kaart.legenda.gespeeld': 'Gespielt',
      'kaart.route': 'Route', 'kaart.gespeeld': 'Gespielt', 'kaart.sluit': 'Schließen', 'kaart.label': 'Tourkarte der Niederlande und eines Teils von Deutschland',
      'kaart.zee': 'Nordsee', 'kaart.nl': 'Niederlande', 'kaart.de': 'Deutschland', 'kaart.be': 'Belgien', 'kaart.optredens': 'Konzerte in', 'kaart.optreden': 'Konzert in',
      'uur': ' Uhr',
      'voorprogramma': 'Vorband',
      'chip.voorbeeld': 'Beispiel', 'chip.uitverkocht': 'Ausverkauft', 'chip.gratis': 'Eintritt frei', 'chip.besloten': 'Geschlossene Gesellschaft', 'chip.tickets': 'Tickets', 'chip.prijs': 'Eintritt {p} €',
      'video.binnenkort': 'Demnächst',
      'video.leeg': 'Hier erscheinen bald die ersten Livebilder.<br>Folgt uns bis dahin auf <a class="ig-link" href="#">Instagram</a>.',
      'video.speel': 'Video abspielen: ',
      'hero.geluid_aan': 'Ton an', 'hero.geluid_uit': 'Ton aus',
      'fotos.kop': 'Fotos',
      'fotos.vergroot': 'Vergrößern: ',
      'riders.intro': 'Für Veranstalter und Techniker. Fehlt etwas oder gibt es Fragen zur Technik? Schreibt uns einfach.',
      'riders.download': 'PDF herunterladen',
      'riders.aanvraag': 'Auf Anfrage',
      'contact.kop': 'Booking & Kontakt',
      'contact.intro': 'Kneipe, Club, Festival oder Party: wir kommen gern vorbei. Schickt uns eine Mail mit Datum, Ort und ein paar Infos zum Laden, dann melden wir uns schnell.',
      'contact.mail': 'Mail',
      'contact.volg': 'Folgt uns',
      'contact.persoon': 'Ansprechpartner',
      'kopieer': 'Kopieren', 'gekopieerd': 'Kopiert', 'geselecteerd': 'Markiert',
      'voet': 'Eine Tribute-Band, keine offizielle Sex-Pistols-Band.',
      'sluit': 'Schließen',
      'maanden': ['Jan.', 'Feb.', 'März', 'Apr.', 'Mai', 'Juni', 'Juli', 'Aug.', 'Sep.', 'Okt.', 'Nov.', 'Dez.'],
      'dagen': ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa']
    }
  };

  function startTaal() {
    try { var t = localStorage.getItem('pv-taal'); if (t === 'nl' || t === 'en' || t === 'de') return t; } catch (e) {}
    var talen = navigator.languages || [navigator.language || 'nl'];
    var eerste = talen[0] || '';
    return /^nl\b/i.test(eerste) ? 'nl' : /^de\b/i.test(eerste) ? 'de' : 'en';
  }
  var taal = startTaal();
  function T(k) { return TEKSTEN[taal][k] != null ? TEKSTEN[taal][k] : TEKSTEN.nl[k]; }
  // Kies het Engelse veld (bv. rol_en) of Duitse veld (bv. rol_de) als dat bestaat.
  // Staat de site op Duits en is er geen _de-veld, dan valt hij terug op Engels.
  function V(obj, veld) {
    if (taal === 'de' && obj[veld + '_de']) return obj[veld + '_de'];
    if ((taal === 'en' || taal === 'de') && obj[veld + '_en']) return obj[veld + '_en'];
    return obj[veld];
  }

  /* ---------- Knipletters ---------- */
  var KLEUREN = ['zw', 'wi', 'ro', 'wi', 'zw', 'ge', 'ro', 'zw', 'wi', 'kaal'];
  var FONTS = ['f1', 'f2', 'f3', 'f1', 'f4', 'f3', 'f2'];
  function hash(n) { n = Math.imul(n ^ (n >>> 15), 2246822507); n = Math.imul(n ^ (n >>> 13), 3266489909); return (n ^ (n >>> 16)) >>> 0; }

  function knip(node, zaad, tekst) {
    if (tekst == null) tekst = node.textContent;
    node.textContent = '';
    var teller = 0;
    tekst.split(/(\s+)/).forEach(function (deel) {
      if (!deel) return;
      if (/^\s+$/.test(deel)) { node.appendChild(document.createTextNode(' ')); return; }
      var woord = el('span', 'woord');
      woord.setAttribute('aria-hidden', 'true');
      Array.from(deel).forEach(function (ch, i) {
        var h = hash(zaad * 7919 + teller * 104729 + ch.charCodeAt(0));
        teller++;
        var s = el('span', 'rl ' + KLEUREN[h % KLEUREN.length] + ' ' + FONTS[(h >>> 4) % FONTS.length]);
        var klein = i > 0 && ((h >>> 9) % 4 === 0) && /[A-Za-z]/.test(ch);
        s.textContent = klein ? ch.toLowerCase() : ch.toUpperCase();
        var rot = ((h >>> 12) % 11) - 5;            // -5..5 graden
        var dy = (((h >>> 16) % 7) - 3) * 0.02;      // kleine sprongetjes
        var sc = 0.9 + ((h >>> 20) % 6) * 0.035;     // iets groter of kleiner
        s.style.transform = 'translateY(' + dy + 'em) rotate(' + rot + 'deg)';
        s.style.fontSize = sc + 'em';
        woord.appendChild(s);
      });
      node.appendChild(woord);
    });
    if (!node.closest('h1[aria-label]') || node.tagName === 'H1') node.setAttribute('aria-label', tekst);
  }
  // Onthoud de oorspronkelijke tekst van elke knipletter-kop.
  var koppen = Array.from(document.querySelectorAll('[data-r]'));
  koppen.forEach(function (n) { n.dataset.bron = n.textContent; });
  function knipKoppen() {
    koppen.forEach(function (n, i) {
      var tekst = n.dataset.t ? T(n.dataset.t) : n.dataset.bron;
      knip(n, i + 3, tekst);
    });
  }

  /* ---------- Vaste teksten ---------- */
  function vasteTeksten() {
    document.documentElement.lang = taal === 'en' ? 'en-GB' : taal === 'de' ? 'de' : 'nl';
    document.querySelectorAll('[data-t]:not([data-r])').forEach(function (n) { n.textContent = T(n.dataset.t); });
    document.querySelectorAll('[data-th]').forEach(function (n) { n.innerHTML = T(n.dataset.th); });
    document.querySelectorAll('[data-ta]').forEach(function (n) {
      var p = n.dataset.ta.split(':'); n.setAttribute(p[0], T(p[1]));
    });
    document.querySelectorAll('.ig-link').forEach(function (a) {
      if (typeof BAND !== 'undefined') { a.href = BAND.instagram; a.target = '_blank'; a.rel = 'noopener'; }
    });
    document.querySelectorAll('.sc-link').forEach(function (a) {
      if (typeof BAND !== 'undefined' && BAND.soundcloud) { a.href = BAND.soundcloud; a.target = '_blank'; a.rel = 'noopener'; }
    });
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === taal));
    });
  }

  /* ---------- De band ---------- */
  function band() {
    $('leden').replaceChildren();
    (typeof LEDEN !== 'undefined' ? LEDEN : []).forEach(function (l, i) {
      if (!l || !l.naam) return;
      var li = el('li', 'lid' + (l.plek ? ' op-foto' : ''));
      if (l.plek) { li.style.left = l.plek[0] + '%'; li.style.top = l.plek[1] + '%'; li.style.setProperty('--draai', [-4, 3, -2, 4][i % 4] + 'deg'); }
      if (l.foto) {
        var img = el('img', 'lid-foto');
        img.src = 'fotos/' + l.foto; img.alt = l.naam; img.loading = 'lazy';
        li.appendChild(img);
      }
      var naam = el('h3', 'lid-naam ransom');
      li.appendChild(naam);
      knip(naam, 40 + i * 5, l.naam);
      if (l.rol) li.appendChild(el('p', 'lid-rol', V(l, 'rol')));
      $('leden').appendChild(li);
    });
  }

  /* ---------- Tour ---------- */
  function datum(s) { var p = String(s).split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); }
  var vandaag = new Date(); vandaag.setHours(0, 0, 0, 0);
  var gigs = (typeof TOUR !== 'undefined' ? TOUR : []).filter(function (g) { return g && g.datum; })
    .map(function (g) { return Object.assign({ d: datum(g.datum) }, g); })
    .sort(function (a, b) { return a.d - b.d; });
  var komend = gigs.filter(function (g) { return g.d >= vandaag; });
  var oud = gigs.filter(function (g) { return g.d < vandaag; }).reverse();

  function gigRij(g, metActie) {
    var M = T('maanden'), D = T('dagen');
    var li = el('li', 'gig');
    var dd = String(g.d.getDate()).padStart(2, '0') + '-' + String(g.d.getMonth() + 1).padStart(2, '0');
    var t = el('time', 'gig-datum', dd);
    t.setAttribute('datetime', g.datum);
    li.appendChild(t);
    var wat = el('div', 'gig-wat');
    var zaal = el('div', 'gig-zaal', V(g, 'zaal') || '');
    if (g.kroon) {
      var kt = { nl: 'Koningsdag', en: "King's Day", de: 'Königstag' }[taal] || 'Koningsdag';
      var kr = el('span', 'gig-kroon');
      kr.title = kt; kr.setAttribute('role', 'img'); kr.setAttribute('aria-label', kt);
      kr.innerHTML = '<svg viewBox="0 0 32 24" aria-hidden="true"><path d="M3 20 L1.5 6 L9.5 12 L16 2.5 L22.5 12 L30.5 6 L29 20 Z" fill="#ff7a00" stroke="#1a1a1a" stroke-width="1.6" stroke-linejoin="round"/><rect x="3" y="19.5" width="26" height="3.2" rx="1" fill="#ff7a00" stroke="#1a1a1a" stroke-width="1.4"/><circle cx="1.5" cy="6" r="1.6" fill="#ff7a00" stroke="#1a1a1a"/><circle cx="16" cy="2.5" r="1.6" fill="#ff7a00" stroke="#1a1a1a"/><circle cx="30.5" cy="6" r="1.6" fill="#ff7a00" stroke="#1a1a1a"/></svg>';
      zaal.appendChild(document.createTextNode(' ')); zaal.appendChild(kr);
    }
    wat.appendChild(zaal);
    var meta = D[g.d.getDay()] + ' ' + g.d.getDate() + ' ' + M[g.d.getMonth()] + ' ' + g.d.getFullYear();
    if (g.plaats) meta += ', ' + V(g, 'plaats');
    if (g.tijd) meta += ', ' + g.tijd + T('uur');
    wat.appendChild(el('div', 'gig-meta', meta));
    if (g.voorprogramma) {
      var vp = T('voorprogramma') + ': ' + V(g, 'voorprogramma') + (g.voorprogramma_tijd ? ', ' + g.voorprogramma_tijd + T('uur') : '');
      wat.appendChild(el('div', 'gig-meta gig-support', vp));
    }
    li.appendChild(wat);
    if (metActie) {
      var actie = el('div', 'gig-actie');
      if (g.voorbeeld) actie.appendChild(el('span', 'chip voorbeeld', T('chip.voorbeeld')));
      else if (g.status === 'uitverkocht') actie.appendChild(el('span', 'chip uitverkocht', T('chip.uitverkocht')));
      else if (g.tickets) {
        var a = el('a', 'chip', T('chip.tickets'));
        a.href = g.tickets; a.target = '_blank'; a.rel = 'noopener';
        actie.appendChild(a);
      } else if (g.status === 'gratis') actie.appendChild(el('span', 'chip gratis', T('chip.gratis')));
      else if (g.status === 'besloten') actie.appendChild(el('span', 'chip besloten', T('chip.besloten')));
      else if (g.prijs != null) actie.appendChild(el('span', 'chip gratis prijs', T('chip.prijs').replace('{p}', String(g.prijs).replace('.', taal === 'en' ? '.' : ','))));
      if (actie.childNodes.length) li.appendChild(actie);
    }
    return li;
  }
  function tour() {
    $('gigs').replaceChildren(); $('gigs-oud').replaceChildren();
    komend.forEach(function (g) { $('gigs').appendChild(gigRij(g, true)); });
    $('gigs-leeg').hidden = komend.length > 0;
    if (oud.length) {
      oud.forEach(function (g) { $('gigs-oud').appendChild(gigRij(g, false)); });
      $('eerder').hidden = false;
    }
    if (komend.length) {
      var v = komend[0];
      $('volgende').textContent = T('volgende') + ': ' + v.d.getDate() + ' ' + T('maanden')[v.d.getMonth()] + ', ' + V(v, 'zaal') + (v.plaats ? ', ' + V(v, 'plaats') : '');
      $('volgende').hidden = false;
    }
  }

  /* ---------- Promo bovenaan ---------- */
  var heroVid = null;
  function heroVideo() {
    var hv = typeof HERO_VIDEO !== 'undefined' ? HERO_VIDEO : null;
    var box = $('hero-video');
    if (!box || !hv || !hv.bestand) { if (box) box.hidden = true; return; }
    if (!heroVid) {
      var stil = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      heroVid = document.createElement('video');
      heroVid.src = 'video/' + hv.bestand;
      if (hv.poster) heroVid.poster = 'video/' + hv.poster;
      heroVid.muted = true; heroVid.loop = true; heroVid.playsInline = true;
      heroVid.setAttribute('playsinline', ''); heroVid.setAttribute('muted', '');
      heroVid.preload = stil ? 'none' : 'auto';
      heroVid.autoplay = !stil;
      if (stil) heroVid.controls = true;
      var knop = el('button', 'geluid');
      knop.type = 'button'; knop.id = 'hero-geluid';
      knop.addEventListener('click', function () {
        heroVid.muted = !heroVid.muted;
        if (!heroVid.muted) heroVid.currentTime = 0;
        var p = heroVid.play(); if (p && p.catch) p.catch(function () {});
        geluidTekst();
      });
      box.replaceChildren(heroVid, knop);
      box.hidden = false;
      if (!stil) { var p = heroVid.play(); if (p && p.catch) p.catch(function () {}); }
    }
    geluidTekst();
  }
  function geluidTekst() {
    var k = $('hero-geluid'); if (!k || !heroVid) return;
    var aan = heroVid.muted;
    k.textContent = (aan ? '\u{1F50A} ' : '\u{1F507} ') + T(aan ? 'hero.geluid_aan' : 'hero.geluid_uit');
    k.setAttribute('aria-pressed', aan ? 'false' : 'true');
    heroVid.setAttribute('aria-label', 'Pretty Vacant promo');
  }

  /* ---------- Video ---------- */
  function video() {
    $('videos').replaceChildren();
    (typeof VIDEOS !== 'undefined' ? VIDEOS : []).forEach(function (v) {
      if (!v || (!v.id && !v.bestand)) return;
      var titel = V(v, 'titel') || '';
      var fig = el('figure', 'video');
      var knop = el('button', 'video-speler');
      knop.type = 'button';
      knop.setAttribute('aria-label', T('video.speel') + titel);
      var img = el('img');
      img.src = v.bestand
        ? (v.poster ? 'video/' + v.poster : '')
        : 'https://i.ytimg.com/vi/' + encodeURIComponent(v.id) + '/hqdefault.jpg';
      img.alt = ''; img.loading = 'lazy';
      if (img.src) knop.appendChild(img);
      knop.appendChild(el('span', 'speel', 'Play'));
      knop.addEventListener('click', function () {
        var f;
        if (v.bestand) {
          // Eigen videobestand uit de map "video"
          f = document.createElement('video');
          f.src = 'video/' + v.bestand;
          if (v.poster) f.poster = 'video/' + v.poster;
          f.controls = true; f.autoplay = true; f.playsInline = true;
          f.setAttribute('aria-label', titel || 'Video');
        } else {
          f = document.createElement('iframe');
          f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.id) + '?autoplay=1&rel=0';
          f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
          f.allowFullscreen = true;
          f.title = titel || 'Video';
        }
        knop.replaceChildren(f);
        if (f.play) { var p = f.play(); if (p && p.catch) p.catch(function () {}); }
      }, { once: true });
      fig.appendChild(knop);
      if (titel) fig.appendChild(el('figcaption', null, titel));
      $('videos').appendChild(fig);
    });
    $('videos-leeg').hidden = $('videos').children.length > 0;
  }

  /* ---------- Foto's ---------- */
  var lb = $('lichtbak');
  function toon(src, alt, tekst) {
    $('lichtbak-img').src = src; $('lichtbak-img').alt = alt || '';
    $('lichtbak-tekst').textContent = tekst || '';
    if (lb.showModal) lb.showModal(); else lb.setAttribute('open', '');
  }
  function fotos() {
    $('foto-grid').replaceChildren();
    (typeof FOTOS !== 'undefined' ? FOTOS : []).forEach(function (f) {
      if (!f || !f.bestand) return;
      var onder = V(f, 'onderschrift') || '';
      var fig = el('figure', 'foto');
      var b = el('button');
      b.type = 'button';
      b.setAttribute('aria-label', T('fotos.vergroot') + (onder || f.bestand));
      var img = el('img');
      img.src = 'fotos/' + f.bestand; img.alt = onder; img.loading = 'lazy';
      b.appendChild(img);
      b.addEventListener('click', function () { toon(img.src, img.alt, onder); });
      fig.appendChild(b);
      if (onder) fig.appendChild(el('figcaption', null, onder));
      $('foto-grid').appendChild(fig);
    });
    $('fotos-leeg').hidden = $('foto-grid').children.length > 0;
  }
  $('sluit').addEventListener('click', function () { lb.close ? lb.close() : lb.removeAttribute('open'); });
  lb.addEventListener('click', function (e) { if (e.target === lb && lb.close) lb.close(); });

  /* ---------- Tourkaart ---------- */
  // Grenzen van img/kaart.svg (gelijk aan scripts/maak_kaart.py).
  var KAART = { west: 3.3, oost: 7.6, zuid: 50.72, noord: 53.58 };
  var KX = Math.cos((KAART.zuid + KAART.noord) / 2 * Math.PI / 180);
  function opKaart(lat, lon) {
    var b = (KAART.oost - KAART.west) * KX, h = KAART.noord - KAART.zuid;
    return { x: (lon - KAART.west) * KX / b * 100, y: (KAART.noord - lat) / h * 100 };
  }
  var KROON_SVG = '<svg viewBox="0 0 32 24" aria-hidden="true"><path d="M3 20 L1.5 6 L9.5 12 L16 2.5 L22.5 12 L30.5 6 L29 20 Z" fill="#ff7a00" stroke="#1a1a1a" stroke-width="1.6" stroke-linejoin="round"/><rect x="3" y="19.5" width="26" height="3.2" rx="1" fill="#ff7a00" stroke="#1a1a1a" stroke-width="1.4"/></svg>';
  var VLAG_UJ = '<svg class="vlag-doek uj {r}" viewBox="0 0 60 30" aria-hidden="true"><use href="#union-jack"/></svg>';
  var VLAG_GEEL = '<svg class="vlag-doek geel {r}" viewBox="0 0 40 26" aria-hidden="true"><path d="M1 1 L39 4 Q35 13 39 22 L1 25 Z" fill="#f4c821" stroke="#1a1714" stroke-width="2" stroke-linejoin="round"/></svg>';
  var kaartLaatste = null; // vlag die de pop-up opende
  function kaartSluit(terug) {
    var pop = $('kaart-pop');
    if (!pop || pop.hidden) return;
    pop.hidden = true;
    document.querySelectorAll('.vlag[aria-expanded="true"]').forEach(function (v) { v.setAttribute('aria-expanded', 'false'); });
    if (terug && kaartLaatste) kaartLaatste.focus();
  }
  function kaartOpen(knop, groep) {
    var pop = $('kaart-pop'), vlak = $('kaart-vlak');
    kaartSluit(false);
    kaartLaatste = knop;
    knop.setAttribute('aria-expanded', 'true');
    pop.replaceChildren();
    var sluit = el('button', 'kaart-pop-sluit', '×');
    sluit.type = 'button'; sluit.setAttribute('aria-label', T('kaart.sluit'));
    sluit.addEventListener('click', function () { kaartSluit(true); });
    pop.appendChild(sluit);
    pop.appendChild(el('h3', 'kaart-pop-plaats', groep.naam));
    var M = T('maanden'), D = T('dagen');
    groep.gigs.forEach(function (g) {
      var item = el('div', 'kaart-pop-gig' + (g.d < vandaag ? ' is-gespeeld' : ''));
      var dat = D[g.d.getDay()] + ' ' + g.d.getDate() + ' ' + M[g.d.getMonth()] + ' ' + g.d.getFullYear();
      if (g.tijd) dat += ', ' + g.tijd + T('uur');
      item.appendChild(el('div', 'kaart-pop-datum', dat));
      var zaal = el('div', 'kaart-pop-zaal', V(g, 'zaal') || '');
      if (g.kroon) {
        var kr = el('span', 'gig-kroon'); kr.innerHTML = KROON_SVG;
        kr.title = { nl: 'Koningsdag', en: "King's Day", de: 'Königstag' }[taal] || 'Koningsdag';
        zaal.appendChild(document.createTextNode(' ')); zaal.appendChild(kr);
      }
      item.appendChild(zaal);
      var plaats = String(V(g, 'plaats') || '').replace(/\s*\(.*\)$/, '');
      var adres = [g.adres, [g.postcode, plaats].filter(Boolean).join(' ')].filter(Boolean).join(', ');
      item.appendChild(el('div', 'kaart-pop-adres', adres));
      var rij = el('div', 'kaart-pop-rij');
      if (g.d < vandaag) rij.appendChild(el('span', 'chip kaart-gespeeld', T('kaart.gespeeld')));
      else if (g.status === 'gratis') rij.appendChild(el('span', 'chip gratis', T('chip.gratis')));
      else if (g.prijs != null) rij.appendChild(el('span', 'chip gratis', T('chip.prijs').replace('{p}', String(g.prijs).replace('.', taal === 'en' ? '.' : ','))));
      if (g.tickets && g.d >= vandaag) { var tk = el('a', 'chip', T('chip.tickets')); tk.href = g.tickets; tk.target = '_blank'; tk.rel = 'noopener'; rij.appendChild(tk); }
      var land = g.land === 'DE' ? 'Deutschland' : 'Nederland';
      var route = el('a', 'kaart-route', T('kaart.route') + ' ↗');
      route.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent([g.zaal, g.adres, [g.postcode, String(g.plaats || '').replace(/\s*\(.*\)$/, '')].filter(Boolean).join(' '), land].filter(Boolean).join(', '));
      route.target = '_blank'; route.rel = 'noopener';
      rij.appendChild(route);
      item.appendChild(rij);
      pop.appendChild(item);
    });
    pop.hidden = false;
    // Plaats de pop-up naast het vlaggetje, binnen de kaart.
    var vb = vlak.getBoundingClientRect(), kb = knop.getBoundingClientRect();
    var pw = pop.offsetWidth, ph = pop.offsetHeight;
    var fl = kb.left - vb.left, ft = kb.top - vb.top, fr = fl + kb.width, fb = ft + kb.height;
    function klem(v, max) { return Math.max(8, Math.min(v, max - 8)); }
    var cx = klem(fl + kb.width / 2 - pw / 2, vb.width - pw), cy = klem(ft + kb.height / 2 - ph / 2, vb.height - ph);
    var keuzes = [
      [cx, ft - ph - 8, ft - ph - 8 >= 8],
      [cx, fb + 8, fb + 8 + ph <= vb.height - 8],
      [fr + 8, cy, fr + 8 + pw <= vb.width - 8],
      [fl - pw - 8, cy, fl - pw - 8 >= 8]
    ];
    var k = keuzes.filter(function (q) { return q[2]; })[0] || [cx, klem(fb + 8, vb.height - ph)];
    var x = k[0], y = k[1];
    pop.style.left = x + 'px'; pop.style.top = y + 'px';
    sluit.focus({ preventScroll: true });
  }
  function kaart() {
    var vlak = $('kaart-vlak');
    if (!vlak) return;
    vlak.querySelectorAll('.vlag, .kaart-land').forEach(function (n) { n.remove(); });
    kaartSluit(false);
    vlak.setAttribute('aria-label', T('kaart.label'));
    [['kaart.zee', 52.62, 3.95], ['kaart.nl', 52.86, 6.2], ['kaart.de', 51.55, 6.9], ['kaart.be', 50.98, 4.35]].forEach(function (l) {
      var p = opKaart(l[1], l[2]);
      var n = el('span', 'kaart-land' + (l[0] === 'kaart.zee' ? ' zee' : ''), T(l[0]));
      n.setAttribute('aria-hidden', 'true');
      n.style.left = p.x + '%'; n.style.top = p.y + '%';
      vlak.appendChild(n);
    });
    var groepen = {}, volgorde = [];
    gigs.forEach(function (g) {
      if (!g.ligging || g.ligging.length !== 2) return;
      var k = String(g.plaats || g.zaal).replace(/\s*\(.*\)$/, '');
      if (!groepen[k]) { groepen[k] = { naam: String(V(g, 'plaats') || '').replace(/\s*\(.*\)$/, '') || k, gigs: [] }; volgorde.push(k); }
      groepen[k].gigs.push(g);
    });
    volgorde.forEach(function (k) {
      var gr = groepen[k];
      var lat = 0, lon = 0;
      gr.gigs.forEach(function (g) { lat += g.ligging[0]; lon += g.ligging[1]; });
      var p = opKaart(lat / gr.gigs.length, lon / gr.gigs.length);
      if (p.x < 0 || p.x > 100 || p.y < 0 || p.y > 100) return;
      var komt = gr.gigs.some(function (g) { return g.d >= vandaag; });
      var was = gr.gigs.some(function (g) { return g.d < vandaag; });
      var knop = el('button', 'vlag' + (komt ? ' komt' : ' gespeeld'));
      knop.type = 'button';
      knop.style.left = p.x + '%'; knop.style.top = p.y + '%';
      knop.setAttribute('aria-expanded', 'false');
      knop.setAttribute('aria-controls', 'kaart-pop');
      knop.setAttribute('aria-label', gr.gigs.length + ' ' + T(gr.gigs.length === 1 ? 'kaart.optreden' : 'kaart.optredens') + ' ' + gr.naam);
      var html = '<span class="vlag-paal" aria-hidden="true"></span>';
      // Komend optreden: geel vlaggetje. Al gespeeld: Union Jack (klein eronder als er ook nog iets komt).
      // Elke zaal met een komend optreden krijgt een eigen geel vlaggetje aan dezelfde stok.
      var zalen = [];
      gr.gigs.forEach(function (g) { if (g.d >= vandaag && zalen.indexOf(g.zaal) < 0) zalen.push(g.zaal); });
      var extra = Math.max(0, zalen.length - 1);
      if (extra) knop.style.setProperty('--extra', extra);
      zalen.forEach(function (z, i) { html += VLAG_GEEL.replace('{r}', 'hoofd').replace('class="', 'style="--i:' + i + '" class="'); });
      if (was) html += VLAG_UJ.replace('{r}', komt ? 'bij' : 'hoofd').replace('class="', 'style="--i:' + extra + '" class="');
      if (gr.gigs.some(function (g) { return g.kroon && g.d >= vandaag; })) html += '<span class="vlag-kroon" aria-hidden="true">' + KROON_SVG + '</span>';
      html += '<span class="vlag-naam" aria-hidden="true"></span>';
      knop.innerHTML = html;
      knop.querySelector('.vlag-naam').textContent = gr.naam;
      knop.addEventListener('click', function (e) {
        e.stopPropagation();
        if (knop.getAttribute('aria-expanded') === 'true') kaartSluit(false); else kaartOpen(knop, gr);
      });
      knop.dataset.y = p.y;
      vlak.appendChild(knop);
    });
    kaartNamen();
  }
  // Zet plaatsnamen zo neer dat ze niet over elkaar of over een vlaggetje vallen.
  function kaartNamen() {
    var vlak = $('kaart-vlak');
    if (!vlak) return;
    var knoppen = Array.from(vlak.querySelectorAll('.vlag'));
    knoppen.sort(function (a, b) { return a.dataset.y - b.dataset.y; });
    knoppen.forEach(function (k, i) { k.style.zIndex = 1; vlak.appendChild(k); });
    var bezet = [];
    knoppen.forEach(function (k) {
      k.querySelectorAll('.vlag-doek, .vlag-paal, .vlag-kroon').forEach(function (d) { bezet.push(d.getBoundingClientRect()); });
    });
    var vb = vlak.getBoundingClientRect();
    function overlap(r) {
      var t = 0;
      if (r.left < vb.left || r.right > vb.right || r.top < vb.top || r.bottom > vb.bottom) t += 5000;
      bezet.forEach(function (q) {
        var w = Math.min(r.right, q.right) - Math.max(r.left, q.left), h = Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top);
        if (w > 0 && h > 0) t += w * h;
      });
      return t;
    }
    var opties = ['', 'naam-rechts', 'naam-links', 'naam-boven'];
    knoppen.forEach(function (k) {
      var naam = k.querySelector('.vlag-naam'), beste = '', min = Infinity;
      opties.forEach(function (o) {
        opties.forEach(function (x) { if (x) k.classList.remove(x); });
        if (o) k.classList.add(o);
        var t = overlap(naam.getBoundingClientRect());
        if (t < min - 1) { min = t; beste = o; }
      });
      opties.forEach(function (x) { if (x) k.classList.remove(x); });
      if (beste) k.classList.add(beste);
      bezet.push(naam.getBoundingClientRect());
    });
  }
  document.addEventListener('click', function (e) {
    var pop = $('kaart-pop');
    if (pop && !pop.hidden && !pop.contains(e.target)) kaartSluit(false);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') kaartSluit(true); });
  var kaartTimer;
  window.addEventListener('resize', function () { kaartSluit(false); clearTimeout(kaartTimer); kaartTimer = setTimeout(kaartNamen, 150); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(kaartNamen);

  /* ---------- Riders ---------- */
  function riders() {
    $('riders-lijst').replaceChildren();
    (typeof RIDERS !== 'undefined' ? RIDERS : []).forEach(function (r) {
      var li = el('li', 'rider');
      var t = el('div');
      t.appendChild(el('div', 'rider-titel', V(r, 'titel')));
      if (r.omschrijving) t.appendChild(el('div', 'rider-tekst', V(r, 'omschrijving')));
      li.appendChild(t);
      var bestand = V(r, 'bestand');
      if (bestand) {
        var a = el('a', 'chip', T('riders.download'));
        a.href = 'riders/' + bestand; a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('download', bestand);
        li.appendChild(a);
      } else {
        li.appendChild(el('span', 'chip op-aanvraag', T('riders.aanvraag')));
      }
      $('riders-lijst').appendChild(li);
    });
  }

  /* ---------- Contact ---------- */
  if (typeof BAND !== 'undefined') {
    $('mail').textContent = BAND.email;
    $('mail').href = 'mailto:' + BAND.email;
    $('ig').href = BAND.instagram;
    $('ig-naam').textContent = BAND.instagramNaam || '';
    $('fb').href = BAND.facebook;
    if (BAND.youtube) { $('yt').href = BAND.youtube; $('yt-naam').textContent = BAND.youtubeNaam || ''; }
    else $('yt').parentNode.hidden = true;
    if (BAND.soundcloud) { $('sc').href = BAND.soundcloud; $('sc-naam').textContent = BAND.soundcloudNaam || ''; }
    else $('sc').parentNode.hidden = true;
  }
  // Contactpersoon: alle talen tonen het internationale nummer (+31).
  function contactPersoon() {
    if (typeof BAND === 'undefined' || !BAND.contactTel) { $('persoon-naam').parentNode.hidden = true; return; }
    $('persoon-naam').textContent = BAND.contactNaam || '';
    $('tel').href = 'tel:' + BAND.contactTel;
    $('tel').textContent = BAND.contactTelTekst
      || BAND.contactTel.replace(/^\+31(6)(\d{2})(\d{2})(\d{2})(\d{2})$/, '+31 $1 $2 $3 $4 $5');
  }
  $('kopieer').addEventListener('click', function () {
    var knop = this;
    function klaar(k) { knop.textContent = T(k); setTimeout(function () { knop.textContent = T('kopieer'); }, 1800); }
    function selecteer() {
      var r = document.createRange(); r.selectNodeContents($('mail'));
      var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
      klaar('geselecteerd');
    }
    try {
      navigator.clipboard.writeText(BAND.email).then(function () { klaar('gekopieerd'); }, selecteer);
    } catch (e) { selecteer(); }
  });


  /* ---------- Muziek: tracklist met demo's ---------- */
  var speler = new Audio(); speler.preload = 'none';
  var actief = null;
  function knopStand(knop, speelt) {
    knop.classList.toggle('speelt', speelt);
    knop.setAttribute('aria-pressed', speelt ? 'true' : 'false');
    knop.setAttribute('aria-label', T(speelt ? 'muziek.pauze' : 'muziek.demo-knop') + knop.dataset.titel);
  }
  function tekenTracks() {
    var lijst = $('tracks'), beeld = $('setlist-beeld'), rij = $('demo-rij'); if (!lijst || !beeld) return;
    lijst.textContent = ''; if (rij) rij.textContent = '';
    beeld.querySelectorAll('.sticker').forEach(function (n) { n.remove(); });
    (typeof MUZIEK !== 'undefined' ? MUZIEK : []).forEach(function (n, i) {
      lijst.appendChild(el('li', null, n.titel));
      if (!n.demo || !n.plek) return;
      var markeer = el('button', 'markeer');
      markeer.type = 'button'; markeer.tabIndex = -1; markeer.setAttribute('aria-hidden', 'true'); markeer.dataset.src = n.demo;
      markeer.style.left = n.plek[0] + '%'; markeer.style.top = n.plek[1] + '%'; markeer.style.width = (n.plek[2] || 12) + '%';
      beeld.appendChild(markeer);
      var st = el('div', 'sticker');
      st.style.left = (n.plek[0] - 1.6) + '%'; st.style.top = n.plek[1] + '%';
      st.style.setProperty('--draai', [-10, 7, -5, 9][i % 4] + 'deg');
      var knop = el('button', 'demo-knop');
      knop.type = 'button'; knop.dataset.titel = n.titel; knop.dataset.src = n.demo;
      knop.innerHTML = '<span class="sticker-tekst">' + T('muziek.demo') + '</span><svg viewBox="0 0 24 24" aria-hidden="true"><path class="i-speel" d="M7 4l13 8-13 8z"/><path class="i-pauze" d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';
      var balk = el('span', 'voortgang'); balk.appendChild(el('span', 'voortgang-vul'));
      st.appendChild(knop); st.appendChild(balk);
      knopStand(knop, actief === n.demo && !speler.paused);
      function speelAf() {
        if (actief === n.demo) { if (speler.paused) speler.play(); else speler.pause(); return; }
        actief = n.demo; speler.src = n.demo; speler.play();
      }
      knop.addEventListener('click', speelAf);
      markeer.addEventListener('click', speelAf);
      beeld.appendChild(st);
      if (rij) {
        var tk = el('button', 'demo-tekstknop');
        tk.type = 'button'; tk.dataset.src = n.demo; tk.dataset.titel = n.titel;
        tk.innerHTML = '<span class="tk-icoon" aria-hidden="true"><svg viewBox="0 0 24 24"><path class="i-speel" d="M7 4l13 8-13 8z"/><path class="i-pauze" d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg></span>';
        tk.appendChild(el('span', 'tk-titel', n.titel));
        knopStand(tk, actief === n.demo && !speler.paused);
        tk.addEventListener('click', speelAf);
        rij.appendChild(tk);
      }
    });
  }
  function werkKnoppenBij() {
    document.querySelectorAll('#demo-rij .demo-tekstknop').forEach(function (k) {
      knopStand(k, k.dataset.src === actief && !speler.paused);
    });
    document.querySelectorAll('#setlist-beeld .demo-knop').forEach(function (k) {
      var dit = k.dataset.src === actief;
      knopStand(k, dit && !speler.paused);
      var m = document.querySelector('#setlist-beeld .markeer[data-src="' + k.dataset.src + '"]');
      if (m) m.classList.toggle('speelt', dit && !speler.paused);
      var vul = k.parentNode.querySelector('.voortgang-vul');
      if (!dit) vul.style.width = '0%';
    });
  }
  ['play', 'pause', 'ended'].forEach(function (ev) { speler.addEventListener(ev, werkKnoppenBij); });
  speler.addEventListener('timeupdate', function () {
    var k = document.querySelector('#setlist-beeld .demo-knop[data-src="' + actief + '"]');
    if (k && speler.duration) k.parentNode.querySelector('.voortgang-vul').style.width = (speler.currentTime / speler.duration * 100) + '%';
  });
  speler.addEventListener('ended', function () { speler.currentTime = 0; });

  /* ---------- Vindbaarheid: optredens als gestructureerde gegevens voor Google ---------- */
  (function () {
    if (!komend.length) return;
    var events = komend.filter(function (g) { return !g.voorbeeld; }).map(function (g) {
      var ev = {
        '@type': 'MusicEvent',
        'name': 'Pretty Vacant, Sex Pistols tribute' + (g.zaal ? ' in ' + g.zaal : ''),
        'startDate': g.datum + (g.tijd ? 'T' + g.tijd : ''),
        'endDate': g.einddatum || g.datum,
        'eventStatus': 'https://schema.org/EventScheduled',
        'eventAttendanceMode': 'https://schema.org/OfflineEventAttendanceMode',
        'location': {
          '@type': 'Place',
          'name': g.zaal || g.plaats,
          'address': { '@type': 'PostalAddress', 'streetAddress': g.adres || undefined, 'postalCode': g.postcode || undefined, 'addressLocality': (g.plaats || '').replace(/\s*\(.*\)$/, ''), 'addressCountry': g.land || 'NL' }
        },
        'image': 'https://prettyvacant.nl/img/deelbeeld.jpg',
        'description': 'Pretty Vacant speelt de nummers van de Sex Pistols live.',
        'performer': { '@type': 'MusicGroup', '@id': 'https://prettyvacant.nl/#band', 'name': 'Pretty Vacant' },
        'organizer': { '@type': 'Organization', 'name': g.zaal || 'Pretty Vacant', 'url': g.tickets || 'https://prettyvacant.nl/' },
        'url': g.tickets || 'https://prettyvacant.nl/#tour'
      };
      if (g.tickets || g.status === 'gratis' || g.prijs != null) {
        ev.offers = {
          '@type': 'Offer',
          'url': g.tickets || 'https://prettyvacant.nl/#tour',
          'price': g.status === 'gratis' ? 0 : (g.prijs != null ? g.prijs : undefined),
          'priceCurrency': 'EUR',
          'availability': g.status === 'uitverkocht' ? 'https://schema.org/SoldOut' : 'https://schema.org/InStock'
        };
        if (ev.offers.price === undefined) delete ev.offers.price;
      }
      return ev;
    });
    var sc = document.createElement('script');
    sc.type = 'application/ld+json';
    sc.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': events });
    document.head.appendChild(sc);
  })();

  /* ---------- Sex Pistols nieuws (nieuws.json + eigen berichten uit gegevens.js) ---------- */
  var NIEUWS_DATA = null;
  var GOOGLE = { nl: 'hl=nl&gl=NL&ceid=NL:nl', en: 'hl=en-GB&gl=GB&ceid=GB:en', de: 'hl=de&gl=DE&ceid=DE:de' };
  function nieuws() {
    var lijst = $('nieuws-lijst'); if (!lijst) return;
    $('nieuws-meer').href = 'https://news.google.com/search?q=%22Sex%20Pistols%22&' + GOOGLE[taal];
    $('nieuws-meer').href = 'https://news.google.com/search?q=' + encodeURIComponent('"Sex Pistols" OR "John Lydon" OR "Glen Matlock" OR "Never Mind the Bollocks"') + '&' + GOOGLE[taal];
    lijst.replaceChildren();
    var eigen = (typeof NIEUWS_EXTRA !== 'undefined' ? NIEUWS_EXTRA : []).filter(function (n) { return n && n.link && n.titel; })
      .map(function (n) { return { titel: V(n, 'titel'), bron: n.bron || '', link: n.link, datum: n.datum || '', eigen: true }; });
    var auto = NIEUWS_DATA ? (NIEUWS_DATA[taal] || NIEUWS_DATA.en || []) : [];
    var links = {};
    var alles = eigen.concat(auto).filter(function (n) {
      if (!/^https:\/\//.test(n.link) || links[n.link]) return false;
      links[n.link] = 1; return true;
    }).sort(function (a, b) { return String(b.datum).localeCompare(String(a.datum)); }).slice(0, 8);
    alles.forEach(function (n) {
      var li = el('li', 'bericht');
      var a = el('a'); a.href = n.link; a.target = '_blank'; a.rel = 'noopener';
      var meta = el('span', 'bericht-meta');
      if (n.datum) {
        var d = datum(n.datum);
        meta.appendChild(el('span', 'bericht-datum', d.getDate() + ' ' + T('maanden')[d.getMonth()] + ' ' + d.getFullYear()));
      }
      if (n.bron) meta.appendChild(el('span', 'bericht-bron', n.bron));
      a.appendChild(meta);
      a.appendChild(el('span', 'bericht-titel', n.titel));
      a.setAttribute('aria-label', n.titel + (n.bron ? ', ' + T('nieuws.lees') + n.bron : ''));
      li.appendChild(a);
      lijst.appendChild(li);
    });
    $('nieuws-leeg').hidden = alles.length > 0;
  }
  fetch('nieuws.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; })
    .then(function (j) { NIEUWS_DATA = j; nieuws(); }, function () { nieuws(); });

  /* ---------- Alles tekenen, en opnieuw bij taalwissel ---------- */
  function teken() {
    vasteTeksten(); contactPersoon(); knipKoppen(); band(); tour(); kaart(); heroVideo(); video(); fotos(); riders(); tekenTracks(); nieuws();
  }
  document.querySelectorAll('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.dataset.lang === taal) return;
      taal = b.dataset.lang;
      try { localStorage.setItem('pv-taal', taal); } catch (e) {}
      teken();
    });
  });
  teken();
})();
