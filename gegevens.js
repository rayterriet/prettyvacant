/* =========================================================
   PRETTY VACANT, GEGEVENS VAN DE SITE

   De site is drietalig (NL, UK en DE). Velden die eindigen op _en
   zijn de Engelse versie, velden op _de de Duitse. Laat je een
   Duits veld weg, dan toont de Duitse site de Engelse tekst.
   Laat je een Engels veld weg, dan wordt het de Nederlandse tekst.
   Dit is het enige bestand dat je normaal hoeft aan te passen.

   Op GitHub: open dit bestand, klik op het potloodje,
   pas iets aan en klik op "Commit changes". Klaar.

   Let op de schrijfwijze: tekst tussen 'aanhalingstekens',
   en na elke regel of elk blokje { } een komma.
   ========================================================= */

const BAND = {
  email: 'info@prettyvacant.nl',
  instagram: 'https://www.instagram.com/prettyvacant_band/',
  instagramNaam: '@prettyvacant_band',
  facebook: 'https://www.facebook.com/profile.php?id=61591733096831',
  youtube: 'https://www.youtube.com/@prettyvacantsexpistolstribute',
  youtubeNaam: '@prettyvacantsexpistolstribute',
  soundcloud: 'https://soundcloud.com/pretty-vacant-570611100',
  soundcloudNaam: 'Pretty Vacant',
  // Contactpersoon voor boekingen (telefoon met +31, zonder spaties):
  contactNaam: 'Jurrien Schadron',
  contactTel: '+31648600032',
  contactTelTekst: '+31 6 48 60 00 32',
};

/* ---------------------------------------------------------
   DE BAND
   foto (mag je weglaten): zet een portret in de map "fotos"
   en vul de bestandsnaam in, bijvoorbeeld foto: 'ronald.jpg'
   --------------------------------------------------------- */
const LEDEN = [
  // 'plek': waar de naam over de bandfoto (fotos/band-union-jack.jpg) komt, in procenten van links en van boven.
  { naam: 'Jurrien', rol: 'Bas', rol_en: 'Bass', rol_de: 'Bass', plek: [14, 84] },
  { naam: 'Ronald', rol: 'Zang', rol_en: 'Vocals', rol_de: 'Gesang', plek: [40, 89] },
  { naam: 'Ray', rol: 'Gitaar', rol_en: 'Guitar', rol_de: 'Gitarre', plek: [60.5, 84] },
  { naam: 'Arthur', rol: 'Drums', rol_en: 'Drums', rol_de: 'Schlagzeug', plek: [81, 89] },
];

/* ---------------------------------------------------------
   TOURDATA
   Eén blokje per optreden. Datum altijd als 'JJJJ-MM-DD'.
   Optredens in het verleden verhuizen vanzelf naar "Eerder gespeeld".
   status (mag je weglaten): 'uitverkocht', 'gratis' of 'besloten'
   tickets (mag je weglaten): link naar de kaartverkoop
   voorprogramma en voorprogramma_tijd (mag je weglaten): naam en starttijd van de support-act
   prijs (mag je weglaten): toegangsprijs in euro's, bijvoorbeeld prijs: 10
   land (mag je weglaten): landcode voor optredens buiten Nederland, bijvoorbeeld land: 'DE'
   adres en postcode (mag je weglaten): komen in de pop-up op de tourkaart en bij Google
   ligging: [breedtegraad, lengtegraad] van de zaal, voor het vlaggetje op de tourkaart.
     Opzoeken: klik in Google Maps met rechts op de zaal, de bovenste regel zijn de twee getallen.
     Zonder ligging staat het optreden wel in de lijst maar niet op de kaart.
   kroon (mag je weglaten): kroon: true zet een oranje kroontje bij het optreden (Koningsdag)
   Naast de lijst staat de tourkaart. Optredens in dezelfde plaats krijgen samen één vlaggetje.
   --------------------------------------------------------- */
