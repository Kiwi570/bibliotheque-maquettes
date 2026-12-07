// Fonctions partagées par les outils de la bibliothèque.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

// Où sont les données de la bibliothèque. Ces outils tournent depuis le dépôt lui-même (outils/), ou depuis la copie livrée
// avec la skill (bibliotheque/ de la skill, copiée en _biblio/ dans le projet) : une session peut refuser de lancer du code
// téléchargé, mais lit sans problème les données d'un clone. Ordre : variable BIBLIO, dossier parent de l'outil, puis
// bibliotheque-maquettes dans le dossier courant, son parent et ~/Downloads.
export function trouverBibliotheque(ici) {
  const cands = [process.env.BIBLIO, path.resolve(ici, '..'), path.resolve('bibliotheque-maquettes'), path.resolve('..', 'bibliotheque-maquettes'),
    path.join(os.homedir(), 'Downloads', 'bibliotheque-maquettes'), path.join(os.homedir(), 'bibliotheque-maquettes')].filter(Boolean).map((d) => path.resolve(d));
  const ok = cands.find((d) => fs.existsSync(path.join(d, 'taxonomie.json')) && fs.existsSync(path.join(d, 'index.json')));
  if (!ok) {
    console.error(`Bibliothèque introuvable (cherchée dans : ${[...new Set(cands)].join(', ')}).\nClone-la (git clone --depth 1 https://github.com/Kiwi570/bibliotheque-maquettes.git) puis relance avec BIBLIO=<dossier du clone>.`);
    process.exit(2);
  }
  return ok;
}
export const RACINE = trouverBibliotheque(path.dirname(fileURLToPath(import.meta.url)));
export const DOWNLOADS = path.resolve(RACINE, '..');
export const AUDIT = path.join(DOWNLOADS, 'audit-maquettes');
export const TAXO = JSON.parse(fs.readFileSync(path.join(RACINE, 'taxonomie.json'), 'utf8'));

// Maquettes favorites de l'utilisateur (favoris.json à la racine) : le niveau et le style visés, lus par la skill au début
// de chaque projet (vitrine.mjs --favoris). nomDepot accepte « lemoy-premium », « lemoy-premium-maquette » ou l'adresse en ligne.
export const nomDepot = (x) => { let t = String(x || '').trim().toLowerCase(); const u = t.match(/^https?:\/\/([^./]+)\./); if (u) t = u[1]; t = t.replace(/\/+$/, ''); if (!t || t.endsWith('-maquette') || fs.existsSync(path.join(RACINE, 'maquettes', t + '.json'))) return t; return t + '-maquette'; };
export function lireFavoris() {
  const f = path.join(RACINE, 'favoris.json');
  if (!fs.existsSync(f)) return [];
  const o = JSON.parse(fs.readFileSync(f, 'utf8'));
  return Array.isArray(o.favoris) ? o.favoris : [];
}
/* Catalogue des moments (moments.json à la racine) : pour chaque maquette qui en a un, le moment de son accueil (famille, forme,
   phrase à trois temps, mécanique, note wouhaou de l'utilisateur). Une maquette peut en avoir plusieurs : « principal » désigne
   le sien. Familles et formes : taxonomie.json (famille_moment, forme_moment, libelles). */
export function lireMoments() {
  const f = path.join(RACINE, 'moments.json');
  if (!fs.existsSync(f)) return [];
  const o = JSON.parse(fs.readFileSync(f, 'utf8'));
  return Array.isArray(o.moments) ? o.moments : [];
}
export const libFamille = (x) => (x ? TAXO.libelles?.famille_moment?.[x] || x : 'non notée');
export const libForme = (x) => (x ? TAXO.libelles?.forme_moment?.[x] || x : 'non notée');
export const libTitres = (x) => (x ? TAXO.libelles?.titres?.[x] || x : 'non mesuré');
/* Ce qui fait avancer le moment, en trois groupes (7 décembre 2026, skill v11.2.4). La règle « ne pas reprendre la forme des trois
   dernières » ne pouvait pas être suivie : avec trois formes, les trois dernières maquettes les couvraient toutes, ou n'en laissaient
   qu'une. Le 7 décembre il ne restait que « défilement et main » : Naturomana et Provence Villa Aix l'ont prise pour leurs cinq
   directions, et ont refait une scène collante de trois écrans, avec un élément à toucher en plus. Une scène qui avance au
   défilement reste donc une scène au défilement, que l'on puisse aussi la toucher ou non. Les deux autres groupes : le moment qui
   répond à la main, sur place, et celui qui joue tout seul (trois moments des favorites, dont le ciel en direct de MétéoFR). */
