// Document Grok : une consigne anglaise complète par image à générer, d'après les gabarits qui ont marché.
// node images/grok.mjs plan-images.json --activite restauration --direction direction.json --sortie [client]-images-grok.docx [--client "Nom"] [--tout]
//
// - Images concernées : entrées du plan dont la source (ou source_mobile) est dans un dossier grok/ et n'existe pas encore
//   (--tout : toutes, même déjà reçues).
// - Gabarit : images/gabarits-grok/<activite>.json, rôle choisi par le champ gabarit de l'entrée, sinon d'après son rôle
//   (ouverture, section-fond, 404, portrait → portrait-generique, autres → scene-metier). Le champ scene (anglais) remplit {sujet} ;
//   si le gabarit n'a pas de {sujet}, la scène remplace la sienne ; consigne_scene (anglais) remplace toujours la scène du gabarit. Jamais de produit, plat ou œuvre du client dans une scène.
// - direction.json : { "nom", "ambiance", "palette", "lumiere", "matieres", "saison", "lieu", "sujet" (sujet par défaut),
//   "lieux_reels": ["Aix-en-Provence", "Marseille", "Cassis"] (les lieux réels nommés sur le site, tirés du relevé),
//   "lieu_du_client": ["pool", "piscine", "terrace", "terrasse", "bedroom", "chambre"] (ce que le client loue, vend ou fait
//   visiter, et son équipement, en anglais comme dans les scènes et en français comme dans les emplacements ; [] si le client
//   ne vend pas un lieu) }.
// - Lieux (7 décembre 2026, skill v11.2.4) : une image générée ne montre jamais un lieu réel nommé, ni le lieu que le client loue
//   ou fait visiter, ni son équipement. Sur Provence Villa Aix, les cartes « Aix-en-Provence », « Marseille » et « Les calanques »
//   portaient des images générées, et l'ouverture des tarifs un bord de piscine généré. Le document n'est pas écrit si une image
//   à générer porte "lieu_reel" ou "photo_du_lieu" dans le plan, si son emplacement nomme un des "lieux_reels" de la direction, ou si sa scène montre un des mots de "lieu_du_client".
//   À la place : une vraie photo du client, sinon une carte ou un croquis dessiné en code, et la demande de photos dans le README.
// - Assemblage : consigne du rôle + format (emplacements.json : ratio, et 1168×784 ou 784×1168 à demander à Grok) + zone de texte
//   + style de l'activité + interdits de l'activité + pièges repérés dans la scène (mains, écrans, mécanismes…) + interdits communs.
// - Écrit le .docx (mode d'emploi, récapitulatif, une fiche par image, groupées par page) et grok-consignes.json à côté du plan,
//   que verifier-grok.mjs relit pour corriger une consigne.
import fs from 'node:fs';
import path from 'node:path';
import { ICI, DONNEES, args, lireJson, ecrireJson } from './commun.mjs';
import { ecrireDocx } from './docx.mjs';

const { pos, opts } = args();
if (!pos[0] || typeof opts.activite !== 'string') {
  console.error('usage : node images/grok.mjs plan-images.json --activite <activité> --direction direction.json --sortie client-images-grok.docx');
  process.exit(1);
}
const fPlan = path.resolve(pos[0]);
const plan = lireJson(fPlan);
if (!Array.isArray(plan)) { console.error(`plan illisible : ${fPlan}`); process.exit(1); }
const sansAccent = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const fGabarit = path.join(DONNEES, 'gabarits-grok', `${sansAccent(opts.activite)}.json`);
if (!fs.existsSync(fGabarit)) {
  console.error(`activité inconnue : ${opts.activite}. Choix : ${fs.readdirSync(path.join(DONNEES, 'gabarits-grok')).filter(f => f.endsWith('.json') && f !== 'commun.json').map(f => f.replace('.json', '')).join(', ')}`);
  process.exit(1);
}
const G = lireJson(fGabarit), C = lireJson(path.join(DONNEES, 'gabarits-grok', 'commun.json')), EMPL = lireJson(path.join(DONNEES, 'emplacements.json'), {});
const direction = typeof opts.direction === 'string' ? lireJson(path.resolve(opts.direction), null) : {};
if (direction === null) { console.error(`direction illisible : ${opts.direction}`); process.exit(1); }
const client = typeof opts.client === 'string' ? opts.client : direction.client || path.basename(path.dirname(fPlan));
const sortie = path.resolve(typeof opts.sortie === 'string' ? opts.sortie : `${client.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-images-grok.docx`);

