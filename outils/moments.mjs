// Catalogue des moments (moments.json) : le moment de l'accueil de chaque maquette qui en a un, et la note wouhaou de l'utilisateur.
//   node outils/moments.mjs                              résumé du catalogue : familles, formes, notes, ce qui manque
//   node outils/moments.mjs --synchroniser [<dépôt> …]   reporte dans le catalogue le moment écrit dans les notes manuelles
//                                                        (maquette.moment) ; sans dépôt : toutes les maquettes. Lancé par ajouter.mjs.
//   node outils/moments.mjs --vers-notes                 sens inverse : écrit dans les notes manuelles et les fiches le moment principal des
//                                                        maquettes entrées d'abord au catalogue (favorites, maquettes d'avant le champ)
//   node outils/moments.mjs --images [<dépôt> …]         deux images de chaque moment en cours de route, tirées de la vidéo de sa section
//                                                        (moments/<dépôt>/<section>-1.jpg et -2.jpg) ; --refaire pour les recommencer
//   node outils/moments.mjs <dépôt> --wouhaou 2          écrit la note de l'utilisateur (1, 2 ou 3 ; « aucune » pour l'effacer) dans les
//                                                        notes manuelles, la fiche maquette et le catalogue. <dépôt> : « tanine »,
//                                                        « tanine-maquette » ou l'adresse en ligne.
//
// Le moment (skill maquette-premium-client, v11.2) : un endroit, un seul, sur l'accueil, où le visiteur voit ou essaie quelque chose qui
// n'existe que dans ce métier. Il se note à la main, à l'ajout de la maquette, dans notes-manuelles/<dépôt>.json :
//   "maquette": { …, "moment": { "nom": "La carte du temps", "section": "<id de la section>", "famille": "trajet", "famille_2": "temps-qui-passe" (facultatif),
//                                "forme": "defilement", "voit": "Le visiteur …", "comprend": "Il comprend …", "ensuite": "Il peut ensuite …",
//                                "mecanique": "comment c'est fait, en une ligne", "pour": ["activités où l'idée se transpose"] },
//                  "wouhaou": 2 }
// famille et forme : taxonomie.json (famille_moment, forme_moment). La forme dit qui fait avancer le moment : defilement, main,
// defilement-et-main ou seul. La fiche maquette en garde un résumé (moment : nom, section, famille, forme ; wouhaou) ; la phrase à
// trois temps, la mécanique et les images vivent ici, dans le catalogue, avec les moments secondaires des favorites.
//
// Deux notes, jamais mêlées (1 « propre, attendu », 2 « un vrai moment », 3 « je la mettrais en favorite ») :
// - wouhaou : la note de l'utilisateur, quand il la donne de lui-même. C'est la référence ; on ne la lui demande plus (v11.2.5) ;
// - wouhaou_provisoire ({ "note": 2, "par": "Claude" }) : la note de Claude, donnée à l'ajout de la maquette d'après le film du
//   moment (notes manuelles : "maquette": { "wouhaou_claude": 2 }, ou node outils/moments.mjs <dépôt> --note-claude 2). Elle compte
//   pour moitié dans la recherche des moments, et s'efface dès que l'utilisateur donne la sienne.
//   node outils/moments.mjs <dépôt> --note-claude 2      écrit la note de Claude (1, 2 ou 3 ; « aucune » pour l'effacer)
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { RACINE, TAXO, lireJson, lireFavoris, nomDepot, libFamille, libForme } from './commun.mjs';

const FICHIER = path.join(RACINE, 'moments.json');
const ORDRE = ['depot', 'section', 'nom', 'principal', 'famille', 'famille_2', 'voit', 'comprend', 'ensuite', 'forme', 'mecanique', 'pour', 'wouhaou', 'wouhaou_provisoire', 'phrase_de', 'famille_au_projet', 'reference', 'images', 'remarque'];
const ranger = (e) => Object.fromEntries([...ORDRE.filter((k) => k in e), ...Object.keys(e).filter((k) => !ORDRE.includes(k))].map((k) => [k, e[k]]));
const doc = lireJson(FICHIER, { explication: '', moments: [] });
const moments = doc.moments || (doc.moments = []);
const ecrire = () => { doc.moments = moments.map(ranger); fs.writeFileSync(FICHIER, JSON.stringify(doc, null, 1) + '\n'); };
const args = process.argv.slice(2);

