// La distribution : mets le vrai nom de chaque acteur dans "acteur"
// photo : ex. "images/acteur1.jpg" (facultatif)
const distribution = [
  { acteur: "Prénom Nom", role: "Nathanael Fontanel", fonction: "Commandant", photo: "" },
  { acteur: "Prénom Nom", role: "Hugo Boudiaf", fonction: "Lieutenant", photo: "" },
  { acteur: "Prénom Nom", role: "Sébastien Pelletier", fonction: "Capitaine", photo: "" },
  { acteur: "Prénom Nom", role: "Régis Dupuis", fonction: "Agent spécial", photo: "" }
];

document.getElementById('acteurs').replaceChildren(...distribution.map(p => {
  const fiche = document.createElement('li');
  fiche.innerHTML = `<span class="portrait"></span><h3>${p.acteur}</h3><p><strong>${p.fonction} ${p.role}</strong></p>`;
  if (p.photo) fiche.querySelector('.portrait').style.backgroundImage = `url("${p.photo}")`;
  return fiche;
}));
