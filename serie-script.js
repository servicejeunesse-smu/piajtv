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
  const source = bouton.dataset.video;
  const mega = source.match(/https:\/\/mega\.nz\/(?:embed|file)\/([\w-]+#[\w-]+)/);
  if (mega) lireMega('https://mega.nz/file/' + mega[1], titre);
  else zone.replaceChildren(creerVideo(source, titre));
  lecteur.showModal();
});

lecteur.querySelector('button').addEventListener('click', () => lecteur.close());
lecteur.addEventListener('click', e => { if (e.target === lecteur) lecteur.close(); });
// Vider la zone arrête la vidéo, y compris avec la touche Échap
lecteur.addEventListener('close', () => zone.replaceChildren());

// Aperçu automatique sur les vignettes, avant le clic
document.querySelectorAll('button.ecran').forEach(ecran => {
  const source = ecran.dataset.video;
  const image = ecran.dataset.image; // facultatif : data-image="jt/juillet2026.jpg"
  if (!source && !image) return;

  let apercu;
  const youtube = source && source.match(/(?:youtu\.be\/|[?&]v=|shorts\/|youtube\.com\/embed\/)([\w-]{11})/);
  if (image || youtube) {
    apercu = document.createElement('img');
    apercu.src = image || `https://img.youtube.com/vi/${youtube[1]}/hqdefault.jpg`;
    apercu.alt = '';
    apercu.style.objectFit = 'cover';
  } else {
    apercu = creerVideo(source, 'Aperçu');
    if (apercu.tagName === 'VIDEO') {
      apercu.autoplay = false;
      apercu.controls = false;
      apercu.preload = 'metadata';
      apercu.src += '#t=1'; // image prise à 1 seconde
    } else {
      apercu.allow = '';
      apercu.loading = 'lazy';
    }
  }
  apercu.tabIndex = -1;
  // le clic traverse l'aperçu et ouvre le grand écran
  Object.assign(apercu.style, { width: '100%', height: '100%', border: '0', pointerEvents: 'none' });
  ecran.setAttribute('aria-label', 'Regarder : ' + ecran.closest('article').querySelector('h3').textContent);
  ecran.replaceChildren(apercu);
});

// MEGA sans lecteur intégré : la vidéo est téléchargée, déchiffrée, puis lue par le site
const videosMega = new Map(); // évite de retélécharger une vidéo déjà vue

async function lireMega(lien, titre) {
  const attente = document.createElement('p');
  attente.textContent = 'Chargement de la vidéo…';
  zone.replaceChildren(attente);
  try {
    if (!videosMega.has(lien)) {
      const { File } = await import('https://cdn.jsdelivr.net/npm/megajs@1.2.2/dist/main.browser-es.mjs');
      const fichier = File.fromURL(lien);
      await fichier.loadAttributes();
      if (!attente.isConnected) return; // lecteur fermé entre-temps
      attente.textContent = `Chargement de la vidéo (${Math.round(fichier.size / 1e6)} Mo)…`;
      const donnees = await fichier.downloadBuffer();
      videosMega.set(lien, URL.createObjectURL(new Blob([donnees], { type: 'video/mp4' })));
    }
    if (!attente.isConnected) return;
    const video = creerVideo('video.mp4', titre);
    video.src = videosMega.get(lien);
    zone.replaceChildren(video);
    video.play().catch(() => {}); // si le navigateur bloque, les commandes restent disponibles
  } catch (erreur) {
    console.error(erreur);
    // secours : le lecteur MEGA, avec l'option de lecture automatique !1a
    if (attente.isConnected) {
      zone.replaceChildren(creerVideo(lien.replace('/file/', '/embed/') + '!1a', titre));
    }
  }
}