const dansGrok = s => s && /(^|\/)grok\//.test(s);
const existe = s => fs.existsSync(path.resolve(path.dirname(fPlan), s)) || fs.existsSync(path.resolve(path.dirname(fPlan), s).replace(/\.[^.]+$/, '') + '.webp');
const ROLE_GABARIT = { ouverture: 'ouverture', 'section-fond': 'section-fond', '404': '404', portrait: 'portrait-generique' };
const PRIORITE = { ouverture: 'Indispensable', 'section-fond': 'Indispensable', '404': 'Conseillée' };
// Pièges repérés dans la scène : la parade de commun.json est ajoutée à la consigne. Mots entiers seulement (4 décembre 2026) : « man »
// se trouvait dans « many », « manual » et « romantic », « phone » dans « microphone » et « saxophone », « engine » dans « engineer »,
// « river » dans « driver », et la consigne recevait la parade d'un piège que la scène n'avait pas.
const PIEGES = [[/\bhands?\b(?!-)|\bfingers?\b|\bholding\b|\bkneading\b|\bshaping\b/i, 'mains en trop'], [/\b(screens?|laptops?|(?:smart)?phones?|tablets?|monitors?)\b/i, 'écrans'],
  [/\bscaffold(?:s|ing)?\b/i, 'échafaudages et chantiers'], [/\b(car|van|truck|bus|vehicle|bike|bicycle|motorbike)s?\b/i, 'véhicules'],
  [/\b(brakes?|chains?|gears?|engines?|mechanisms?|valves?|gauges?|bindings?|derailleurs?|hinges?|clockwork)\b/i, 'mécanismes'], [/\b(book|page|notebook|sign|label|letter|poster|map|menu)s?\b/i, 'texte parasite'],
  [/\b(child|children|kid|kids)\b/i, 'enfants'], [/\b(people|persons?|(?:crafts|fisher|work|business|sales)?(?:wo)?m[ae]n|surfers?|riders?|crowds?|groups?)\b/i, 'visages']];
const PAYSAGE = /\b(landscapes?|beach(?:es)?|coast(?:line)?s?|shores?|dunes?|mountains?|forests?|valleys?|countryside|fields?|lakes?|rivers?|sea|seaside)\b/i;
// La parade « paysage qui dérive » n'exclut jamais ce que la scène demande : un lac de montagne recevait « no high mountains ».
const CONTRAIRES = [[/no tea plantation/i, /\btea\b/i], [/no rice terraces/i, /\brice\b|\bterraces?\b/i], [/no high mountains/i, /\bmountains?\b|\balp(?:s|ine)?\b|\bpeaks?\b|\bsummits?\b/i],
  [/no tropical vegetation/i, /\btropical\b|\bpalms?\b|\bjungle\b/i], [/no power lines/i, /\bpower lines?\b/i], [/no pylons/i, /\bpylons?\b/i], [/no modern buildings/i, /\bmodern (?:buildings?|architecture|houses?)\b/i]];
const sansContradiction = (texte, scene) => CONTRAIRES.reduce((t, [interdit, demande]) => (demande.test(scene) ? t.replace(new RegExp(`,?\\s*${interdit.source}`, 'i'), '') : t), texte).replace(/:\s*,\s*/, ': ');
const parade = sujet => C.pieges.find(p => p.sujet === sujet)?.parade;

const manque = new Set();
const remplir = t => t.replace(/\{(\w+)\}/g, (m, k) => {
  const v = k === 'sujet' ? remplir.sujet : direction[k];
  if (!v) { manque.add(k); return m; }
  return v;
});
const phrase = s => { s = String(s || '').trim(); if (!s) return ''; s = s[0].toUpperCase() + s.slice(1); return /[.!?]$/.test(s) ? s : `${s}.`; };

