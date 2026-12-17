// Les dernières maquettes se ressemblent-elles trop ? Compte, sur les dix dernières, ce qui s'est répété : la famille du moment de
// l'accueil, sa forme (une scène qui avance au défilement, un moment qui répond à la main, un moment qui joue tout seul), le fond
// dominant, le traitement des titres, les polices (titres, texte, couple) et le plan de l'accueil. Dit quelles polices de titres
// sont interdites (celles des dix dernières maquettes) et en propose trois pour le projet. À lancer avant les directions.
//   node outils/diversite.mjs [--dernieres 10] [--depot <client>-maquette] [--ton <ton>]… [--json]
//   node outils/diversite.mjs --police "Fraunces" [--texte "Figtree"] [--depot <client>-maquette]
//   --depot  : la maquette du projet en cours, écartée si elle est déjà classée ; son nom fait le tirage des polices proposées.
//   --ton    : le ou les tons du client (taxonomie : chaleureux, doux, sobre, énergique, luxueux, ludique, froid), pour proposer
//              trois polices de titres de la liste de qualité (outils/polices.mjs), chacune avec une police de texte.
//   --police : la police de titres envisagée est-elle libre ? Réponse en une ligne, code 1 si elle est interdite. Avec --texte,
//              le couple est vérifié aussi (code 1 s'il est déjà celui d'une des dix dernières).
//
// Pourquoi (1er et 4 décembre 2026). L'audit des 196 maquettes a montré le même squelette partout en novembre : 76 % de fonds crème
// ou beige, un mot en couleur dans chaque titre, le même plan. Puis, avec le moment de la skill v11.2, les idées ont changé mais la
// forme s'est répétée : dix des onze premiers moments étaient des scènes collantes qui avancent au défilement, quand la moitié des
// moments des favorites répondent à la main. Un critère est « trop semblable » quand une même valeur couvre plus de la moitié des
// maquettes comptées, « à surveiller » à partir de quatre sur dix. L'indice (0 à 100) est la moyenne des parts dominantes des quatre
// premiers critères : 100 = dix maquettes identiques sur les quatre, 25 à 35 = bien variées.
//
// 7 décembre 2026 (skill v11.2.4). Deux répétitions que l'outil ne voyait pas :
// - les polices. Naturomana et Provence Villa Aix, faites le même jour, ont toutes deux Fraunces et Figtree, le couple le plus
//   fréquent de la bibliothèque (19 fiches sur 215). L'outil n'écartait que la police de titres des trois dernières, et seulement
//   pour la direction contre-pied. Décision de l'utilisateur : la police de titres des DIX dernières maquettes est interdite (il
//   fait jusqu'à six maquettes par jour : cinq ne couvrent pas une journée). La police de texte et le couple sont comptés ;
// - la forme. Avec trois formes, « ne pas reprendre la forme des trois dernières » ne laissait rien, ou une seule : « défilement et
//   main », prise par les cinq directions du 7 décembre, donc encore une scène collante. Les formes se comptent maintenant en trois
//   groupes (commun.mjs, groupeForme) et la règle change : au moins une direction propose un moment qui n'est pas une scène au
//   défilement ; c'est l'utilisateur qui choisit.
// 17 décembre 2026 (skill v11.2.5). Le balancier était parti de l'autre côté : 17 moments « à la main » sur les 28 maquettes du
// 11 au 17 décembre, 10 scènes au défilement. Or les deux seules notes 3 de l'utilisateur vont à des scènes au défilement. La règle
// devient un équilibre : les directions proposent les deux formes, et l'outil dit laquelle est la moins vue des dix dernières.
// Ce que l'outil ne voit pas : la mise en page, les photos, le ton, et un projet mené en même temps dans une autre conversation
// (il n'est pas encore dans la bibliothèque). Il compte ce qui est noté dans les fiches, rien d'autre.
import { TAXO, dernieresMaquettes, libFamille, libTitres, FONDS, groupeForme, libGroupeForme, GROUPES_FORME } from './commun.mjs';
import { POLICES_TITRES, TONS, racinePolice, proposerPolices, graissesLisibles } from './polices.mjs';

