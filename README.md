# Portfolio professionnel — Akins ANRETAR

> Chargé de la relation client chez OUIGO (SNCF Voyageurs), en alternance · pilotage de l'assistant virtuel IA
> Master Management Stratégique & Changement — ISM-IAE (Université Paris-Saclay)

Site en ligne : <https://akinsanretar.github.io/portfolio-akins/> (version anglaise : `en.html`)

Public visé : recruteurs, directions de la transformation et cabinets de conseil.

---

## Le site en bref

- **Identité visuelle « executive »** : fond gris perle (`#EAECEF`), cartes blanches, texte presque noir,
  menu flottant. Trois polices : *Plus Jakarta Sans* (texte), *Instrument Serif* (italiques des titres,
  signature) et *Bebas Neue* (grand nom en haut de page, titres de l'univers Sport).
- **Sections, dans l'ordre** : Profil · Introduction · Expériences (fiches détaillées au clic) · Projets ·
  Compétences · Formations (documents du Master) · Recommandations · Publications LinkedIn ·
  Centres d'intérêt (Sport, Voyage avec carte du monde, Lecture) · Contact.
- **Deux langues** : `index.html` (français) et `en.html` (anglais, généré automatiquement).
- **Site 100 % statique** : GitHub Pages sert les fichiers tels quels, sans serveur ni installation
  pour le visiteur.
- **Animations sobres** : apparition au défilement, menu qui souligne la section en cours, survol
  commun à toutes les cartes, fondu entre les pages française et anglaise. Tout est désactivé si
  le visiteur a demandé moins d'animations (`prefers-reduced-motion`).

---

## Arborescence

```text
PORTFOLIO/
├── index.html              # Page française (source de vérité)
├── en.html                 # Page anglaise — GÉNÉRÉE, ne pas modifier à la main
├── 404.html                # Page d'erreur GitHub Pages
├── package.json            # Outil de construction du CSS (Tailwind CLI)
├── tailwind.config.js      # Couleurs « brand » et polices pour Tailwind
├── tools/
│   ├── build_en.py         # Génère en.html à partir de index.html
│   └── images.py           # Versions WebP des images + dimensions (image-sizes.js)
└── assets/
    ├── css/
    │   ├── tailwind.src.css    # Entrée Tailwind (3 lignes)
    │   ├── tailwind.css        # CSS Tailwind compilé — GÉNÉRÉ par npm run build:css
    │   ├── style.css           # Thème du site, cartes, menu, pied de page, impression
    │   ├── apple-effects.css   # Effets de défilement (apparitions, menu, nom géant)
    │   ├── doc-stack.css       # Pile de documents du Master et visionneuse
    │   ├── interests.css       # Univers Sport, Voyage, Lecture
    │   └── train-cover.css     # Couverture animée de la fiche OUIGO
    ├── js/
    │   ├── main.js             # Données et fiches détaillées des missions, copie de l'e-mail
    │   ├── i18n-en.js          # Textes anglais utilisés par les scripts (chargé par en.html)
    │   ├── image-sizes.js      # Dimensions des images — GÉNÉRÉ par tools/images.py
    │   ├── interests.js        # Univers des centres d'intérêt, carte du monde, destinations
    │   ├── linkedin-feed.js    # Cartes des publications LinkedIn
    │   ├── doc-stack.js        # Documents du Master
    │   ├── nav-active.js       # Soulignement de la section en cours dans le menu
    │   ├── apple-effects.js    # Effets de défilement
    │   ├── photo-slideshow.js  # Diaporamas des cartes
    │   └── train-cover.js      # Animation de la couverture OUIGO
    ├── images/                 # Photos et logos (.webp pour les plus lourdes, originaux conservés)
    ├── videos/                 # Vidéos (présentation OUIGO, Madrid)
    ├── docs/                   # PDF : CV, diplômes, lettres de recommandation
    └── audio/                  # Son de l'écran d'accueil
```

---

## Modifier le site

| Je veux…                                   | Où                                                        |
|--------------------------------------------|-----------------------------------------------------------|
| Changer un texte de la page                | `index.html`, puis la traduction dans `tools/build_en.py` |
| Modifier une fiche de mission              | `projectsData` dans `assets/js/main.js` (+ `assets/js/i18n-en.js`) |
| Ajouter une destination ou des photos      | `DESTINATIONS` dans `assets/js/interests.js` (+ `i18n-en.js`) |
| Ajouter une publication LinkedIn           | `LINKEDIN_POSTS` dans `assets/js/linkedin-feed.js`        |
| Régler le survol des cartes                | variables `--card-*` dans `assets/css/style.css`          |

Après une modification de CSS ou de JS, augmenter le numéro `?v=…` du fichier dans `index.html` :
les visiteurs reçoivent ainsi la nouvelle version au lieu de l'ancienne gardée en mémoire.

---

## Commandes de construction

Les outils ne servent qu'à **préparer** les fichiers ; le site publié reste statique.

```bash
npm install                                # une seule fois : installe le CLI Tailwind (node_modules/, non publié)
npm run build:css                          # régénère assets/css/tailwind.css
python tools/build_en.py <version>         # régénère en.html (ex. 20261129f, utilisé dans ?v=)
pip install pillow                         # une seule fois, pour l'outil images
python tools/images.py                     # crée les .webp des images lourdes + image-sizes.js
python tools/images.py --sizes             # met seulement à jour image-sizes.js
```

- **Tailwind** : relancer `npm run build:css` après avoir ajouté une classe Tailwind dans le HTML ou
  dans un fichier JS (le CLI lit `index.html`, `en.html`, `404.html` et `assets/js/`).
- **Version anglaise** : `build_en.py` doit afficher « tous les textes ont été traduits ». Sinon, il
  liste les textes français à ajouter à son dictionnaire.
- **Nouvelle image** : la placer dans `assets/images/`, lancer `python tools/images.py`, puis utiliser
  le `.webp` créé (s'il existe) et ajouter `width`/`height` dans la balise `<img>`.

---

## Tester en local

```bash
python -m http.server 5500
```

Puis ouvrir <http://localhost:5500/> (français) et <http://localhost:5500/en.html> (anglais).

## Publication

GitHub Pages publie automatiquement la branche `main` du dépôt
`akinsanretar/portfolio-akins`. Après un envoi, attendre une minute puis recharger avec Ctrl+F5.