export const groupeForme = (f) => (f === 'defilement' || f === 'defilement-et-main' ? 'defilement' : f === 'main' ? 'main' : f === 'seul' ? 'seul' : null);
export const GROUPES_FORME = { defilement: 'scène qui avance au défilement (avec ou sans la main)', main: 'répond à la main, sur place', seul: 'joue tout seul' };
export const libGroupeForme = (g) => (g ? GROUPES_FORME[g] || g : 'non notée');
/* Famille du fond dominant d'une maquette, d'après sa couleur (palette.fond de la fiche) : sombre, crème ou beige, blanc ou gris
   clair, clair teinté (bleuté, vert), ou fond de couleur. Les maquettes de novembre 2026 étaient à 76 % en crème ou beige. */
export const FONDS = { sombre: 'fond sombre', 'creme-beige': 'fond crème ou beige', 'blanc-gris': 'fond blanc ou gris clair', 'clair-teinte': 'fond clair teinté (bleuté, vert)', couleur: 'fond de couleur' };
export function classeFond(hex) {
  const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex || ''); if (!m) return null;
  const [r, g, b] = m.slice(1).map((x) => parseInt(x, 16) / 255), max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
  const sat = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  let t = d === 0 ? 0 : max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4; t = (t * 60 + 360) % 360;
  if (l < 0.35) return 'sombre';
  if (l < 0.75) return sat > 0.25 ? 'couleur' : 'blanc-gris';
  if (sat < 0.08) return 'blanc-gris';
  return t >= 15 && t <= 70 ? 'creme-beige' : 'clair-teinte';
}
export const lireJson = (f, defaut) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { if (defaut !== undefined) return defaut; throw new Error('JSON illisible : ' + f); } };
export const ecrireJson = (f, o, compact = false) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, JSON.stringify(o, null, compact ? 0 : 1) + '\n'); };

const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.gif': 'image/gif', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.otf': 'font/otf', '.mp4': 'video/mp4', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.ico': 'image/x-icon', '.txt': 'text/plain', '.xml': 'application/xml', '.glb': 'model/gltf-binary', '.vtt': 'text/vtt', '.ics': 'text/calendar', '.pdf': 'application/pdf' };

// Serveur statique façon Vercel (cleanUrls, 404.html). Renvoie { url, fermer }.
export function servir(dossier, port = 0) {
  const root = path.resolve(dossier);
  // Réécritures de vercel.json (« /v/:ver/:path* » → « /:path* »), comme en ligne.
  let reecritures = [];
  try {
    const vj = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'));
    reecritures = (vj.rewrites || []).map(r => {
      const noms = [];
      const re = new RegExp('^' + r.source.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/:(\w+)(\*?)/g, (m, n, etoile) => { noms.push(n); return etoile ? '(.*)' : '([^/]+)'; }) + '$');
      return { re, noms, dest: r.destination };
    }).filter(r => !/^https?:/.test(r.dest));
  } catch {}
  const srv = http.createServer((req, rsp) => {
    let u; try { u = decodeURIComponent(req.url.split('?')[0].split('#')[0]); } catch { u = '/'; }
    for (const r of reecritures) { const m = u.match(r.re); if (m) { u = r.dest.replace(/:(\w+)\*?/g, (x, n) => m[r.noms.indexOf(n) + 1] ?? ''); break; } }
    const cands = u === '/' ? ['index.html'] : [u, u + '.html', path.join(u, 'index.html')];
    for (const c of cands) {
      const f = path.join(root, c);
      if (f.startsWith(root) && fs.existsSync(f) && fs.statSync(f).isFile()) {
        rsp.writeHead(200, { 'content-type': MIME[path.extname(f).toLowerCase()] || 'application/octet-stream', 'cache-control': 'no-store' });
        return fs.createReadStream(f).pipe(rsp);
      }
    }
    const nf = path.join(root, '404.html');
    rsp.writeHead(404, { 'content-type': 'text/html; charset=utf-8' });
    rsp.end(fs.existsSync(nf) ? fs.readFileSync(nf) : 'introuvable');
  });
  return new Promise(ok => srv.listen(port, '127.0.0.1', () => ok({ url: `http://127.0.0.1:${srv.address().port}`, fermer: () => new Promise(r => srv.close(r)) })));
}