const TOUR = [
  { datum: '2026-10-24', tijd: '22:30', zaal: 'De Stadsgraaf', plaats: 'Enschede', voorprogramma: 'RUK', voorprogramma_tijd: '21:00', status: 'gratis', adres: 'Stadsgravenstraat 47', postcode: '7511 EP', ligging: [52.2203, 6.8925] },
  { datum: '2026-11-27', tijd: '21:00', zaal: 'Café De Flierefluiter', plaats: 'Apeldoorn', status: 'gratis', adres: 'Marktstraat 22', postcode: '7311 LH', ligging: [52.2116, 5.9655] },
  { datum: '2027-01-22', zaal: 'Wielercafé', plaats: 'Doetinchem', status: 'gratis', adres: 'Spinbaan 21C', ligging: [51.9640, 6.2890] },
  { datum: '2027-02-19', zaal: 'Jolly Jug', plaats: 'Enschede', status: 'gratis', adres: 'Oude Markt 10', postcode: '7511 GA', ligging: [52.2212, 6.8948] },
  { datum: '2027-03-13', tijd: '21:00', zaal: 'Rebel Yell', plaats: 'Breda', status: 'gratis', ligging: [51.5890, 4.7760] },
  { datum: '2027-03-26', tijd: '22:30', zaal: 'Bluescafe', plaats: 'Apeldoorn', status: 'gratis', adres: 'Nieuwstraat 74A', postcode: '7311 BT', ligging: [52.2125, 5.9632] },
  { datum: '2027-04-02', tijd: '20:30', zaal: "'t Zuidje", plaats: 'Den Bosch', prijs: '6.20', ligging: [51.6880, 5.3040] },
  { datum: '2027-04-04', tijd: '17:00', zaal: 'Café Die Twee', plaats: 'Bergen op Zoom', status: 'gratis', adres: 'Koepelstraat 112', postcode: '4611 LV', ligging: [51.4950, 4.2920] },
  { datum: '2027-04-10', zaal: 'Leuvenheim Live', plaats: 'Leuvenheim', status: 'gratis', ligging: [52.0640, 6.1640] },
  { datum: '2027-04-24', tijd: '20:00', zaal: "Café 't Bolwerk", plaats: 'Winterswijk', status: 'gratis', adres: 'Kottenseweg 7', postcode: '7101 JM', ligging: [51.9705, 6.7230] },
  { datum: '2027-04-27', tijd: '16:00', zaal: 'Café De Flierefluiter', plaats: 'Apeldoorn', status: 'gratis', kroon: true, adres: 'Marktstraat 22', postcode: '7311 LH', ligging: [52.2116, 5.9655] },
  { datum: '2027-05-28', zaal: 'Culucu Bar', adres: 'Hohe Straße 123', postcode: '47533', plaats: 'Kleve (Duitsland)', plaats_en: 'Kleve (Germany)', plaats_de: 'Kleve', land: 'DE', status: 'gratis', ligging: [51.8030, 6.1150] },
  { datum: '2027-06-04', tijd: '20:30', zaal: 'Café So What', plaats: 'Steenbergen', ligging: [51.5847, 4.3197] },
  { datum: '2027-07-03', tijd: '21:00', zaal: 'Stage Music Cafe', plaats: 'Eindhoven', status: 'gratis', adres: 'Stratumseind 25', postcode: '5611 EN', ligging: [51.4378, 5.4838] },
  { datum: '2027-10-02', tijd: '20:00', zaal: 'Hèt Café van Wervershoof', adres: 'Dorpsstraat 76', plaats: 'Wervershoof', prijs: 5, ligging: [52.7305, 5.1600] },
  // Nieuw optreden? Kopieer een regel hierboven en pas hem aan, bijvoorbeeld:
  // { datum: '2027-05-15', tijd: '21:30', zaal: 'Naam zaal', plaats: 'Stad', tickets: 'https://...' },
];

/* ---------------------------------------------------------
   VIDEO'S
   YouTube: neem het stukje na "v=" uit de YouTube-link.
   Voorbeeld: https://www.youtube.com/watch?v=abc123XYZ  ->  id: 'abc123XYZ'
   Eigen videobestand: zet de .mp4 (liefst kleiner dan 50 MB) en een
   plaatje in de map "video" en vul bestand en poster in.
   --------------------------------------------------------- */
// Muzieksectie: onze setlijst, in de volgorde van de foto img/setlist.jpg.
// Bij een nummer met een live demo staat 'demo' (mp3 in de map muziek/) en 'plek':
// waar het nummer op de foto staat: [links, hoogte, breedte] in procenten van de foto.
// De markering komt over het nummer heen, de speelsticker er links naast.
const MUZIEK = [
  { titel: 'Pretty Vacant', demo: 'muziek/pretty-vacant-demo.mp3', plek: [23.6, 26.2, 14.2] },
  { titel: 'Holidays in the Sun' },
  { titel: 'No Feelings' },
  { titel: 'Submission' },
  { titel: 'Problems' },
  { titel: 'Seventeen' },
  { titel: 'Did You No Wrong' },
  { titel: 'Liar' },
  { titel: 'Bodies', demo: 'muziek/bodies-demo.mp3', plek: [24.3, 50.6, 8.6] },
  { titel: "(I'm Not Your) Stepping Stone" },
  { titel: 'God Save the Queen', demo: 'muziek/god-save-the-queen-demo.mp3', plek: [24.3, 55.9, 17.8] },
  { titel: 'Satellite' },
  { titel: 'New York' },
  { titel: 'Substitute' },
  { titel: 'E.M.I.' },
  { titel: 'Anarchy in the U.K.', demo: 'muziek/anarchy-in-the-uk-demo.mp3', plek: [24, 71.1, 19.6] },
  { titel: 'Silly Thing' },
  { titel: 'No One Is Innocent' },
  { titel: 'I Wanna Be Me' },
];

