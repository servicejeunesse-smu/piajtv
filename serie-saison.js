// Tes épisodes : complète les champs entre guillemets.
// image : ex. "images/e1.jpg"   video : lien YouTube ou "videos/e1.mp4"   note : ex. "8,5"
const saisons = {
  "Saison 1": [
    { titre: "Temps mort", duree: "14min", note: "", image: "smu-police-federale/serie-smupolicefederale.jpg", video: "https://mega.nz/embed/9chGmTgZ#Z_Wv86qWED7-cAbphmQYQBd-Fcc6D1fXO0-qB7d86Bg", resume: "En pleine nuit, le directeur d’un complexe sportif est découvert gisant au milieu du gymnase. Sous la pression de la mairie et de la presse, le Commandant Fontanel remonte plusieurs pistes. Mais approcher la vérité ne suffit pas : encore faut-il la prouver..." },
    { titre: "Écran noir", duree: "", note: "", image: "", video: "", resume: "Après un coup de feu au Central, Thomas Mercier, l’informaticien censé apporter les images de cette nuit-là, disparaît. L’équipe de Fontanel se lance dans une course contre la montre, tandis que dans l’ombre, quelqu’un connaît tous leurs mouvements... (en cours de réalisation...)" },
    { titre: "", duree: "", note: "", image: "", video: "", resume: "Réalisation en cours." },
    { titre: "", duree: "", note: "", image: "", video: "", resume: "Réalisation en cours." },
    { titre: "", duree: "", note: "", image: "", video: "", resume: "Réalisation en cours." },
    { titre: "", duree: "", note: "", image: "", video: "", resume: "Réalisation en cours." }
  ]
};

const choix = document.getElementById('saison');
const liste = document.getElementById('episodes');

for (const nom in saisons) choix.add(new Option(nom + ' (' + saisons[nom].length + ' épisodes)', nom));

function afficher() {
  liste.replaceChildren(...saisons[choix.value].map((ep, i) => {
    const carte = document.createElement('article');
    carte.innerHTML = `
      <button type="button" class="vignette" aria-label="Regarder l’épisode ${i + 1}">
        <span class="image"></span><b>${i + 1}</b>
        <span class="duree">${ep.duree || '-- min'}</span><span class="encours">En cours</span>
      </button>
      <div class="infos">
        <p class="ligne"><strong>E${String(i + 1).padStart(2, '0')}</strong> ${ep.duree}<span class="note">${ep.note || '--'} /10</span></p>
        <h3>${ep.titre}</h3>
        <p class="resume">${ep.resume}</p>
      </div>`;
    carte.dataset.video = ep.video; // toute la carte ouvre la vidéo
    if (ep.image) carte.querySelector('.image').style.backgroundImage = `url("${ep.image}")`;
    carte.addEventListener('click', () => {
      liste.querySelectorAll('article').forEach(a => a.classList.toggle('actif', a === carte));
    });
    return carte;
  }));
}
choix.addEventListener('change', afficher);
afficher();

document.getElementById('antispoil').addEventListener('change', e => liste.classList.toggle('flou', e.target.checked));

document.querySelectorAll('[data-vue]').forEach(bouton => bouton.addEventListener('click', () => {
  liste.classList.toggle('grille', bouton.dataset.vue === 'grille');
  document.querySelectorAll('[data-vue]').forEach(b => b.setAttribute('aria-pressed', b === bouton));
}));
