// Visuels provisoires pour construire pendant l'attente des images Grok : un fichier par image du plan qui n'est pas encore
// arrivée, au nom exact du plan et aux tailles que Grok rend vraiment.
// node images/provisoires.mjs plan-images.json            dessine les visuels qui manquent dans recu/grok/
// node images/provisoires.mjs plan-images.json --etat     dit lesquels sont encore en place (rien n'est écrit)
// node images/provisoires.mjs plan-images.json --retirer  retire ceux qui sont encore en place (avant de livrer une v0, par exemple)
//
// Pourquoi (leçon naturomana, 7 décembre 2026). 14 des 19 échecs du premier audit rapide étaient des « photos faibles » : les
// visuels provisoires avaient été dessinés à la main en 1168×784, que produire.mjs doit agrandir et classe faibles. Les vraies
// images de Grok sont arrivées en 1792×1008, 1728×1152, 1152×1728, 1008×1792 et 1408×1408 (mesuré sur Naturomana et Provence
// Villa Aix). Les visuels sont donc dessinés à ces tailles, et l'audit rapide d'attente ne compte que de vrais défauts.
// - Chaque visuel porte « PROVISOIRE » et le nom de l'image : il ne se confond pas avec une image reçue.
// - recu/grok/provisoires.json garde l'empreinte de chaque visuel. Quand la vraie image arrive sous le même nom, elle le
//   remplace ; sous une autre extension (.png, .webp), le visuel est retiré au lancement suivant de ce script.
// - L'audit de la skill lit provisoires.json : un visuel encore en place à l'audit standard est un échec (jamais livré).
// - La note « beaute » du plan reste celle de l'image attendue (4 en général) : elle se corrige à la réception.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import sharp from 'sharp';
import { DONNEES, args, lireJson, ecrireJson } from './commun.mjs';

const { pos, opts } = args();
if (!pos[0]) { console.error('usage : node images/provisoires.mjs plan-images.json [--etat | --retirer]'); process.exit(1); }
const fPlan = path.resolve(pos[0]), base = path.dirname(fPlan);
const plan = lireJson(fPlan);
if (!Array.isArray(plan)) { console.error(`plan illisible : ${fPlan}`); process.exit(1); }
const EMPL = lireJson(path.join(DONNEES, 'emplacements.json'), {});
const dansGrok = (s) => s && /(^|\/)grok\//.test(s);
const sha = (f) => crypto.createHash('sha1').update(fs.readFileSync(f)).digest('hex');
const EXT = ['.jpg', '.jpeg', '.png', '.webp', '.avif'];
/* Tailles que Grok rend (décembre 2026) : la plus proche du ratio demandé. */
const TAILLES = [[1792, 1008], [1728, 1152], [1408, 1408], [1152, 1728], [1008, 1792]];
const taillePour = (ratio) => { const [a, b] = String(ratio || '3:2').split(':').map(Number); const r = a / b || 1.5; return TAILLES.reduce((m, t) => (Math.abs(Math.log(t[0] / t[1] / r)) < Math.abs(Math.log(m[0] / m[1] / r)) ? t : m)); };

const dossiers = new Set(), cibles = [];
for (const e of plan) for (const [src, mobile] of [[e.source, false], [e.source_mobile, true]]) {
  if (!dansGrok(src)) continue;
  const f = path.resolve(base, src); dossiers.add(path.dirname(f));
  const ratio = mobile ? (typeof e.mobile === 'string' ? e.mobile : EMPL[e.role]?.mobile || '9:16') : (e.ratio || EMPL[e.role]?.ratio || '3:2');
  cibles.push({ nom: e.nom, f, ratio, taille: taillePour(ratio), mobile });
}
if (!cibles.length) { console.log('Aucune image Grok dans le plan : rien à dessiner.'); process.exit(0); }
const registres = Object.fromEntries([...dossiers].map((d) => [d, lireJson(path.join(d, 'provisoires.json'), {})]));
const enPlace = (c) => { const reg = registres[path.dirname(c.f)], nom = path.basename(c.f); return fs.existsSync(c.f) && reg[nom] && reg[nom] === sha(c.f); };
const autreExtension = (c) => { const sans = c.f.replace(/\.[^.]+$/, ''); return EXT.map((x) => sans + x).find((g) => g !== c.f && fs.existsSync(g)); };
const ecrireRegistres = () => { for (const [d, reg] of Object.entries(registres)) { const f = path.join(d, 'provisoires.json'); if (Object.keys(reg).length) ecrireJson(f, reg); else if (fs.existsSync(f)) fs.rmSync(f); } };

