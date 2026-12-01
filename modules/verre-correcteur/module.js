// Verre correcteur : une photo floue, et un verre rond cerclé de rayons qui la rend nette à travers lui.
// Le verre se promène seul tant que personne n'y a touché, se fait glisser au doigt ou à la souris (lissage),
// ses rayons tournent lentement, et il s'agrandit au défilement jusqu'à rendre toute la photo nette.
// Deux couches de la même image : .vco__flou (floue, en CSS ou version pré-calculée) et .vco__net (nette, découpée en cercle).
import { pret } from '../../socle/socle.js';

const NS = 'http://www.w3.org/2000/svg';

/* Rayons du soleil autour du verre (viewBox 200 × 200, centre 100,100). */
function rayons(n, r1, r2) {
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 200 200');
  svg.setAttribute('class', 'vco__rayons');
  svg.setAttribute('aria-hidden', 'true');
  const g = document.createElementNS(NS, 'g');
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
    const l = document.createElementNS(NS, 'line');
    const long = i % 2 ? r2 - (r2 - r1) * 0.35 : r2;
    l.setAttribute('x1', (100 + c * r1).toFixed(2)); l.setAttribute('y1', (100 + s * r1).toFixed(2));
    l.setAttribute('x2', (100 + c * long).toFixed(2)); l.setAttribute('y2', (100 + s * long).toFixed(2));
    g.appendChild(l);
  }
  svg.appendChild(g);
  return svg;
}

/* Scène neutre peinte quand aucune image n'est fournie : ciel, mer, horizon, planche et une paire de lunettes. */
function scene(root) {
  const cs = getComputedStyle(root);
  const v = (n, d) => cs.getPropertyValue(n).trim() || d;
  const fond = v('--couleur-fond', 'Canvas'), texte = v('--couleur-texte', 'CanvasText');
  const accent = v('--couleur-accent', 'Highlight'), second = v('--couleur-secondaire', 'GrayText');
  const c = document.createElement('canvas'); c.width = 1600; c.height = 1100;
  const x = c.getContext('2d');
  const ciel = x.createLinearGradient(0, 0, 0, 560);
  ciel.addColorStop(0, second); ciel.addColorStop(1, accent);
  x.fillStyle = ciel; x.fillRect(0, 0, 1600, 560);
  x.globalAlpha = .9; x.fillStyle = fond; x.beginPath(); x.arc(1180, 470, 70, 0, Math.PI * 2); x.fill(); x.globalAlpha = 1;
  x.fillStyle = second; x.fillRect(0, 540, 1600, 300);
  x.strokeStyle = fond; x.lineWidth = 2;
  for (let i = 0; i < 46; i++) { const y = 552 + i * 6.2 + (i % 3); x.globalAlpha = .18 + (i % 4) * .08; x.beginPath(); for (let k = 0; k <= 1600; k += 40) x.lineTo(k, y + Math.sin(k / 60 + i) * 1.6); x.stroke(); }
  x.globalAlpha = 1; x.fillStyle = texte; x.globalAlpha = .55;
  x.beginPath(); x.moveTo(180, 545); x.quadraticCurveTo(300, 500, 470, 540); x.fill();
  x.beginPath(); x.moveTo(1380, 547); x.quadraticCurveTo(1470, 522, 1600, 538); x.lineTo(1600, 548); x.fill(); x.globalAlpha = 1;
  const bois = x.createLinearGradient(0, 760, 0, 1100);
  bois.addColorStop(0, accent); bois.addColorStop(1, texte);
  x.fillStyle = bois; x.fillRect(0, 780, 1600, 320);
  x.strokeStyle = texte; x.lineWidth = 1.5;
  for (let i = 0; i < 70; i++) { x.globalAlpha = .12 + (i % 5) * .05; x.beginPath(); const y = 790 + i * 4.5; x.moveTo(0, y); x.bezierCurveTo(500, y + 6, 1100, y - 6, 1600, y + 2); x.stroke(); }
  x.globalAlpha = 1;
  /* Lunettes posées sur la planche, au point d'intérêt (54 % / 62 %). */
  x.lineWidth = 16; x.strokeStyle = texte;
  for (const cx of [760, 970]) { x.beginPath(); x.ellipse(cx, 690, 92, 82, 0, 0, Math.PI * 2); x.stroke(); }
  x.lineWidth = 12; x.beginPath(); x.moveTo(852, 670); x.quadraticCurveTo(865, 640, 878, 670); x.stroke();
  x.beginPath(); x.moveTo(668, 676); x.lineTo(560, 720); x.moveTo(1062, 676); x.lineTo(1170, 720); x.stroke();
  x.fillStyle = fond; x.globalAlpha = .35; for (const cx of [740, 950]) { x.beginPath(); x.ellipse(cx, 668, 34, 18, -.5, 0, Math.PI * 2); x.fill(); }
  x.globalAlpha = 1;
  return c.toDataURL('image/jpeg', .9);
}

