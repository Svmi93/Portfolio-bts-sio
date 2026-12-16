# Portfolio BTS SIO option SISR – Sami Belhadji

Portfolio professionnel réalisé dans le cadre du **BTS SIO option SISR** (Solutions d'Infrastructure, Systèmes et Réseaux) à **NEXA Digital School** pour l'épreuve E5 (module U5).

- **Adresse du site :** [https://svmi93.github.io/Portfolio-bts-sio/](https://svmi93.github.io/Portfolio-bts-sio/)
- **Dépôt GitHub :** [https://github.com/Svmi93/Portfolio-bts-sio](https://github.com/Svmi93/Portfolio-bts-sio)

## Contenu du projet

| Fichier | Rôle |
|---|---|
| `index.html` | Structure et contenu des onglets du portfolio (Accueil, CV, Parcours, Stages, Projets, E5, E6, Veille, Contact) |
| `style.css` | Mise en forme **Aurora Glass** (verre dépoli, halos lumineux, mode nuit et mode jour), cartes, timeline, tableau responsive et adaptation mobile |
| `script.js` | Navigation entre les onglets, génération dynamique de la veille technologique et gestion du mode nuit (`localStorage`) |
| `CV ALTERNANCE BELHADJI SAMI.pdf` | Mon CV au format PDF, ouvert dans un nouvel onglet depuis la section CV |
| `images/` | Captures d'écran servant de preuves (accueil, réalisations E5, Google Alerts) |

## Fonctionnement du menu par onglets

1. Chaque bouton du `<nav>` possède un attribut `data-onglet` (exemple : `data-onglet="e5"`).
2. Chaque `<section class="onglet">` possède un `id` identique (exemple : `id="e5"`).
3. En CSS, les sections `.onglet` sont masquées (`display: none;`), sauf celle qui possède la classe `.active` (`display: block;`).
4. Au clic sur un bouton, la fonction `afficherOnglet(id)` dans `script.js` retire la classe `active` de toutes les sections, l'ajoute à la section demandée et applique la classe `actif` au bouton correspondant.

## Ajouter un article de veille technologique

1. Ouvrir `script.js` et repérer le tableau `articlesVeille`.
2. Ajouter un nouvel objet `{ titre, source, date, lien, resume, interet }` **en première position** (du plus récent au plus ancien), séparé par une virgule.
3. La fonction `afficherVeille()` génère automatiquement les cartes HTML dans `<div id="liste-veille">`.

## Pourquoi ce choix technique (option SISR)

Ayant déjà suivi une formation de Développeur Web et Web Mobile, j'ai choisi de partir du kit HTML/CSS/JavaScript et d'héberger le portfolio sur GitHub Pages. Cela me permet de maîtriser entièrement le code, d'avoir un site rapide, léger, sans compte requis et facilement maintenable tout au long de mes deux années de BTS SIO.
