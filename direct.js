// ===== LE PROGRAMME DU DIRECT : colle tes liens ici, dans l'ordre de diffusion =====
// duree : la durée exacte de la vidéo, "minutes:secondes" (ex. "12:35")
const PROGRAMME = [
  { titre: "Journal Télévisé de Juillet 2025", image: "jt/jt.png", lien: "https://mega.nz/file/kcYSnDYa#jtdrCKkw8xhLS80b0DsUAqCg87UThgw04fQwh9TCN9o", duree: "07:55" }, // JT1
  { titre: "Le crime de la complicité", image: "court-metrages/lecrimedelacomplicite.jpg", lien: "https://mega.nz/file/AIJCDK6S#Wrfgh-GgBT1-sHGR3bdYHki2pqjqOTXRkZSGkC7KBPs", duree: "09:51" }, // Crime complicité
  { titre: "Journal Télévisé de Juillet 2026", image: "jt/jt.png", lien: "https://mega.nz/file/MBxnXKRJ#fopliWkMCHq9atwpVR2U6JgL-UCN0XWMsfArgaqo6ZM", duree: "11:13" }, // JT2
  { titre: "Saint Martin d'Uriage: Police Fédérale Ep1", image: "smu-police-federale/serie-smupolicefederale.jpg", lien: "https://mega.nz/file/9chGmTgZ#Z_Wv86qWED7-cAbphmQYQBd-Fcc6D1fXO0-qB7d86Bg", duree: "13:31" }, // Série ep1
  { titre: "Crime au bout du monde", image: "court-metrages/crimeauboutdumonde.jpg", lien: "https://mega.nz/file/8YZFhTaY#6rCELu9hG7BRlA9F-NLpzXWKKQ1Ioetzx3qMqyGJ280", duree: "12:55" }, //Crime bout du monde
  { titre: "PIAJTV SPORT: La PIAJCUP, la Coupe de Babyfoot - 1ère partie de phase de poule", image: "jt/piajcup.png", lien: "https://mega.nz/file/lAghxTTT#8WVEzZ50tnYAasVkJTK3_HJ1nTT2MM1cdQ5l6Rf3700", duree: "1:00:11" }, //PiajCup part1
  { titre: "PIAJTV SPORT: La PIAJCUP, la Coupe de Babyfoot - 2ème partie de phase de poule", image: "jt/piajcup.png", lien: "https://mega.nz/file/xcYhABYI#2k19hkugNc_DYRtVQfr8eezcejfPBG_SuMcezedYzHY", duree: "1:02:59" }, //PiajCup part2
  { titre: "PIAJTV SPORT: La PIAJCUP, la Coupe de Babyfoot - Demis-finales et finale", image: "jt/piajcup.png", lien: "https://mega.nz/file/BVwSBJhQ#3q4qHsNDAs5ov2x6Sk8YsPOKgs81wbQpIPbdEp9mpgk", duree: "33:45" }, //PiajCup part3
  { titre: "", image: "", lien: "", duree: "00:00" },
];

const PAUSE = 2; // secondes de noir entre deux vidéos
const ANNONCE = 5; // l'annonce « Tout de suite » apparaît ce nombre de secondes avant la fin
// ====================================================================================

const DEPART = new Date('2026-01-01T00:00:00Z').getTime();
const video = document.getElementById('direct');
const noir = document.getElementById('noir');
const boutonSon = document.getElementById('son');
const message = document.getElementById('message');
const carteSuite = document.getElementById('tout-de-suite');
const imageSuite = document.getElementById('suite-image');
const titreSuite = document.getElementById('suite-titre');
const logo = document.querySelector('.logo-antenne');
const cache = new Map(); // lien -> promesse de l'adresse lisible
let actuelle = -1;
let prete = false;
let retard = 0;      // temps passé à charger : le programme est décalé d'autant
let attente = null;  // heure de début du chargement : le programme est alors figé

const programme = PROGRAMME.map(v => ({
  lien: v.lien,
  duree: v.duree.split(':').reduce((total, n) => total * 60 + Number(n), 0)
})).filter(v => v.lien && v.duree > 0);

