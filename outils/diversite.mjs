// Les dernières maquettes se ressemblent-elles trop ? Compte, sur les dix dernières, ce qui s'est répété : la famille du moment de
// l'accueil, sa forme (qui le fait avancer : le défilement, la main, les deux, ou personne), le fond dominant, le traitement des
// titres, leur police et le plan de l'accueil. À lancer avant les directions d'un projet, avec chercher.mjs --moments.
//   node outils/diversite.mjs [--dernieres 10] [--depot <client>-maquette] [--json]
//   --depot : la maquette du projet en cours, écartée si elle est déjà classée.
//
// Pourquoi (1er et 4 décembre 2026). L'audit des 196 maquettes a montré le même squelette partout en novembre : 76 % de fonds crème
// ou beige, un mot en couleur dans chaque titre, le même plan. Puis, avec le moment de la skill v11.2, les idées ont changé mais la
// forme s'est répétée : dix des onze premiers moments étaient des scènes collantes qui avancent au défilement, quand la moitié des
// moments des favorites répondent à la main. Un critère est « trop semblable » quand une même valeur couvre plus de la moitié des
// maquettes comptées, « à surveiller » à partir de quatre sur dix. L'indice (0 à 100) est la moyenne des parts dominantes des quatre
// premiers critères : 100 = dix maquettes identiques sur les quatre, 25 à 35 = bien variées.
// Ce que l'outil ne voit pas : la mise en page, les photos, le ton. Il compte ce qui est noté dans les fiches, rien d'autre.
import { TAXO, dernieresMaquettes, libFamille, libForme, libTitres, FONDS } from './commun.mjs';

const args = process.argv.slice(2);
let n = 10, json = false, depot = '';
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--json') json = true;
  else if (args[i] === '--dernieres') n = Math.max(3, +args[++i] || 10);
  else if (args[i] === '--depot') { depot = String(args[++i] || ''); if (depot && !depot.endsWith('-maquette')) depot += '-maquette'; }
  else { console.error(`option inconnue : ${args[i]}\nusage : node outils/diversite.mjs [--dernieres 10] [--depot <client>-maquette] [--json]`); process.exit(1); }
}
const l = dernieresMaquettes(n, depot ? [depot] : []);
const CRITERES = [
  { cle: 'famille', nom: 'Famille du moment', valeur: (m) => m.moment?.famille || null, lib: libFamille, toutes: TAXO.famille_moment || [], indice: true },
  { cle: 'forme', nom: 'Forme du moment', valeur: (m) => m.moment?.forme || null, lib: libForme, toutes: (TAXO.forme_moment || []).filter((x) => x !== 'seul'), indice: true },
  { cle: 'fond', nom: 'Fond dominant', valeur: (m) => m.fond_famille, lib: (x) => FONDS[x] || x, toutes: Object.keys(FONDS), indice: true },
  // Un mot marqué dans presque chaque titre n'est jamais une piste : c'était le tic des maquettes de novembre 2026.
  { cle: 'titres', nom: 'Traitement des titres', valeur: (m) => m.titres, lib: libTitres, toutes: (TAXO.titres || []).filter((x) => x !== 'mot-marque-partout'), indice: true },
  { cle: 'police', nom: 'Police des titres', valeur: (m) => m.police_titres, lib: (x) => x, toutes: [], indice: false },
  { cle: 'plan', nom: "Plan de l'accueil", valeur: (m) => m.plan, lib: (x) => x, toutes: TAXO.plan || [], indice: false },
];
const resultats = CRITERES.map((c) => {
  const vals = l.map((m) => c.valeur(m)), connues = vals.filter(Boolean), compte = {};
  for (const v of connues) compte[v] = (compte[v] || 0) + 1;
  const tri = Object.entries(compte).sort((a, b) => b[1] - a[1]);
  const [dominante, nb] = tri[0] || [null, 0], part = connues.length ? nb / connues.length : 0;
  // Les trois dernières : ce que la prochaine maquette ne reprend pas (skill, « Ne pas refaire le même » et direction contre-pied).
  const trois = [...new Set(vals.slice(0, 3).filter(Boolean))];
  return { cle: c.cle, nom: c.nom, comptees: connues.length, sans_valeur: vals.length - connues.length, repartition: tri.map(([v, k]) => ({ valeur: v, libelle: c.lib(v), nombre: k })),
    dominante, dominante_libelle: dominante ? c.lib(dominante) : null, part: Math.round(part * 100),
    verdict: connues.length < 3 ? 'trop peu de valeurs' : part > 0.5 ? 'trop semblable' : part >= 0.4 ? 'à surveiller' : 'varié',
    trois_dernieres: trois, libres: c.toutes.filter((x) => !compte[x]), peu_vues: c.toutes.filter((x) => (compte[x] || 0) <= 1 && !trois.includes(x)), indice: c.indice };
});
const pourIndice = resultats.filter((r) => r.indice && r.comptees >= 3);
const indice = pourIndice.length ? Math.round(pourIndice.reduce((s, r) => s + r.part, 0) / pourIndice.length) : null;
const sortie = { explication: "Ce qui s'est répété sur les dernières maquettes. Trop semblable : une même valeur sur plus de la moitié. La prochaine maquette ne reprend ni la famille ni la forme du moment des trois dernières ; sa direction contre-pied prend un autre fond, un autre traitement des titres et un autre plan.",
  maquettes: l.map((m) => ({ depot: m.depot, date: m.date, moment: m.moment, fond: m.fond, fond_famille: m.fond_famille, titres: m.titres, police_titres: m.police_titres, plan: m.plan, wouhaou: m.wouhaou })), indice, criteres: resultats };
