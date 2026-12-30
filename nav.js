// Barre de navigation commune à toutes les pages : modifie les liens ici
(() => {
  const liens = [
    ["index.html", "Accueil"], ["organigramme.html", "Le Projet PIAJTV"], ["le-direct.html", "Le Direct"], ["affiches.html", "Affiches des productions"],  ["journaux.html", "Journaux télévisés et émissions"],
  ];
  const page = location.pathname.split('/').pop().replace('.html', '') || 'index';
  const nav = liens.map(([url, nom]) =>
    `<a href="${url}"${url === page + '.html' ? ' aria-current="page"' : ''}>${nom}</a>`).join('');

  // Affichage téléphone : le menu devient le sommaire du JT, en bandeaux inclinés
  const style = `
    .bouton-menu{display:none}
    @media (max-width:900px){
      header{gap:0 12px;padding-top:10px;padding-bottom:10px}
      .marque{flex:1 1 0;min-width:0}
      .marque img{height:auto;max-height:52px;max-width:100%;object-fit:contain;object-position:left}
      .bouton-menu{display:block;margin-left:auto;min-height:44px;padding:8px 26px 8px 18px;border:0;cursor:pointer;
        background:var(--royal);color:var(--blanc);font:italic 800 1rem var(--jt);
        clip-path:polygon(0 0,100% 0,calc(100% - 12px) 100%,0 100%)}
      .bouton-menu[aria-expanded="true"]{background:var(--rouge)}
      .bouton-menu:focus-visible{outline-offset:-5px;outline-color:var(--blanc)}
      header nav{display:none;flex-basis:100%;flex-direction:column;gap:4px;margin-top:10px}
      header nav.ouvert{display:flex}
      header nav a{display:block;padding:12px 30px 12px 16px;border-radius:0;color:var(--blanc);
        background:linear-gradient(115deg,var(--nuit),var(--royal));border-left:8px solid var(--bleu);
        clip-path:polygon(0 0,100% 0,calc(100% - 16px) 100%,0 100%)}
      header nav a:hover{background:var(--royal)}
      header nav a[aria-current]{background:var(--royal);border-left-color:var(--rouge)}
      header nav a:focus-visible{outline-offset:-5px;outline-color:var(--blanc)}
    }`;

  document.currentScript.insertAdjacentHTML('beforebegin',
    `<style>${style}</style><header><a class="marque" href="index.html"><img src="logo.jpg" alt="PIAJTV, l’actu pour la jeunesse"></a><button type="button" class="bouton-menu" aria-expanded="false" aria-controls="menu">Sommaire</button><nav id="menu">${nav}</nav></header>`);

  const bouton = document.querySelector('.bouton-menu');
  const menu = document.getElementById('menu');
  function ouvrir(oui) {
    menu.classList.toggle('ouvert', oui);
    bouton.setAttribute('aria-expanded', oui);
    bouton.textContent = oui ? 'Fermer' : 'Sommaire';
  }
  bouton.addEventListener('click', () => ouvrir(!menu.classList.contains('ouvert')));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('ouvert')) { ouvrir(false); bouton.focus(); }
  });
})();
