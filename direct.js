// Les vidéos se nomment videos/1.mp4, videos/2.mp4, videos/3.mp4... sans trou
const PAUSE = 3; // secondes de noir entre deux vidéos (mets 5 si tu préfères)
const EXTENSION = '.mp4';
const DEPART = new Date('2026-01-01T00:00:00Z').getTime(); // repère commun à tous les visiteurs

const video = document.getElementById('direct');
const noir = document.getElementById('noir');
const boutonSon = document.getElementById('son');
const message = document.getElementById('message');
const programme = [
  {"https://mega.nz/embed/MBxnXKRJ#fopliWkMCHq9atwpVR2U6JgL-UCN0XWMsfArgaqo6ZM"}
]; // { source, duree }
let actuelle = -1;

// Lit la durée d'une vidéo ; renvoie null si le fichier n'existe pas
function duree(source) {
  return new Promise(resolve => {
    const test = document.createElement('video');
    test.preload = 'metadata';
    test.onloadedmetadata = () => resolve(test.duration);
    test.onerror = () => resolve(null);
    test.src = source;
  });
}

// Ce qui doit être à l'antenne à cet instant précis
function antenne() {
  const total = programme.reduce((s, v) => s + v.duree + PAUSE, 0);
  let t = ((Date.now() - DEPART) / 1000) % total;
  for (let i = 0; i < programme.length; i++) {
    const bloc = programme[i].duree + PAUSE;
    if (t < bloc) return { i, t };
    t -= bloc;
  }
  return { i: 0, t: 0 };
}

function synchroniser() {
  const { i, t } = antenne();
  if (t >= programme[i].duree) { // écran noir
    noir.hidden = false;
    video.pause();
    return;
  }
  if (actuelle !== i) {
    actuelle = i;
    noir.hidden = false;
    video.src = programme[i].source;
  }
  if (Math.abs(video.currentTime - t) > 2) video.currentTime = t;
  if (video.paused) video.play().then(() => noir.hidden = true).catch(() => {});
  else noir.hidden = true;
}

async function demarrer() {
  for (let n = 1; ; n++) {
    const source = 'videos/' + n + EXTENSION;
    const d = await duree(source);
    if (d === null) break;
    programme.push({ source, duree: d });
  }
  if (!programme.length) {
    message.textContent = 'La vidéo videos/1' + EXTENSION + ' est introuvable ou illisible.';
    return;
  }
  boutonSon.hidden = false;
  synchroniser();
  setInterval(synchroniser, 500);
}

// Le navigateur n'autorise le démarrage automatique que sans le son
video.muted = true;
boutonSon.addEventListener('click', () => { video.muted = false; boutonSon.hidden = true; });
document.querySelector('.antenne').addEventListener('contextmenu', e => e.preventDefault());
demarrer();
