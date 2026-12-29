// Direction jeunesse audiovisuelle : complète les noms, les rôles et les photos
// photo : facultative, ex. "equipe/prenom.png"
(() => {
  const branches = [
    { titre: "PIAJTV: l’actu pour la jeunesse", jeunes: [
      { nom: "Rémi DEVOUASSOUX", role: "Directeur de branche", photo: "piajtv/Rémi.png" },
      { nom: "Léontine MOREAU", role: "Directrice de l'information", photo: "piajtv/Léontine.png" },
      { nom: "Tom BAÏADA", role: "Directeur des programmes d'information", photo: "piajtv/Tom.png" }
    ] },
    { titre: "PIAJTV FILMS", jeunes: [
      { nom: "Ennio ARIZZI", role: "Directeur de branche", photo: "piajtv/Ennio.png" },
      { nom: "Cem YILDIZ", role: "Directeur de projets audiovisuels", photo: "piajtv/Cem.png" }
    ] }
  ];

  const style = document.createElement('style');
  style.textContent = `
    .direction-jeunes h2{margin-bottom:28px}
    .direction-jeunes h3{font-size:1.5rem;margin:28px 0 16px;color:var(--bleu)}
    .direction-jeunes ul{list-style:none;display:flex;flex-wrap:wrap;justify-content:center;gap:32px;text-align:center}
    .direction-jeunes li{width:260px;max-width:100%}
    .direction-jeunes .portrait{display:block;width:100%;aspect-ratio:3/4;border-radius:18px;background:linear-gradient(135deg,#1b3566,#05070d) center/cover}
    .direction-jeunes strong{display:block;font-size:1.8rem;line-height:1.2;margin-top:14px}`;
  document.head.append(style);

  const section = document.createElement('section');
  section.className = 'direction-jeunes';
  section.innerHTML = '<h2>La direction jeunesse audiovisuelle</h2>' + branches.map(b =>
    `<h3>${b.titre}</h3><ul>${b.jeunes.map(j =>
      `<li><span class="portrait"${j.photo ? ` style="background-image:url('${j.photo}')"` : ''}></span><strong>${j.nom}</strong>${j.role}</li>`
    ).join('')}</ul>`).join('');
  document.querySelector('main').append(section);
})();