if (json) { await new Promise((r) => process.stdout.write(JSON.stringify(sortie, null, 1) + '\n', r)); process.exit(0); }

const L = [`Les ${l.length} dernières maquettes${depot ? ` (sans ${depot})` : ''} :\n`];
for (const m of l) L.push(`  ${m.date}  ${m.depot.replace(/-maquette$/, '').padEnd(24)} ${(m.moment ? `${libFamille(m.moment.famille)} · ${libForme(m.moment.forme)}` : 'moment non noté').padEnd(56)} ${(FONDS[m.fond_famille] || 'fond non relevé').padEnd(33)} ${`${libTitres(m.titres)}${m.police_titres ? ', ' + m.police_titres : ''}`.padEnd(50)} ${m.plan || 'plan non noté'}`);
L.push('');
const MARQUE = { 'trop semblable': 'TROP SEMBLABLE', 'à surveiller': 'à surveiller', 'varié': 'varié', 'trop peu de valeurs': 'trop peu de valeurs notées' };
for (const r of resultats) {
  L.push(`${r.nom} : ${MARQUE[r.verdict]}${r.dominante ? ` · ${r.dominante_libelle} ${r.repartition[0].nombre} fois sur ${r.comptees}` : ''}${r.sans_valeur ? ` (${r.sans_valeur} sans valeur)` : ''}`);
  L.push(`    ${r.repartition.map((x) => `${x.libelle} ${x.nombre}`).join(' · ') || 'rien de noté'}`);
  const conseil = r.cle === 'famille' || r.cle === 'forme' ? `à ne pas reprendre (les trois dernières) : ${r.trois_dernieres.map((x) => CRITERES.find((c) => c.cle === r.cle).lib(x)).join(', ') || 'rien de noté'}` : `contre-pied : autre chose que ${r.trois_dernieres.map((x) => CRITERES.find((c) => c.cle === r.cle).lib(x)).join(', ') || 'rien de noté'}`;
  const pistes = (r.libres.length ? r.libres : r.peu_vues).map((x) => CRITERES.find((c) => c.cle === r.cle).lib(x));
  L.push(`    ${conseil}${pistes.length ? ` · ${r.libres.length ? 'jamais vu ici' : 'peu vu ici'} : ${pistes.slice(0, 6).join(', ')}` : ''}`);
}
const trop = resultats.filter((r) => r.verdict === 'trop semblable');
L.push('', `Indice de ressemblance : ${indice ?? '—'} sur 100 (moyenne des parts dominantes : famille, forme, fond, titres ; 25 à 35 = bien variées).`);
L.push(trop.length ? `À changer d'abord : ${trop.map((r) => `${r.nom.toLowerCase()} (${r.dominante_libelle})`).join(' ; ')}.` : 'Rien ne dépasse la moitié : garder cette variété.');
if (resultats.find((r) => r.cle === 'forme')?.dominante === 'defilement' && resultats.find((r) => r.cle === 'forme').part >= 40) L.push('Un moment peut répondre à la main (objet à tourner, gratter, allumer, composer) : il doit alors marcher au doigt sur téléphone.');
await new Promise((r) => process.stdout.write(L.join('\n') + '\n', r));
