// Le nom prévu pour une maquette est-il libre ? À lancer à l'analyse, AVANT de construire.
//   node outils/nom-libre.mjs <nom> [--client "<nom du client>"] [--json]
// <nom> : le nom du dépôt prévu, avec ou sans « -maquette » (« baugier », « baugier-maquette »).
//
// Pourquoi (leçons du 8 et du 17 décembre 2026) : deux fois, une nouvelle maquette a reçu le nom d'une maquette déjà faite pour
// le même client (artisan-sandero, baugier). Son zip a été décompressé dans le dossier de l'ancienne, un commit mêlant les deux
// a été créé, et le push a été refusé. Ni la recherche par métier ni l'outil de variété ne regardaient le nom.
//
// Trois contrôles :
// 1. la fiche maquettes/<nom>-maquette.json existe-t-elle dans la bibliothèque ?
// 2. une autre maquette porte-t-elle un nom ou un client proche (même client refait, nom presque pareil) ?
// 3. le dépôt GitHub Kiwi570/<nom>-maquette existe-t-il (git ls-remote ; « non vérifié » sans réseau) ?
// Réponse : LIBRE (code 0) ou PRIS (code 1), avec un autre nom proposé. Les noms proches sont « à regarder » : ils ne bloquent pas.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { RACINE, lireJson } from './commun.mjs';

const args = process.argv.slice(2), json = args.includes('--json');
const brut = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--client');
const client = args.includes('--client') ? args[args.indexOf('--client') + 1] || '' : '';
if (!brut) { console.error('usage : node outils/nom-libre.mjs <nom> [--client "<nom du client>"] [--json]'); process.exit(2); }
const sansAccent = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const nom = sansAccent(brut).replace(/\.git$/, '').replace(/-maquette$/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const depot = `${nom}-maquette`;
const VIDES = new Set(['maquette', 'les', 'des', 'aux', 'the', 'and', 'par', 'sur', 'pour', 'chez', 'une', 'son', 'ses', 'www', 'com', 'fr']);
const mots = (s) => sansAccent(s).split(/[^a-z0-9]+/).filter((m) => m.length >= 3 && !VIDES.has(m));

const dossier = path.join(RACINE, 'maquettes');
const fiches = fs.existsSync(dossier) ? fs.readdirSync(dossier).filter((f) => f.endsWith('.json')).map((f) => lireJson(path.join(dossier, f), null)).filter(Boolean) : [];
const resume = (m) => ({ depot: m.depot, client: String(m.client || '').slice(0, 90), date: String(m.date_commit || '').slice(0, 10), url: m.url || null });
const fiche = fiches.find((m) => m.depot === depot) || null;

// Noms proches : l'un commence par l'autre, ou tous les mots du plus court sont dans le plus long ; client proche : deux mots communs.
const mNom = mots(nom), mClient = mots(client);
const proches = [];
for (const m of fiches) {
  if (m.depot === depot) continue;
  const autre = m.depot.replace(/-maquette$/, ''), mAutre = mots(autre);
  const court = mNom.length <= mAutre.length ? mNom : mAutre, long = court === mNom ? mAutre : mNom;
  const raisons = [];
  if (autre.startsWith(nom + '-') || nom.startsWith(autre + '-')) raisons.push('nom qui commence pareil');
  else if (court.length && court.every((x) => long.includes(x))) raisons.push('mêmes mots dans le nom');
  const communs = mClient.filter((x) => mots(m.client).includes(x) || mAutre.includes(x));
  if (mClient.length && communs.length >= Math.min(2, mClient.length)) raisons.push(`client proche (${communs.join(', ')})`);
  if (raisons.length) proches.push({ ...resume(m), pourquoi: raisons });
}

// GitHub : le dépôt existe-t-il ? Sans réseau, on le dit : « non vérifié » n'est pas « libre ».
let github = 'non vérifié';
if (!args.includes('--sans-github')) {
  const r = spawnSync('git', ['ls-remote', '--exit-code', `https://github.com/Kiwi570/${depot}.git`, 'HEAD'], { encoding: 'utf8', timeout: 25000, env: { ...process.env, GIT_TERMINAL_PROMPT: '0', GIT_ASKPASS: 'true' } });
  const err = String(r.stderr || '');
  if (r.status === 0) github = 'existe';
  else if (/not found|could not read Username|Authentication failed|terminal prompts disabled|returned error: 40[34]/i.test(err)) github = 'absent';
}

// Un autre nom : le premier libre parmi <nom>-2, <nom>-3… (un nom qui dit la différence, « -brosse », « galerie- », vaut mieux).
let autreNom = null;
if (fiche || github === 'existe') for (let i = 2; i < 20 && !autreNom; i++) if (!fiches.some((m) => m.depot === `${nom}-${i}-maquette`)) autreNom = `${nom}-${i}-maquette`;
const pris = !!fiche || github === 'existe';
const sortie = { depot, verdict: pris ? 'PRIS' : 'LIBRE', fiche: fiche ? resume(fiche) : null, github, proches, autre_nom: autreNom };
if (json) { console.log(JSON.stringify(sortie, null, 1)); process.exit(pris ? 1 : 0); }
const L = [`${depot} : ${pris ? 'PRIS' : 'LIBRE'}`];
if (fiche) L.push(`  La bibliothèque a déjà cette maquette : ${fiche.client ? String(fiche.client).slice(0, 90) : 'client non noté'} (${String(fiche.date_commit || '').slice(0, 10)}${fiche.url ? ', ' + fiche.url : ''}).`);
L.push(`  Dépôt GitHub Kiwi570/${depot} : ${github}.`);
if (pris) L.push(`  Le dire à l'utilisateur AVANT de construire et prendre un autre nom, par exemple ${autreNom} (ou un nom qui dit la différence).`, '  Ne jamais décompresser la nouvelle maquette dans le dossier de l’ancienne.');
if (proches.length) { L.push('  À regarder, noms ou clients proches (le même client refait ?) :'); for (const p of proches.slice(0, 6)) L.push(`    ${p.depot}  · ${p.client || 'client non noté'}  · ${p.date}  (${p.pourquoi.join(' ; ')})`); }
if (!pris && github === 'non vérifié') L.push('  GitHub n’a pas répondu : le nom est libre dans la bibliothèque, mais le dépôt n’a pas pu être vérifié.');
console.log(L.join('\n'));
process.exit(pris ? 1 : 0);
