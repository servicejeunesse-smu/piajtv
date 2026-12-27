// Les affiches : une ligne par film ou série (affiche verticale conseillée)
const affiches = [
  { titre: "Saint Martin d'Uriage : Police Fédérale", type: "Série", image: "smu-police-federale/serie-smupolicefederale.jpg", lien: "serie-smupolicefederale.html" },
  { titre: "Le crime de la complicité", type: "Court-métrage", image: "court-metrages/lecrimedelacomplicite.jpg", lien: "film-crimedelacomplicite.html" },
  { titre: "Crimes au bout du monde", type: "Court-métrage", image: "court-metrages/crimeauboutdumonde.jpg", lien: "film-crimesboutdumonde.html" }
];

const mur = document.getElementById('affiches');

function afficher(filtre) {
  mur.replaceChildren(...affiches.filter(a => filtre === 'Tout' || a.type === filtre).map(a => {
    const carte = document.createElement('a');
    carte.className = 'affiche';
    carte.href = a.lien;
    carte.innerHTML = `<span class="visuel"><span>${a.titre}</span></span><strong>${a.titre}</strong><small>${a.type}</small>`;
    if (a.image) {
      // le titre de remplacement ne disparaît que si l'image se charge
      const image = new Image();
      image.alt = '';
      image.onload = () => carte.querySelector('.visuel').replaceChildren(image);
      image.src = a.image;
    }
    return carte;
  }));
}

document.querySelectorAll('[data-filtre]').forEach(bouton => bouton.addEventListener('click', () => {
  document.querySelectorAll('[data-filtre]').forEach(b => b.setAttribute('aria-pressed', b === bouton));
  afficher(bouton.dataset.filtre);
}));
afficher('Tout');