/* Écrit une clé de premier niveau de « maquette » dans les notes manuelles sans toucher à la mise en forme du reste (ces fichiers sont
   écrits à la main, chacun à sa façon). Vérifie le résultat ; à défaut, réécrit le fichier entier. */
function ecrireNote(depot, cle, valeur) {
  const f = path.join(RACINE, 'notes-manuelles', `${depot}.json`);
  if (!fs.existsSync(f)) return false;
  const brut = fs.readFileSync(f, 'utf8'), o = JSON.parse(brut);
  if (!o.maquette) return false;
  const canon = (x) => (Array.isArray(x) ? `[${x.map(canon).join(',')}]` : x && typeof x === 'object' ? `{${Object.keys(x).sort().map((k) => JSON.stringify(k) + ':' + canon(x[k])).join(',')}}` : JSON.stringify(x));
  const attendu = canon({ ...o, maquette: { ...o.maquette, [cle]: valeur } });
  const juste = (t) => { try { return canon(JSON.parse(t)) === attendu; } catch { return false; } };
  let texte = null;
  if (!(cle in o.maquette)) texte = brut.replace(/("maquette"\s*:\s*\{)/, (m) => `${m} ${JSON.stringify(cle)}: ${JSON.stringify(valeur)},`);
  else if (valeur === null || typeof valeur === 'number') texte = brut.replace(new RegExp(`(${JSON.stringify(cle)}\\s*:\\s*)(null|-?\\d+(?:\\.\\d+)?)`), (m, a) => a + JSON.stringify(valeur));
  if (!texte || !juste(texte)) { o.maquette[cle] = valeur; texte = JSON.stringify(o, null, 1) + '\n'; }
  fs.writeFileSync(f, texte);
  return true;
}
/* Résumé du moment gardé par la fiche maquette (fiches.mjs écrit le même). */
const resumeMoment = (depot, mo) => ({ nom: mo.nom || null, section: String(mo.section || '').includes('/') ? mo.section : `${depot}/${mo.section}`, famille: mo.famille, ...(mo.famille_2 ? { famille_2: mo.famille_2 } : {}), forme: mo.forme || null });
/* Pose moment et wouhaou dans une fiche maquette déjà écrite, à leur place (après grille, avant journal). */
function poserDansFiche(depot, { moment, wouhaou }) {
  const f = path.join(RACINE, 'maquettes', `${depot}.json`);
  const m = lireJson(f, null); if (!m) return false;
  const { moment: ancienM, wouhaou: ancienW, ...reste } = m;
  const mo = moment === undefined ? ancienM : moment, w = wouhaou === undefined ? ancienW : wouhaou;
  const ajout = { ...(mo ? { moment: mo } : {}), ...(mo || w != null ? { wouhaou: w ?? null } : {}) };
  const cles = Object.keys(reste), i = cles.includes('grille') ? cles.indexOf('grille') + 1 : cles.includes('journal') ? cles.indexOf('journal') : cles.indexOf('sections');
  const sortie = Object.fromEntries([...cles.slice(0, i).map((k) => [k, reste[k]]), ...Object.entries(ajout), ...cles.slice(i).map((k) => [k, reste[k]])]);
  fs.writeFileSync(f, JSON.stringify(sortie, null, 1) + '\n');
  return true;
}

function synchroniser(depots) {
  let n = 0;
  for (const depot of depots) {
    const notes = lireJson(path.join(RACINE, 'notes-manuelles', `${depot}.json`), null);
    const mo = notes?.maquette?.moment;
    if (!mo?.famille) continue;
    const section = String(mo.section || '').includes('/') ? mo.section : `${depot}/${mo.section}`;
    const fiche = lireJson(path.join(RACINE, 'maquettes', `${depot}.json`), {});
    const duDepot = moments.filter((e) => e.depot === depot);
    let e = duDepot.find((x) => x.section === section) || duDepot.find((x) => x.principal);
    if (!e) { e = { depot, phrase_de: 'projet (notes de la bibliothèque)' }; moments.unshift(e); }
    for (const x of duDepot) x.principal = false;
    const w = [1, 2, 3].includes(notes.maquette.wouhaou) ? notes.maquette.wouhaou : [1, 2, 3].includes(fiche.wouhaou) ? fiche.wouhaou : e.wouhaou ?? null;
    Object.assign(e, { section, nom: mo.nom || e.nom || null, principal: true, famille: mo.famille, voit: mo.voit ?? e.voit, comprend: mo.comprend ?? e.comprend, ensuite: mo.ensuite ?? e.ensuite,
      forme: mo.forme ?? e.forme ?? null, mecanique: mo.mecanique ?? e.mecanique ?? '', pour: Array.isArray(mo.pour) && mo.pour.length ? mo.pour : e.pour || fiche.activite || [], wouhaou: w });
    if (mo.famille_2) e.famille_2 = mo.famille_2; else delete e.famille_2;
    const wc = notes.maquette.wouhaou_claude;
    if (w != null) delete e.wouhaou_provisoire;
    else if ([1, 2, 3].includes(wc)) e.wouhaou_provisoire = { note: wc, par: 'Claude' };
    n++;
  }
  ecrire();
  console.log(`moments.json : ${n} moment(s) reporté(s) depuis les notes manuelles, ${moments.length} au catalogue.`);
}

if (args[0] === '--synchroniser') {
  const depots = args.slice(1).map(nomDepot);
  synchroniser(depots.length ? depots : fs.readdirSync(path.join(RACINE, 'notes-manuelles')).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5)).sort());
} else if (args[0] === '--vers-notes') {
  // Sens inverse, pour les moments entrés d'abord au catalogue (favorites et maquettes d'avant le champ moment) : le moment principal
  // de chaque maquette est écrit dans ses notes manuelles et résumé dans sa fiche, pour qu'un nouvel ajout ne le perde pas.
  let n = 0;
  for (const e of moments.filter((x) => x.principal)) {
    const notes = lireJson(path.join(RACINE, 'notes-manuelles', `${e.depot}.json`), null);
    if (!notes?.maquette || !fs.existsSync(path.join(RACINE, 'maquettes', `${e.depot}.json`))) { console.log(`  ${e.depot} : notes manuelles ou fiche absentes, laissé`); continue; }
    const mo = { nom: e.nom, section: e.section.split('/').slice(1).join('/'), famille: e.famille, ...(e.famille_2 ? { famille_2: e.famille_2 } : {}), forme: e.forme, voit: e.voit, comprend: e.comprend, ensuite: e.ensuite, mecanique: e.mecanique, pour: e.pour || [] };
    if (JSON.stringify(notes.maquette.moment) !== JSON.stringify(mo)) ecrireNote(e.depot, 'moment', mo);
    if ((notes.maquette.wouhaou ?? null) !== (e.wouhaou ?? null)) ecrireNote(e.depot, 'wouhaou', e.wouhaou ?? null);
    poserDansFiche(e.depot, { moment: resumeMoment(e.depot, e), wouhaou: e.wouhaou ?? null });
    n++;
  }
  ecrire();
  console.log(`${n} moment(s) principal(aux) reporté(s) dans les notes manuelles et les fiches maquettes.`);
} else if (args[0] === '--images') {
  // Deux images de chaque moment en cours de route (30 % et 62 % de la vidéo de sa section), pour la planche des favorites et la
  // recherche : une capture fixe montre l'état de départ d'une scène, pas ce que le visiteur y fait. Sans vidéo : la capture de la
  // section. Écrit moments/<dépôt>/<section>-1.jpg et -2.jpg (720 px de large) et le champ images du catalogue. ffmpeg requis
  // (comme pour l'inventaire). --refaire : même si les images existent.
  const refaire = args.includes('--refaire'), depots = args.slice(1).filter((a) => !a.startsWith('--')).map(nomDepot);
  const ff = (a) => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...a]);
  let faites = 0, gardees = 0, sans = 0;
  for (const e of moments) {
    if (depots.length && !depots.includes(e.depot)) continue;
    if (!refaire && e.images?.length && e.images.every((im) => fs.existsSync(path.join(RACINE, im)))) { gardees++; continue; }
    const s = lireJson(path.join(RACINE, 'sections', e.section + '.json'), null);
    const video = s?.medias?.video && fs.existsSync(path.join(RACINE, s.medias.video)) ? path.join(RACINE, s.medias.video) : null;
    const capture = s?.medias?.capture && fs.existsSync(path.join(RACINE, s.medias.capture)) ? path.join(RACINE, s.medias.capture) : null;
    const base = `moments/${e.section}`; fs.mkdirSync(path.dirname(path.join(RACINE, base)), { recursive: true });
    try {
      if (video) {
        const duree = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', video], { encoding: 'utf8' })) || 4;
        e.images = [0.3, 0.62].map((t, i) => { const out = `${base}-${i + 1}.jpg`; ff(['-ss', String(Math.round(duree * t * 100) / 100), '-i', video, '-frames:v', '1', '-vf', 'scale=720:-2', '-q:v', '5', path.join(RACINE, out)]); return out; });
      } else if (capture) {
        const out = `${base}-1.jpg`; ff(['-i', capture, '-frames:v', '1', '-vf', 'scale=720:-2,crop=720:min(ih\\,450):0:0', '-q:v', '5', path.join(RACINE, out)]); e.images = [out];
      } else { sans++; console.log(`  ${e.section} : ni vidéo ni capture, pas d'image`); continue; }
      faites++;
    } catch (err) { console.log(`  ${e.section} : image impossible (${String(err.message).split('\n')[0]}) ; ffmpeg est-il installé ?`); }
  }
  ecrire();
  console.log(`Images des moments : ${faites} moment(s) fait(s), ${gardees} déjà là${sans ? `, ${sans} sans média` : ''}.`);
} else if (args.includes('--note-claude')) {
  const brut = args[args.indexOf('--note-claude') + 1], nom = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--note-claude');
  const note = /^(aucune|null|0)$/i.test(brut || '') ? null : Number(brut);
  if (!nom || !(note === null || [1, 2, 3].includes(note))) { console.error('usage : node outils/moments.mjs <dépôt> --note-claude <1|2|3|aucune>   (la note de Claude, rangée à part de celle de l’utilisateur)'); process.exit(1); }
  const depot = nomDepot(nom);
  const e = moments.find((x) => x.depot === depot && x.principal);
  if (!e) { console.error(`${depot} n'a pas de moment principal au catalogue.`); process.exit(1); }
  const dansNotes = ecrireNote(depot, 'wouhaou_claude', note);
  if (e.wouhaou != null) console.log(`${depot} : l'utilisateur a déjà noté ce moment (${e.wouhaou} sur 3) ; sa note reste la seule affichée.`);
  else { if (note == null) delete e.wouhaou_provisoire; else e.wouhaou_provisoire = { note, par: 'Claude' }; ecrire(); }
  console.log(`${depot} : note de Claude ${note ?? 'effacée'}${note ? ' sur 3' : ''} (catalogue des moments${dansNotes ? ', notes manuelles' : ''}).`);
} else if (args.includes('--wouhaou')) {
  const brut = args[args.indexOf('--wouhaou') + 1], nom = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--wouhaou');
  const note = /^(aucune|null|0)$/i.test(brut || '') ? null : Number(brut);
  if (!nom || !(note === null || [1, 2, 3].includes(note))) { console.error('usage : node outils/moments.mjs <dépôt> --wouhaou <1|2|3|aucune>   (la note de l’utilisateur ; celle de Claude : --note-claude)'); process.exit(1); }
  const depot = nomDepot(nom);
  if (!fs.existsSync(path.join(RACINE, 'maquettes', `${depot}.json`))) { console.error(`${depot} n'est pas dans la bibliothèque.`); process.exit(1); }
  const dansNotes = ecrireNote(depot, 'wouhaou', note);
  poserDansFiche(depot, { wouhaou: note });
  const e = moments.find((x) => x.depot === depot && x.principal);
  if (e) { e.wouhaou = note; if (note != null) delete e.wouhaou_provisoire; ecrire(); }
  console.log(`${depot} : note wouhaou de l'utilisateur ${note ?? 'effacée'}${note ? ' sur 3' : ''} (fiche${dansNotes ? ', notes manuelles' : ''}${e ? ', catalogue des moments' : ' ; pas de moment au catalogue'}).`);
  console.log('Commiter (node outils/valider.mjs && git add -A && git commit -m "Note wouhaou ..." && git push).');
} else {
  const favoris = new Set(lireFavoris().map((f) => f.depot));
  const principaux = moments.filter((e) => e.principal);
  const compte = (l, cle, lib) => (TAXO[cle === 'famille' ? 'famille_moment' : 'forme_moment'] || []).map((x) => `${lib(x)} ${l.filter((e) => e[cle] === x).length}`).join(' · ');
  console.log(`${moments.length} moments dans ${new Set(moments.map((e) => e.depot)).size} maquettes (${principaux.length} principaux, ${moments.length - principaux.length} secondaires).\n`);
  console.log(`Familles (principaux) : ${compte(principaux, 'famille', libFamille)}`);
  console.log(`Formes (principaux)   : ${compte(principaux, 'forme', libForme)}\n`);
  for (const e of principaux) {
    const note = e.wouhaou ? `wouhaou ${e.wouhaou}/3` : e.wouhaou_provisoire ? `${e.wouhaou_provisoire.par} ${e.wouhaou_provisoire.note}/3` : favoris.has(e.depot) ? '★ favorite' : e.reference ? 'référence' : 'pas encore de note';
    console.log(`${e.depot.replace(/-maquette$/, '').padEnd(24)} ${libFamille(e.famille).padEnd(33)} ${libForme(e.forme).padEnd(21)} ${note.padEnd(18)} « ${e.nom} »`);
  }
  const sansNote = principaux.filter((e) => !e.wouhaou && !e.wouhaou_provisoire && !favoris.has(e.depot) && !e.reference);
  if (sansNote.length) console.log(`\nSans aucune note : ${sansNote.map((e) => e.depot.replace(/-maquette$/, '')).join(', ')} (node outils/moments.mjs <dépôt> --note-claude <1|2|3>).`);
  console.log(`\nNotes de l'utilisateur : ${principaux.filter((e) => e.wouhaou).length} · notes de Claude : ${principaux.filter((e) => !e.wouhaou && e.wouhaou_provisoire).length}.`);
  /* Deux usages réussis (notes 2 ou 3) d'une même famille et d'une même forme : la mécanique peut devenir un module. */
  const reussis = principaux.filter((e) => e.wouhaou >= 2), groupes = {}; // la note de l'utilisateur seulement : celle de Claude ne suffit pas à faire un module
  for (const e of reussis) (groupes[`${e.famille}|${e.forme}`] ||= []).push(e);
  const murs = Object.entries(groupes).filter(([, l]) => l.length >= 2);
  if (murs.length) { console.log('\nNotés 2 ou 3 au moins deux fois (même famille, même forme) : à regarder pour un module si la mécanique est la même.'); for (const [k, l] of murs) console.log(`  ${libFamille(k.split('|')[0])} · ${libForme(k.split('|')[1])} : ${l.map((e) => e.depot.replace(/-maquette$/, '')).join(', ')}`); }
}
