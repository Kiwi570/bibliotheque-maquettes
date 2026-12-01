// Titre en échelle de lecture : chaque ligne d'une phrase est plus petite que la précédente, comme le tableau d'un
// opticien. Les lignes passent du flou au net une à une à l'entrée dans l'écran, la dernière peut rester floue
// jusqu'à ce qu'on la survole ou la touche, et le titre glisse un peu plus lentement que la page.
// Le texte de chaque ligne reste seul dans son élément : aucune décoration qui agrandirait sa boîte de texte.
import { pret } from '../../socle/socle.js';

/**
 * @param {HTMLElement} root  titre (h1, h2) contenant des .ech__l, une par ligne
 * @param {object} [options]
 * @param {number} [options.fin=.22]        taille de la dernière ligne, en part de la première (progression géométrique)
 * @param {number} [options.duree=.7]       durée d'apparition d'une ligne (s)
 * @param {number} [options.decalage=.13]   écart entre deux lignes (s)
 * @param {number} [options.flou=6]         flou de départ des lignes (px)
 * @param {boolean} [options.derniereFloue=false]  la dernière ligne reste floue jusqu'au survol, au toucher ou au focus du titre
 * @param {number} [options.glisse=22]      glissement au défilement (px de part et d'autre ; 0 : aucun)
 * @param {string} [options.declencher='visible']  'visible' (à l'entrée dans l'écran) ou 'manuel' (appeler jouer())
 */
export async function init(root, options = {}) {
  const o = { fin: .22, duree: .7, decalage: .13, flou: 6, derniereFloue: false, glisse: 22, declencher: 'visible', ...options };
  const lignes = [...root.querySelectorAll('.ech__l')];
  if (!lignes.length) return { jouer() {}, detruire() {} };
  /* Tailles : progression géométrique de 1 à « fin », sauf si la ligne porte déjà son --k. */
  const n = lignes.length;
  lignes.forEach((l, i) => { if (!l.style.getPropertyValue('--k')) l.style.setProperty('--k', (n > 1 ? Math.pow(o.fin, i / (n - 1)) : 1).toFixed(3)); });
  const derniere = lignes[n - 1];

  const s = await pret(o.glisse ? ['gsap', 'scrolltrigger'] : ['gsap']);
  const { gsap } = s;
  root.classList.add('est-actif');
  gsap.set(lignes, { opacity: 0, y: 18, filter: `blur(${o.flou}px)` });

  let joue = false, io = null, tl = null, st = null;
  const flouFinal = () => { if (o.derniereFloue && !root.classList.contains('est-lu')) derniere.classList.add('est-floue'); };
  function jouer() {
    if (joue) return tl;
    joue = true; io?.disconnect();
    tl = gsap.timeline({ onComplete: () => { root.classList.add('est-joue'); flouFinal(); } })
      .to(lignes, { opacity: 1, y: 0, filter: 'blur(0px)', duration: o.duree, stagger: o.decalage, ease: 'power2.out', clearProps: 'filter' });
    return tl;
  }
  if (o.declencher === 'visible') {
    io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) jouer(); }, { threshold: .35 });
    io.observe(root);
  }

  /* Dernière ligne floue : nette au survol, au toucher ou au focus ; elle le reste ensuite. */
  const lire = () => { root.classList.add('est-lu'); derniere.classList.remove('est-floue'); };
  if (o.derniereFloue) {
    if (!root.hasAttribute('tabindex')) root.tabIndex = 0;
    root.addEventListener('pointerenter', lire);
    root.addEventListener('pointerdown', lire);
    root.addEventListener('focus', lire);
  }

  if (o.glisse && s.ScrollTrigger) {
    st = gsap.fromTo(root, { y: o.glisse }, { y: -o.glisse, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: .5 } });
  }

  return {
    jouer,
    lire,
    detruire() {
      io?.disconnect(); tl?.kill(); st?.scrollTrigger?.kill(); st?.kill();
      root.removeEventListener('pointerenter', lire); root.removeEventListener('pointerdown', lire); root.removeEventListener('focus', lire);
      gsap.set([root, ...lignes], { clearProps: 'transform,opacity,filter' });
      lignes.forEach((l) => l.classList.remove('est-floue'));
      root.classList.remove('est-actif', 'est-joue', 'est-lu');
    },
  };
}
