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
    .branches article{display:flex;flex-direction:column;background:#0b2456;border-top:6px solid var(--bleu);border-radius:16px;padding:22px}
    .equipe-jeunes{margin:20px 0 4px}
    .equipe-jeunes h4{color:var(--bleu);font-size:1.05rem;margin-bottom:12px}
    .equipe-jeunes ul{list-style:none;display:grid;gap:10px}
    .equipe-jeunes li{display:flex;align-items:center;gap:14px;background:#061638;border-radius:12px;padding:10px 14px}
    .rond{flex:none;width:64px;height:64px;border-radius:50%;border:3px solid var(--bleu);background:linear-gradient(135deg,#1b3566,#05070d) center/cover}
    .equipe-jeunes strong{display:block;font-size:1.2rem}
    .branches article .bouton{margin:auto auto 0 0;transform:translateY(8px)}`;
  document.head.append(style);

  // chaque équipe est placée dans le bloc de sa branche
  const blocs = document.querySelectorAll('.branches article');
  branches.forEach((b, i) => {
    if (!blocs[i]) return;
    const equipe = document.createElement('div');
    equipe.className = 'equipe-jeunes';
    equipe.innerHTML = '<h4>Direction jeunesse audiovisuelle</h4><ul>' + b.jeunes.map(j =>
      `<li><span class="rond"${j.photo ? ` style="background-image:url('${j.photo}')"` : ''}></span><div><strong>${j.nom}</strong>${j.role}</div></li>`
    ).join('') + '</ul>';
    blocs[i].insertBefore(equipe, blocs[i].querySelector('.bouton'));
  });
})();
