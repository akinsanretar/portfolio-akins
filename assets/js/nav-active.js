/**
 * MENU : SECTION EN COURS
 * Un trait sous le lien de la section affichée glisse d'un lien à l'autre pendant le défilement.
 * IntersectionObserver prévient le script quand une section traverse le milieu de l'écran
 * (pas de calcul à chaque pixel de défilement) ; aria-current="location" indique aussi la
 * section en cours aux lecteurs d'écran.
 */
(function () {
  const nav = document.querySelector('.site-nav');
  if (!nav || !('IntersectionObserver' in window)) return;

  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const byId = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));

  // Sections sans lien dans le menu : rattachées au lien le plus proche (null = aucun lien)
  const PARENT = { about: 'profil', actualites: 'appreciation', contact: null };

  const indicator = document.createElement('span');
  indicator.className = 'nav-indicator';
  indicator.setAttribute('aria-hidden', 'true');
  nav.appendChild(indicator);

  let current = null;

  function move(link) {
    if (link === current) return;
    current = link;
    links.forEach((a) => {
      if (a === link) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
    if (!link) {
      indicator.classList.remove('is-visible');
      return;
    }
    indicator.style.width = link.offsetWidth + 'px';
    indicator.style.transform = `translateX(${link.offsetLeft}px)`;
    indicator.classList.add('is-visible');
  }

  const sections = [...document.querySelectorAll('section[id]')]
    .filter((s) => byId.has(s.id) || s.id in PARENT);

  // Bande fine au milieu de l'écran : la section qui la traverse est la section en cours
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      const target = id in PARENT ? PARENT[id] : id;
      move(target ? byId.get(target) : null);
    });
  }, { rootMargin: '-45% 0px -54% 0px' });

  sections.forEach((s) => observer.observe(s));

  // Les largeurs des liens changent avec la police ou la taille de la fenêtre
  const refresh = () => { const link = current; current = null; move(link); };
  window.addEventListener('resize', refresh);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
})();
