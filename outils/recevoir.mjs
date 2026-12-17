// Reçoit dans la bibliothèque le bundle livré par une conversation, puis pousse sur GitHub. À lancer sur le Mac de l'utilisateur :
//   cd ~/Downloads/bibliotheque-maquettes && node outils/recevoir.mjs ~/Downloads/<fichier>.bundle
//   options : --sans-pousser (tout faire sauf le push), --sans-pull (ne pas mettre à jour avant : pour les essais)
//
// Pourquoi (17 décembre 2026, skill v11.2.5) : deux conversations qui finissent en même temps livrent chacune un bundle bâti sur
// le même état de GitHub. Le premier passe ; le second arrivait en « divergent branches », et il fallait le refaire. La cause
// est dans la forme d'un ajout : il transporte les fichiers de SON projet (fiche, sections, médias, journal, leçons), qui ne
// gênent personne, mais aussi des fichiers COMMUNS que chaque ajout réécrit (index.json, site/index-site.json, moments.json,
// palmares.json, palmares/). Deux ajouts modifient donc les mêmes fichiers, et Git ne sait pas les réunir.
//
// Ce que fait l'outil :
// 1. il vérifie que le dossier est propre, puis le met à jour (git pull --ff-only) ;
// 2. il lit le bundle. S'il s'ajoute directement à la suite : avance rapide, comme avant ;
// 3. sinon (GitHub a avancé entre-temps), il REJOUE l'ajout sur la dernière version : il prend dans le bundle les seuls fichiers
//    qui ne sont pas communs, puis il régénère les fichiers communs avec les outils (moments, index, palmarès) ;
// 4. il valide (node outils/valider.mjs), et ne pousse que si la validation passe.
// Il s'arrête sans rien changer quand il ne sait pas faire proprement : un même fichier non commun modifié des deux côtés (deux
// conversations ont touché le même outil ou la même fiche), ou un catalogue des moments modifié à la main dans le bundle pour
// d'autres maquettes que les siennes. Dans ces cas, demander à la conversation de refaire son bundle sur la dernière version.
// En cas d'échec après coup (validation, push refusé), il remet le dossier dans l'état d'avant : relancer ne casse rien.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { RACINE } from './commun.mjs';

const OUTILS = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const sansPousser = args.includes('--sans-pousser'), sansPull = args.includes('--sans-pull');
let bundle = args.find((a) => !a.startsWith('--'));
const stop = (msg, code = 1) => { console.error(`\nARRÊT : ${msg}`); process.exit(code); };
if (!bundle) stop('usage : node outils/recevoir.mjs ~/Downloads/<fichier>.bundle', 2);
if (bundle.startsWith('~')) bundle = path.join(os.homedir(), bundle.slice(1));
bundle = path.resolve(bundle);
if (!fs.existsSync(bundle)) stop(`fichier introuvable : ${bundle}`, 2);

