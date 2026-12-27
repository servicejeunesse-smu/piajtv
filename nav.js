// Barre de navigation commune à toutes les pages : modifie les liens ici
(() => {
  const liens = [
    ["index.html", "Accueil"], ["affiches.html", "Affiches"], ["le-direct.html", "Le Direct"], ["journaux.html", "Journaux télévisés"],
    ["courts-metrages.html", "Courts-métrages"], ["serie-smupolicefederale.html", "Série"],
  ];
  const page = location.pathname.split('/').pop().replace('.html', '') || 'index';
  const nav = liens.map(([url, nom]) =>
    `<a href="${url}"${url === page + '.html' ? ' aria-current="page"' : ''}>${nom}</a>`).join('');
  document.currentScript.insertAdjacentHTML('beforebegin',
    `<header><a class="marque" href="index.html"><img src="logo.jpg" alt="PIAJTV, l’actu pour la jeunesse"></a><nav>${nav}</nav></header>`);
})();
