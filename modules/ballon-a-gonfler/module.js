// Ballon à gonfler : un vrai bouton en forme de ballon. Tant qu'on appuie (souris ou doigt), il se gonfle, et tremble
// près du maximum ; au maximum il éclate (« Pop », éclats, la ficelle tombe), puis repousse avec un rebond.
// Relâché avant, il se dégonfle doucement. Au clavier, chaque Entrée ou espace le gonfle d'un cran.
// Au défilement, le ballon (le bouton seul, jamais son aide) monte quand la section arrive, et se balance selon la vitesse.
// Tiré de panoptikum-maquette (Mr Fragile, accueil).
import { pret } from '../../socle/socle.js';

let nInstances = 0;

/* Ballon dessiné (viewBox 120 × 300) : corps, nœud, reflet, ficelle, éclats ; couleurs par classes (module.css). */
function ballonSvg() {
  const id = `bag-reflet-${++nInstances}`;
  const d = document.createElement('div');
  d.innerHTML = `<svg class="bag__svg" viewBox="0 0 120 300" aria-hidden="true"><defs><radialGradient id="${id}" cx=".35" cy=".3" r=".75"><stop offset="0" class="bag__c1"/><stop offset=".45" class="bag__c2"/><stop offset="1" class="bag__c3"/></radialGradient></defs>`
    + '<path class="bag__ficelle" d="M60 140 C 52 170, 70 200, 58 230 S 62 280, 60 300"/>'
    + `<g class="bag__corps"><path class="bag__noeud" d="M54 136 L66 136 L62 128 L58 128 Z"/><ellipse cx="60" cy="72" rx="48" ry="58" fill="url(#${id})"/><ellipse class="bag__brillant" cx="42" cy="46" rx="9" ry="16" transform="rotate(-24 42 46)"/></g>`
    + '<g class="bag__eclats" opacity="0"><path d="M60 6 v-14 M60 138 v14 M2 72 h-14 M118 72 h14 M19 31 l-10 -10 M101 31 l10 -10 M19 113 l-10 10 M101 113 l10 10"/></g></svg>';
  return d.firstChild;
}