/**
 * @param {HTMLElement} root  .vco contenant .vco__visuel > .vco__net (une <img> ou <picture>), .vco__flou (facultatif), .vco__verre, .vco__aide (facultatif)
 * @param {object} [options]
 * @param {number[]} [options.focus=[.54,.56]]  position de départ du verre, en fraction du visuel
 * @param {boolean} [options.promenade=true]    le verre se promène seul tant que personne n'y a touché
 * @param {number[]} [options.amplitude=[.06,.04]] amplitude de la promenade (x, y)
 * @param {boolean} [options.glisser=true]      le verre se fait glisser au doigt ou à la souris
 * @param {boolean} [options.agrandir=true]     au défilement, le verre s'agrandit jusqu'à rendre toute la photo nette
 * @param {number} [options.rayons=56]          nombre de rayons (0 : aucun)
 * @param {number} [options.vitesse=6]          rotation des rayons, en degrés par seconde
 * @param {string} [options.image]              URL de la photo ; sinon l'image de .vco__net ; sinon une scène neutre peinte
 */
export async function init(root, options = {}) {
  const o = { focus: [.54, .56], promenade: true, amplitude: [.06, .04], glisser: true, agrandir: true, rayons: 56, vitesse: 6, ...options };
  const visuel = root.querySelector('.vco__visuel');
  const net = root.querySelector('.vco__net');
  const verre = root.querySelector('.vco__verre');
  const aide = root.querySelector('.vco__aide');
  let flou = root.querySelector('.vco__flou');
  if (!visuel || !net || !verre) return { detruire() {}, mesure: () => null };

  /* Image : option, sinon celle de la couche nette, sinon une scène peinte. La couche floue reprend la même image
     (aucun second téléchargement) sauf si elle contient déjà sa propre version pré-calculée. */
  let img = net.querySelector('img');
  if (o.image) { if (!img) { img = document.createElement('img'); img.alt = ''; net.appendChild(img); } img.src = o.image; }
  if (!img || !img.getAttribute('src')) {
    if (!img) { img = document.createElement('img'); img.alt = ''; net.appendChild(img); }
    img.src = scene(root); img.width = 1600; img.height = 1100;
  }
  if (!flou) { flou = document.createElement('div'); flou.className = 'vco__flou'; flou.setAttribute('aria-hidden', 'true'); visuel.insertBefore(flou, net); }
  if (!flou.querySelector('img')) {
    const copie = document.createElement('img'); copie.alt = ''; copie.decoding = 'async';
    const maj = () => { copie.src = img.currentSrc || img.src; };
    img.complete ? maj() : img.addEventListener('load', maj, { once: true });
    flou.appendChild(copie);
  } else flou.classList.add('est-precalcule');
  if (o.rayons > 0 && !verre.querySelector('svg')) verre.appendChild(rayons(o.rayons, 70, 92));

  const s = await pret(o.agrandir ? ['gsap', 'scrolltrigger'] : []);
  root.classList.add('est-actif');
  root.dataset.etat = o.promenade ? 'promenade' : 'pose';

  const m = { w: 1, h: 1, d: 200 };
  const p = { x: o.focus[0], y: o.focus[1], cx: o.focus[0], cy: o.focus[1], k: 0 };
  const base = { x: p.x, y: p.y };
  const mesurer = () => { m.w = visuel.clientWidth || 1; m.h = visuel.clientHeight || 1; m.d = verre.offsetWidth || 200; };
  const dessiner = () => {
    const x = p.cx * m.w, y = p.cy * m.h, r0 = m.d / 2 - 4;
    const rMax = Math.hypot(Math.max(x, m.w - x), Math.max(y, m.h - y)) + 4;
    const k = p.k, e = k * k * (3 - 2 * k), r = r0 + (rMax - r0) * e;
    net.style.clipPath = k >= .999 ? 'none' : `circle(${r.toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`;
    verre.style.transform = `translate(${(x - m.d / 2).toFixed(1)}px, ${(y - m.d / 2).toFixed(1)}px) scale(${(1 + k * .5).toFixed(3)})`;
    verre.style.opacity = String(Math.max(0, 1 - k * 1.7));
    if (aide) aide.style.opacity = String(Math.max(0, 1 - k * 3));
  };
  mesurer(); dessiner();
  const ro = new ResizeObserver(() => { mesurer(); dessiner(); });
  ro.observe(visuel);

  /* Au défilement : le verre s'agrandit jusqu'à toute la photo. */
  let st = null;
  if (o.agrandir && s.ScrollTrigger) {
    st = s.ScrollTrigger.create({ trigger: visuel, start: 'center center', end: 'bottom 10%', scrub: .5, onUpdate: (t) => { p.k = t.progress; dessiner(); } });
  }

  /* Glisser : lissage qui s'arrête de lui-même. */
  let tire = false, lisse = false, promene = o.promenade;
  const lisser = () => {
    if (lisse) return; lisse = true;
    const pas = () => {
      p.cx += (p.x - p.cx) * .22; p.cy += (p.y - p.cy) * .22; dessiner();
      if (Math.abs(p.x - p.cx) + Math.abs(p.y - p.cy) > .0008 || tire) requestAnimationFrame(pas);
      else { p.cx = p.x; p.cy = p.y; dessiner(); lisse = false; }
    };
    requestAnimationFrame(pas);
  };
  const viser = (e) => {
    const b = visuel.getBoundingClientRect(), mx = m.d / 2 / m.w, my = m.d / 2 / m.h;
    p.x = Math.min(1 - mx, Math.max(mx, (e.clientX - b.left) / b.width));
    p.y = Math.min(1 - my, Math.max(my, (e.clientY - b.top) / b.height));
  };
  const appui = (e) => {
    promene = false; tire = true; root.dataset.etat = 'tenu';
    verre.setPointerCapture?.(e.pointerId); viser(e); lisser();
    if (aide) aide.classList.add('est-cache');
  };
  const bouge = (e) => { if (tire) viser(e); };
  const lache = () => { if (!tire) return; tire = false; root.dataset.etat = 'pose'; };
  if (o.glisser) {
    verre.addEventListener('pointerdown', appui);
    verre.addEventListener('pointermove', bouge);
    verre.addEventListener('pointerup', lache);
    verre.addEventListener('pointercancel', lache);
  } else verre.classList.add('est-fixe');

  /* Promenade autour du point de départ, et rayons qui tournent : boucles arrêtées hors écran. */
  const tours = [];
  if (o.promenade) tours.push(s.boucle(visuel, (t) => {
    if (!promene || tire || p.k > 0) return;
    const sec = t / 1000;
    p.x = p.cx = base.x + o.amplitude[0] * Math.sin(sec * .55);
    p.y = p.cy = base.y + o.amplitude[1] * Math.sin(sec * .8 + 1.2);
    dessiner();
  }));
  const svg = verre.querySelector('.vco__rayons g');
  let angle = 0;
  if (svg && o.vitesse) tours.push(s.boucle(verre, (t, dt) => { angle = (angle + dt / 1000 * o.vitesse) % 360; svg.setAttribute('transform', `rotate(${angle.toFixed(2)} 100 100)`); }));

  return {
    mesure: () => ({ verre: { x: p.cx * m.w, y: p.cy * m.h, d: m.d }, ouverture: p.k, etat: root.dataset.etat }),
    detruire() {
      tours.forEach((b) => b.arreter()); st?.kill(); ro.disconnect();
      verre.removeEventListener('pointerdown', appui); verre.removeEventListener('pointermove', bouge);
      verre.removeEventListener('pointerup', lache); verre.removeEventListener('pointercancel', lache);
      net.style.clipPath = ''; verre.style.transform = ''; verre.style.opacity = '';
      root.classList.remove('est-actif'); delete root.dataset.etat;
    },
  };
}