function consigne(e, cible, mobile) {
  const role = e.role || 'galerie';
  const gab = e.gabarit || ROLE_GABARIT[role] || 'scene-metier';
  const r = G.roles[gab];
  if (!r) throw new Error(`rôle de gabarit inconnu : ${gab}`);
  remplir.sujet = e.scene || direction.sujet || '';
  if (r.consigne.includes('{sujet}') && !remplir.sujet && !e.consigne_scene) throw new Error(`${e.nom} : champ scene (anglais) manquant pour le gabarit ${gab}`);
  const ratio = mobile ? (typeof e.mobile === 'string' ? e.mobile : EMPL[role]?.mobile || '9:16') : (e.ratio || EMPL[role]?.ratio || '3:2');
  const [a, b] = ratio.split(':').map(Number);
  const grok = a >= b ? '1168×784' : '784×1168';
  const recadre = Math.abs(a / b - (a >= b ? 1.5 : 1 / 1.5)) > 0.05;
  const zone = mobile ? 'telephone' : (e.zone_texte === true ? 'haut' : e.zone_texte) || (['ouverture', 'section-fond', '404'].includes(role) ? 'haut' : null);
  const format = [C.formats[ratio] || `aspect ratio ${ratio}`, recadre ? 'main subject well inside the central area with generous margins on every side, so the image can be cropped' : '', zone ? C.zone_texte[zone] : ''].filter(Boolean).join(', ');
  // On cherche les pièges dans ce que l'image montre, pas dans ce qu'elle exclut (« no cars, no hands »).
  const scene = `${e.scene || ''}, ${e.consigne_scene || remplir(r.consigne)}`.replace(/\b(no|without|nothing|never|not)\b[^,.;]*/gi, '');
  const paysage = gab === 'lieu' || gab === 'ouverture' ? PAYSAGE.test(scene) : false;
  const pieges = [...new Set([...PIEGES.filter(([re]) => re.test(scene)).map(([, p]) => p), ...(paysage ? ['paysage qui dérive'] : []), ...(e.pieges || [])])];
  // Une scène fournie quand le gabarit n'a pas de {sujet} remplace la scène du gabarit (le reste de la consigne est gardé).
  let base = e.consigne_scene || (r.consigne.includes('{sujet}') || !e.scene ? remplir(r.consigne) : e.scene);
  base = base.replace(/\b(\w+)\s+\1\b/gi, '$1');                  // « hands hands » quand la scène reprend le mot du gabarit
  const texte = [base, format, remplir(G.style), G.interdits, ...pieges.map(p => (p === 'paysage qui dérive' ? sansContradiction(remplir(parade(p) || ''), scene) : remplir(parade(p) || ''))), C.interdits_toujours].map(phrase).filter(Boolean).join(' ');
  return { gabarit: gab, ratio, grok, consigne: texte.replace(/\s+/g, ' '), pieges };
}