/* ---------------------------------------------------------
   PROMO BOVENAAN
   Deze video speelt zonder geluid bovenaan de site, met een knop
   voor geluid. Zet de hele regel "bestand" uit (//) om weer de
   artwork-afbeelding bovenaan te tonen.
   --------------------------------------------------------- */
const HERO_VIDEO = {
  bestand: 'promo-2026-v2.mp4',
  poster: 'promo-2026-v2.jpg',
};

const VIDEOS = [
  {
    id: 'DXjORAp2zjk',
    titel: 'Promo, lange versie, Pretty Vacant (december 2026)',
    titel_en: 'Promo, long version, Pretty Vacant (December 2026)',
    titel_de: 'Promo, lange Version, Pretty Vacant (Dezember 2026)',
  },
  {
    bestand: 'promo-2026-v2.mp4',
    poster: 'promo-2026-v2.jpg',
    titel: 'Korte promo, Pretty Vacant (2026)',
    titel_en: 'Short promo, Pretty Vacant (2026)',
    titel_de: 'Kurzer Promo-Clip, Pretty Vacant (2026)',
  },
  // TIJDELIJK UITGEZET (20-11-2026). Haal de // weg om de aftermovie terug te zetten.
  // {
  //   bestand: 'aftermovie-enschede-2026.mp4',
  //   poster: 'aftermovie-enschede-2026.jpg',
  //   titel: 'Aftermovie, onze allereerste try-out in De Stadsgraaf, Enschede (24-10-2026)',
  //   titel_en: 'Aftermovie, our very first try-out at De Stadsgraaf, Enschede (24-10-2026)',
  //   titel_de: 'Aftermovie, unser allererster Try-out im De Stadsgraaf, Enschede (24.10.2026)',
  // },
  // { id: 'abc123XYZ', titel: 'Anarchy in the U.K., live in ...', titel_en: 'Anarchy in the U.K., live at ...' },
];

/* ---------------------------------------------------------
   FOTO'S
   Zet de foto's in de map "fotos" en noem ze hier.
   Liefst liggend en niet groter dan ca. 2000 pixels breed.
   --------------------------------------------------------- */
const FOTOS = [
  // Bandfoto erbij? Zet hem in de map "fotos" en voeg een regel toe:
  // { bestand: 'live-enschede.jpg', onderschrift: 'Live in De Stadsgraaf, Enschede', onderschrift_en: 'Live at De Stadsgraaf, Enschede' },
];

/* ---------------------------------------------------------
   RIDERS
   Zet de PDF's in de map "riders" en vul de bestandsnaam in.
   Leeg laten ('') betekent: "op aanvraag".
   --------------------------------------------------------- */
const RIDERS = [
  { titel: 'Technische rider', titel_en: 'Technical rider', titel_de: 'Technischer Rider',
    omschrijving: 'Bezetting, inputlijst, monitors, backline en stroom', omschrijving_en: 'Line-up, input list, monitors, backline and power', omschrijving_de: 'Besetzung, Inputliste, Monitore, Backline und Strom', bestand: 'pretty-vacant-rider-2026.pdf' },
  { titel: 'Stageplot', titel_en: 'Stage plot', titel_de: 'Stageplot',
    omschrijving: 'Opstelling op het podium (pagina 3 van de rider)', omschrijving_en: 'Stage layout (page 3 of the rider)', omschrijving_de: 'Bühnenaufbau (Seite 3 des Riders)', bestand: 'pretty-vacant-rider-2026.pdf' },
  { titel: 'Hospitality rider', titel_en: 'Hospitality rider', titel_de: 'Hospitality Rider',
    omschrijving: 'Kleedkamer, catering en parkeren', omschrijving_en: 'Dressing room, catering and parking', omschrijving_de: 'Backstage, Catering und Parken', bestand: '' },
];

/* ---------------------------------------------------------
   SEX PISTOLS NIEUWS
   De koppen in de nieuwssectie worden elke ochtend automatisch
   opgehaald (bestand nieuws.json, daar hoef je niets mee).
   Wil je zelf een artikel uitlichten? Zet het hieronder. Het komt
   tussen de automatische koppen te staan, gesorteerd op datum.
   titel_en en titel_de mag je weglaten.
   --------------------------------------------------------- */
const NIEUWS_EXTRA = [
  { datum: '2026-11-24', bron: 'Far Out Magazine',
    titel: 'Sex Pistols en Frank Carter bevestigen: de tour van 2026 wordt hun laatste',
    titel_en: 'Sex Pistols and Frank Carter confirm 2026 tour will be their final shows',
    titel_de: 'Sex Pistols und Frank Carter bestätigen: Die Tour 2026 wird ihre letzte',
    link: 'https://faroutmagazine.co.uk/sex-pistols-frank-carter-confirm-2026-tour-will-be-their-final-shows/' },
  // { datum: '2026-11-24', bron: 'Far Out Magazine', titel: 'Kop van het artikel', link: 'https://faroutmagazine.co.uk/...' },
];
