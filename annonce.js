// Annonce « Tout de suite » : apparaît 5 secondes avant la fin de chaque vidéo
(() => {
  const AVANT_LA_FIN = 5;             // en secondes
  const IMAGE_NEUTRE = 'annonce.png'; // image du panneau

  const style = document.createElement('style');
  style.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@600&display=swap');
    .antenne{container-type:inline-size}
    #annonce{position:absolute;top:12.8%;right:1.3%;width:10.9%;height:53.6%;z-index:1;pointer-events:none;
      display:flex;flex-direction:column;justify-content:space-between;text-align:center;color:#fff;
      border-radius:1cqw;overflow:hidden;background:#0b1a3d center/cover;
      font:600 1.7cqw/1.15 Oswald,'Arial Narrow',sans-serif;
      opacity:0;transform:translateX(120%);transition:opacity .4s,transform .4s}
    #annonce.visible{opacity:1;transform:none}
    #annonce span{display:block;padding:1cqw .4cqw;text-shadow:0 1px 4px #000}
    #annonce b{display:block;padding:.8cqw .5cqw;background:rgba(3,10,28,.85);font-size:1.35cqw;overflow-wrap:anywhere}`;
  document.head.append(style);

  const panneau = document.createElement('div');
  panneau.id = 'annonce';
  panneau.style.backgroundImage = `url("${IMAGE_NEUTRE}")`;
  panneau.innerHTML = '<span>TOUT DE SUITE</span><b></b>';
  document.querySelector('.antenne').append(panneau);

  setInterval(() => {
    if (!programme.length) return;
    const { i, t } = antenne();
    const reste = programme[i].duree - t;
    const visible = prete && reste > 0 && reste <= AVANT_LA_FIN;
    if (visible) {
      // au dernier programme d'un tour, le suivant vient du tour d'après
      const suivant = programme[i + 1] || (typeof ordre === 'function' ? ordre(cycleActuel + 1)[0] : programme[0]);
      panneau.querySelector('b').textContent = PROGRAMME.find(p => p.lien === suivant.lien)?.titre || 'Programme suivant';
    }
    panneau.classList.toggle('visible', visible);
  }, 200);
})();