/* Lieux réels : rien n'est demandé à Grok pour eux. */
const lieuxReels = (Array.isArray(direction.lieux_reels) ? direction.lieux_reels : []).map(String).filter((x) => x.trim().length > 2);
const nomme = (texte, lieu) => new RegExp(`(^|[^a-z0-9])${sansAccent(lieu).replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/[\s'’-]+/g, "[\\s'’-]+")}([^a-z0-9]|$)`).test(sansAccent(String(texte || '')));
const lieuDuClient = (Array.isArray(direction.lieu_du_client) ? direction.lieu_du_client : []).map(String).filter((x) => x.trim().length > 2);
const refus = [];
for (const e of plan) {
  if (!dansGrok(e.source) && !dansGrok(e.source_mobile)) continue;
  if (e.lieu_reel) refus.push(`${e.nom} : "lieu_reel" (${e.lieu_reel}) sur une image à générer`);
  else if (e.photo_du_lieu) refus.push(`${e.nom} : "photo_du_lieu" sur une image à générer (c'est une vraie photo du client, ou rien)`);
  else {
    const l = lieuxReels.find((x) => nomme(e.emplacement, x) || nomme(e.alt, x));
    // Ce que l'image montre, pas ce qu'elle exclut (« no pool, no terrace »).
    const montre = `${e.scene || ''}, ${e.consigne_scene || ''}`.replace(/\b(no|without|nothing|never|not)\b[^,.;]*/gi, '');
    const c = l ? null : lieuDuClient.find((x) => nomme(montre, x) || nomme(e.alt, x));
    if (l) refus.push(`${e.nom} : son emplacement nomme un lieu réel (« ${l} » dans « ${e.emplacement || e.alt} »)`);
    else if (c) refus.push(`${e.nom} : l'image montrerait le lieu du client ou son équipement (« ${c} »)`);
  }
}
if (refus.length) {
  console.error(`REFUSÉ : ${refus.length} image(s) générée(s) pour un lieu réel nommé ou pour le lieu du client.\n   ${refus.join('\n   ')}\nÀ la place : une vraie photo du client, sinon une carte ou un croquis dessiné en code (source en .svg dans le plan), et la demande de photos dans le README. Une image d'ambiance sans nom de lieu (matière, lumière, objet) reste possible ailleurs.`);
  process.exit(1);
}
if ((!Array.isArray(direction.lieux_reels) || !Array.isArray(direction.lieu_du_client)) && plan.some((e) => dansGrok(e.source)))
  console.log('A REGARDER : direction.json sans "lieux_reels" ou sans "lieu_du_client" : y lister les lieux réels nommés sur le site (villes, sites, monuments) et, si le client loue, vend ou fait visiter un lieu, ce lieu et son équipement ; une liste vide ([]) s\'il n\'y en a pas. Sans ces listes, le contrôle des lieux ne tourne pas.');

const images = [];
for (const e of plan) {
  for (const [src, mobile] of [[e.source, false], [e.source_mobile, true]]) {
    if (!dansGrok(src) || (!opts.tout && existe(src))) continue;
    if (mobile && !e.mobile) continue;
    const c = consigne(e, null, mobile);
    images.push({ nom: e.nom, fichier: path.basename(src), page: e.page || 'Accueil', emplacement: `${e.emplacement || e.role}${mobile ? ' (téléphone)' : e.source_mobile ? ' (ordinateur)' : ''}`,
      role: e.role, format: c.ratio, grok: c.grok, priorite: e.priorite || PRIORITE[e.role] || 'Conseillée', gabarit: c.gabarit, pieges: c.pieges, consigne: c.consigne });
  }
}
if (manque.size) { console.error(`variables manquantes dans ${opts.direction || 'direction.json'} : ${[...manque].join(', ')}`); process.exit(1); }
if (!images.length) { console.log('Aucune image Grok à demander : toutes les sources grok/ du plan existent déjà (--tout pour tout refaire).'); process.exit(0); }