const N_POLICES = 10; // décision de l'utilisateur, 7 décembre 2026
const args = process.argv.slice(2);
let n = 10, json = false, depot = '', police = '', texte = '';
const tons = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--json') json = true;
  else if (args[i] === '--dernieres') n = Math.max(3, +args[++i] || 10);
  else if (args[i] === '--depot') { depot = String(args[++i] || ''); if (depot && !depot.endsWith('-maquette')) depot += '-maquette'; }
  else if (args[i] === '--ton') tons.push(String(args[++i] || '').toLowerCase());
  else if (args[i] === '--police') police = String(args[++i] || '');
  else if (args[i] === '--texte') texte = String(args[++i] || '');
  else { console.error(`option inconnue : ${args[i]}\nusage : node outils/diversite.mjs [--dernieres 10] [--depot <client>-maquette] [--ton <ton>]… [--json]\n        node outils/diversite.mjs --police "<police de titres>" [--texte "<police de texte>"] [--depot <client>-maquette]`); process.exit(1); }
}
const tonsInconnus = tons.filter((t) => !TONS.includes(t));
if (tonsInconnus.length) { console.error(`ton inconnu : ${tonsInconnus.join(', ')} (tons : ${TONS.join(', ')})`); process.exit(1); }
const finir = async (texteSortie, code = 0) => { await new Promise((r) => process.stdout.write(texteSortie + '\n', r)); process.exit(code); };
const court = (d) => d.replace(/-maquette$/, '');

/* ---------- Polices : toujours sur les dix dernières maquettes, quel que soit --dernieres ---------- */
const dix = dernieresMaquettes(N_POLICES, depot ? [depot] : []);
const interdites = []; // une entrée par police de titres des dix dernières
for (const m of dix) if (m.police_titres && !interdites.some((x) => racinePolice(x.police) === racinePolice(m.police_titres))) interdites.push({ police: m.police_titres, depot: m.depot, date: m.date });
const compteTexte = {};
for (const m of dix) if (m.police_texte) { const k = racinePolice(m.police_texte); (compteTexte[k] ||= { police: m.police_texte, nombre: 0, depots: [] }).nombre++; compteTexte[k].depots.push(m.depot); }
const texteTropVu = Object.values(compteTexte).filter((x) => x.nombre >= 4);
const couples = dix.filter((m) => m.police_titres && m.police_texte).map((m) => ({ titres: m.police_titres, texte: m.police_texte, depot: m.depot, date: m.date }));
const jugerPolice = (titres, txt) => {
  const r = { police: titres, libre: true, raisons: [], remarques: [] };
  const deja = interdites.find((x) => racinePolice(x.police) === racinePolice(titres));
  if (deja) { r.libre = false; r.raisons.push(`police de titres de ${court(deja.depot)} (${String(deja.date).slice(0, 10)}), une des ${dix.length} dernières maquettes`); }
  if (!POLICES_TITRES.some((p) => racinePolice(p.nom) === racinePolice(titres))) r.remarques.push('hors de la liste de qualité (outils/polices.mjs) : à justifier dans la direction');
  if (txt) {
    r.texte = txt;
    const c = couples.find((x) => racinePolice(x.titres) === racinePolice(titres) && racinePolice(x.texte) === racinePolice(txt));
    if (c) { r.libre = false; r.raisons.push(`couple ${c.titres} et ${c.texte} déjà pris par ${court(c.depot)}`); }
    const t = texteTropVu.find((x) => racinePolice(x.police) === racinePolice(txt));
    if (t) r.remarques.push(`police de texte ${t.police} déjà sur ${t.nombre} des ${dix.length} dernières maquettes : en prendre une autre si possible`);
  }
  return r;
};
if (police) {
  const r = jugerPolice(police, texte);
  if (json) await finir(JSON.stringify(r, null, 1), r.libre ? 0 : 1);
  await finir(`${r.libre ? 'LIBRE' : 'INTERDITE'} · ${police}${texte ? ` et ${texte}` : ''}${r.raisons.length ? ' : ' + r.raisons.join(' ; ') : ''}${r.remarques.length ? `\n  ${r.remarques.join('\n  ')}` : ''}${r.libre ? '' : `\n  Polices de titres interdites : ${interdites.map((x) => x.police).join(', ')}. Trois propositions : node outils/diversite.mjs --ton <ton du client> --depot <client>-maquette`}`, r.libre ? 0 : 1);
}
const propositions = proposerPolices({ tons, depot, interdites: interdites.map((x) => x.police), tropVues: texteTropVu.map((x) => x.police), couples: couples.map((c) => [c.titres, c.texte]) });

