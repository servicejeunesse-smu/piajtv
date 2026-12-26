// Lecteur plein écran : un clic sur une vidéo l'ouvre seule
const lecteur = document.createElement('dialog');
lecteur.id = 'lecteur';
lecteur.innerHTML = '<div class="barre"><h2></h2><button type="button">Fermer ✕</button></div><div class="zone"></div>';
document.body.append(lecteur);
const zone = lecteur.querySelector('.zone');

// Accepte : un fichier vidéo, un lien YouTube ou MEGA, un lien d'intégration ou un code <iframe>
function creerVideo(source, titre) {
  if (!source) {
    const p = document.createElement('p');
    p.textContent = 'Vidéo à venir';
    return p;
  }
  let adresse = source.trim();
  const code = adresse.match(/<iframe[^>]*\ssrc=["']([^"']+)["']/i);
  if (code) adresse = code[1];

  if (!code && /\.(mp4|webm|ogv)(\?.*)?$/i.test(adresse)) {
    const video = document.createElement('video');
    video.src = adresse;
    video.controls = true;
    video.autoplay = true;
    return video;
  }
  const youtube = adresse.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/))([\w-]{11})/);
  if (youtube) adresse = 'https://www.youtube.com/embed/' + youtube[1] + '?autoplay=1';
  adresse = adresse.replace('mega.nz/file/', 'mega.nz/embed/'); // lien de partage MEGA

  const cadre = document.createElement('iframe');
  cadre.src = adresse;
  cadre.title = titre;
  cadre.allow = 'autoplay; fullscreen; encrypted-media';
  cadre.allowFullscreen = true;
  return cadre;
}

document.addEventListener('click', e => {
  const bouton = e.target.closest('[data-video]');
  if (!bouton) return;
  const titre = bouton.closest('article').querySelector('h3').textContent;
  lecteur.querySelector('h2').textContent = titre;
  zone.replaceChildren(creerVideo(bouton.dataset.video, titre));
  lecteur.showModal();
});

lecteur.querySelector('button').addEventListener('click', () => lecteur.close());
lecteur.addEventListener('click', e => { if (e.target === lecteur) lecteur.close(); });
// Vider la zone arrête la vidéo, y compris avec la touche Échap
lecteur.addEventListener('close', () => zone.replaceChildren());