// Document : même structure que les documents Grok de la skill.
const ordre = { Indispensable: 0, 'Conseillée': 1, Facultative: 2 };
const compte = p => images.filter(i => i.priorite === p).length;
const date = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
const zipNom = `${client.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}-grok.zip`;
const blocs = [
  { t: 'titre', texte: `${client} — images à créer avec Grok` },
  { t: 'sous-titre', texte: `Maquette v1${direction.nom ? ` · direction « ${direction.nom} »` : ''} · ${images.length} images · ${date}` },
  { t: 'h1', texte: 'Mode d\'emploi' },
  { t: 'puce', texte: 'Copiez la consigne entière (le bloc beige) dans Grok et choisissez le format indiqué : selon sa version, Grok rend du **1792×1008** ou du **1728×1152** (paysage), du **1008×1792** ou du **1152×1728** (portrait), ou du **1168×784** et du **784×1168** ; tous conviennent, le recadrage au format final est fait ensuite.' },
  { t: 'puce', texte: 'Lancez une nouvelle génération pour chaque image (ne repartez pas d\'un résultat précédent), faites deux ou trois versions et gardez la meilleure : aucun visage reconnaissable, aucun texte, aucun logo.' },
  { t: 'puce', texte: 'Regardez en taille réelle les mains, les outils et les mécanismes avant de garder une image.' },
  { t: 'puce', texte: 'Nommez chaque image exactement comme indiqué (l\'extension .jpg, .png ou .webp n\'a pas d\'importance).' },
  { t: 'puce', texte: `Mettez-les toutes dans un seul zip, **${zipNom}**, et envoyez-le dans la conversation.` },
  { t: 'h1', texte: 'Priorités' },
  { t: 'puce', texte: `**Indispensable (${compte('Indispensable')})** : nécessaire pour la v1.` },
  { t: 'puce', texte: `**Conseillée (${compte('Conseillée')})** : améliore nettement la maquette ; certaines deviendront inutiles si une photo du site convient mieux.` },
  { t: 'puce', texte: `**Facultative (${compte('Facultative')})** : à faire si vous avez le temps ; sinon un visuel dessiné en code la remplace.` },
  { t: 'p', texte: `Chaque image générée portera sur le site la mention « Illustration générée ». Aucune ne sera présentée comme une vraie photo ${G.activite === 'restauration' ? 'd\'un plat ou d\'une salle' : 'd\'un lieu, d\'un produit ou d\'une personne'} ${/^[aeiouyàâéèêîôûh]/i.test(client) ? 'd\'' : 'de '}${client}.` },
  { t: 'h1', texte: 'Style commun (déjà inclus dans chaque consigne)' },
  { t: 'encadre', texte: [remplir(G.style), G.interdits, C.interdits_toujours].map(phrase).join(' ') },
  { t: 'h1', texte: 'Récapitulatif' },
  { t: 'tableau', lignes: [['N°', 'Fichier', 'Page · emplacement', 'Format', 'Grok', 'Priorité'], ...images.map((i, k) => [String(k + 1), i.fichier, `${i.page} · ${i.emplacement}`, i.format, i.grok, i.priorite])] },
];
let n = 0;
for (const page of [...new Set(images.map(i => i.page))]) {
  blocs.push({ t: 'h1', texte: page });
  for (const i of images.filter(x => x.page === page)) {
    n = images.indexOf(i) + 1;
    blocs.push({ t: 'h2', texte: `${n}. ${i.fichier}` },
      { t: 'p', texte: `Page et emplacement : ${i.page}, ${i.emplacement}` },
      { t: 'p', texte: `Format : ${i.format} (demander ${i.grok} à Grok)     Priorité : ${i.priorite}` },
      { t: 'encadre', texte: i.consigne });
  }
}
ecrireDocx(sortie, `${client} — images Grok`, blocs);
// Fusion avec les consignes déjà écrites : une régénération partielle (quelques images renommées en -v2) ne fait pas
// oublier les consignes des autres images du plan, sinon verifier-grok les déclare à tort « à régénérer » (ratio).
const fConsignes = path.join(path.dirname(fPlan), 'grok-consignes.json');
const duPlan = new Set(plan.flatMap(e => [e.source, e.source_mobile]).filter(Boolean).map(s => path.basename(s)));
const anciennes = (lireJson(fConsignes, { images: [] }).images || []).filter(i => duPlan.has(i.fichier) && !images.some(n => n.fichier === i.fichier));
ecrireJson(fConsignes, { client, activite: G.activite, direction: direction.nom || null, date: new Date().toISOString(), images: [...anciennes, ...images] });
for (const i of images) console.log(`${i.priorite.padEnd(13)} ${i.fichier.padEnd(34)} ${i.format.padEnd(5)} ${i.grok}  ${i.gabarit}${i.pieges.length ? ` (pièges : ${i.pieges.join(', ')})` : ''}`);
console.log(`\n${images.length} consignes (${compte('Indispensable')} indispensables). Document : ${sortie}`);
console.log(`Consignes pour verifier-grok : ${path.join(path.dirname(fPlan), 'grok-consignes.json')}`);
