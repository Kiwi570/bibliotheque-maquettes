// Contrôle de la bibliothèque : valeurs de taxonomie, poids des fiches et des médias, chemins existants, sections et modules reliés,
// catalogue des moments (moments.json) accordé aux fiches.
// node outils/valider.mjs   (code de sortie 1 s'il y a une erreur)
import fs from 'node:fs';
import path from 'node:path';
import { RACINE, TAXO, lireJson } from './commun.mjs';

const err = []; const avert = [];
const liste = d => fs.existsSync(d) ? fs.readdirSync(d) : [];
const verifie = (ou, champ, valeurs, cle, min = 0) => {
  if (!Array.isArray(valeurs)) { err.push(`${ou} : ${champ} doit être une liste`); return; }
  if (valeurs.length < min) err.push(`${ou} : ${champ} vide`);
  for (const v of valeurs) if (!TAXO[cle].includes(v)) err.push(`${ou} : ${champ} « ${v} » hors taxonomie`);
};
const poids = (f, max, ou) => { if (!fs.existsSync(path.join(RACINE, f))) { err.push(`${ou} : fichier manquant ${f}`); return; } const s = fs.statSync(path.join(RACINE, f)).size; if (s > max) err.push(`${ou} : ${f} pèse ${Math.round(s / 1024)} Ko (max ${Math.round(max / 1024)})`); };
const fiche = f => { const s = fs.statSync(f).size; if (s > 10 * 1024) err.push(`${path.relative(RACINE, f)} : ${Math.round(s / 1024)} Ko (max 10)`); return lireJson(f); };

