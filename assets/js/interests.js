/**
 * CENTRES D'INTÉRÊT — chaque carte ouvre son propre « univers »
 * Sport (stade de nuit), Voyage (carnet + carte du monde), Lecture (papier, serif).
 * Les textes reprennent ceux de l'ancien portfolio Weebly.
 */

(function () {
  const IMG = 'assets/images/interets/';
  // width/height des images (assets/js/image-sizes.js) : la place est réservée avant le chargement
  const imgSize = window.imgSize || (() => '');
  const VID = 'assets/videos/';

  // Textes : français par défaut, anglais sur en.html (assets/js/i18n-en.js)
  const EN = window.I18N_EN || null;
  const T = Object.assign({
    close: "Fermer",
    kicker: "Centre d'intérêt",
    dialog: "Centre d'intérêt : ",
    sportLead: "L'école de la vie, sur le terrain depuis l'âge de 6 ans.",
    sportP1: "Le sport est essentiel dans ma vie. Sans ma dose d'adrénaline, de compétition et de surpassement, je me\n                sens perdu. C'est pour cela qu'il occupe une place centrale dans mon existence.",
    sportP2: "Je pratique le sport depuis l'âge de 6 ans, notamment le football. Pour moi, le sport est l'école de la\n                vie : c'est en le pratiquant que l'on se développe, que l'on se trouve et que l'on crée du lien social.",
    sportP3: "Le football m'a permis de me forger une détermination, une discipline et un esprit de compétiteur.",
    sportStat1: "6 ans",
    sportStat1Text: "mes débuts au football",
    sportStat2Text: "valeurs : détermination, discipline, compétition",
    sportQuote: "« Le sport va chercher la peur pour la dominer, la fatigue pour en triompher, la difficulté pour la vaincre. »",
    voyageTitle: "Carnet de voyage",
    voyageLead: "Découvrir de nouveaux paysages et de nouvelles mœurs pour\n            enrichir ma culture et me ressourcer.",
    mapLoading: "Chargement de la carte…",
    legendVisited: "Pays visités",
    legendHome: "France, où je vis",
    legendDest: "Destinations",
    voyageP1: "Voyager est quelque chose que j'affectionne particulièrement. Découvrir de nouveaux paysages et de\n                nouvelles mœurs enrichit ma culture et me permet de me ressourcer.",
    voyageP2: "L'endroit où je me ressource le plus souvent est la <strong>Martinique</strong>. Originaire de cette\n                île, je ne peux qu'être ébloui par ce territoire que j'aime profondément : ses paysages sauvages,\n                paradisiaques et montagneux en font l'une des plus belles îles au monde. Et je n'exagère pas !\n                Malgré ses défauts, je ne cesse de l'aimer.",
    voyageQuote: "« Quelle magnifique île ! »",
    lectureTitle: "Lecture",
    lectureQuote: "« La lecture nourrit l'âme, comme le pain nourrit le corps. »",
    lectureP1: "Lire me permet de m'évader et de réfléchir à la vie. La réflexion est un processus qui invite à se\n                remettre en question et à porter un nouveau regard sur le monde.",
    lectureP2: "La lecture apaise mon âme, me détend et enrichit mes connaissances, dans un monde où la connaissance\n                est parfois jugée inutile. Pour moi, c'est tout le contraire !",
    mapOffline: "Carte indisponible hors connexion.",
    mapLabel: "Carte des destinations : Martinique, Madrid, Londres et Göteborg",
    bookAlt: "Le livre « La beauté sauvera le monde », de Fiodor Dostoïevski",
    bookAlt2: "Le livre « L’art de se connaître soi-même », d’Arthur Schopenhauer",
    photoSoon: "Photo à venir",
    photoPrev: "Photo précédente",
    photoNext: "Photo suivante",
    galleryPhoto: "photo",
    sportAlt: "Sport",
    voyageAlt: "Voyage"
  }, EN && EN.interests);

  // ---------- Destinations de la carte du monde ----------
  // coords : [longitude, latitude] ; labelDx/labelDy : décalage de l'étiquette
  const DESTINATIONS = [
    {
      id: 'martinique',
      name: 'Martinique',
      country: 'France · Antilles',
      coords: [-61.02, 14.64],
      label: { dx: 18, dy: 8, anchor: 'start' },
      caption: "Mon île d'origine, l'endroit où je me ressource le plus souvent.",
      photos: ['voyage_8.webp', 'voyage_2.webp', 'voyage_6.webp', 'voyage_1.webp', 'voyage_7.jpg']
    },
    {
      id: 'madrid',
      name: 'Madrid',
      country: 'Espagne',
      coords: [-3.70, 40.42],
      label: { dx: -18, dy: 8, anchor: 'end' },
      caption: 'Séminaire de gestion de crise avec ma formation, et visite de l’Atlético de Madrid.',
      storyTitle: 'Le contexte du voyage',
      story: [
        "Je me suis rendu en Espagne pour un séminaire de gestion de crise organisé par ma formation. Pendant une semaine, nous avons eu la chance d'être accompagnés par Alazana, cabinet de conseil en stratégie et organisation, ainsi que par des formateurs spécialisés en gestion de crise, en psychologie et dans d'autres domaines, pour gérer une situation de crise simulée. Pour mettre en pratique ces apprentissages, nous sommes ensuite partis en pleine nature affronter une véritable crise et nous dépasser, aussi bien humainement que mentalement !",
        "Ce séjour a aussi été l'occasion de visiter l'Atlético de Madrid. Nous y avons été reçus par l'Hospitality Account Manager du club, qui nous a présenté son organisation, son modèle économique, ses enjeux sportifs et financiers."
      ],
      photos: [
        'madrid_1.webp', 'madrid_2.webp', 'madrid_3.webp', 'madrid_4.webp', 'madrid_5.webp', 'madrid_6.webp', 'madrid_7.webp',
        { video: 'madrid_stade.mp4', poster: 'madrid_stade_apercu.webp' },
        'madrid_8.webp', 'madrid_9.webp', 'madrid_10.webp', 'madrid_11.webp',
        { video: 'madrid_train.mp4', poster: 'madrid_train_apercu.webp' }
      ],
      alts: [
        "Akins dans les tribunes du stade de l'Atlético de Madrid",
        "Grande place pavée sous le soleil",
        "Rue de Madrid illuminée, de nuit",
        "Le stade de l'Atlético de Madrid sous son toit",
        "La pelouse du stade de l'Atlético de Madrid, vue du bord du terrain",
        "Tribunes et pelouse du stade de l'Atlético de Madrid",
        "Akins face à la pelouse du stade de l'Atlético de Madrid",
        "Vidéo : vue sur la pelouse depuis les tribunes du stade de l'Atlético de Madrid",
        "Match dans un stade madrilène, vu des tribunes",
        "Salle d'apparat ornée des armoiries royales d'Espagne",
        "Chapelle décorée de dorures et de fresques",
        "Couronne royale exposée sous vitrine",
        "Vidéo : arrivée d'un train en gare à Madrid"
      ]
    },
    {
      id: 'londres',
      name: 'Londres',
      country: 'Royaume-Uni',
      coords: [-0.13, 51.51],
      label: { dx: -18, dy: 8, anchor: 'end' },
      caption: 'De Westminster au palais de Buckingham, jusqu’au stade de Chelsea.',
      photos: ['londres_1.webp', 'londres_2.webp', 'londres_3.webp', 'londres_4.webp', 'londres_5.webp', 'londres_6.webp', 'londres_7.webp', 'londres_8.webp', 'londres_9.jpg'],
      alts: [
        "Big Ben et le palais de Westminster",
        "Le palais de Buckingham",
        "Le Victoria Memorial devant le palais de Buckingham",
        "Ruelle bordée de briques à Londres",
        "Rue londonienne par temps gris",
        "Quai de la gare de London Paddington",
        "Train à quai dans une gare londonienne",
        "Supporters devant le stade de Chelsea",
        "Le mur « Welcome to The Shed Wall » du Chelsea Football Club"
      ]
    },
    {
      id: 'goteborg',
      name: 'Göteborg',
      country: 'Suède',
      coords: [11.97, 57.71],
      label: { dx: 18, dy: 8, anchor: 'start' },
      caption: 'Séjour sportif autour des stades de la ville, dont la Bravida Arena (2019).',
      photos: ['voyage_4.webp', 'voyage_5.webp']
    }
  ];

  if (EN && EN.destinations) {
    DESTINATIONS.forEach((d) => Object.assign(d, EN.destinations[d.id]));
  }

  // Codes ISO numériques des pays visités / de résidence (world-atlas)
  const VISITED = new Set(['724', '826', '752']); // Espagne, Royaume-Uni, Suède
  const HOME = new Set(['250']);                   // France

  const icon = (name, cls = 'w-5 h-5') => `<i data-lucide="${name}" class="${cls}"></i>`;

  const gallery = (files, alt) => `
    <div class="universe-gallery">
      ${files.map((f, i) => `
        <a href="${IMG}${f}" target="_blank" rel="noopener noreferrer">
          <img src="${IMG}${f}"${imgSize(IMG + f)} alt="${alt} — ${T.galleryPhoto} ${i + 1}" loading="lazy">
        </a>`).join('')}
    </div>`;

  // ---------- Univers ----------
  const UNIVERSES = {
    sport: () => `
      <div class="universe-panel universe-sport" role="document">
        <button type="button" class="universe-close" aria-label="${T.close}">${icon('x')}</button>

        <svg class="pitch-lines" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g fill="none" stroke="#FFFFFF" stroke-width="2">
            <rect x="40" y="40" width="920" height="520"/>
            <line x1="500" y1="40" x2="500" y2="560"/>
            <circle cx="500" cy="300" r="90"/>
            <rect x="40" y="170" width="140" height="260"/>
            <rect x="820" y="170" width="140" height="260"/>
            <rect x="40" y="235" width="50" height="130"/>
            <rect x="910" y="235" width="50" height="130"/>
          </g>
        </svg>

        <div class="universe-hero">
          <span class="sport-kicker text-xs font-bold uppercase block mb-4">${T.kicker} · 01</span>
          <h2 class="sport-title">Sport</h2>
          <p class="mt-4 text-base sm:text-lg max-w-xl">${T.sportLead}</p>
        </div>

        <div class="universe-body relative">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
            <div class="lg:col-span-7 space-y-4 text-[15px] leading-relaxed">
              <p>${T.sportP1}</p>
              <p>${T.sportP2}</p>
              <p>${T.sportP3}</p>
            </div>
            <div class="lg:col-span-5 grid grid-cols-2 gap-3 content-start">
              <div class="sport-stat"><strong>${T.sportStat1}</strong><span class="text-xs text-white/60">${T.sportStat1Text}</span></div>
              <div class="sport-stat"><strong>3</strong><span class="text-xs text-white/60">${T.sportStat2Text}</span></div>
            </div>
          </div>

          <blockquote class="sport-quote mb-10">
            ${T.sportQuote}
            <span class="block mt-2 text-sm font-sans tracking-normal text-white/50">— Pierre de Coubertin</span>
          </blockquote>

          ${gallery(['sport_1.webp', 'sport_6.webp', 'sport_4.webp', 'sport_5.jpg', 'sport_2.webp'], T.sportAlt)}
        </div>
      </div>`,

    voyage: () => `
      <div class="universe-panel universe-voyage" role="document">
        <button type="button" class="universe-close" aria-label="${T.close}">${icon('x')}</button>

        <div class="universe-hero">
          <span class="voyage-kicker text-xs font-bold uppercase block mb-4">${T.kicker} · 02</span>
          <h2 class="voyage-title">${T.voyageTitle}</h2>
          <p class="mt-4 text-base sm:text-lg max-w-xl">${T.voyageLead}</p>
        </div>

        <div class="universe-body">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
            <div class="lg:col-span-8">
              <div class="world-map" id="world-map">
                <div class="map-fallback">${T.mapLoading}</div>
              </div>
              <p class="text-xs mt-3 flex flex-wrap gap-x-5 gap-y-1">
                <span class="inline-flex items-center gap-2"><span class="w-3 h-3 rounded-sm bg-[#F2B45C] border border-[#D9822B]"></span>${T.legendVisited}</span>
                <span class="inline-flex items-center gap-2"><span class="w-3 h-3 rounded-sm bg-[#F9DDB0] border border-[#E3B26A]"></span>${T.legendHome}</span>
                <span class="inline-flex items-center gap-2"><span class="w-3 h-3 rounded-full bg-[#D9482B]"></span>${T.legendDest}</span>
              </p>
            </div>

            <div class="lg:col-span-4 flex flex-col gap-4">
              <div class="destination-list space-y-2">
                ${DESTINATIONS.map((d, i) => `
                  <button type="button" data-destination="${d.id}">
                    <span class="dest-num">${i + 1}</span>
                    <span class="min-w-0">
                      <span class="block text-sm font-bold">${d.name}</span>
                      <span class="block text-xs opacity-60">${d.country}</span>
                    </span>
                  </button>`).join('')}
              </div>
              <div class="destination-card" id="destination-card"></div>
            </div>
          </div>

          <div class="destination-story mb-10" id="destination-story" hidden></div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
            <div class="lg:col-span-7 space-y-4 text-[15px] leading-relaxed">
              <p>${T.voyageP1}</p>
              <p>${T.voyageP2}</p>
            </div>
            <div class="lg:col-span-5 flex items-center">
              <p class="voyage-title !text-4xl !leading-tight">${T.voyageQuote}</p>
            </div>
          </div>

          ${gallery(['voyage_2.webp', 'voyage_8.webp', 'voyage_6.webp', 'voyage_1.webp', 'voyage_7.jpg'], T.voyageAlt)}
        </div>
      </div>`,

    lecture: () => `
      <div class="universe-panel universe-lecture" role="document">
        <button type="button" class="universe-close" aria-label="${T.close}">${icon('x')}</button>

        <div class="universe-hero text-center">
          <span class="lecture-kicker text-xs font-bold uppercase block mb-4">${T.kicker} · 03</span>
          <h2 class="lecture-title">${T.lectureTitle}</h2>
        </div>

        <div class="universe-body">
          <div class="max-w-2xl mx-auto mb-12">
            <div class="lecture-rule mb-8"></div>
            <p class="lecture-quote">${T.lectureQuote}</p>
            <p class="text-center text-sm mt-3 opacity-60">— Antoine Albalat</p>
            <div class="lecture-rule mt-8"></div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-12 gap-10 items-center max-w-4xl mx-auto">
            <div class="md:col-span-7 lecture-text space-y-5">
              <p>${T.lectureP1}</p>
              <p>${T.lectureP2}</p>
            </div>
            <figure class="md:col-span-5 max-w-[340px] mx-auto">
              <div class="book-pair">
                <div class="book">
                  <img src="${IMG}lecture_dostoievski_couverture.webp"${imgSize(IMG + 'lecture_dostoievski_couverture.webp')} alt="${T.bookAlt}" loading="lazy">
                </div>
                <div class="book">
                  <img src="${IMG}lecture_schopenhauer_couverture.webp"${imgSize(IMG + 'lecture_schopenhauer_couverture.webp')} alt="${T.bookAlt2}" loading="lazy">
                </div>
              </div>
              <figcaption class="text-center text-sm mt-6 opacity-70 space-y-1">
                <span class="block"><em>La beauté sauvera le monde</em>, Fiodor Dostoïevski</span>
                <span class="block"><em>L’art de se connaître soi-même</em>, Arthur Schopenhauer</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>`
  };

  // ---------- Carte du monde ----------
  const loadScript = (src) => new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) return resolve();
    const s = document.createElement('script');
    s.src = src;
    s.onload = resolve;
    s.onerror = reject;
    document.head.appendChild(s);
  });

  let worldData = null;

  async function drawMap(container, onSelect) {
    try {
      await loadScript('https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js');
      await loadScript('https://cdn.jsdelivr.net/npm/topojson-client@3.1.0/dist/topojson-client.min.js');
      if (!worldData) {
        worldData = await fetch('https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-110m.json').then((r) => r.json());
      }
    } catch (e) {
      container.querySelector('.map-fallback').textContent = T.mapOffline;
      return null;
    }

    const { d3, topojson } = window;
    const width = 960;
    const height = 600;
    const countries = topojson.feature(worldData, worldData.objects.countries);

    // Cadrage sur l'Atlantique : des Antilles à la Scandinavie
    const projection = d3.geoNaturalEarth1().fitExtent(
      [[20, 20], [width - 20, height - 20]],
      { type: 'MultiPoint', coordinates: [[-80, 8], [32, 66], [-80, 66], [32, 8]] }
    );
    const path = d3.geoPath(projection);

    const svg = d3.create('svg')
      .attr('viewBox', `0 0 ${width} ${height}`)
      .attr('role', 'img')
      .attr('aria-label', T.mapLabel);

    svg.append('path').attr('class', 'graticule').attr('d', path(d3.geoGraticule10()));

    svg.append('g').selectAll('path')
      .data(countries.features)
      .join('path')
      .attr('class', (d) => `land${VISITED.has(d.id) ? ' is-visited' : ''}${HOME.has(d.id) ? ' is-home' : ''}`)
      .attr('d', path);

    const pins = svg.append('g').selectAll('g')
      .data(DESTINATIONS)
      .join('g')
      .attr('class', 'pin')
      .attr('data-destination', (d) => d.id)
      .attr('transform', (d) => `translate(${projection(d.coords).join(',')})`)
      .on('click', (event, d) => onSelect(d.id));

    pins.append('circle').attr('class', 'pin-pulse').attr('r', 12);
    pins.append('circle').attr('class', 'pin-dot').attr('r', 10);
    pins.append('text')
      .attr('class', 'pin-label')
      .attr('x', (d) => d.label.dx)
      .attr('y', (d) => d.label.dy)
      .attr('text-anchor', (d) => d.label.anchor)
      .text((d) => d.name);

    container.innerHTML = '';
    container.appendChild(svg.node());
    return svg.node();
  }

  function renderDestination(id, root) {
    const d = DESTINATIONS.find((x) => x.id === id);
    const card = root.querySelector('#destination-card');
    if (!d || !card) return;

    // Plusieurs photos ou vidéos : défilement avec flèches et compteur.
    // Une vidéo s'écrit { video: 'fichier.mp4', poster: 'apercu.jpg' } dans la liste des photos.
    const alt = (i) => (d.alts && d.alts[i]) || (d.photos.length > 1 ? `${d.name} — ${T.galleryPhoto} ${i + 1}` : d.name);
    const many = d.photos.length > 1;
    const still = (i) => d.photos[i].poster || d.photos[i];
    // Adresse complète : dans une variable CSS, un chemin relatif serait lu depuis le dossier des styles
    const bgUrl = (i) => `url('${new URL(IMG + still(i), location.href).href}')`;
    const media = (i) => d.photos[i].video
      ? `<video class="dest-media" src="${VID}${d.photos[i].video}" poster="${IMG}${d.photos[i].poster}"${imgSize(IMG + d.photos[i].poster)}
          controls playsinline preload="none" aria-label="${alt(i)}"></video>`
      : `<img class="dest-media" src="${IMG}${d.photos[i]}"${imgSize(IMG + d.photos[i])} alt="${alt(i)}" decoding="async">`;
    const photo = d.photos[0]
      ? `<div class="dest-photo" style="--dest-bg: ${bgUrl(0)}">
          ${media(0)}
          ${many ? `
          <button type="button" class="dest-nav dest-prev" data-step="-1" aria-label="${T.photoPrev}">${icon('chevron-left', 'w-4 h-4')}</button>
          <button type="button" class="dest-nav dest-next" data-step="1" aria-label="${T.photoNext}">${icon('chevron-right', 'w-4 h-4')}</button>
          <span class="dest-count" aria-live="polite">1 / ${d.photos.length}</span>` : ''}
        </div>`
      : `<div class="dest-photo is-empty">${T.photoSoon}</div>`;
    card.innerHTML = `
      ${photo}
      <div class="p-4">
        <span class="block text-xs font-bold uppercase tracking-widest opacity-50">${d.country}</span>
        <span class="block text-lg font-bold mb-1">${d.name}</span>
        <span class="block text-sm opacity-75">${d.caption}</span>
      </div>`;

    if (d.photos.length > 1) {
      let index = 0;
      const box = card.querySelector('.dest-photo');
      const count = box.querySelector('.dest-count');
      box.querySelectorAll('.dest-nav').forEach((btn) => {
        btn.addEventListener('click', () => {
          index = (index + Number(btn.dataset.step) + d.photos.length) % d.photos.length;
          box.querySelector('.dest-media').outerHTML = media(index);
          box.style.setProperty('--dest-bg', bgUrl(index));
          count.textContent = `${index + 1} / ${d.photos.length}`;
        });
      });
      if (window.lucide) window.lucide.createIcons();
    }

    // Récit du voyage, sous la carte, pour les destinations qui en ont un
    const story = root.querySelector('#destination-story');
    if (story) {
      story.hidden = !d.story;
      story.innerHTML = d.story ? `
        <span class="block text-xs font-bold uppercase tracking-widest opacity-50 mb-2">${d.name} · ${d.storyTitle}</span>
        <div class="space-y-3 text-[15px] leading-relaxed">${d.story.map((p) => `<p>${p}</p>`).join('')}</div>` : '';
    }

    root.querySelectorAll('[data-destination]').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.destination === id);
    });
  }

  // ---------- Ouverture / fermeture ----------
  let overlay = null;
  let lastFocus = null;

  function close() {
    if (!overlay) return;
    overlay.classList.remove('is-open');
    document.body.style.overflow = '';
    const el = overlay;
    overlay = null;
    setTimeout(() => el.remove(), 300);
    if (lastFocus) lastFocus.focus();
  }

  function open(name) {
    const build = UNIVERSES[name];
    if (!build) return;
    lastFocus = document.activeElement;

    overlay = document.createElement('div');
    overlay.className = 'universe';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', T.dialog + name);
    overlay.innerHTML = build();
    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay || e.target.closest('.universe-close')) close();
    });

    if (window.lucide) window.lucide.createIcons();
    requestAnimationFrame(() => overlay.classList.add('is-open'));
    overlay.querySelector('.universe-close').focus();

    if (name === 'voyage') {
      const root = overlay;
      const select = (id) => renderDestination(id, root);
      root.querySelectorAll('.destination-list [data-destination]').forEach((btn) => {
        btn.addEventListener('click', () => select(btn.dataset.destination));
      });
      select('martinique');
      drawMap(root.querySelector('#world-map'), select).then(() => select(
        (root.querySelector('.destination-list .is-active') || {}).dataset?.destination || 'martinique'
      ));
    }
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay) close();
  });

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-interest]').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.photo-slideshow-dots')) return; // les points du diaporama restent indépendants
        open(card.dataset.interest);
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open(card.dataset.interest);
        }
      });
    });
  });
})();