/* Une vraie image arrivée sous une autre extension : le visuel provisoire du même nom s'en va. */
let remplaces = 0;
for (const c of cibles) if (enPlace(c) && autreExtension(c) && !opts.etat) { fs.rmSync(c.f); delete registres[path.dirname(c.f)][path.basename(c.f)]; remplaces++; console.log(`- ${path.relative(base, c.f)} retiré : ${path.basename(autreExtension(c))} est arrivée`); }
/* Une vraie image arrivée sous le même nom : elle n'est plus provisoire. */
for (const c of cibles) { const reg = registres[path.dirname(c.f)], nom = path.basename(c.f); if (reg[nom] && fs.existsSync(c.f) && reg[nom] !== sha(c.f) && !opts.etat) delete reg[nom]; }

if (opts.etat || opts.retirer) {
  const restent = cibles.filter(enPlace);
  if (opts.retirer) { for (const c of restent) { fs.rmSync(c.f); delete registres[path.dirname(c.f)][path.basename(c.f)]; } ecrireRegistres(); console.log(`${restent.length} visuel(s) provisoire(s) retiré(s).`); process.exit(0); }
  console.log(restent.length ? `${restent.length} visuel(s) provisoire(s) encore en place (l'audit standard les refuse) :\n   ${restent.map((c) => path.relative(base, c.f)).join('\n   ')}` : 'Aucun visuel provisoire en place : toutes les images Grok du plan sont arrivées, ou rien n\'a été dessiné.');
  process.exit(0);
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let dessines = 0, gardes = 0;
for (const c of cibles) {
  if (fs.existsSync(c.f) || autreExtension(c)) { gardes++; continue; }
  const [w, h] = c.taille, u = Math.round(Math.min(w, h) / 18);
  // Un fond calme en dégradé, avec un peu de matière : assez d'image pour juger une mise en page, jamais de quoi la livrer.
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b9b3a6"/><stop offset="1" stop-color="#6f7f86"/></linearGradient>
    <radialGradient id="r" cx="0.7" cy="0.35" r="0.6"><stop offset="0" stop-color="#f1e9d8" stop-opacity="0.75"/><stop offset="1" stop-color="#f1e9d8" stop-opacity="0"/></radialGradient></defs>
    <rect width="${w}" height="${h}" fill="url(#g)"/><rect width="${w}" height="${h}" fill="url(#r)"/>
    <path d="M0 ${h * 0.72} C ${w * 0.25} ${h * 0.6}, ${w * 0.5} ${h * 0.82}, ${w} ${h * 0.66} L ${w} ${h} L 0 ${h} Z" fill="#4c5a5f" fill-opacity="0.45"/>
    <text x="${w / 2}" y="${h / 2 - u * 0.4}" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="${u * 1.5}" font-weight="700" fill="#ffffff" fill-opacity="0.92" letter-spacing="${u * 0.12}">PROVISOIRE</text>
    <text x="${w / 2}" y="${h / 2 + u * 1.1}" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="${u * 0.7}" fill="#ffffff" fill-opacity="0.92">${esc(c.nom)}${c.mobile ? ' · téléphone' : ''} · ${w}×${h}</text>
  </svg>`;
  fs.mkdirSync(path.dirname(c.f), { recursive: true });
  const img = sharp(Buffer.from(svg));
  await (/\.png$/i.test(c.f) ? img.png() : /\.webp$/i.test(c.f) ? img.webp({ quality: 82 }) : img.jpeg({ quality: 82 })).toFile(c.f);
  registres[path.dirname(c.f)][path.basename(c.f)] = sha(c.f);
  dessines++; console.log(`+ ${path.relative(base, c.f)} (${w}×${h}, pour un format ${c.ratio})`);
}
ecrireRegistres();
console.log(`\n${dessines} visuel(s) provisoire(s) dessiné(s), ${gardes} image(s) déjà là${remplaces ? `, ${remplaces} remplacé(s) par la vraie image` : ''}. Ensuite : node images/produire.mjs ${path.relative(process.cwd(), fPlan) || 'plan-images.json'}`);