// Transforme un lien en adresse que le lecteur peut lire
function preparer(lien) {
  if (!cache.has(lien)) {
    const mega = lien.match(/mega\.nz\/(?:embed|file)\/([\w-]+#[\w-]+)/);
    const promesse = !mega ? Promise.resolve(lien) : (async () => {
      const { File } = await import('https://cdn.jsdelivr.net/npm/megajs@1.2.2/dist/main.browser-es.mjs');
      const fichier = File.fromURL('https://mega.nz/file/' + mega[1]);
      await fichier.loadAttributes();
      const donnees = await fichier.downloadBuffer();
      return URL.createObjectURL(new Blob([donnees], { type: 'video/mp4' }));
    })();
    promesse.catch(() => setTimeout(() => cache.delete(lien), 30000)); // nouvel essai dans 30 s
    cache.set(lien, promesse);
  }
  return cache.get(lien);
}

// Ordre aléatoire : nouveau à chaque tour, identique chez tous les visiteurs
const ORIGINE = [...programme];
let cycleActuel = null;

function ordre(cycle) {
  // avec 1 ou 2 vidéos, seule l'alternance évite les répétitions
  if (ORIGINE.length < 3) return [...ORIGINE];
  const liste = melanger(cycle);
  // pas la même vidéo à la fin d'un tour et au début du suivant
  if (liste[0] === melanger(cycle - 1).at(-1)) [liste[0], liste[1]] = [liste[1], liste[0]];
  return liste;
}

function melanger(cycle) {
  let graine = (cycle * 2654435761) >>> 0;
  const hasard = () => { // générateur pseudo-aléatoire basé sur le numéro du tour
    graine = (graine + 0x6D2B79F5) >>> 0;
    let x = Math.imul(graine ^ (graine >>> 15), graine | 1);
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
  const liste = [...ORIGINE];
  for (let i = liste.length - 1; i > 0; i--) {
    const j = Math.floor(hasard() * (i + 1));
    [liste[i], liste[j]] = [liste[j], liste[i]];
  }
  return liste;
}

// Ce qui doit être à l'antenne à cet instant précis
function antenne() {
  const total = ORIGINE.reduce((s, v) => s + v.duree + PAUSE, 0);
  const ecoule = ((attente ?? Date.now()) - retard - DEPART) / 1000;
  const cycle = Math.floor(ecoule / total);
  if (cycle !== cycleActuel) { // nouveau tour : on mélange
    cycleActuel = cycle;
    programme.splice(0, programme.length, ...ordre(cycle));
    actuelle = -1;
  }
  let t = ecoule % total;
  for (let i = 0; i < programme.length; i++) {
    if (t < programme[i].duree + PAUSE) return { i, t };
    t -= programme[i].duree + PAUSE;
  }
  return { i: 0, t: 0 };
}

// Annonce du programme suivant, pendant les dernières secondes et le noir qui suit
imageSuite.onload = () => imageSuite.hidden = false;
imageSuite.onerror = () => imageSuite.hidden = true;

function annoncer(i, t) {
  const visible = prete && t >= programme[i].duree - ANNONCE;
  carteSuite.classList.toggle('visible', visible); // l'animation est définie dans le-direct.html
  if (!visible) return;

  const prochain = programme[i + 1] || ordre(cycleActuel + 1)[0];
  const rang = PROGRAMME.findIndex(p => p.lien === prochain.lien);
  const fiche = PROGRAMME[rang];
  titreSuite.textContent = fiche.titre || `Programme ${rang + 1}`;

  const source = fiche.image || '';
  if (imageSuite.dataset.source !== source) {
    imageSuite.dataset.source = source;
    imageSuite.hidden = true;
    if (source) imageSuite.src = source;
    else imageSuite.removeAttribute('src');
  }

  // toujours placée sous le logo, quelle que soit la taille de l'écran
  carteSuite.style.top = (logo.offsetTop + logo.offsetHeight + 10) + 'px';
}

async function charger(i) {
  prete = false;
  attente = Date.now(); // on fige le programme
  video.removeAttribute('src');
  message.textContent = 'Connexion au direct…';
  try {
    const adresse = await preparer(programme[i].lien);
    retard += Date.now() - attente; // la vidéo reprend là où on l'attendait
    attente = null;
    video.src = adresse;
    prete = true;
    message.textContent = '';
    preparer(programme[(i + 1) % programme.length].lien).catch(() => {}); // prépare la suivante
  } catch (erreur) {
    console.error(erreur);
    retard += Date.now() - attente;
    attente = null;
    message.textContent = 'Vidéo indisponible pour le moment.';
    setTimeout(() => { if (actuelle === i) actuelle = -1; }, 30000);
  }
}

function synchroniser() {
  const { i, t } = antenne();
  if (actuelle !== i) { actuelle = i; noir.hidden = false; charger(i); }
  annoncer(i, t);
  if (!prete || t >= programme[i].duree) {
    noir.hidden = false;
    video.pause();
    return;
  }
  if (video.readyState === 0) return;
  if (Math.abs(video.currentTime - t) > 2) video.currentTime = Math.min(t, video.duration);
  if (video.paused && !video.ended) video.play().then(() => noir.hidden = true).catch(() => {});
  else noir.hidden = video.ended ? false : true;
}

video.muted = true; // le navigateur n'autorise le démarrage automatique que sans le son
boutonSon.addEventListener('click', () => { video.muted = false; boutonSon.hidden = true; });
document.querySelector('.antenne').addEventListener('contextmenu', e => e.preventDefault());

if (programme.length) {
  boutonSon.hidden = false;
  synchroniser();
  setInterval(synchroniser, 500);
} else {
  message.textContent = 'Ajoute un lien et sa durée dans direct.js.';
}
