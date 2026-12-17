// Recherche dans la bibliothèque : sections et modules classés selon le client, avec chemin de la fiche et capture.
// node outils/chercher.mjs --activite restauration --metier pizzeria --besoin vendre --ton chaleureux --role ouverture [mots libres] [--max 15] [--json]
//
// Ce qui décrit le client (départage le classement, n'exclut rien sauf avec --strict) :
//   --activite     une des 25 activités ; les métiers voisins (taxonomie.json, « voisins ») comptent aussi, un peu moins
//   --metier       métier précis en mots libres (« plombier », « avocat ») : le plus fort critère quand il correspond
//   --besoin       ce que le site doit faire : vendre, réserver, devis, rendez-vous, portfolio, catalogue, agenda, inscription, dons…
//   --luminosite   clair ou sombre ; --ton (chaleureux, doux, sobre…) ; --univers (minéral, végétal, océanique…) ;
//   --ambiance     (ancienne liste, réunion des trois) ; --concept
// Ce que doit être la section ou le module (filtre obligatoire) :
//   --role --animation --interaction --dependance --telephone
//   --famille      famille d'effet de la grille wouahou (22, taxonomie : famille) : 3d, typo-geante, plein-ecran, carrousel, vitesse,
//                  lumiere-pointeur, webgl, defilement-horizontal, masque, trait-qui-se-dessine, morphing, particules, profondeur,
//                  plongee, ambiance-qui-change, video-pilotee, empilement, recomposition, curseur-vivant ;
//                  et les points fixes objet-manipulable, fil-conducteur, scene-epinglee
//   --impact       calme, vivant ou spectaculaire
//   --plan         plan de la page d'accueil (taxonomie : plan) : sections d'accueil des maquettes qui l'ont (plan noté à la main)
//   --module (seulement ce qui existe en module), --sans <dependance>, --note-min N (1-5)
//   --strict       les critères du client deviennent obligatoires (activité exacte, besoin, luminosité…)
//   --par-maquette N  au plus N sections d'une même maquette dans les résultats (3 par défaut ; 0 : pas de limite)
// node outils/chercher.mjs --dernieres [N] : les N dernières maquettes (5 par défaut) avec leur plan, les familles de leur accueil,
//           les modules repris, la forme du voile, l'objet manipulé et le fil conducteur, pour ne rien redonner au client suivant
//           (« Chaque maquette est unique », partie 2 de la skill). En bas : les familles et les plans encore libres.
// node outils/chercher.mjs --moments --activite <activité> [--metier "…"] [--depot <client>-maquette] [--max 5] [--json] :
//           des moments du catalogue (moments.json) pour un client : d'abord ceux de son métier ou d'une activité proche (deux sur
//           cinq), puis des moments d'AUTRES métiers (trois sur cinq) : une bonne idée vient souvent d'ailleurs (la coupe du canyon
//           irait à un déménageur). En tête : la famille du moment des trois dernières maquettes, à ne pas refaire, et le nombre
//           de scènes au défilement parmi les dix dernières.
//           La forme dit qui fait avancer le moment : le défilement, la main, les deux, ou personne (taxonomie : forme_moment).
//           Dix des onze premiers moments de la skill v11.2 étaient des scènes qui avancent au défilement : les idées changeaient,
//           la forme se répétait. La règle « pas la forme des trois dernières » (v11.2.3) n'a rien changé : avec trois formes, il
//           n'en restait qu'une, « défilement et main », encore une scène collante. Depuis la v11.2.4 (7 décembre 2026), les
//           formes se comptent en trois groupes (commun.mjs, groupeForme), deux des cinq moments montrés au moins ne sont pas des
//           scènes au défilement, et un moment qui joue tout seul ne passe plus derrière (trois favorites en ont un).
// Classement : la qualité (note) d'abord, puis la proximité avec le client : même métier +6, même activité +5, activité voisine +2,5,
// chaque besoin commun +2,5, chaque trait d'ambiance commun +1. Un module part de 12 (autant qu'une section notée 5, réutilisable et reliée à un module : c'est du code testé) et gagne la même proximité (convient_a, ambiances) :
// il ne passe devant une bonne section du métier que s'il convient lui aussi au client. Pour un module, l'activité compte selon sa spécificité : citée en
// premier parmi six activités au plus, elle vaut +5 ; citée plus loin ou parmi beaucoup d'autres, moins (un module générique ne passe plus devant un module du métier).
import fs from 'node:fs';
import path from 'node:path';
import { motsMetier, metierCommun, RACINE, TAXO, lireJson, dernieresMaquettes, lireMoments, lireFavoris, libFamille, libForme, groupeForme, libGroupeForme, GROUPES_FORME } from './commun.mjs';
import { deduireModule, besoins as besoinsDe } from './deduire.mjs';

