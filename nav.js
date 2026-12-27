// Barre de navigation commune à toutes les pages : modifie les liens ici
(() => {
  const liens = [
    ["index.html", "Accueil"], ["organigramme.html", "Qui sommes nous ?"], ["le-direct.html", "Le Direct"], ["affiches.html", "Affiches des productions"],  ["journaux.html", "Journaux télévisés et émissions"],
  ];
  const page = location.pathname.split('/').pop().replace('.html', '') || 'index';
  const nav = liens.map(([url, nom]) =>
    `<a href="${url}"${url === page + '.html' ? ' aria-current="page"' : ''}>${nom}</a>`).join('');
  document.currentScript.insertAdjacentHTML('beforebegin',
    `<header><a class="marque" href="index.html"><img src="logo.jpg" alt="PIAJTV, l’actu pour la jeunesse"></a><nav>${nav}</nav></header>`);
})();