/* ---------- Ce qui se répète ---------- */
const l = dernieresMaquettes(n, depot ? [depot] : []);
const CRITERES = [
  { cle: 'famille', nom: 'Famille du moment', valeur: (m) => m.moment?.famille || null, lib: libFamille, toutes: TAXO.famille_moment || [], indice: true },
  { cle: 'forme', nom: 'Forme du moment', valeur: (m) => groupeForme(m.moment?.forme), lib: libGroupeForme, toutes: Object.keys(GROUPES_FORME), indice: true },
  { cle: 'fond', nom: 'Fond dominant', valeur: (m) => m.fond_famille, lib: (x) => FONDS[x] || x, toutes: Object.keys(FONDS), indice: true },
  // Un mot marqué dans presque chaque titre n'est jamais une piste : c'était le tic des maquettes de novembre 2026.
  { cle: 'titres', nom: 'Traitement des titres', valeur: (m) => m.titres, lib: libTitres, toutes: (TAXO.titres || []).filter((x) => x !== 'mot-marque-partout'), indice: true },
  { cle: 'police', nom: 'Police des titres', valeur: (m) => m.police_titres, lib: (x) => x, toutes: [], indice: false },
  { cle: 'police_texte', nom: 'Police du texte', valeur: (m) => m.police_texte, lib: (x) => x, toutes: [], indice: false },
  { cle: 'couple', nom: 'Couple de polices', valeur: (m) => (m.police_titres && m.police_texte ? `${m.police_titres} et ${m.police_texte}` : null), lib: (x) => x, toutes: [], indice: false },
  { cle: 'plan', nom: "Plan de l'accueil", valeur: (m) => m.plan, lib: (x) => x, toutes: TAXO.plan || [], indice: false },
];
const resultats = CRITERES.map((c) => {
  const vals = l.map((m) => c.valeur(m)), connues = vals.filter(Boolean), compte = {};
  for (const v of connues) compte[v] = (compte[v] || 0) + 1;
  const tri = Object.entries(compte).sort((a, b) => b[1] - a[1]);
  const [dominante, nb] = tri[0] || [null, 0], part = connues.length ? nb / connues.length : 0;
  // Les trois dernières : ce que la direction contre-pied ne reprend pas (fond, titres, plan) et la famille à ne pas refaire.
  const trois = [...new Set(vals.slice(0, 3).filter(Boolean))];
  return { cle: c.cle, nom: c.nom, comptees: connues.length, sans_valeur: vals.length - connues.length, repartition: tri.map(([v, k]) => ({ valeur: v, libelle: c.lib(v), nombre: k })),
    dominante, dominante_libelle: dominante ? c.lib(dominante) : null, part: Math.round(part * 100),
    verdict: connues.length < 3 ? 'trop peu de valeurs' : part > 0.5 ? 'trop semblable' : part >= 0.4 ? 'à surveiller' : 'varié',
    trois_dernieres: trois, libres: c.toutes.filter((x) => !compte[x]), peu_vues: c.toutes.filter((x) => (compte[x] || 0) <= 1 && !trois.includes(x)), indice: c.indice };
});
const pourIndice = resultats.filter((r) => r.indice && r.comptees >= 3);
const indice = pourIndice.length ? Math.round(pourIndice.reduce((s, r) => s + r.part, 0) / pourIndice.length) : null;
const rForme = resultats.find((r) => r.cle === 'forme'), scenes = rForme.repartition.find((x) => x.valeur === 'defilement')?.nombre || 0;
const penche = scenes * 2 < rForme.comptees - 3 ? ' La scène au défilement est la forme la moins vue : la proposer dans deux directions sur trois.' : scenes * 2 > rForme.comptees + 3 ? ' Le moment à la main (ou qui joue seul) est la forme la moins vue : le proposer dans deux directions sur trois.' : ' Les deux formes sont à l’équilibre.';
const regleForme = `Les directions proposent les deux formes : au moins une scène au défilement et au moins un moment qui répond à la main, sur place, ou qui joue tout seul.${penche} C'est l'utilisateur qui choisit.`;
const sortie = { explication: "Ce qui s'est répété sur les dernières maquettes. Trop semblable : une même valeur sur plus de la moitié. La prochaine maquette ne reprend ni la famille du moment des trois dernières, ni la police de titres des dix dernières ; au moins une de ses directions propose un moment qui n'est pas une scène au défilement ; sa direction contre-pied prend un autre fond, un autre traitement des titres et un autre plan.",
  maquettes: l.map((m) => ({ depot: m.depot, date: m.date, moment: m.moment, forme_groupe: groupeForme(m.moment?.forme), fond: m.fond, fond_famille: m.fond_famille, titres: m.titres, police_titres: m.police_titres, police_texte: m.police_texte, plan: m.plan, wouhaou: m.wouhaou })), indice, criteres: resultats,
  forme: { scenes_au_defilement: scenes, comptees: rForme.comptees, regle: regleForme },
  polices: { sur: dix.length, titres_interdites: interdites, texte_trop_vu: texteTropVu.map((x) => ({ police: x.police, nombre: x.nombre })), couples, tons, propositions } };
if (json) await finir(JSON.stringify(sortie, null, 1));