const modules = new Set(liste(path.join(RACINE, 'modules')).filter(m => fs.existsSync(path.join(RACINE, 'modules', m, 'module.json'))));
const depots = new Set(liste(path.join(RACINE, 'maquettes')).filter(f => f.endsWith('.json')).map(f => f.slice(0, -5)));
let nSec = 0, nAPart = 0; const avecMoment = new Map();
// Le moment est attendu pour une maquette faite avec la skill v11.2 ou une suivante (version écrite au journal du projet).
const skillAvecMoment = (m) => { const v = m.journal ? lireJson(path.join(RACINE, m.journal.fichier), {})?.versions?.at(-1)?.skill : null; const n = /(\d+)\.(\d+)/.exec(v || ''); return !!n && (+n[1] > 11 || (+n[1] === 11 && +n[2] >= 2)); };
for (const f of liste(path.join(RACINE, 'maquettes')).filter(f => f.endsWith('.json'))) {
  const m = fiche(path.join(RACINE, 'maquettes', f)); const ou = 'maquettes/' + f;
  verifie(ou, 'activite', m.activite, 'activite', 1); verifie(ou, 'concept', m.concept, 'concept', 1); verifie(ou, 'ambiance', m.ambiance, 'ambiance', 1);
  if (m.concept.length > 2) err.push(`${ou} : concept, deux valeurs au plus`);
  if (m.ambiance.length > 3) err.push(`${ou} : ambiance, trois valeurs au plus`);
  // Champs déduits (taxonomie v4, outils/deduire.mjs) : présents et dans la taxonomie.
  if (!m.metier || typeof m.metier !== 'string') err.push(`${ou} : metier manquant (node outils/deduire.mjs, ou notes-manuelles maquette.metier)`);
  if (!TAXO.luminosite.includes(m.luminosite)) err.push(`${ou} : luminosite « ${m.luminosite} » (node outils/deduire.mjs)`);
  verifie(ou, 'ton', m.ton || [], 'ton'); verifie(ou, 'univers', m.univers || [], 'univers'); verifie(ou, 'besoins', m.besoins ?? null, 'besoin');
  if (m.plan != null && !TAXO.plan.includes(m.plan)) err.push(`${ou} : plan « ${m.plan} » hors taxonomie (${TAXO.plan.join(', ')})`);
  verifie(ou, 'animations', m.animations, 'animation', 1); verifie(ou, 'interactions', m.interactions, 'interaction', 1); verifie(ou, 'dependances', m.dependances, 'dependance', 1);
  for (const [k, v] of Object.entries(m.palette || {})) if (!/^#[0-9a-f]{6}$/i.test(v || '')) err.push(`${ou} : palette.${k} invalide (${v})`);
  for (const c of Object.values(m.captures || {})) if (c) poids(c, 300 * 1024, ou);
  if (!fs.existsSync(path.join(RACINE, 'audits', m.depot + '.md'))) err.push(`${ou} : audit manquant`);
  if (m.grille) {
    if (![null, 'glisse', 'iris', 'vague', 'rideau', 'propre'].includes(m.grille.voile)) err.push(`${ou} : grille.voile « ${m.grille.voile} » (glisse, iris, vague, rideau, propre ou null)`);
    for (const k of ['objet', 'fil']) if (m.grille[k] != null && typeof m.grille[k] !== 'string') err.push(`${ou} : grille.${k} doit être un texte`);
    if (m.grille.voile && !m.grille.objet) avert.push(`${ou} : grille.objet non noté (notes-manuelles, maquette.grille.objet)`);
  }
  if (m.journal && !fs.existsSync(path.join(RACINE, m.journal.fichier))) err.push(`${ou} : journal ${m.journal.fichier} manquant`);
  // Moment de l'accueil (résumé) et note wouhaou de l'utilisateur. Depuis la skill v11.2, chaque accueil a un moment.
  if (m.moment != null) {
    if (!TAXO.famille_moment.includes(m.moment.famille)) err.push(`${ou} : moment.famille « ${m.moment.famille} » hors taxonomie (${TAXO.famille_moment.join(', ')})`);
    if (m.moment.famille_2 != null && !TAXO.famille_moment.includes(m.moment.famille_2)) err.push(`${ou} : moment.famille_2 « ${m.moment.famille_2} » hors taxonomie`);
    if (!TAXO.forme_moment.includes(m.moment.forme)) err.push(`${ou} : moment.forme « ${m.moment.forme} » hors taxonomie (${TAXO.forme_moment.join(', ')} : qui fait avancer le moment)`);
    if (!m.sections.includes(m.moment.section)) err.push(`${ou} : moment.section « ${m.moment.section} » n'est pas une section de la maquette`);
    if (!m.moment.nom) avert.push(`${ou} : moment sans nom`);
    avecMoment.set(m.depot, m);
  } else if (skillAvecMoment(m)) avert.push(`${ou} : moment de l'accueil non noté (notes-manuelles, maquette.moment ; format en tête de outils/moments.mjs)`);
  if (m.titres != null && !TAXO.titres.includes(m.titres)) err.push(`${ou} : titres « ${m.titres} » hors taxonomie (${TAXO.titres.join(', ')})`);
  if (m.wouhaou != null && ![1, 2, 3].includes(m.wouhaou)) err.push(`${ou} : wouhaou « ${m.wouhaou} » (1, 2 ou 3 : la note de l'utilisateur, ou null)`);
  for (const id of m.sections) {
    const fs_ = path.join(RACINE, 'sections', id + '.json');
    if (!fs.existsSync(fs_)) { err.push(`${ou} : section manquante ${id}`); continue; }
    const s = fiche(fs_); const os = 'sections/' + id; nSec++;
    if (!TAXO.role.includes(s.role)) err.push(`${os} : rôle « ${s.role} » hors taxonomie`);
    verifie(os, 'animations', s.animations, 'animation', 1); verifie(os, 'interactions', s.interactions, 'interaction', 1); verifie(os, 'dependances', s.dependances, 'dependance', 1);
    if (!TAXO.telephone.includes(s.telephone)) err.push(`${os} : telephone « ${s.telephone} »`);
    if (!TAXO.impact.includes(s.impact)) err.push(`${os} : impact « ${s.impact} » (node outils/deduire.mjs)`);
    verifie(os, 'familles', s.familles ?? null, 'famille');
    if (!(s.note_qualite >= 1 && s.note_qualite <= 5)) err.push(`${os} : note_qualite`);
    if (!s.description || s.description.length < 30) err.push(`${os} : description trop courte`);
    if (s.reutilisable && s.note_qualite < 4) err.push(`${os} : réutilisable avec une note < 4`);
    if (s.module && !modules.has(s.module)) avert.push(`${os} : module « ${s.module} » pas encore extrait`);
    if (!Array.isArray(s.modules)) err.push(`${os} : modules doit être une liste`);
    else { if (s.module && s.modules[0] !== s.module) err.push(`${os} : modules doit commencer par le module principal`);
      if (!s.module && s.modules.length) err.push(`${os} : modules sans module principal`);
      for (const x of s.modules.slice(1)) if (!modules.has(x)) avert.push(`${os} : module « ${x} » pas encore extrait`); }
    for (const [k, v] of Object.entries(s.medias || {})) poids(v, k === 'video' ? 2 * 1024 * 1024 : 300 * 1024, os);
    if (s.note_qualite >= 4 && s.animations.some(a => a !== 'aucune') && !s.medias.video && s.medias.capture) avert.push(`${os} : animée sans vidéo`);
  }
}
// Maquettes favorites (favoris.json) : liste lue par la skill au début de chaque projet (vitrine.mjs --favoris).
if (fs.existsSync(path.join(RACINE, 'favoris.json'))) {
  const fv = lireJson(path.join(RACINE, 'favoris.json'), null);
  if (!fv || !Array.isArray(fv.favoris)) err.push('favoris.json : illisible ou sans liste « favoris »');
  else {
    const vus = new Set();
    for (const [i, f] of fv.favoris.entries()) {
      const ou = `favoris.json[${i}]`;
      if (!f || typeof f.depot !== 'string' || !/^[a-z0-9-]+$/.test(f.depot)) { err.push(`${ou} : depot manquant ou mal écrit`); continue; }
      if (vus.has(f.depot)) err.push(`${ou} : ${f.depot} en double`); vus.add(f.depot);
      if (typeof f.pourquoi !== 'string' || f.pourquoi.trim().length < 10 || f.pourquoi.length > 200) err.push(`${ou} : pourquoi, une phrase de 10 à 200 caractères`);
      if (f.ajoute && !/^\d{4}-\d{2}-\d{2}$/.test(f.ajoute)) err.push(`${ou} : ajoute au format AAAA-MM-JJ`);
      if (!depots.has(f.depot)) avert.push(`${ou} : ${f.depot} pas encore dans la bibliothèque (la skill ne voit pas ses captures)`);
    }
  }
}
// Catalogue des moments (moments.json) : lu par chercher.mjs --moments, vitrine.mjs --favoris et diversite.mjs.
if (fs.existsSync(path.join(RACINE, 'moments.json'))) {
  const mo = lireJson(path.join(RACINE, 'moments.json'), null);
  if (!mo || !Array.isArray(mo.moments)) err.push('moments.json : illisible ou sans liste « moments »');
  else {
    const principaux = new Map(), vus = new Set();
    for (const [i, e] of mo.moments.entries()) {
      const ou = `moments.json[${i}] (${e?.section || '?'})`;
      if (!e || typeof e.depot !== 'string' || typeof e.section !== 'string') { err.push(`${ou} : depot ou section manquant`); continue; }
      if (vus.has(e.section)) err.push(`${ou} : section en double`); vus.add(e.section);
      if (!depots.has(e.depot)) avert.push(`${ou} : ${e.depot} pas dans la bibliothèque`);
      else if (!e.section.startsWith(e.depot + '/') || !fs.existsSync(path.join(RACINE, 'sections', e.section + '.json'))) err.push(`${ou} : section introuvable`);
      if (!TAXO.famille_moment.includes(e.famille)) err.push(`${ou} : famille « ${e.famille} » hors taxonomie (${TAXO.famille_moment.join(', ')})`);
      if (e.famille_2 != null && !TAXO.famille_moment.includes(e.famille_2)) err.push(`${ou} : famille_2 « ${e.famille_2} » hors taxonomie`);
      if (!TAXO.forme_moment.includes(e.forme)) err.push(`${ou} : forme « ${e.forme} » hors taxonomie (${TAXO.forme_moment.join(', ')})`);
      verifie(ou, 'pour', e.pour ?? null, 'activite');
      if (!e.nom) err.push(`${ou} : nom manquant`);
      // La phrase à trois temps des directions : « Le visiteur voit ou essaie… Il comprend… Il peut ensuite… ».
      for (const [k, debut] of [['voit', 'Le visiteur '], ['comprend', 'Il comprend '], ['ensuite', 'Il peut ensuite ']]) {
        if (typeof e[k] !== 'string' || e[k].trim().length < 15) err.push(`${ou} : ${k} manquant (phrase à trois temps)`);
        else if (!e[k].startsWith(debut)) avert.push(`${ou} : ${k} devrait commencer par « ${debut.trim()} »`);
      }
      if (typeof e.mecanique !== 'string' || !e.mecanique.trim()) avert.push(`${ou} : mécanique non décrite`);
      if (e.wouhaou != null && ![1, 2, 3].includes(e.wouhaou)) err.push(`${ou} : wouhaou « ${e.wouhaou} » (1, 2 ou 3, ou null)`);
      if (e.wouhaou_provisoire != null && (![1, 2, 3].includes(e.wouhaou_provisoire.note) || typeof e.wouhaou_provisoire.par !== 'string')) err.push(`${ou} : wouhaou_provisoire attend { "note": 1 à 3, "par": "qui l'a donnée" }`);
      if (e.wouhaou != null && e.wouhaou_provisoire != null) err.push(`${ou} : une note de l'utilisateur et une note provisoire en même temps (retirer wouhaou_provisoire)`);
      if (e.images !== undefined) { if (!Array.isArray(e.images)) err.push(`${ou} : images doit être une liste`); else for (const im of e.images) poids(im, 300 * 1024, ou); }
      if (e.principal) { if (principaux.has(e.depot)) err.push(`${ou} : deux moments principaux pour ${e.depot}`); principaux.set(e.depot, e); }
    }
    for (const d of new Set(mo.moments.map((e) => e?.depot).filter(Boolean))) if (!principaux.has(d)) err.push(`moments.json : ${d} n'a pas de moment principal`);
    // La fiche maquette et le catalogue disent la même chose (node outils/moments.mjs --synchroniser, ou --vers-notes).
    for (const [d, e] of principaux) {
      const m = avecMoment.get(d);
      // Avertissement et non erreur : une fiche réécrite par les outils d'une skill d'avant la v11.2.3 perd son champ moment.
      if (!m) { if (depots.has(d)) avert.push(`moments.json : ${d} a un moment principal au catalogue mais pas dans sa fiche (node outils/moments.mjs --vers-notes le remet)`); continue; }
      for (const k of ['section', 'famille', 'forme']) if (m.moment[k] !== e[k]) err.push(`moments.json : ${d}, ${k} « ${e[k]} » au catalogue et « ${m.moment[k]} » dans la fiche`);
      if ((m.moment.famille_2 ?? null) !== (e.famille_2 ?? null)) err.push(`moments.json : ${d}, famille_2 différente entre le catalogue et la fiche`);
      if ((m.wouhaou ?? null) !== (e.wouhaou ?? null)) err.push(`moments.json : ${d}, wouhaou ${e.wouhaou ?? 'vide'} au catalogue et ${m.wouhaou ?? 'vide'} dans la fiche (node outils/moments.mjs ${d} --wouhaou <note>)`);
    }
    for (const [d] of avecMoment) if (!principaux.has(d)) err.push(`maquettes/${d}.json : moment absent du catalogue moments.json (node outils/moments.mjs --synchroniser ${d})`);
  }
} else if (avecMoment.size) err.push('moments.json manquant alors que des fiches ont un moment');
for (const m of modules) {
  const mj = fiche(path.join(RACINE, 'modules', m, 'module.json')); const ou = 'modules/' + m;
  if (mj.nom !== m) err.push(`${ou} : nom ≠ dossier`);
  // Provenance : « projet » = tiré d'une ou plusieurs maquettes validées (citées dans origine, dépôt/section) ;
  // « à part » = créé hors projet, jamais servi : origine vide (relier-modules.mjs n'y relie aucune section),
  // sources d'inspiration facultatives dans inspirations (sections dépôt/id ou modules), NOTES.md qui commence par « **Créé à part** ».
  const origines = [].concat(mj.origine ?? []);
  if (!['projet', 'à part'].includes(mj.provenance)) err.push(`${ou} : provenance « ${mj.provenance ?? ''} » (projet : tiré d'une maquette validée, citée dans origine ; à part : créé hors projet)`);
  if (mj.provenance === 'projet') {
    if (!origines.length) err.push(`${ou} : provenance projet sans origine (dépôt/section d'où le module est tiré)`);
    for (const o of origines) { const d = String(o).split(/[\s/]/)[0]; if (!depots.has(d)) err.push(`${ou} : origine « ${o} » : maquette ${d} absente de maquettes/`); }
  }
  if (mj.provenance === 'à part') {
    nAPart++;
    if (origines.length) err.push(`${ou} : créé à part, origine doit rester vide (les sources d'inspiration vont dans inspirations)`);
    const notes = fs.existsSync(path.join(RACINE, 'modules', m, 'NOTES.md')) ? fs.readFileSync(path.join(RACINE, 'modules', m, 'NOTES.md'), 'utf8') : '';
    if (!/^\*\*Créé à part\*\*/m.test(notes)) err.push(`${ou} : NOTES.md doit dire « **Créé à part** » en tête de paragraphe`);
  }
  if (mj.inspirations !== undefined) {
    if (!Array.isArray(mj.inspirations)) err.push(`${ou} : inspirations doit être une liste`);
    else for (const x of mj.inspirations) if (!modules.has(x) && !(String(x).includes('/') && fs.existsSync(path.join(RACINE, 'sections', x + '.json')))) err.push(`${ou} : inspiration « ${x} » introuvable (section dépôt/id ou module)`);
  }
  if (!TAXO.role.includes(mj.role)) err.push(`${ou} : rôle « ${mj.role} »`);
  verifie(ou, 'animations', mj.animations, 'animation', 1); verifie(ou, 'dependances', mj.dependances, 'dependance', 1);
  verifie(ou, 'convient_a', mj.convient_a, 'activite', 1); verifie(ou, 'ambiances', mj.ambiances, 'ambiance', 1);
  for (const f of ['index.html', 'module.css', 'module.js', 'NOTES.md', 'apercu.jpg']) if (!fs.existsSync(path.join(RACINE, 'modules', m, f))) err.push(`${ou} : ${f} manquant`);
  poids(`modules/${m}/apercu.jpg`, 300 * 1024, ou);
  // Emplacements d'images (pipeline d'images) : liste, vide si le module n'a aucune image.
  if (!Array.isArray(mj.images)) err.push(`${ou} : images manquant (liste des emplacements, [] si aucun)`);
  else mj.images.forEach((im, i) => { for (const k of ['role', 'selecteur', 'nombre', 'ratio', 'largeur', 'zone_calme']) if (im[k] === undefined || im[k] === '') err.push(`${ou} : images[${i}].${k} manquant`);
    if (typeof im.largeur !== 'number' || im.largeur < 200 || im.largeur > 4000) err.push(`${ou} : images[${i}].largeur en pixels (200 à 4000)`); });
  if (fs.existsSync(path.join(RACINE, 'modules', m, 'scenario.json'))) { const sc = lireJson(path.join(RACINE, 'modules', m, 'scenario.json')); if (!(Array.isArray(sc.etapes) && sc.etapes.length) && !sc.capture) err.push(`${ou} : scenario.json sans étapes ni capture`); }
  if (fs.existsSync(path.join(RACINE, 'modules', m, 'apercu.mp4'))) poids(`modules/${m}/apercu.mp4`, 2 * 1024 * 1024, ou);
  const css = fs.readFileSync(path.join(RACINE, 'modules', m, 'module.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const dur = css.match(/#[0-9a-f]{3,8}\b|rgba?\(\s*\d|hsla?\(\s*\d|font-family\s*:(?!\s*(?:var\(|inherit))[^;]+/gi);
  if (dur) err.push(`${ou} : couleur ou police en dur dans module.css (${[...new Set(dur)].slice(0, 4).join(', ')})`);
  const js = fs.readFileSync(path.join(RACINE, 'modules', m, 'module.js'), 'utf8');
  if (!/export\s+(async\s+)?function\s+init\s*\(/.test(js)) err.push(`${ou} : module.js n'exporte pas init()`);
  if (/new\s+Lenis|gsap\.registerPlugin|anticipatePin/.test(js)) err.push(`${ou} : module.js instancie Lenis, enregistre GSAP ou utilise anticipatePin`);
  if (!mj.tests || Object.values(mj.tests).some(v => typeof v === 'string' && /échec|erreur(?!s? *: *0)|ko/i.test(v) && !/^0 erreur/.test(v))) avert.push(`${ou} : tests à revoir (${JSON.stringify(mj.tests)})`);
}
// Journaux de projet (copiés par outils/grille.mjs) et fichier des leçons.
for (const f of liste(path.join(RACINE, 'journaux')).filter(f => f.endsWith('.json'))) {
  const ou = 'journaux/' + f; let j = null;
  try { j = JSON.parse(fs.readFileSync(path.join(RACINE, 'journaux', f), 'utf8')); } catch { err.push(`${ou} : JSON illisible`); continue; }
  if (!Array.isArray(j.versions) || !j.versions.length) { err.push(`${ou} : versions manquantes`); continue; }
  j.versions.forEach((v, i) => { if (!Array.isArray(v.etapes)) err.push(`${ou} : versions[${i}].etapes doit être une liste`); });
}
/* Leçons : un fichier par projet dans lecons/ ; chaque ligne qui commence par « - » suit le format. */
const FORMAT_LECON = /^- \d{4}-\d{2}-\d{2} · [^·]+ · problème : .+ · cause : .+ · règle : .+/;
for (const f of liste(path.join(RACINE, 'lecons')).filter(f => f.endsWith('.md'))) {
  fs.readFileSync(path.join(RACINE, 'lecons', f), 'utf8').split('\n').forEach((l, i) => {
    if (/^- /.test(l) && !FORMAT_LECON.test(l)) avert.push(`lecons/${f} ligne ${i + 1} : format « - AAAA-MM-JJ · projet · problème : … · cause : … · règle : … »`);
  });
}
if (fs.existsSync(path.join(RACINE, 'lecons.md'))) {
  let dansLecons = false; /* seules les lignes sous « ## Leçons » sont des leçons ; l'en-tête explique le format */
  fs.readFileSync(path.join(RACINE, 'lecons.md'), 'utf8').split('\n').forEach((l, i) => {
    if (/^## /.test(l)) dansLecons = /^## Leçons\s*$/.test(l);
    if (dansLecons && /^- /.test(l) && !/^- \d{4}-\d{2}-\d{2} · [^·]+ · problème : .+ · cause : .+ · règle : .+/.test(l)) avert.push(`lecons.md ligne ${i + 1} : format « - AAAA-MM-JJ · projet · problème : … · cause : … · règle : … »`);
  });
}
let medias = 0, octets = 0; for (const d of liste(path.join(RACINE, 'medias'))) for (const f of liste(path.join(RACINE, 'medias', d))) { medias++; octets += fs.statSync(path.join(RACINE, 'medias', d, f)).size; }
if (fs.existsSync(path.join(RACINE, 'index.json'))) { const s = fs.statSync(path.join(RACINE, 'index.json')).size; if (s > 640 * 1024) err.push(`index.json : ${Math.round(s / 1024)} Ko (max 640 ; plafond de indexer.mjs : 600)`); }
console.log(`${liste(path.join(RACINE, 'maquettes')).length} maquettes, ${nSec} sections, ${modules.size} modules (${nAPart} créés à part), ${medias} médias (${Math.round(octets / 1048576)} Mo)`);
avert.forEach(a => console.log('  avertissement : ' + a));
err.forEach(e => console.log('  ERREUR : ' + e));
process.exit(err.length ? 1 : 0);