const args = process.argv.slice(2);
const f = { activite: [], concept: [], ambiance: [], luminosite: [], ton: [], univers: [], besoin: [], role: [], animation: [], interaction: [], dependance: [], telephone: [], famille: [], impact: [], plan: [], sans: [] };
const mots = [], metierMots = []; let max = 0, json = false, seulModules = false, noteMin = 1, strict = false, dernieres = 0, parMaquette = 3, modeMoments = false, depotEnCours = '';
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '--json') json = true;
  else if (a === '--module' || a === '--modules') seulModules = true;
  else if (a === '--strict') strict = true;
  else if (a === '--moments' || a === '--moment') modeMoments = true;
  else if (a === '--depot') depotEnCours = String(args[++i] || '');
  else if (a === '--max') max = +args[++i];
  else if (a === '--par-maquette') parMaquette = +args[++i];
  else if (a === '--note-min') noteMin = +args[++i];
  else if (a === '--metier' || a === '--metiers') metierMots.push(...String(args[++i] || '').split(/[\s,]+/).filter((x) => x.length > 2));
  else if (a === '--dernieres' || a === '--derniere') dernieres = /^\d+$/.test(args[i + 1] || '') ? +args[++i] : 5;
  else if (a.startsWith('--')) {
    const k = a.slice(2).replace('interactions', 'interaction').replace('familles', 'famille').replace('besoins', 'besoin').replace(/s$/, '');
    if (!(k in f)) { console.error(`filtre inconnu : ${a}`); process.exit(1); }
    const v = args[++i];
    const liste = k === 'sans' ? TAXO.dependance : TAXO[k];
    for (const x of String(v).split(',')) { if (!liste.includes(x)) { console.error(`« ${x} » n'est pas dans la taxonomie (${k}) : ${liste.join(', ')}`); process.exit(1); } f[k].push(x); }
  } else mots.push(a);
}
if (!max) max = modeMoments ? 5 : 15;
/* Sortie complète avant de quitter : process.exit() juste après console.log coupait un long JSON écrit dans un tube (64 Ko). */
async function finir(texte) { if (texte != null) await new Promise((r) => process.stdout.write(texte + '\n', r)); process.exit(0); }
const norm = (s) => (s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const racine = (w) => norm(w).replace(/(aux|eaux|s|x)$/, '');
const motsN = mots.map(racine).filter(Boolean);
const metierN = motsMetier(metierMots);
const inter = (a, b) => !b.length || (a || []).some((x) => b.includes(x));
const communs = (a, b) => (a || []).filter((x) => b.includes(x)).length;
const liste = (d) => (fs.existsSync(d) ? fs.readdirSync(d) : []);
const voisins = new Set(f.activite.flatMap((a) => (TAXO.voisins?.[a] || [])).filter((a) => !f.activite.includes(a)));

const maquettes = Object.fromEntries(liste(path.join(RACINE, 'maquettes')).filter((x) => x.endsWith('.json')).map((x) => { const m = lireJson(path.join(RACINE, 'maquettes', x)); return [m.depot, m]; }));
if (dernieres) {
  const l = dernieresMaquettes(dernieres);
  const vues = new Set(l.flatMap((m) => m.familles_accueil)), plans = new Set(l.map((m) => m.plan).filter(Boolean));
  const fixes = new Set(TAXO.famille_points_fixes || []);
  const libres = TAXO.famille.filter((x) => !fixes.has(x) && !vues.has(x)), plansLibres = TAXO.plan.filter((x) => !plans.has(x));
  if (json) await finir(JSON.stringify({ maquettes: l, familles_libres: libres, plans_libres: plansLibres, familles_moment_libres: (TAXO.famille_moment || []).filter((x) => !l.some((m) => m.moment?.famille === x || m.moment?.famille_2 === x)), formes_moment: Object.fromEntries(Object.keys(GROUPES_FORME).map((g) => [g, l.filter((m) => groupeForme(m.moment?.forme) === g).length])) }, null, 1));
  const lignes = [`Les ${l.length} dernières maquettes : ne rien leur reprendre de visible (plan, familles de l'accueil, objet, voile, fil, apparence des modules).\n`];
  for (const m of l) lignes.push(`${m.date}  ${m.depot}  · ${m.activite.join(', ')}
        plan ${m.plan || 'non noté'} · voile ${m.voile || 'non relevé'}
        familles de l'accueil : ${m.familles_accueil.join(', ') || 'aucune relevée'}${m.points_fixes.length ? ` (points fixes : ${m.points_fixes.join(', ')})` : ''}
        modules : ${m.modules.join(', ') || 'aucun relié'}
        moment : ${m.moment ? `${m.moment.nom || 'sans nom'} · famille ${libFamille(m.moment.famille)}${m.moment.famille_2 ? ' et ' + libFamille(m.moment.famille_2) : ''} · forme : ${libForme(m.moment.forme)}` : 'non noté'}
        objet ${m.objet || 'non noté'} · fil ${m.fil || 'non noté'}\n`);
  const famM = new Set(l.flatMap((m) => [m.moment?.famille, m.moment?.famille_2]).filter(Boolean));
  lignes.push(`Familles libres (absentes de ces accueils) : ${libres.join(', ') || 'aucune'}`, `Plans libres : ${plansLibres.join(', ')}`,
    `Moment : familles libres : ${(TAXO.famille_moment || []).filter((x) => !famM.has(x)).map(libFamille).join(', ') || 'aucune'} · formes : ${Object.keys(GROUPES_FORME).map((g) => `${libGroupeForme(g)} ${l.filter((m) => groupeForme(m.moment?.forme) === g).length}`).join(' · ')}`);
  await finir(lignes.join('\n'));
}

/* ---------- Moments du catalogue (--moments) ---------- */
if (modeMoments) {
  const catalogue = lireMoments();
  if (!catalogue.length) { console.error('Catalogue des moments introuvable ou vide (moments.json à la racine de la bibliothèque) : git -C bibliotheque-maquettes pull, puis relancer.'); process.exit(1); }
  const depotClient = depotEnCours && !depotEnCours.endsWith('-maquette') ? depotEnCours + '-maquette' : depotEnCours;
  const favoris = new Set(lireFavoris().map((x) => x.depot));
  // Les trois dernières maquettes (sans celle du projet en cours) : la famille de leur moment, à ne pas refaire.
  const recentes = dernieresMaquettes(3, depotClient ? [depotClient] : []);
  const evFamille = new Set(recentes.flatMap((m) => [m.moment?.famille, m.moment?.famille_2]).filter(Boolean));
  // La forme se compte sur les dix dernières, en trois groupes : combien sont des scènes qui avancent au défilement ?
  const dix = dernieresMaquettes(10, depotClient ? [depotClient] : []).filter((m) => m.moment?.forme);
  const scenes = dix.filter((m) => groupeForme(m.moment.forme) === 'defilement').length;
  const horsDefilement = (c) => groupeForme(c.e.forme) !== 'defilement';
  const cands = [];
  for (const e of catalogue) {
    const m = maquettes[e.depot];
    if (!m || e.depot === depotClient) continue;
    const s = lireJson(path.join(RACINE, 'sections', e.section + '.json'), null);
    const { p, pourquoi } = proximite({ activites: m.activite, metierTexte: [m.metier, m.client].join(' ') });
    // Ce qui plaît à l'utilisateur : sa note wouhaou (3 : « je la mettrais en favorite », 2 : « un vrai moment », 1 : « propre,
    // attendu ») ou sa liste de favorites. Sans note de l'utilisateur, la note de Claude (wouhaou_provisoire) compte pour moitié.
    const nc = e.wouhaou == null ? e.wouhaou_provisoire?.note : null;
    const q = (e.wouhaou === 3 ? 3 : e.wouhaou === 2 ? 2 : e.wouhaou === 1 ? -1 : nc === 3 ? 1.5 : nc === 2 ? 1 : nc === 1 ? -0.5 : 0) + (favoris.has(e.depot) ? 2.5 : e.reference ? 2 : 0) + (e.principal ? 0.5 : 0);
    const transposable = f.activite.length > 0 && (e.pour || []).some((a) => f.activite.includes(a));
    const dejaVu = [...(evFamille.has(e.famille) || evFamille.has(e.famille_2) ? ['famille des trois dernières'] : [])];
    cands.push({ e, m, s, p, q, pourquoi, transposable, dejaVu, proche: pourquoi.includes('même métier') || pourquoi.includes('même activité') });
  }
  // Choix un par un : jamais deux moments de la même maquette ; une famille ou un groupe de forme déjà choisi passe derrière.
  const choisis = [];
  const prendre = (liste, n, score) => {
    const pris = [];
    while (pris.length < n) {
      let meilleur = null, mx = -Infinity;
      for (const c of liste) {
        if (choisis.some((x) => x.e.depot === c.e.depot)) continue;
        const g = score(c) - 2 * choisis.filter((x) => x.e.famille === c.e.famille).length - 0.75 * choisis.filter((x) => groupeForme(x.e.forme) === groupeForme(c.e.forme)).length;
        if (g > mx || (g === mx && meilleur && c.e.section.localeCompare(meilleur.e.section) < 0)) { mx = g; meilleur = c; }
      }
      if (!meilleur) break;
      choisis.push(meilleur); pris.push(meilleur);
    }
    return pris;
  };
  const nProches = Math.min(Math.round(max * 0.4), max);
  // 1. Proches du client : même métier, même activité ou activité voisine. Montrés même si leur famille revient (c'est dit).
  const proches = prendre(cands.filter((c) => c.p >= 2.5), nProches, (c) => c.p + c.q - 1.5 * c.dejaVu.length);
  // 2. D'autres métiers : ce qui se transpose à l'activité du client d'abord, puis ce qui plaît ; le déjà-vu passe derrière.
  // Les deux formes sont montrées (v11.2.5) : deux des moments au moins ne sont pas des scènes au défilement (ils répondent à la
  // main, sur place, ou jouent tout seuls) et deux au moins en sont. On prend d'abord ce qui manque, puis le reste.
  const noteAilleurs = (c) => c.q + (c.transposable ? 3 : 0) - (evFamille.has(c.e.famille) ? 3 : evFamille.has(c.e.famille_2) ? 1.5 : 0);
  const nAilleurs = max - proches.length, manque = Math.max(0, Math.min(2, max) - proches.filter(horsDefilement).length);
  const autresFormes = prendre(cands.filter((c) => !c.proche && horsDefilement(c)), Math.min(manque, nAilleurs), noteAilleurs);
  const manqueScenes = Math.max(0, Math.min(2, max) - proches.filter((c) => !horsDefilement(c)).length);
  const scenesEnPlus = prendre(cands.filter((c) => !c.proche && !horsDefilement(c)), Math.min(manqueScenes, nAilleurs - autresFormes.length), noteAilleurs);
  const ailleurs = [...autresFormes, ...scenesEnPlus, ...prendre(cands.filter((c) => !c.proche), nAilleurs - autresFormes.length - scenesEnPlus.length, noteAilleurs)];
  const fiche = (c, groupe) => ({ groupe, maquette: c.e.depot, metier: c.m.metier, activite: c.m.activite, nom: c.e.nom, principal: !!c.e.principal,
    famille: c.e.famille, famille_2: c.e.famille_2 || null, forme: c.e.forme, voit: c.e.voit, comprend: c.e.comprend, ensuite: c.e.ensuite, mecanique: c.e.mecanique,
    favorite: favoris.has(c.e.depot), reference: !!c.e.reference, wouhaou: c.e.wouhaou ?? null, note_claude: c.e.wouhaou == null ? c.e.wouhaou_provisoire?.note ?? null : null,
    pourquoi: [...(groupe === 'proche' ? c.pourquoi : c.transposable ? [`se transpose (${(c.e.pour || []).filter((a) => f.activite.includes(a)).join(', ')})`] : []), ...c.dejaVu, ...(horsDefilement(c) ? ["n'est pas une scène au défilement"] : [])], forme_groupe: groupeForme(c.e.forme),
    fiche: `sections/${c.e.section}.json`, capture: c.s?.medias?.capture || null, video: c.s?.medias?.video || null, images: c.e.images || [], module: c.s?.module || null,
    en_ligne: c.m.url || null });
  const sortie = { explication: "Moments déjà faits, pour trouver l'idée du moment de l'accueil : des proches du métier, puis d'autres métiers. Une idée se transpose, elle ne se recopie pas (ni le dessin, ni la mise en page). Ne pas reprendre la famille du moment des trois dernières maquettes. Les directions proposent les deux formes : au moins une scène au défilement et au moins un moment à la main, sur place, ou qui joue tout seul ; l'utilisateur choisit.",
    a_eviter: { maquettes: recentes.map((m) => ({ depot: m.depot, date: m.date, moment: m.moment })), familles: [...evFamille] },
    familles_libres: (TAXO.famille_moment || []).filter((x) => !evFamille.has(x)),
    forme: { scenes_au_defilement: scenes, sur: dix.length, groupes: Object.fromEntries(Object.keys(GROUPES_FORME).map((g) => [g, dix.filter((m) => groupeForme(m.moment.forme) === g).length])) },
    catalogue: { moments: catalogue.length, maquettes: new Set(catalogue.map((e) => e.depot)).size },
    moments: [...proches.map((c) => fiche(c, 'proche')), ...ailleurs.map((c) => fiche(c, 'autre métier'))] };
  if (json) await finir(JSON.stringify(sortie, null, 1));
  const L = [`Moments du catalogue pour ${[metierMots.join(' '), f.activite.join(', ')].filter(Boolean).join(' · ') || 'un client non décrit (ajouter --activite)'} : ${sortie.moments.length} sur ${catalogue.length}, pris dans ${sortie.catalogue.maquettes} maquettes.\n`,
    'À ne pas refaire, le moment des trois dernières maquettes :'];
  for (const m of recentes) L.push(`  ${m.date}  ${m.depot.replace(/-maquette$/, '')}  · ${m.moment ? `${libFamille(m.moment.famille)}${m.moment.famille_2 ? ' et ' + libFamille(m.moment.famille_2) : ''} · ${libForme(m.moment.forme)} · « ${m.moment.nom || 'sans nom'} »` : 'moment non noté'}`);
  L.push(`  Familles à éviter : ${[...evFamille].map(libFamille).join(', ') || 'aucune notée'} · libres : ${sortie.familles_libres.map(libFamille).join(', ') || 'aucune'}`,
    `  Forme : ${scenes} des ${dix.length} dernières maquettes qui ont un moment sont des scènes qui avancent au défilement (avec ou sans la main).`,
    `  ${scenes * 2 < dix.length - 3 ? 'La scène au défilement est la forme la moins vue : la proposer dans deux directions sur trois.' : scenes * 2 > dix.length + 3 ? 'Le moment à la main (ou qui joue seul) est la forme la moins vue : le proposer dans deux directions sur trois.' : 'Les deux formes sont à l’équilibre.'}`,
    "  Les directions proposent les deux formes : au moins une scène au défilement et au moins un moment à la main, sur place (objet à",
    "  tourner, gratter, allumer, composer ; il marche au doigt sur téléphone), ou qui joue tout seul. L'utilisateur choisit.\n");
  const ecrire = (titre, groupe) => {
    const l = sortie.moments.filter((x) => x.groupe === groupe); if (!l.length) return;
    L.push(titre);
    for (const x of l) L.push(`${String(sortie.moments.indexOf(x) + 1).padStart(2)}. ${x.maquette.replace(/-maquette$/, '')}  · ${x.metier} (${x.activite.join(', ')})${x.favorite ? ' · ★ favorite' : x.reference ? ' · référence' : ''}${x.wouhaou ? ` · wouhaou ${x.wouhaou}/3` : ''}
    « ${x.nom} » · ${libFamille(x.famille)}${x.famille_2 ? ' et ' + libFamille(x.famille_2) : ''} · ${libForme(x.forme)}${x.pourquoi.length ? `  ← ${x.pourquoi.join(', ')}` : ''}
    ${x.voit} ${x.comprend} ${x.ensuite}
    Mécanique : ${x.mecanique}${x.module ? ` (module ${x.module})` : ''}
    ${x.fiche}  ·  capture ${x.capture || '—'}${x.video ? '  ·  vidéo ' + x.video : ''}${x.images.length ? '  ·  images ' + x.images.join(', ') : ''}
    ${x.en_ligne || ''}\n`);
  };
  ecrire('Proches du métier :', 'proche');
  ecrire("D'autres métiers (une bonne idée vient souvent d'ailleurs) :", 'autre métier');
  L.push('Une idée se transpose, elle ne se recopie pas : ni le dessin, ni la mise en page. --max 8 pour en voir plus, --json pour un résultat machine.');
  await finir(L.join('\n'));
}

/* Proximité avec le client, et pourquoi (affiché à côté de chaque résultat). */
function proximite({ activites = [], metierTexte = '', besoins = [], luminosite = null, ton = [], univers = [], ambiance = [], concept = [] }) {
  let p = 0; const pourquoi = [];
  if (metierCommun(metierN, metierTexte).length) { p += 6; pourquoi.push('même métier'); }
  if (f.activite.length) {
    if (inter(activites, f.activite)) { p += 5; pourquoi.push('même activité'); }
    else if (activites.some((a) => voisins.has(a))) { p += 2.5; pourquoi.push('activité voisine'); }
  }
  const nb = communs(besoins, f.besoin); if (nb) { p += 2.5 * nb; pourquoi.push(`besoin ${besoins.filter((x) => f.besoin.includes(x)).join(', ')}`); }
  const amb = (luminosite && f.luminosite.includes(luminosite) ? 1 : 0) + communs(ton, f.ton) + communs(univers, f.univers) + communs(ambiance, f.ambiance) + communs(concept, f.concept);
  if (amb) { p += amb; pourquoi.push('ambiance proche'); }
  return { p, pourquoi };
}
function exclueParStrict({ activites = [], metierTexte = '', besoins = [], luminosite = null, ton = [], univers = [], ambiance = [], concept = [] }) {
  if (!strict) return false;
  return (f.activite.length && !inter(activites, f.activite)) || (metierN.length && !metierCommun(metierN, metierTexte).length)
    || (f.besoin.length && !f.besoin.every((b) => besoins.includes(b))) || (f.luminosite.length && luminosite && !f.luminosite.includes(luminosite))
    || (f.ton.length && !inter(ton, f.ton)) || (f.univers.length && !inter(univers, f.univers)) || (f.ambiance.length && !inter(ambiance, f.ambiance)) || (f.concept.length && !inter(concept, f.concept));
}
function texteOk(texte) {
  if (!motsN.length) return 0;
  const t = norm(texte); const n = motsN.filter((m) => t.includes(m)).length;
  return n ? n * 2 : null;
}

const res = [];
// Sections
for (const m of Object.values(maquettes)) {
  const client = { activites: m.activite, metierTexte: [m.metier, m.client].join(' '), besoins: m.besoins || [], luminosite: m.luminosite, ton: m.ton || [], univers: m.univers || [], ambiance: m.ambiance, concept: m.concept };
  if (exclueParStrict(client)) continue;
  /* Les besoins comptent section par section : un besoin de la maquette ne se propage plus à toutes ses sections (le voile
     d'une brasserie remontait pour un avocat parce que la maquette avait « rendez-vous » ; audit externe). Un besoin de la
     maquette que la section ne porte pas compte encore un peu (+0,8) : c'est le contexte. */
  const { p, pourquoi } = proximite({ ...client, besoins: [] });
  for (const id of m.sections) {
    const s = lireJson(path.join(RACINE, 'sections', id + '.json'));
    if (seulModules && !s.modules?.length && !s.module) continue;
    if (s.note_qualite < noteMin) continue;
    if (!inter([s.role], f.role) || !inter(s.animations, f.animation) || !inter(s.interactions, f.interaction) || !inter(s.dependances, f.dependance) || !inter([s.telephone], f.telephone)) continue;
    if (!inter(s.familles || [], f.famille) || !inter([s.impact], f.impact)) continue;
    if (f.plan.length && (s.page !== 'index' || !f.plan.includes(m.plan))) continue;
    if (f.sans.length && s.dependances.some((d) => f.sans.includes(d))) continue;
    const t = texteOk([s.titre, s.description, ...(s.pieges || []), ...(s.particularites || []), m.client, m.metier, ...m.activite].join(' '));
    if (t === null) continue;
    let pb = 0; const pq = [...pourquoi];
    if (f.besoin.length) {
      const bs = besoinsDe([s], { interactions: [] });
      const ici = bs.filter((b) => f.besoin.includes(b)), contexte = (m.besoins || []).filter((b) => f.besoin.includes(b) && !bs.includes(b));
      pb = 2.5 * ici.length + 0.8 * contexte.length;
      if (ici.length) pq.push(`besoin ${ici.join(', ')}`); else if (contexte.length) pq.push(`besoin de la maquette (${contexte.join(', ')})`);
    }
    /* Sans capture, une section ne se montre pas sur la planche d'intention : elle passe derrière. */
    const sansCapture = !s.medias?.capture;
    const sc = s.note_qualite * 2 + (s.reutilisable ? 1 : 0) + (s.module ? 1 : 0) + p + pb + t - (sansCapture ? 1.5 : 0);
    res.push({ type: 'section', id: s.id, maquette: m.depot, score: Math.round(sc * 10) / 10, note: s.note_qualite, role: s.role, titre: s.titre || `(${s.role}, sans titre)`, animations: s.animations, familles: s.familles || [], impact: s.impact, module: s.module, modules: s.modules,
      metier: m.metier, activite: m.activite, pourquoi: sansCapture ? [...pq, 'sans capture'] : pq, fiche: `sections/${s.id}.json`, capture: s.medias.capture || null, video: s.medias.video || null, en_ligne: m.url + (s.page === 'index' ? '' : '/' + s.page) });
  }
}
// Modules
for (const d of liste(path.join(RACINE, 'modules'))) {
  const fj = path.join(RACINE, 'modules', d, 'module.json'); if (!fs.existsSync(fj)) continue;
  const m = lireJson(fj);
  if (f.plan.length) break; // un plan est celui d'une maquette : les modules n'en ont pas
  if (!inter([m.role], f.role) || !inter(m.animations, f.animation) || !inter(m.dependances, f.dependance)) continue;
  if (f.interaction.length && !inter(m.interactions || [], f.interaction)) continue;
  if (!inter([m.telephone], f.telephone)) continue;
  if (f.sans.length && m.dependances.some((x) => f.sans.includes(x))) continue;
  const notes = fs.existsSync(path.join(RACINE, 'modules', d, 'NOTES.md')) ? fs.readFileSync(path.join(RACINE, 'modules', d, 'NOTES.md'), 'utf8') : '';
  const dm = deduireModule(m, notes);
  if (!inter(dm.familles, f.famille) || !inter([dm.impact], f.impact)) continue;
  const bes = besoinsDe([{ id: m.nom, titre: m.titre, description: notes.split(/\n## /)[0], role: m.role, interactions: m.interactions || [] }], { interactions: m.interactions || [] });
  // Un module s'adapte à toute palette : la luminosité ne le départage pas ; ses ambiances valent pour le ton et l'univers.
  const client = { activites: m.convient_a || [], metierTexte: [m.titre, notes].join(' '), besoins: bes, ton: m.ambiances || [], univers: m.ambiances || [], ambiance: m.ambiances || [] };
  if (strict && ((f.activite.length && !inter(m.convient_a || [], f.activite)) || (f.besoin.length && !f.besoin.every((b) => bes.includes(b))) || (f.ton.length && !inter(m.ambiances || [], f.ton)) || (f.univers.length && !inter(m.ambiances || [], f.univers)) || (f.ambiance.length && !inter(m.ambiances || [], f.ambiance)))) continue;
  /* Activité d'un module : un module fait pour un métier (il le cite en premier, sur peu d'activités) compte plus qu'un module
     générique qui en cite dix. Sans cela, les 46 modules « adaptés à la restauration » arrivaient au même niveau que la carte du
     restaurant ou la réservation de table. */
  const ca = m.convient_a || [];
  const largeur = Math.min(1, 6 / Math.max(1, ca.length));
  const rang = f.activite.length ? Math.min(...f.activite.map((a) => { const i = ca.indexOf(a); return i < 0 ? 99 : i; })) : 99;
  let { p, pourquoi } = proximite({ ...client, activites: [], metierTexte: '' });
  if (f.activite.length) {
    if (rang < 99) { const sp = largeur * (rang === 0 ? 1 : rang <= 2 ? 0.85 : 0.6); p += 5 * sp; pourquoi.unshift(sp >= 0.8 ? 'fait pour cette activité' : 'convient aussi à cette activité'); }
    else if (ca.some((a) => voisins.has(a))) { p += 2.5 * largeur; pourquoi.unshift('activité voisine'); }
  }
  // Un module qui répond au besoin demandé (son interaction ou son texte : panier, réservation, devis…) est l'outil même de ce besoin : +1,5 de plus.
  if (f.besoin.length) p += 1.5 * communs(bes, f.besoin);
  // Le métier précis : un module n'en a pas, mais son titre ou le début de ses notes peut le citer (« carte du restaurant »).
  if (metierCommun(metierN, [m.titre, notes.split(/\n## /)[0]].join(' ')).length) { p += 3; pourquoi.unshift('métier cité'); }
  const t = texteOk([m.titre, m.role, ...m.animations, notes].join(' '));
  if (t === null) continue;
  res.push({ type: 'module', id: m.nom, score: Math.round((12 + p + t) * 10) / 10, role: m.role, titre: m.titre, animations: m.animations, familles: dm.familles, impact: dm.impact, pourquoi,
    dossier: `modules/${m.nom}/`, capture: `modules/${m.nom}/apercu.jpg`, origine: m.origine, provenance: m.provenance || 'projet', inspirations: m.inspirations || [], tests: Object.values(m.tests || {}).every((v) => (typeof v === 'number' ? v < 0.1 : /^(ok|n\/a|0 erreur)$/.test(v))) ? 'ok' : 'à revoir' });
}
/* Tri stable : score, puis module avant section, puis identifiant (l'ancien comparateur n'était pas un ordre cohérent). */
res.sort((a, b) => b.score - a.score || (a.type === b.type ? 0 : a.type === 'module' ? -1 : 1) || String(a.id).localeCompare(String(b.id)));
/* Variété : au plus --par-maquette sections d'une même maquette (3 par défaut ; 0 pour tout voir). Quatre sections du même
   château occupaient le haut du classement d'une pâtisserie (audit externe). */
const parDepot = new Map(); let masquees = 0;
const varies = parMaquette > 0 ? res.filter((r) => { if (r.type !== 'section') return true; const n = (parDepot.get(r.maquette) || 0) + 1; parDepot.set(r.maquette, n); if (n > parMaquette) { masquees++; return false; } return true; }) : res;
const out = varies.slice(0, max);
if (json) await finir(JSON.stringify(out, null, 1));
if (!out.length) await finir('Aucun résultat. Retirez un filtre ou un mot.');
if (f.activite.length && voisins.size) console.log(`Activités voisines prises en compte : ${[...voisins].join(', ')}`);
console.log(`${varies.length} résultat${varies.length > 1 ? 's' : ''}${varies.length > max ? ` (les ${max} premiers)` : ''}${masquees ? ` · ${masquees} section(s) masquée(s) au-delà de ${parMaquette} par maquette (--par-maquette 0 pour tout voir)` : ''} :\n`);
for (const r of out) {
  const effets = [r.impact, ...(r.familles || [])].filter(Boolean).join(', ');
  const pq = r.pourquoi?.length ? `  ← ${r.pourquoi.join(', ')}` : '';
  if (r.type === 'module') console.log(`MODULE  ${r.id}  · ${r.role} · ${effets}${pq}\n        ${r.titre}\n        ${r.dossier}  ·  ${r.provenance === 'à part' ? `créé à part, pas encore servi (inspirations ${r.inspirations.join(', ') || '—'})` : `origine ${r.origine}`} · tests ${r.tests}\n        capture ${r.capture}\n`);
  else console.log(`${r.note}/5     ${r.id}  · ${r.role} · ${effets}${r.module ? ' · module ' + r.module : ''}${pq}\n        ${r.titre}  (${r.metier}, ${r.activite.join(', ')})\n        ${r.fiche}\n        capture ${r.capture || '—'}${r.video ? '  ·  vidéo ' + r.video : ''}\n        ${r.en_ligne}\n`);
}