const L = [`Les ${l.length} dernières maquettes${depot ? ` (sans ${depot})` : ''} :\n`];
for (const m of l) L.push(`  ${String(m.date).slice(0, 10)}  ${court(m.depot).padEnd(24)} ${(m.moment ? `${libFamille(m.moment.famille)} · ${groupeForme(m.moment.forme) === 'defilement' ? 'scène au défilement' : libGroupeForme(groupeForme(m.moment.forme))}` : 'moment non noté').padEnd(60)} ${(FONDS[m.fond_famille] || 'fond non relevé').padEnd(33)} ${libTitres(m.titres).padEnd(34)} ${`${m.police_titres || '?'} et ${m.police_texte || '?'}`.padEnd(42)} ${m.plan || 'plan non noté'}`);
L.push('');
const MARQUE = { 'trop semblable': 'TROP SEMBLABLE', 'à surveiller': 'à surveiller', 'varié': 'varié', 'trop peu de valeurs': 'trop peu de valeurs notées' };
for (const r of resultats) {
  const lib = CRITERES.find((c) => c.cle === r.cle).lib;
  L.push(`${r.nom} : ${MARQUE[r.verdict]}${r.dominante ? ` · ${r.dominante_libelle} ${r.repartition[0].nombre} fois sur ${r.comptees}` : ''}${r.sans_valeur ? ` (${r.sans_valeur} sans valeur)` : ''}`);
  L.push(`    ${r.repartition.map((x) => `${x.libelle} ${x.nombre}`).join(' · ') || 'rien de noté'}`);
  if (r.cle === 'forme') { L.push(`    ${regleForme}`); continue; }
  if (r.cle === 'police') { L.push(`    interdites pour ce projet (les ${dix.length} dernières maquettes) : ${interdites.map((x) => x.police).join(', ') || 'aucune notée'}`); continue; }
  if (r.cle === 'police_texte') { L.push(`    ${texteTropVu.length ? `à éviter : ${texteTropVu.map((x) => `${x.police} (${x.nombre} fois sur ${dix.length})`).join(', ')}` : `aucune sur quatre maquettes ou plus des ${dix.length} dernières`}`); continue; }
  if (r.cle === 'couple') { L.push('    ne jamais reprendre le couple d\'une de ces maquettes'); continue; }
  const conseil = r.cle === 'famille' ? `à ne pas reprendre (les trois dernières) : ${r.trois_dernieres.map(lib).join(', ') || 'rien de noté'}` : `contre-pied : autre chose que ${r.trois_dernieres.map(lib).join(', ') || 'rien de noté'}`;
  const pistes = (r.libres.length ? r.libres : r.peu_vues).map(lib);
  L.push(`    ${conseil}${pistes.length ? ` · ${r.libres.length ? 'jamais vu ici' : 'peu vu ici'} : ${pistes.slice(0, 6).join(', ')}` : ''}`);
}
const trop = resultats.filter((r) => r.verdict === 'trop semblable');
L.push('', `Indice de ressemblance : ${indice ?? '—'} sur 100 (moyenne des parts dominantes : famille, forme, fond, titres ; 25 à 35 = bien variées).`);
L.push(trop.length ? `À changer d'abord : ${trop.map((r) => `${r.nom.toLowerCase()} (${r.dominante_libelle})`).join(' ; ')}.` : 'Rien ne dépasse la moitié : garder cette variété.');
L.push('', 'POLICES · à montrer à l\'utilisateur avec les directions',
  `  Les ${dix.length} dernières : ${dix.map((m) => `${court(m.depot)} (${m.police_titres || '?'} et ${m.police_texte || '?'})`).join(' · ')}`,
  `  Police de titres INTERDITE pour ce projet : ${interdites.map((x) => x.police).join(', ') || 'aucune notée'}.`,
  `  Chaque direction a sa propre police de titres. Vérifier un choix : node outils/diversite.mjs --police "<titres>" --texte "<texte>"`);
if (tons.length) {
  L.push(`  Trois polices de titres de la liste de qualité, ton ${tons.join(' et ')}${depot ? `, tirage de ${depot}` : ' (sans --depot : même tirage pour tous les projets)'} :`);
  for (const p of propositions) L.push(`    ${p.titres.padEnd(24)} ${p.genre}, ${graissesLisibles(p)}${p.italique ? ', italique' : ''} · texte : ${p.texte || '—'}\n        ${p.note}`);
  L.push('  Une direction peut prendre une autre police de la liste (node outils/polices.mjs --ton <ton>) ou d\'ailleurs, si elle est libre et de qualité.');
} else L.push(`  Trois propositions dans le ton du client : ajouter --ton <${TONS.join('|')}> (répétable) et --depot <client>-maquette.`);
L.push('  Un projet mené en même temps dans une autre conversation n\'est pas vu ici : le dire à l\'utilisateur s\'il en a un.');
await finir(L.join('\n'));
