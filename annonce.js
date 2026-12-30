// Bandeau « À suivre » : image et titre du prochain programme, à gauche du logo
// Facultatif, dans direct.js : bandeau: "bandeaux/monbandeau.png" sur une ligne du PROGRAMME
// remplace le fond bleu (et masque l'image) quand CE programme est annoncé.
(() => {
  const AVANT_LA_FIN = 20; // le bandeau entre 5 s avant la fin…
  const SORTIE = 5;       // …et repart 1 s avant la fin

  const style = document.createElement('style');
  style.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@600&display=swap');
    .antenne{container-type:inline-size}

    /* Sortie : le texte et l'image partent, puis le bandeau rentre derrière le logo */
    #annonce{position:absolute;top:2.7%;right:1.8%;width:40.9cqw;aspect-ratio:40.9/6.05;z-index:0;
      display:flex;overflow:hidden;pointer-events:none;border-radius:1cqw;background:#0070c0;color:#fff;
      text-align:left;text-transform:uppercase;font-family:Oswald,'Arial Narrow',sans-serif;font-weight:600;
      padding-right:11.05cqw;visibility:hidden;clip-path:inset(0 0 0 72%);
      transition:clip-path .45s .3s cubic-bezier(.7,0,.8,.4),visibility 0s .75s}
    #annonce .texte{flex:1;min-width:0;overflow:hidden;padding:.35cqw .4cqw 0 .5cqw}
    #annonce strong,#annonce b{display:block;font-weight:600;opacity:0;transform:translateY(120%);
      transition:transform .25s ease-in,opacity .25s}
    #annonce strong{font:italic 800 2.35cqw/1.2 var(--jt)}
    #annonce b{font-size:1.5cqw;line-height:1.2;max-height:2.45em;overflow:hidden}
    #annonce img{width:10.6cqw;height:100%;object-fit:cover;flex:none;
      clip-path:inset(0 0 0 100%);transform:scale(1.25);
      transition:clip-path .3s ease-in,transform .3s}

    /* Entrée : le bandeau sort de derrière le logo, puis l'image, puis les deux lignes */
    #annonce.visible{visibility:visible;clip-path:inset(0);
      transition:clip-path .55s cubic-bezier(.16,.8,.24,1),visibility 0s}
    #annonce.visible img{clip-path:inset(0);transform:none;
      transition:clip-path .45s .3s cubic-bezier(.16,.8,.24,1),transform .9s .3s ease-out}
    #annonce.visible strong,#annonce.visible b{opacity:1;transform:none;
      transition:transform .4s .45s cubic-bezier(.16,.8,.24,1),opacity .3s .45s}
    #annonce.visible b{transition-delay:.57s}

    @media (prefers-reduced-motion:reduce){
      #annonce,#annonce *{clip-path:none!important;transform:none!important}
      #annonce{opacity:0;transition:opacity .3s,visibility 0s .3s!important}
      #annonce.visible{opacity:1;transition:opacity .3s!important}
    }`;
  document.head.append(style);

  const panneau = document.createElement('div');
  panneau.id = 'annonce';
  panneau.innerHTML = '<div class="texte"><strong>À suivre</strong><b></b></div><img alt="">';
  document.querySelector('.antenne').append(panneau);
  const titre = panneau.querySelector('b');
  const image = panneau.querySelector('img');

  // images chargées à l'avance pour être prêtes à l'entrée du bandeau
  const bandeaux = new Map();
  PROGRAMME.forEach(p => {
    if (p.image) new Image().src = p.image;
    if (p.bandeau) {
      const img = new Image();
      img.src = p.bandeau;
      bandeaux.set(p.bandeau, img);
    }
  });

  function remplir(suivant) {
    const fiche = PROGRAMME.find(p => p.lien === suivant.lien);
    titre.textContent = fiche?.titre || 'Programme suivant';

    // bandeau personnalisé, seulement s'il est défini et bien chargé
    const perso = bandeaux.get(fiche?.bandeau)?.naturalWidth > 0;
    panneau.style.background = perso ? `url("${fiche.bandeau}") center / cover no-repeat` : '';

    image.hidden = perso || !fiche?.image;
    if (!image.hidden) image.src = fiche.image;

    // un titre long est réduit jusqu'à tenir sur deux lignes
    let taille = 1.5;
    titre.style.fontSize = taille + 'cqw';
    while (titre.scrollHeight > titre.clientHeight + 1 && taille > .9) {
      titre.style.fontSize = (taille -= .05) + 'cqw';
    }
  }

  setInterval(() => {
    if (!programme.length) return;
    const { i, t } = antenne();
    const reste = programme[i].duree - t;
    const visible = prete && reste > SORTIE && reste <= AVANT_LA_FIN;
    if (visible && !panneau.classList.contains('visible')) {
      // au dernier programme d'un tour, le suivant vient du tour d'après
      remplir(programme[i + 1] || ordre(cycleActuel + 1)[0]);
    }
    panneau.classList.toggle('visible', visible);
  }, 200);
})();