// Découpe un HTML en arbre d'éléments avec leurs lignes de début et de fin (1-indexées).
const VIDES = new Set('area base br col embed hr img input link meta param source track wbr'.split(' '));
export function arbreHtml(src) {
  const debuts = [0]; for (let i = 0; i < src.length; i++) if (src[i] === '\n') debuts.push(i + 1);
  const ligne = i => { let a = 0, b = debuts.length - 1; while (a < b) { const m = (a + b + 1) >> 1; if (debuts[m] <= i) a = m; else b = m - 1; } return a + 1; };
  const racine = { tag: '#racine', enfants: [], attrs: {} }; const pile = [racine];
  const re = /<!--[\s\S]*?-->|<(script|style|template|textarea)\b[^>]*>[\s\S]*?<\/\1\s*>|<\/?([a-zA-Z][\w-]*)((?:\s+[^\s=>\/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*\/?>/g;
  let m;
  while ((m = re.exec(src))) {
    const brut = m[0];
    if (brut.startsWith('<!--')) continue;
    if (m[1]) { const tag = m[1].toLowerCase(); pile.at(-1).enfants.push({ tag, attrs: attrs(brut.slice(0, brut.indexOf('>') + 1)), debut: ligne(m.index), fin: ligne(m.index + brut.length - 1), enfants: [] }); continue; }
    const tag = m[2].toLowerCase();
    if (brut.startsWith('</')) {
      for (let k = pile.length - 1; k > 0; k--) if (pile[k].tag === tag) { for (let j = pile.length - 1; j >= k; j--) pile[j].fin ??= ligne(m.index + brut.length - 1); pile.length = k; break; }
      continue;
    }
    const el = { tag, attrs: attrs(brut), debut: ligne(m.index), enfants: [] };
    pile.at(-1).enfants.push(el);
    if (VIDES.has(tag) || brut.endsWith('/>')) el.fin = ligne(m.index + brut.length - 1); else pile.push(el);
  }
  return racine;
}
function attrs(tagBrut) {
  const o = {}; const re = /\s([^\s=>\/]+)(?:\s*=\s*("([^"]*)"|'([^']*)'|([^\s>]+)))?/g; let m;
  const corps = tagBrut.replace(/^<\/?[\w-]+/, '');
  while ((m = re.exec(corps))) o[m[1].toLowerCase()] = m[3] ?? m[4] ?? m[5] ?? '';
  return o;
}
export const signature = (tag, id, cls) => tag + (id ? '#' + id : '') + (cls ? '.' + cls.trim().split(/\s+/)[0] : '');

// Règles CSS avec leurs lignes : [{sel, debut, fin}] (les @media sont traversés).
export function reglesCss(src) {
  const debuts = [0]; for (let i = 0; i < src.length; i++) if (src[i] === '\n') debuts.push(i + 1);
  const ligne = i => { let a = 0, b = debuts.length - 1; while (a < b) { const m = (a + b + 1) >> 1; if (debuts[m] <= i) a = m; else b = m - 1; } return a + 1; };
  const sansCom = src.replace(/\/\*[\s\S]*?\*\//g, s => s.replace(/[^\n]/g, ' '));
  const out = []; let i = 0, depuis = 0; const pile = [];
  for (; i < sansCom.length; i++) {
    const c = sansCom[i];
    if (c === '{') { const sel = sansCom.slice(depuis, i).trim(); pile.push({ sel, debut: ligne(depuis + (sansCom.slice(depuis, i).length - sansCom.slice(depuis, i).trimStart().length)) }); depuis = i + 1; }
    else if (c === '}') { const r = pile.pop(); if (r && !r.sel.startsWith('@')) out.push({ sel: r.sel, debut: r.debut, fin: ligne(i) }); depuis = i + 1; }
    else if (c === ';' && !pile.length) depuis = i + 1;
  }
  return out;
}

export function plages(intervalles, ecart = 3) {
  const t = intervalles.slice().sort((a, b) => a[0] - b[0]); const p = [];
  for (const [a, b] of t) { const d = p.at(-1); if (d && a <= d[1] + ecart) d[1] = Math.max(d[1], b); else p.push([a, b]); }
  return p;
}
export const plagesTexte = (fichier, p) => p.length ? fichier + ':' + p.map(([a, b]) => a === b ? a : `${a}-${b}`).join(',') : null;

/** Minutes entre deux heures ISO (null si l'une manque ou si l'ordre est faux). */
export const minutes = (a, b) => { const t = (Date.parse(b) - Date.parse(a)) / 60000; return Number.isFinite(t) && t >= 0 ? t : null; };
/** Résumé d'un journal de projet (journaux/<dépôt>.json) : temps de travail, budget et attente de chaque version. */
export function resumeJournal(j) {
  return (j.versions || []).map((v) => {
    const etapes = (v.etapes || []).map((e) => ({ etape: e.etape, budget: Number(e.budget) || 0, min: minutes(e.debut, e.fin) })).filter((e) => e.min != null);
    const attente = (v.attentes || []).map((a) => minutes(a.debut, a.fin)).filter((x) => x != null).reduce((s, x) => s + x, 0);
    return { version: v.version, travail: Math.round(etapes.reduce((s, e) => s + e.min, 0)), budget: etapes.reduce((s, e) => s + e.budget, 0), attente: Math.round(attente), allers_retours: v.allersRetours ?? null, etapes };
  });
}
export const slug = s => (s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);

/* Polices d'une fiche : { titres, texte } ; une ancienne fiche les donne en liste (titres, texte, autre). */
export const policesDe = (m) => (Array.isArray(m?.polices) ? { titres: m.polices[0] || null, texte: m.polices[1] || null } : { titres: m?.polices?.titres || null, texte: m?.polices?.texte || null });

/* Dernières maquettes (par date du dernier commit) : plan, familles de l'accueil (sections non calmes, points fixes à part),
   modules repris ou tirés, voile, objet, fil, et le moment de l'accueil (famille et forme). Utilisé par chercher.mjs --dernieres,
   chercher.mjs --moments, diversite.mjs et intention.mjs (déjà vu). */
export function dernieresMaquettes(n, sauf = []) {
  const fixes = new Set(TAXO.famille_points_fixes || []);
  const liste = (d) => (fs.existsSync(d) ? fs.readdirSync(d) : []);
  const parOrigine = {};
  for (const nom of liste(path.join(RACINE, 'modules'))) {
    const mj = lireJson(path.join(RACINE, 'modules', nom, 'module.json'), null);
    for (const o of String(mj?.origine || '').split(',').map((x) => x.trim().split('/')[0]).filter(Boolean)) (parOrigine[o] ||= []).push(nom);
  }
  const maquettes = liste(path.join(RACINE, 'maquettes')).filter((x) => x.endsWith('.json')).map((x) => lireJson(path.join(RACINE, 'maquettes', x)));
  const catalogue = lireMoments();
  /* Ordre réel : l'heure du dernier commit (inventaire), pas seulement le jour de la fiche (audit externe : deux maquettes du
     même jour étaient départagées au hasard). */
  const heure = (m) => lireJson(path.join(RACINE, 'inventaire', `${m.depot}.json`), {})?.date_commit || m.date_commit || '';
  for (const m of maquettes) m._heure = heure(m);
  return maquettes.filter((m) => !sauf.includes(m.depot)).sort((a, b) => b._heure.localeCompare(a._heure) || a.depot.localeCompare(b.depot)).slice(0, n).map((m) => {
    const fam = new Set(), mods = new Set(parOrigine[m.depot] || []);
    for (const id of m.sections) {
      const s = lireJson(path.join(RACINE, 'sections', id + '.json'), null);
      if (!s) continue;
      if (s.module) mods.add(s.module); (s.modules || []).forEach((x) => mods.add(x));
      if (s.page === 'index' && s.impact !== 'calme') (s.familles || []).forEach((x) => fam.add(x));
    }
    const familles = TAXO.famille.filter((x) => fam.has(x));
    return { depot: m.depot, date: m.date_commit, client: m.client, activite: m.activite, plan: m.plan || null,
      familles_accueil: familles.filter((x) => !fixes.has(x)), points_fixes: familles.filter((x) => fixes.has(x)),
      modules: [...mods].sort(), voile: m.grille?.voile ?? null, objet: m.grille?.objet ?? null, fil: m.grille?.fil ?? null, url: m.url,
      luminosite: m.luminosite || null, fond: m.palette?.fond || null, fond_famille: classeFond(m.palette?.fond), titres: m.titres || null, police_titres: policesDe(m).titres, police_texte: policesDe(m).texte, ton: m.ton || [], wouhaou: m.wouhaou ?? null,
      moment: ((x) => (x ? { nom: x.nom || null, famille: x.famille || null, famille_2: x.famille_2 || null, forme: x.forme || null } : null))(m.moment || catalogue.find((e) => e.depot === m.depot && e.principal)) };
  });
}

/* Mots du métier (chercher.mjs, vitrine.mjs). Le 11 novembre 2026, « restaurant traditionnel et lieu de réception avec piscine »
   donnait « même métier » à un atelier vélo (« avec »), un lieu de retraites (« lieu ») et des balades en bateau (« traditionnel »),
   et chercher.mjs comparait par morceaux de mots (« lieu » dans « milieu »). Désormais : mots entiers, racine égale, sans les petits
   mots ni les mots vagues qui désignent n'importe quel métier. */
const VAGUES = new Set(['avec', 'pour', 'dans', 'sans', 'chez', 'des', 'les', 'une', 'aux', 'sur', 'par', 'son', 'ses', 'leur', 'leurs', 'tout', 'tous', 'toute', 'toutes', 'autre', 'autres', 'plus', 'tres', 'bien', 'entre', 'depuis', 'pres', 'lieu', 'lieux', 'traditionnel', 'traditionnelle', 'artisanal', 'artisanale', 'artisan', 'maison', 'service', 'qualite', 'local', 'locale', 'familial', 'familiale', 'proximite', 'independant', 'independante', 'petit', 'petite', 'grand', 'grande', 'centre', 'espace', 'entreprise', 'societe', 'cabinet', 'studio', 'agence', 'boutique', 'magasin', 'ecole', 'professionnel', 'professionnelle', 'particulier', 'adresse', 'region', 'ville', 'france', 'haut', 'gamme', 'luxe', 'sur-mesure', 'mesure', 'creation', 'conseil', 'vente', 'ligne']);
export const normMot = (s) => (s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
export const racineMot = (w) => normMot(w).replace(/(aux|eaux|s|x)$/, '');
export function motsMetier(texte) {
  const mots = normMot(Array.isArray(texte) ? texte.join(' ') : texte).split(/[^a-z0-9-]+/).filter((w) => w.length > 2 && !VAGUES.has(w));
  return [...new Set(mots.map(racineMot).filter((w) => w.length > 2 && !VAGUES.has(w)))];
}
/* Mots du métier du client retrouvés, mot pour mot, dans le texte d'une maquette ou d'un module. */
export function metierCommun(motsClient, texte) {
  if (!motsClient.length) return [];
  const t = new Set(normMot(texte).split(/[^a-z0-9-]+/).map(racineMot));
  return motsClient.filter((w) => t.has(w));
}