export async function init(root, options = {}) {
  const o = { max: 1.8, vitesse: 0.55, degonfle: 0.4, cran: 0.2, montee: 110, balancement: 10, pop: 'Pop', ...options };
  const bouton = root.querySelector('.bag__bouton');
  if (!bouton) return { mesure: () => null, eclater() {}, detruire() {} };
  const s = await pret(o.montee ? ['gsap', 'scrolltrigger'] : ['gsap']);
  const g = s.gsap;

  let svg = bouton.querySelector('.bag__svg');
  if (!svg) { svg = ballonSvg(); bouton.prepend(svg); }
  let pop = bouton.querySelector('.bag__pop');
  if (!pop) { pop = document.createElement('span'); pop.className = 'bag__pop'; pop.setAttribute('aria-hidden', 'true'); pop.textContent = o.pop; bouton.appendChild(pop); }
  const corps = svg.querySelector('.bag__corps'), ficelle = svg.querySelector('.bag__ficelle'), eclats = svg.querySelector('.bag__eclats');
  root.classList.add('est-actif');
  root.dataset.etat = 'repos';

  /* Montée au défilement : le bouton seul (son aide reste en place, sinon elle sort de la section et se fait couper). */
  const tweens = [];
  if (o.montee && s.ScrollTrigger) {
    tweens.push(g.fromTo(bouton, { y: o.montee }, { y: 0, ease: 'none', scrollTrigger: { trigger: root.closest('section') || root, start: 'top 95%', end: 'top 25%', scrub: 0.8, invalidateOnRefresh: true } }));
  }

  /* Gonflage : taille 1 au repos, éclatement à o.max. */
  g.set(corps, { transformOrigin: '50% 100%' });
  const echelle = g.quickSetter(corps, 'scale');
  let taille = 1, appui = false, eclate = false, actif = false, retenue = 0;
  const arreter = () => { if (actif) { g.ticker.remove(pas); actif = false; } if (!eclate) root.dataset.etat = 'repos'; };
  const lancer = () => { if (!actif) { g.ticker.add(pas); actif = true; } };
  function pas(_, dtMs) {
    const dt = Math.min(0.05, dtMs / 1000);
    if (eclate) return arreter();
    if (appui) taille += dt * o.vitesse * (1 + (taille - 1) * 0.5);
    else if (retenue > 0) retenue -= dt;                       // au clavier, le ballon attend la touche suivante avant de se dégonfler
    else taille = Math.max(1, taille - dt * o.degonfle);
    echelle(taille + (taille > o.max - 0.25 ? (Math.random() - 0.5) * 0.025 : 0));
    root.dataset.etat = taille > 1 ? 'gonfle' : 'repos';
    if (taille >= o.max - 1e-6) return eclater();
    if (!appui && retenue <= 0 && taille <= 1) arreter();
  }
  function eclater() {
    eclate = true; appui = false; arreter(); root.dataset.etat = 'eclate';
    g.timeline({ onComplete: () => { taille = 1; eclate = false; root.dataset.etat = 'repos'; } })
      .to(corps, { scale: o.max * 1.12, opacity: 0, duration: 0.1, ease: 'power2.out' }, 0)
      .fromTo(eclats, { opacity: 1, scale: o.max * 0.75, svgOrigin: '60 136' }, { scale: o.max * 1.25, opacity: 0, duration: 0.5, ease: 'power2.out' }, 0)
      .fromTo(pop, { opacity: 1, scale: 0.5 }, { scale: 1.2, duration: 0.45, ease: 'back.out(3)' }, 0)
      .to(pop, { opacity: 0, duration: 0.3 }, 0.6)
      .to(ficelle, { y: 36, opacity: 0, duration: 0.5, ease: 'power2.in' }, 0)
      .set(corps, { scale: 0.12, opacity: 1 }, 1.05)
      .to(ficelle, { y: 0, opacity: 1, duration: 0.4 }, 1.05)
      .to(corps, { scale: 1, duration: 1.1, ease: 'elastic.out(1, 0.5)' }, 1.1);
    ang.v += 60;
  }
  const down = (e) => { if (eclate) return; appui = true; lancer(); try { bouton.setPointerCapture(e.pointerId); } catch {} };
  const up = () => { appui = false; };
  const menu = (e) => e.preventDefault();
  const clavier = (e) => {                                     // clic au clavier : detail vaut 0
    if (e.detail !== 0 || eclate) return;
    taille += o.cran; retenue = 1.2; echelle(taille); root.dataset.etat = 'gonfle';
    if (taille >= o.max - 1e-6) eclater(); else lancer();
  };
  bouton.addEventListener('pointerdown', down);
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((t) => bouton.addEventListener(t, up));
  bouton.addEventListener('contextmenu', menu);
  bouton.addEventListener('click', clavier);

  /* Balancement selon la vitesse du défilement (ressort amorti), seulement quand il bouge. */
  const ang = { a: 0, v: 0, y: scrollY, vit: 0, dernier: null };
  const boucle = s.boucle(root, (_, dtMs) => {
    const dt = Math.min(0.05, Math.max(0.001, dtMs / 1000));
    const y = scrollY; ang.vit += ((y - ang.y) / dt - ang.vit) * Math.min(1, dt * 10); ang.y = y;
    const cible = Math.max(-o.balancement, Math.min(o.balancement, -ang.vit * 0.0022 * 2.4));
    ang.v += (34 * (cible - ang.a) - 5.2 * ang.v) * dt; ang.a += ang.v * dt;
    const a = Math.abs(ang.a) < 0.005 ? 0 : +ang.a.toFixed(3);
    if (a !== ang.dernier) { svg.style.transform = a ? `rotate(${a}deg)` : ''; ang.dernier = a; }
  });

  return {
    eclater,
    mesure: () => ({ taille, etat: root.dataset.etat, angle: ang.a }),
    detruire() {
      boucle.arreter(); arreter(); tweens.forEach((t) => { t.scrollTrigger?.kill(); t.kill(); });
      bouton.removeEventListener('pointerdown', down);
      ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((t) => bouton.removeEventListener(t, up));
      bouton.removeEventListener('contextmenu', menu); bouton.removeEventListener('click', clavier);
      g.set([bouton, corps, svg], { clearProps: 'all' });
      root.classList.remove('est-actif');
    },
  };
}
