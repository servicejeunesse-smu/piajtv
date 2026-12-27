// Affiche la distribution définie dans la page du film
document.getElementById('acteurs').replaceChildren(...distribution.map(p => {
  const fiche = document.createElement('li');
  fiche.innerHTML = `<span class="portrait"></span><h3>${p.acteur}</h3><p><strong>${p.fonction} ${p.role}</strong></p>`;
  if (p.photo) fiche.querySelector('.portrait').style.backgroundImage = `url("${p.photo}")`;
  return fiche;
}));
