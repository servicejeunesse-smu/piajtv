// La distribution : mets le vrai nom de chaque acteur dans "acteur"
// photo : ex. "images/acteur1.jpg" (facultatif)
const distribution = [
  { acteur: "Xavier FINI", role: "Gabriel Arnaud", fonction: "Commissaire", photo: "smu-police-federale/_XavierFINI.png" },
  { acteur: "Johanne MARGUET-SCHWEITZER", role: "Camille ROY", fonction: "Procureure", photo: "smu-police-federale/_JohanneMARGUETSCHWEITZER.png" },
  { acteur: "Ennio ARIZZI", role: "Nathanael Fontanel", fonction: "Commandant", photo: "smu-police-federale/_EnnioARIZZI.png" },
  { acteur: "Jack FINANCE", role: "Hugo Boudiaf", fonction: "Lieutenant", photo: "smu-police-federale/_JackFINANCE.png" },
  { acteur: "Noam DIATTA", role: "Sébastien Pelletier", fonction: "Capitaine", photo: "smu-police-federale/_NoamDIATTA.png" },
  { acteur: "Okan YILDIZ", role: "Régis Dupuis", fonction: "Agent special", photo: "smu-police-federale/_OkanYILDIZ.png" },
  { acteur: "Cem YILDIZ", role: "Damien Kessler", fonction: "", photo: "smu-police-federale/_CemYILDIZ.png" },
  { acteur: "Clement HENOT", role: "Yvan Lecomte", fonction: "", photo: "smu-police-federale/_ClementHENOT.png" },
  { acteur: "Matheo MILESI", role: "Axel Vallet", fonction: "", photo: "smu-police-federale/_MatheoMILESI.png" },
];

document.getElementById('acteurs').replaceChildren(...distribution.map(p => {
  const fiche = document.createElement('li');
  fiche.innerHTML = `<span class="portrait"></span><h3>${p.acteur}</h3><p><strong>${p.fonction} ${p.role}</strong></p>`;
  if (p.photo) fiche.querySelector('.portrait').style.backgroundImage = `url("${p.photo}")`;
  return fiche;
}));