const git = (a, opts = {}) => execFileSync('git', a, { cwd: RACINE, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'], ...opts }).trim();
const essai = (a) => { const r = spawnSync('git', a, { cwd: RACINE, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 }); return { ok: r.status === 0, sortie: `${r.stdout || ''}${r.stderr || ''}`.trim() }; };
const dire = (s) => console.log(s);

/* Les fichiers communs, que chaque ajout réécrit et que les outils savent refaire. */
const COMMUN = (f) => f === 'index.json' || f === 'site/index-site.json' || f === 'moments.json' || f === 'palmares.json' || f.startsWith('palmares/');

// 1. Dossier propre et à jour.
if (!fs.existsSync(path.join(RACINE, '.git'))) stop(`${RACINE} n'est pas un clone Git de la bibliothèque.`);
const sale = git(['status', '--porcelain', '--untracked-files=no']);
if (sale) stop(`le dossier de la bibliothèque a des modifications non enregistrées :\n${sale.split('\n').slice(0, 8).join('\n')}\nLes annuler (git checkout -- .) ou les enregistrer, puis relancer.`);
if (!sansPull) {
  const p = essai(['pull', '--ff-only', '-q']);
  if (!p.ok) stop(`mise à jour impossible (git pull --ff-only) :\n${p.sortie.split('\n').slice(-4).join('\n')}`);
}
const tete = git(['rev-parse', 'HEAD']);

// 2. Lecture du bundle.
const tetes = essai(['bundle', 'list-heads', bundle]);
if (!tetes.ok || !tetes.sortie) stop(`ce fichier n'est pas un bundle Git lisible : ${path.basename(bundle)}`);
const refs = tetes.sortie.split('\n').map((l) => l.trim().split(/\s+/)[1]).filter(Boolean);
const ref = refs.find((r) => r === 'refs/heads/main') || refs.find((r) => r === 'HEAD') || refs[0];
const fetch = essai(['fetch', '-q', bundle, ref]);
if (!fetch.ok) stop(`le bundle ne s'applique pas à cette bibliothèque (il part d'un état que ce dossier n'a pas) :\n${fetch.sortie.split('\n').slice(-3).join('\n')}`);
const apport = git(['rev-parse', 'FETCH_HEAD']);
const sujet = git(['log', '-1', '--format=%s', apport]);
if (essai(['merge-base', '--is-ancestor', apport, tete]).ok) { dire(`Déjà reçu : « ${sujet} » est dans la bibliothèque. Rien à faire.`); process.exit(0); }
const mb = essai(['merge-base', tete, apport]);
if (!mb.ok || !mb.sortie) stop('le bundle et la bibliothèque n’ont pas d’histoire commune dans ce dossier.');
const base = mb.sortie;

const revenir = () => { essai(['reset', '-q', '--hard', tete]); essai(['clean', '-fdq', '--', 'maquettes', 'sections', 'medias', 'moments', 'journaux', 'audits', 'inventaire', 'notes-manuelles', 'lecons', 'palmares']); };
const outil = (nom, a = []) => {
  const r = spawnSync('node', [path.join(OUTILS, nom), ...a], { cwd: RACINE, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, env: { ...process.env, BIBLIO: RACINE } });
  return { ok: r.status === 0, sortie: `${r.stdout || ''}${r.stderr || ''}` };
};

let mode, rejoues = 0;
if (base === tete) {
  // 3a. Le bundle s'ajoute directement à la suite.
  const m = essai(['merge', '--ff-only', '-q', apport]);
  if (!m.ok) stop(`avance rapide refusée :\n${m.sortie}`);
  mode = 'avance';
} else {
  // 3b. GitHub a avancé : rejouer l'ajout sur la dernière version.
  const lignes = git(['diff', '--name-status', '--no-renames', '-z', base, apport]).split('\0').filter(Boolean);
  const changes = []; for (let i = 0; i + 1 < lignes.length; i += 2) changes.push({ etat: lignes[i][0], f: lignes[i + 1] });
  const cote = new Set(git(['diff', '--name-only', '--no-renames', '-z', base, tete]).split('\0').filter(Boolean));
  const propres = changes.filter((c) => !COMMUN(c.f));
  const heurts = propres.filter((c) => cote.has(c.f)).map((c) => c.f);
  if (heurts.length) stop(`ce bundle et un ajout déjà reçu ont modifié les mêmes fichiers :\n${heurts.slice(0, 10).map((f) => '  ' + f).join('\n')}${heurts.length > 10 ? `\n  … et ${heurts.length - 10} autres` : ''}\nRien n'a été changé. Demander à la conversation de refaire son bundle sur la dernière version de la bibliothèque.`);
  const depots = [...new Set(propres.map((c) => c.f.match(/^(?:notes-manuelles|maquettes)\/([^/]+)\.json$/)?.[1] || c.f.match(/^(?:sections|medias|moments)\/([^/]+)\//)?.[1]).filter(Boolean))];
  // Le catalogue des moments porte aussi des notes écrites à la main : si le bundle y change d'autres maquettes que les siennes,
  // la régénération les perdrait. On s'arrête plutôt que de les perdre en silence.
  if (changes.some((c) => c.f === 'moments.json')) {
    const lire = (rev) => { try { return JSON.parse(git(['show', `${rev}:moments.json`])).moments || []; } catch { return []; } };
    const cle = (e) => `${e.depot}|${e.section}`, avant = new Map(lire(base).map((e) => [cle(e), JSON.stringify(e)]));
    const apres = lire(apport), vus = new Set(apres.map(cle));
    const autres = new Set([...apres.filter((e) => avant.get(cle(e)) !== JSON.stringify(e)).map((e) => e.depot), ...[...avant.keys()].filter((k) => !vus.has(k)).map((k) => k.split('|')[0])].filter((d) => !depots.includes(d)));
    if (autres.size) stop(`ce bundle modifie le catalogue des moments pour d'autres maquettes que les siennes (${[...autres].slice(0, 6).join(', ')}${autres.size > 6 ? '…' : ''}), et la bibliothèque a avancé entre-temps.\nRien n'a été changé. Demander à la conversation de refaire son bundle sur la dernière version de la bibliothèque.`);
  }
  dire(`La bibliothèque a avancé depuis la préparation de ce bundle : l'ajout est rejoué sur la dernière version (${propres.length} fichiers${depots.length ? ', ' + depots.join(', ') : ''}).`);
  const poser = propres.filter((c) => c.etat !== 'D').map((c) => c.f), oter = propres.filter((c) => c.etat === 'D').map((c) => c.f);
  try {
    for (let i = 0; i < poser.length; i += 150) git(['checkout', apport, '--', ...poser.slice(i, i + 150)]);
    for (let i = 0; i < oter.length; i += 150) git(['rm', '-q', '--ignore-unmatch', '--', ...oter.slice(i, i + 150)]);
  } catch (e) { revenir(); stop(`les fichiers du bundle n'ont pas pu être posés :\n${String(e.stderr || e.message).split('\n').slice(0, 4).join('\n')}`); }
  rejoues = propres.length;
  // Fichiers communs : refaits par les outils, à partir des fiches (celles du bundle et celles déjà reçues).
  const etapes = [...(depots.length ? [['moments.mjs', ['--synchroniser', ...depots.filter((d) => fs.existsSync(path.join(RACINE, 'notes-manuelles', `${d}.json`)))]]] : []), ['indexer.mjs', []], ['palmares.mjs', []]];
  for (const [nom, a] of etapes) {
    let r = outil(nom, a);
    if (!r.ok && /Cannot find (package|module)/.test(r.sortie)) { dire('  installation des outils (npm ci)…'); spawnSync('npm', ['ci', '--silent'], { cwd: RACINE, stdio: 'ignore' }); r = outil(nom, a); }
    if (!r.ok) { revenir(); stop(`${nom} a échoué pendant la régénération des fichiers communs :\n${r.sortie.trim().split('\n').slice(-5).join('\n')}\nLe dossier est revenu à son état d'avant.`); }
  }
  mode = 'rejoue';
}

// 4. Validation, puis enregistrement et envoi.
const v = outil('valider.mjs');
const erreurs = v.sortie.split('\n').filter((l) => /ERREUR|erreur\s*:/.test(l) && !/^\s*avertissement/.test(l));
if (!v.ok) { revenir(); stop(`la validation de la bibliothèque échoue, rien n'est envoyé :\n${(erreurs.length ? erreurs : v.sortie.trim().split('\n').slice(-6)).slice(0, 12).join('\n')}\nLe dossier est revenu à son état d'avant.`); }
if (mode === 'rejoue') {
  git(['add', '-A']);
  if (git(['status', '--porcelain', '--untracked-files=no'])) git(['commit', '-q', '-m', `${sujet} (rejoue sur la derniere version)`]);
}
const resume = (v.sortie.trim().split('\n').filter((l) => /maquettes, /.test(l)).pop() || '').trim();
if (sansPousser) { dire(`${mode === 'avance' ? 'Reçu' : 'Rejoué'} et validé, sans envoi (--sans-pousser) : « ${sujet} ».${resume ? '\n' + resume : ''}`); process.exit(0); }
const p = essai(['push', '-q', 'origin', 'HEAD:main']);
if (!p.ok) { revenir(); stop(`GitHub a refusé l'envoi (quelqu'un a poussé pendant l'opération, ou pas de réseau) :\n${p.sortie.split('\n').slice(-3).join('\n')}\nLe dossier est revenu à son état d'avant : relancer la même commande.`); }
dire(`${mode === 'avance' ? 'Reçu à la suite' : `Rejoué sur la dernière version (${rejoues} fichiers, index, moments et palmarès régénérés)`} et envoyé sur GitHub : « ${sujet} ».${resume ? '\n' + resume : ''}`);
