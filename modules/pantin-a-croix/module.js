// Pantin à croix : un objet (logo, titre, photo) pend par deux fils à une croix de marionnettiste en bois.
// La croix tangue seule ; à la souris, elle suit le pointeur dans sa section (dans des limites qui gardent l'objet
// dans l'écran) et l'objet suit en pendule, avec du retard ; un clic ou un toucher sur l'objet le fait sauter au bout
// de ses fils ; un défilement rapide le balance un peu. Les deux fils sont recalculés à chaque image entre les anneaux
// de la croix et les points d'attache de l'objet : ils restent tendus quoi que fassent la croix et l'objet.
// Tiré de panoptikum-maquette (ouverture de l'accueil).
import { pret } from '../../socle/socle.js';

const NS = 'http://www.w3.org/2000/svg';
const borne = (v, a, b) => Math.max(a, Math.min(b, v));
let nInstances = 0;

/* Croix de bois (viewBox 400 × 40) : barre, poignée, deux anneaux aux extrémités (centres à 20,31 et 380,31). */
function croixSvg() {
  const id = `pac-bois-${++nInstances}`;
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 400 40');
  svg.setAttribute('class', 'pac__croix');
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="pac__bois-1"/><stop offset=".55" class="pac__bois-2"/><stop offset="1" class="pac__bois-3"/></linearGradient></defs>`
    + `<rect x="4" y="14" width="392" height="13" rx="6.5" fill="url(#${id})"/><rect x="193" y="0" width="14" height="40" rx="7" fill="url(#${id})"/>`
    + '<circle class="pac__anneau" cx="20" cy="31" r="4"/><circle class="pac__anneau" cx="380" cy="31" r="4"/><rect class="pac__reflet" x="6" y="15" width="388" height="3" rx="1.5"/>';
  return svg;
}

export async function init(root, options = {}) {
  const o = { suivi: 0.16, gauche: 60, droite: 120, angle: 8, angleTelephone: 2.5, repos: 16, reposTelephone: 6, zone: null, ...options };
  const objet = root.querySelector('.pac__objet');
  if (!objet) return { mesure: () => null, saluer() {}, detruire() {} };
  const s = await pret([]);

  let croix = root.querySelector('.pac__croix');
  if (!croix) { croix = croixSvg(); root.prepend(croix); }
  const fils = ['g', 'd'].map((c) => {
    let f = root.querySelector(`.pac__fil--${c}`);
    if (!f) { f = document.createElement('span'); f.className = `pac__fil pac__fil--${c}`; f.setAttribute('aria-hidden', 'true'); root.insertBefore(f, objet); }
    return f;
  });
  root.classList.add('est-actif');
  root.dataset.etat = 'repos';

  /* Géométrie, tirée du CSS : croix centrée sur 75,56 % de la largeur, fils à 16 % et 84 %, objet sous --pac-fil. */
  let G;
  const mesurer = () => {
    const W = root.clientWidth, T = parseFloat(getComputedStyle(root).paddingTop) || 0;
    const cw = W * 0.7556, ch = cw * 0.1, cx = W / 2, cy = ch / 2, ordi = innerWidth > 760;
    G = { cx, cy, ring: { x: cw * 0.45, y: ch * 11 / 40 }, attache: { x: W * 0.34, y: T + 3 - cy },
      L: Math.max(40, T + objet.offsetHeight / 2 - cy), max: (ordi ? o.angle : o.angleTelephone) * Math.PI / 180, repos: ordi ? o.repos : o.reposTelephone };
    objet.style.transformOrigin = `50% ${(cy - T).toFixed(1)}px`;
    fils.forEach((f) => { f.style.left = '0'; f.style.top = '0'; });
  };
  mesurer();
  const ro = new ResizeObserver(mesurer); ro.observe(root);

  let dx = 0, vx = 0, phi = 0, th = 0, om = 0, jy = 0, jv = 0, sy = scrollY, vs = 0, cible = 0, dedans = false, t = 0;
  const pas = (_, dtMs) => {
    const dt = Math.min(0.04, Math.max(0.001, dtMs / 1000)); t += dt;
    const c = (dedans ? cible : 0) + Math.sin(t * 1.15) * G.repos;
    const ax = 55 * (c - dx) - 14.8 * vx;                       // ressort critique : la croix rejoint sa cible sans osciller
    vx += ax * dt; dx += vx * dt;
    phi += (borne(vx * 0.03, -9, 9) + Math.sin(t * 0.9 + 0.7) * 2 - phi) * Math.min(1, dt * 8);
    const y = scrollY; vs += ((y - sy) / dt - vs) * Math.min(1, dt * 10); sy = y;
    const alpha = -34 * Math.sin(th) - 3.4 * om - (ax / G.L) * Math.cos(th) - vs * 0.0004;   // pendule à point d'attache mobile
    om += alpha * dt; th += om * dt;
    if (Math.abs(th) > G.max) { th = Math.sign(th) * G.max; om *= -0.3; }
    const ay = 160 * -jy - 9 * jv; jv += ay * dt; jy += jv * dt;
    const cy = jy * 0.25;
    croix.style.transform = `translate(${dx.toFixed(2)}px, ${cy.toFixed(2)}px) rotate(${phi.toFixed(3)}deg)`;
    objet.style.transform = `translate(${dx.toFixed(2)}px, ${jy.toFixed(2)}px) rotate(${(th * 180 / Math.PI).toFixed(3)}deg)`;
    const cp = Math.cos(phi * Math.PI / 180), sp = Math.sin(phi * Math.PI / 180), ct = Math.cos(th), st = Math.sin(th);
    fils.forEach((f, i) => {
      const k = i ? 1 : -1;
      const rx = G.cx + dx + k * G.ring.x * cp - G.ring.y * sp, ry = G.cy + cy + k * G.ring.x * sp + G.ring.y * cp;
      const axp = G.cx + dx + k * G.attache.x * ct - G.attache.y * st, ayp = G.cy + jy + k * G.attache.x * st + G.attache.y * ct;
      const ddx = axp - rx, ddy = ayp - ry;
      f.style.height = `${Math.hypot(ddx, ddy).toFixed(2)}px`;
      f.style.transform = `translate(${rx.toFixed(2)}px, ${ry.toFixed(2)}px) rotate(${Math.atan2(-ddx, ddy).toFixed(4)}rad)`;
    });
  };
  const boucle = s.boucle(root, pas);

  /* Souris : la croix suit la position horizontale du pointeur dans la zone (la section par défaut). */
  const zone = o.zone || root.closest('section') || root;
  const bouge = (e) => {
    if (e.pointerType !== 'mouse' || !s.souris) return;
    const r = root.getBoundingClientRect();
    const g = Math.max(0, Math.min(o.gauche, r.left - 12)), d = Math.max(0, Math.min(o.droite, innerWidth - r.right - 24));
    cible = borne((e.clientX - (r.left + r.width / 2)) * o.suivi, -g, d);
    dedans = true;
    if (Math.abs(cible) > 30) root.dataset.etat = 'mene';
  };
  const sort = () => { dedans = false; };
  zone.addEventListener('pointermove', bouge, { passive: true });
  zone.addEventListener('pointerleave', sort);

  /* Clic ou toucher sur l'objet : il saute. */
  const saluer = (force = 1) => { jv = -340 * force; om += (Math.random() < 0.5 ? -1 : 1) * 1.1 * force; };
  const appui = () => saluer(1);
  objet.addEventListener('pointerdown', appui);

  return {
    saluer,
    mesure: () => ({ decalage: dx, angle: th * 180 / Math.PI, inclinaison: phi, saut: jy, etat: root.dataset.etat }),
    detruire() {
      boucle.arreter(); ro.disconnect();
      zone.removeEventListener('pointermove', bouge); zone.removeEventListener('pointerleave', sort); objet.removeEventListener('pointerdown', appui);
      croix.style.transform = objet.style.transform = '';
      fils.forEach((f) => f.removeAttribute('style'));
      root.classList.remove('est-actif');
    },
  };
}
