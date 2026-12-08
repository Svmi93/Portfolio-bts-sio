// =====================================================================
// 1. NAVIGATION ENTRE LES ONGLETS
// =====================================================================

// On récupère tous les boutons du menu, les boutons raccourcis et les sections
const boutons = document.querySelectorAll(".lien-menu");
const boutonsRaccourcis = document.querySelectorAll("[data-aller-onglet]");
const onglets = document.querySelectorAll(".onglet");

// Affiche l'onglet dont l'identifiant (id) est passé en paramètre
function afficherOnglet(id) {
  // On cache toutes les sections
  onglets.forEach(function (section) {
    section.classList.remove("active");
  });

  // On affiche seulement la section demandée
  const sectionCible = document.getElementById(id);
  if (sectionCible) {
    sectionCible.classList.add("active");
  }

  // On met en couleur le bouton correspondant dans le menu
  boutons.forEach(function (bouton) {
    const estActif = bouton.dataset.onglet === id;
    bouton.classList.toggle("actif", estActif);
    if (estActif) {
      bouton.setAttribute("aria-current", "page");
    } else {
      bouton.removeAttribute("aria-current");
    }
  });

  // Recalcule l'échelle de la miniature quand on revient sur l'accueil
  if (id === "accueil" && typeof ajusterMiniaturePokedex === "function") {
    ajusterMiniaturePokedex();
  }

  // Remonte en haut de la page (pratique surtout sur téléphone)
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Pour chaque bouton du menu : au clic, on affiche l'onglet indiqué dans data-onglet
boutons.forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    afficherOnglet(bouton.dataset.onglet);
  });
});

// Pour le logo et les boutons d'action sur l'accueil (CV, Contact)
boutonsRaccourcis.forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    afficherOnglet(bouton.dataset.allerOnglet);
  });
});

// =====================================================================
// 2. VEILLE TECHNOLOGIQUE
// Pour ajouter un article : copiez un bloc { ... } et modifiez-le.
// Le plus récent en premier. Mettez à jour avant le dépôt et la soutenance !
// =====================================================================
const articlesVeille = [
  {
    titre: "Titre de l'article 1 (à compléter)",
    source: "Nom du site",
    date: "2026-11-28",
    lien: "https://exemple.fr/article-1",
    resume: "Résumé de l'article avec vos propres mots (2 ou 3 phrases).",
    interet: "Pourquoi cet article est utile pour un technicien BTS SIO SISR."
  },
  {
    titre: "Titre de l'article 2 (à compléter)",
    source: "Nom du site",
    date: "2026-11-22",
    lien: "https://exemple.fr/article-2",
    resume: "Résumé de l'article avec vos propres mots (2 ou 3 phrases).",
    interet: "Pourquoi cet article est utile pour un technicien BTS SIO SISR."
  },
  {
    titre: "Titre de l'article 3 (à compléter)",
    source: "Nom du site",
    date: "2026-11-15",
    lien: "https://exemple.fr/article-3",
    resume: "Résumé de l'article avec vos propres mots (2 ou 3 phrases).",
    interet: "Pourquoi cet article est utile pour un technicien BTS SIO SISR."
  }
];

// Construit le HTML de chaque article et l'insère dans la page
function afficherVeille() {
  const zone = document.getElementById("liste-veille");
  let html = "";
  articlesVeille.forEach(function (article) {
    html += `
      <article class="carte">
        <div class="carte-entete">
          <h3>${article.titre}</h3>
          <span class="badge-date">${article.date}</span>
        </div>
        <p class="date-article">Source : ${article.source}</p>
        <p><strong>Résumé :</strong> ${article.resume}</p>
        <p><strong>Intérêt pour un technicien SIO :</strong> ${article.interet}</p>
        <a class="lien-article" href="${article.lien}" target="_blank" rel="noopener noreferrer">Lire l'article &rarr;</a>
      </article>`;
  });
  zone.innerHTML = html;
}

// =====================================================================
// 3. MODE NUIT / MODE JOUR (sauvegardé dans le navigateur)
// =====================================================================
const boutonTheme = document.getElementById("bouton-theme");
const texteTheme = boutonTheme ? boutonTheme.querySelector(".texte-theme") : null;

// Applique le thème ("sombre" ou "clair") et met à jour le bouton
function appliquerTheme(theme) {
  const estSombre = theme === "sombre";
  if (estSombre) {
    document.documentElement.setAttribute("data-theme", "sombre");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }

  if (boutonTheme) {
    boutonTheme.setAttribute("aria-pressed", String(estSombre));
    boutonTheme.setAttribute(
      "aria-label",
      estSombre ? "Passer en mode jour" : "Activer le mode nuit"
    );
  }

  if (texteTheme) {
    texteTheme.textContent = estSombre ? "Mode jour" : "Mode nuit";
  }
}

// Au chargement : récupère le choix enregistré (ou la préférence du système)
function initialiserTheme() {
  const themeEnregistre = localStorage.getItem("themePortfolio");
  if (themeEnregistre === "sombre" || themeEnregistre === "clair") {
    appliquerTheme(themeEnregistre);
  } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    appliquerTheme("sombre");
  } else {
    appliquerTheme("clair");
  }
}

if (boutonTheme) {
  boutonTheme.addEventListener("click", function () {
    const estSombre = document.documentElement.getAttribute("data-theme") === "sombre";
    const nouveauTheme = estSombre ? "clair" : "sombre";
    appliquerTheme(nouveauTheme);
    localStorage.setItem("themePortfolio", nouveauTheme);
  });
}

// =====================================================================
// 4. MISE À L'ÉCHELLE DE LA MINIATURE POKÉDEX (effet capture nette 16:10)
// =====================================================================
const boiteApercuPokedex = document.getElementById("boite-apercu-pokedex");
const miniaturePokedex = document.getElementById("miniature-pokedex");

function ajusterMiniaturePokedex() {
  if (!boiteApercuPokedex || !miniaturePokedex) return;
  const largeurBoite = boiteApercuPokedex.clientWidth;
  if (largeurBoite > 0) {
    const echelle = largeurBoite / 1280;
    miniaturePokedex.style.transform = `scale(${echelle})`;
  }
}

window.addEventListener("resize", ajusterMiniaturePokedex);

// Au chargement de la page : on initialise le thème, la veille, l'onglet Accueil et la miniature
initialiserTheme();
afficherVeille();
afficherOnglet("accueil");
ajusterMiniaturePokedex();
