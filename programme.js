// Grille du jour, calculée à partir de la liste PROGRAMME de direct.js
(async () => {
  const info = document.getElementById('info');
  const DEPART = new Date('2026-01-01T00:00:00Z').getTime() / 1000;
  let liste, pause, ordre;

  try {
    // on lit direct.js sans lancer le lecteur
    const reponse = await fetch('direct.js', { cache: 'no-store' });
    if (!reponse.ok) throw new Error(`direct.js est introuvable (erreur ${reponse.status}).`);
    const code = await reponse.text();
    const bloc = code.match(/(?:const|let|var)\s+PROGRAMME\s*=\s*\[[\s\S]*?\]\s*;/)?.[0];
    if (!bloc) throw new Error('la liste PROGRAMME est absente de direct.js (ancienne version du fichier ?).');
    pause = Number(code.match(/PAUSE\s*=\s*(\d+)/)?.[1] ?? 3);
    // on ne reprend que les deux fonctions de mélange, jamais le code du lecteur
    const fonctions = code.match(/^function (?:ordre|melanger)\([\s\S]*?^\}/gm) || [];
    const melange = fonctions.length ? fonctions.join('\n') : 'function ordre() { return ORIGINE; }';
    ({ liste, ordre } = new Function(`${bloc}
      const ORIGINE = PROGRAMME.map(v => ({ ...v,
        duree: String(v.duree || '').split(':').reduce((s, n) => s * 60 + Number(n), 0) })).filter(v => v.lien && v.duree > 0);
      ${melange}
      return { liste: ORIGINE, ordre };`)());
  } catch (erreur) {
    console.error(erreur);
    info.textContent = 'La grille ne peut pas être lue : ' + erreur.message;
    return;
  }
  if (!liste.length) { info.textContent = 'Aucun programme avec une durée dans direct.js.'; return; }

  const total = liste.reduce((s, v) => s + v.duree + pause, 0);
  const PERIODES = [['Nuit', 0, 6], ['Matin', 6, 12], ['Après-midi', 12, 18], ['Soirée', 18, 24]];
  let jour = 0;
  let periode = Math.floor(new Date().getHours() / 6);
  const heure = s => new Date(s * 1000).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

  function boutons(id, noms, actif, choisir) {
    document.getElementById(id).replaceChildren(...noms.map((nom, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = nom;
      b.setAttribute('aria-pressed', i === actif);
      b.addEventListener('click', () => { choisir(i); afficher(); });
      return b;
    }));
  }

  function afficher() {
    boutons('jours', ['Aujourd’hui', 'Demain'], jour, i => jour = i);
    boutons('periodes', PERIODES.map(p => p[0]), periode, i => periode = i);
    const [, h1, h2] = PERIODES[periode];
    const borne = h => {
      const d = new Date();
      d.setDate(d.getDate() + jour);
      return d.setHours(h, 0, 0, 0) / 1000;
    };
    const de = borne(h1), a = borne(h2), maintenant = Date.now() / 1000;
    const lignes = [];

    for (let cycle = Math.floor((de - DEPART) / total); DEPART + cycle * total < a; cycle++) {
      let debut = DEPART + cycle * total;
      for (const v of ordre(cycle)) {
        const fin = debut + v.duree;
        if (fin > de && debut < a) {
          const li = document.createElement('li');
          const enCours = maintenant >= debut && maintenant < fin + pause;
          li.className = enCours ? 'direct' : fin < maintenant ? 'passe' : '';
          li.innerHTML = `<time>${heure(debut)}</time><div><strong></strong><br><small>${Math.ceil(v.duree / 60)} min</small></div>`;
          li.querySelector('strong').textContent = v.titre || 'Programme ' + (liste.findIndex(x => x.lien === v.lien) + 1);
          if (enCours) li.insertAdjacentHTML('beforeend', '<a href="le-direct.html">● En direct</a>');
          lignes.push(li);
        }
        debut = fin + pause;
      }
    }
    document.getElementById('grille').replaceChildren(...lignes);
    info.textContent = 'Horaires indicatifs : le chargement peut ajouter un léger décalage.';
  }
  afficher();
  setInterval(afficher, 30000);
})();
