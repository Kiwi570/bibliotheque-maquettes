// Polices de qualité pour les titres et le texte des maquettes, et tirage de trois polices de titres pour un projet.
//   node outils/polices.mjs                      la liste entière, rangée par ton
//   node outils/polices.mjs --ton chaleureux     les polices de titres de ce ton (--ton répétable)
//   node outils/polices.mjs --md                 la même liste en Markdown (polices.md à la racine de la bibliothèque)
// Le tirage pour un projet se lit dans outils/diversite.mjs (--ton, --depot), qui retire les polices des dernières maquettes.
//
// Pourquoi (7 décembre 2026, skill v11.2.4). Les deux maquettes du jour (Naturomana, Provence Villa Aix) ont pris le même couple,
// Fraunces et Figtree : le plus fréquent de la bibliothèque (19 fiches sur 215 ; Fraunces en titres sur 64). Seules 45 polices de
// titres avaient servi en 215 maquettes. L'outil ne se contente pas de « peu vues » : il tire dans cette liste, choisie pour la
// qualité du dessin et rangée par ton (les sept tons de taxonomie.json), puis écarte les polices des dix dernières maquettes.
//
// D'où vient la liste. Écrite par Claude d'après ce qu'il sait de ces polices : leur dessin, leur usage, leur ton. C'est un
// jugement, pas une mesure : l'utilisateur retire ou ajoute ce qu'il veut (une ligne par police). Ce qui est vérifié, le
// 7 décembre 2026, sur les fichiers du dépôt GitHub google/fonts (licences libres OFL, Apache ou UFL, donc hébergeables avec le
// site, et présentes dans fontsource) : la police existe, elle a les lettres du français (é è ê ë à â ç î ï ô ù û ü ÿ œ æ, leurs
// capitales, ’ « » € … – —), ses graisses et son italique sont ceux écrits ici. Trois candidates ont été retirées pour un signe
// manquant (Prata : « … » ; Italiana : « œ » et « € » ; Orbitron : les guillemets français).
// L'espace fine insécable (U+202F), que le socle pose dans les milliers (« 1 700 € »), manque à 61 de ces 70 polices de titres
// (toutes ont l'espace insécable ordinaire) : ce n'est pas un critère de choix, le générateur du socle v11.2.4 y pourvoit
// pour chaque police du projet et l'audit vérifie le résultat.
// « graisses » : [mini, maxi] pour une police variable, sinon la liste des graisses. Une police à un seul gras ne sert qu'aux titres.
// Fraunces reste dans la liste : huit favorites sur vingt-deux l'ont en titres. Ce n'est pas la police qui gêne, c'est sa répétition.
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

export const TONS = ['chaleureux', 'doux', 'sobre', 'énergique', 'luxueux', 'ludique', 'froid'];
export const POLICES_TITRES = [
  { nom: "Fraunces", classe: "serif", genre: "serif douce", tons: ["chaleureux", "doux", "luxueux"], graisses: [100, 900], variable: true, italique: true, note: "Ronde et vivante, belle italique. Police de titres de 8 favorites." },
  { nom: "Newsreader", classe: "serif", genre: "serif de presse", tons: ["sobre", "chaleureux"], graisses: [200, 800], variable: true, italique: true, note: "Sérieuse et lisible, pour un cabinet, un média, un artisan établi." },
  { nom: "Gloock", classe: "serif", genre: "serif contrastée", tons: ["luxueux", "chaleureux"], graisses: [400], variable: false, italique: false, note: "Grasse et contrastée, pour de très grands titres. Pas d'italique." },
  { nom: "Young Serif", classe: "serif", genre: "serif trapue", tons: ["chaleureux", "ludique"], graisses: [400], variable: false, italique: false, note: "Ronde et généreuse, un seul gras. Commerce de bouche, artisanat." },
  { nom: "Instrument Serif", classe: "serif", genre: "serif étroite", tons: ["luxueux", "sobre", "chaleureux"], graisses: [400], variable: false, italique: true, note: "Étroite et élégante, une italique marquée. Un seul gras." },
  { nom: "DM Serif Display", classe: "serif", genre: "serif contrastée", tons: ["luxueux", "chaleureux"], graisses: [400], variable: false, italique: true, note: "Contrastée, pour titres d'affiche. Un seul gras, avec italique." },
  { nom: "Playfair Display", classe: "serif", genre: "didone", tons: ["luxueux"], graisses: [400, 900], variable: true, italique: true, note: "Classique du luxe et de l'édition, italique très dessinée." },
  { nom: "Bodoni Moda", classe: "serif", genre: "didone", tons: ["luxueux", "froid"], graisses: [400, 900], variable: true, italique: true, note: "Mode, joaillerie, galerie. Pleins et déliés très marqués." },
  { nom: "Cormorant Garamond", classe: "serif", genre: "garalde fine", tons: ["luxueux", "doux"], graisses: [300, 700], variable: true, italique: true, note: "Très fine en grand : domaines, mariages, art. À éviter en petit." },
  { nom: "EB Garamond", classe: "serif", genre: "garalde classique", tons: ["sobre", "luxueux"], graisses: [400, 800], variable: true, italique: true, note: "Livre ancien, patrimoine, vin, notaire." },
  { nom: "Castoro", classe: "serif", genre: "serif robuste", tons: ["chaleureux", "sobre"], graisses: [400, 700], variable: true, italique: true, note: "Solide, avec italique. Un seul gras." },
  { nom: "Literata", classe: "serif", genre: "serif de livre", tons: ["sobre", "doux"], graisses: [200, 900], variable: true, italique: true, note: "Faite pour lire : édition, formation, thérapie." },
  { nom: "Spectral", classe: "serif", genre: "serif fine", tons: ["doux", "luxueux", "sobre"], graisses: [200, 300, 400, 500, 600, 700, 800], variable: false, italique: true, note: "Fine et calme : bien-être, édition, conseil." },
  { nom: "Alegreya", classe: "serif", genre: "serif littéraire", tons: ["chaleureux"], graisses: [400, 900], variable: true, italique: true, note: "Vivante, un peu calligraphiée : librairie, auteur, terroir." },
  { nom: "Petrona", classe: "serif", genre: "serif douce", tons: ["doux", "chaleureux"], graisses: [100, 900], variable: true, italique: true, note: "Ronde et calme, avec italique." },
  { nom: "Besley", classe: "serif", genre: "clarendon", tons: ["chaleureux", "énergique"], graisses: [400, 900], variable: true, italique: true, note: "Empattements épais du XIXe siècle : atelier, brasserie, quincaillerie." },
  { nom: "Bitter", classe: "serif", genre: "égyptienne", tons: ["chaleureux", "sobre"], graisses: [100, 900], variable: true, italique: true, note: "Empattements carrés, lisible : bâtiment, artisan, association." },
  { nom: "Zilla Slab", classe: "serif", genre: "égyptienne", tons: ["sobre", "froid", "énergique"], graisses: [300, 400, 500, 600, 700], variable: false, italique: true, note: "Carrée et technique : industrie, numérique." },
  { nom: "Caprasimo", classe: "sans", genre: "grasse ronde", tons: ["ludique", "chaleureux"], graisses: [400], variable: false, italique: false, note: "Affiche de vacances des années 70. Un seul gras." },
  { nom: "Marcellus", classe: "serif", genre: "capitales romaines", tons: ["luxueux", "sobre"], graisses: [400], variable: false, italique: false, note: "Inscription romaine : hôtel, domaine, patrimoine. Un seul gras." },
  { nom: "Cinzel", classe: "serif", genre: "capitales romaines", tons: ["luxueux"], graisses: [400, 900], variable: true, italique: false, note: "Capitales seulement : château, joaillerie, cinéma." },
  { nom: "Libre Caslon Display", classe: "serif", genre: "serif classique", tons: ["luxueux", "sobre"], graisses: [400], variable: false, italique: false, note: "Caslon pour grands titres. Un seul gras." },
  { nom: "Libre Baskerville", classe: "serif", genre: "serif classique", tons: ["sobre"], graisses: [400, 700], variable: true, italique: true, note: "Baskerville large et sûre : droit, finance, institution." },
  { nom: "Vollkorn", classe: "serif", genre: "serif solide", tons: ["chaleureux", "sobre"], graisses: [400, 900], variable: true, italique: true, note: "Dense et chaleureuse, belle en gras." },
  { nom: "Hedvig Letters Serif", classe: "serif", genre: "serif moderne", tons: ["sobre", "doux"], graisses: [400], variable: true, italique: false, note: "Récente, calme et nette. Un seul gras." },
  { nom: "Ibarra Real Nova", classe: "serif", genre: "serif historique", tons: ["luxueux", "chaleureux"], graisses: [400, 700], variable: true, italique: true, note: "Caractère espagnol du XVIIIe : vin, hôtel, table." },
  { nom: "Sorts Mill Goudy", classe: "serif", genre: "serif ancienne", tons: ["doux", "luxueux"], graisses: [400], variable: false, italique: true, note: "Goudy : douce et ancienne. Un seul gras, avec italique." },
  { nom: "Noto Serif Display", classe: "serif", genre: "serif contrastée", tons: ["luxueux", "sobre"], graisses: [100, 900], variable: true, italique: true, note: "Fine et contrastée, beaucoup de graisses." },
  { nom: "Brygada 1918", classe: "serif", genre: "serif historique", tons: ["sobre", "chaleureux"], graisses: [400, 700], variable: true, italique: true, note: "Caractère polonais de 1918, original sans être voyant." },
  { nom: "Gilda Display", classe: "serif", genre: "serif fine", tons: ["luxueux", "doux"], graisses: [400], variable: false, italique: false, note: "Élégante et calme. Un seul gras." },
  { nom: "Archivo", classe: "sans", genre: "grotesque", tons: ["énergique", "sobre", "froid"], graisses: [100, 900], variable: true, italique: true, note: "Largeur réglable, du serré au très large : sport, bâtiment, industrie." },
  { nom: "Bricolage Grotesque", classe: "sans", genre: "grotesque expressive", tons: ["énergique", "ludique", "chaleureux"], graisses: [200, 800], variable: true, italique: false, note: "Formes un peu tordues, très vivante en gras." },
  { nom: "Space Grotesk", classe: "sans", genre: "grotesque technique", tons: ["froid", "énergique"], graisses: [300, 700], variable: true, italique: false, note: "Détails géométriques : numérique, studio." },
  { nom: "Syne", classe: "sans", genre: "large expressive", tons: ["énergique", "froid"], graisses: [400, 800], variable: true, italique: false, note: "Très large en gras : culture, musique, création." },
  { nom: "Unbounded", classe: "sans", genre: "large arrondie", tons: ["froid", "énergique", "ludique"], graisses: [200, 900], variable: true, italique: false, note: "Large et ronde : numérique, événement." },
  { nom: "Big Shoulders Display", classe: "sans", genre: "étroite industrielle", tons: ["énergique"], graisses: [100, 900], variable: true, italique: false, note: "Capitales d'enseigne de Chicago : sport, atelier, garage." },
  { nom: "Anton", classe: "sans", genre: "étroite grasse", tons: ["énergique"], graisses: [400], variable: false, italique: false, note: "Titre de presse sportive. Un seul gras." },
  { nom: "Bebas Neue", classe: "sans", genre: "capitales étroites", tons: ["énergique"], graisses: [400], variable: false, italique: false, note: "Capitales seulement. Un seul gras." },
  { nom: "Barlow Condensed", classe: "sans", genre: "étroite", tons: ["énergique", "sobre"], graisses: [100, 200, 300, 400, 500, 600, 700, 800, 900], variable: false, italique: true, note: "Plaque d'immatriculation : sport, auto, bâtiment." },
  { nom: "League Spartan", classe: "sans", genre: "géométrique grasse", tons: ["énergique"], graisses: [100, 900], variable: true, italique: false, note: "Géométrique, forte en gras." },
  { nom: "Outfit", classe: "sans", genre: "géométrique", tons: ["froid", "sobre", "doux"], graisses: [100, 900], variable: true, italique: false, note: "Ronde et nette." },
  { nom: "Plus Jakarta Sans", classe: "sans", genre: "géométrique douce", tons: ["sobre", "doux"], graisses: [200, 800], variable: true, italique: true, note: "Nette et amicale." },
  { nom: "Epilogue", classe: "sans", genre: "grotesque", tons: ["énergique", "sobre"], graisses: [100, 900], variable: true, italique: true, note: "Du caractère en gras, avec italique." },
  { nom: "Familjen Grotesk", classe: "sans", genre: "grotesque", tons: ["sobre", "chaleureux"], graisses: [400, 700], variable: true, italique: true, note: "Grotesque suédoise, un peu ronde." },
  { nom: "Schibsted Grotesk", classe: "sans", genre: "grotesque de presse", tons: ["sobre"], graisses: [400, 900], variable: true, italique: true, note: "Média, institution." },
  { nom: "Instrument Sans", classe: "sans", genre: "grotesque", tons: ["sobre", "énergique"], graisses: [400, 700], variable: true, italique: true, note: "Nette, largeur réglable." },
  { nom: "Geist", classe: "sans", genre: "grotesque technique", tons: ["froid", "sobre"], graisses: [100, 900], variable: true, italique: true, note: "Numérique, logiciel." },
  { nom: "Inter Tight", classe: "sans", genre: "grotesque serrée", tons: ["sobre", "froid"], graisses: [100, 900], variable: true, italique: true, note: "Inter resserrée pour les titres." },
  { nom: "Red Hat Display", classe: "sans", genre: "géométrique", tons: ["énergique", "sobre"], graisses: [300, 900], variable: true, italique: true, note: "Forte en gras, lisible." },
  { nom: "Lexend", classe: "sans", genre: "lisible", tons: ["doux", "sobre"], graisses: [100, 900], variable: true, italique: false, note: "Dessinée pour la lecture facile : santé, école, association." },
  { nom: "Rubik", classe: "sans", genre: "arrondie", tons: ["ludique"], graisses: [300, 900], variable: true, italique: true, note: "Coins arrondis : enfants, loisirs." },
  { nom: "Nunito", classe: "sans", genre: "arrondie", tons: ["ludique"], graisses: [200, 1000], variable: true, italique: true, note: "Bouts ronds : petite enfance, bien-être." },
  { nom: "Fredoka", classe: "sans", genre: "arrondie grasse", tons: ["ludique"], graisses: [300, 700], variable: true, italique: false, note: "Très ronde : jeux, enfants." },
  { nom: "Baloo 2", classe: "sans", genre: "arrondie grasse", tons: ["ludique"], graisses: [400, 800], variable: true, italique: false, note: "Ronde et joyeuse." },
  { nom: "Chivo", classe: "sans", genre: "grotesque", tons: ["énergique", "sobre"], graisses: [100, 900], variable: true, italique: true, note: "Presse, sport ; très grasse disponible." },
  { nom: "Darker Grotesque", classe: "sans", genre: "grotesque contrastée", tons: ["sobre", "froid", "luxueux"], graisses: [300, 900], variable: true, italique: false, note: "Fine et contrastée : mode, architecture." },
  { nom: "Jost", classe: "sans", genre: "géométrique 1920", tons: ["sobre", "luxueux"], graisses: [100, 900], variable: true, italique: true, note: "Dans l'esprit de Futura." },
  { nom: "Josefin Sans", classe: "sans", genre: "géométrique ancienne", tons: ["luxueux", "doux"], graisses: [100, 700], variable: true, italique: true, note: "Élégante, années 20 : salon, boutique, mariage." },
  { nom: "Tenor Sans", classe: "sans", genre: "humaniste fine", tons: ["luxueux", "doux"], graisses: [400], variable: false, italique: false, note: "Fine et calme. Un seul gras." },
  { nom: "Saira Condensed", classe: "sans", genre: "étroite technique", tons: ["énergique", "froid"], graisses: [100, 200, 300, 400, 500, 600, 700, 800, 900], variable: false, italique: false, note: "Sport mécanique, technique." },
  { nom: "Antonio", classe: "sans", genre: "étroite fine", tons: ["énergique", "sobre"], graisses: [100, 700], variable: true, italique: false, note: "Étroite raffinée, du fin au gras." },
  { nom: "Gabarito", classe: "sans", genre: "géométrique amicale", tons: ["ludique", "énergique"], graisses: [400, 900], variable: true, italique: false, note: "Récente, ronde et franche." },
  { nom: "Host Grotesk", classe: "sans", genre: "grotesque", tons: ["sobre", "froid"], graisses: [300, 800], variable: true, italique: true, note: "Récente, nette." },
  { nom: "Funnel Display", classe: "sans", genre: "grotesque de titres", tons: ["énergique", "froid"], graisses: [300, 800], variable: true, italique: false, note: "Récente, détails marqués." },
  { nom: "Parkinsans", classe: "sans", genre: "grotesque expressive", tons: ["ludique", "chaleureux"], graisses: [300, 800], variable: true, italique: false, note: "Récente, joyeuse sans être enfantine." },
  { nom: "Anybody", classe: "sans", genre: "largeur variable", tons: ["énergique", "ludique"], graisses: [100, 900], variable: true, italique: true, note: "De très étroite à très large." },
  { nom: "Radio Canada Big", classe: "sans", genre: "humaniste de titres", tons: ["sobre", "chaleureux"], graisses: [400, 700], variable: true, italique: true, note: "Faite pour les grands titres d'un média public." },
  { nom: "Sofia Sans Condensed", classe: "sans", genre: "étroite", tons: ["énergique", "sobre"], graisses: [1, 1000], variable: true, italique: true, note: "Étroite moderne, beaucoup de graisses." },
  { nom: "Ysabeau", classe: "sans", genre: "humaniste", tons: ["luxueux", "doux", "sobre"], graisses: [1, 1000], variable: true, italique: true, note: "Garamond sans empattements : soin, culture." },
  { nom: "Mona Sans", classe: "sans", genre: "grotesque large", tons: ["froid", "énergique"], graisses: [200, 900], variable: true, italique: true, note: "Largeur réglable, numérique." },
];
// Polices de texte : sobres, lisibles à 16 px, avec les graisses qu'il faut pour un site.
export const POLICES_TEXTE = [
  { nom: "Figtree", classe: "sans", tons: ["chaleureux", "doux", "ludique"], italique: true },
  { nom: "Instrument Sans", classe: "sans", tons: ["sobre", "énergique", "luxueux"], italique: true },
  { nom: "Hanken Grotesk", classe: "sans", tons: ["sobre", "chaleureux", "luxueux"], italique: true },
  { nom: "Manrope", classe: "sans", tons: ["froid", "luxueux", "énergique", "sobre"], italique: false },
  { nom: "DM Sans", classe: "sans", tons: ["chaleureux", "doux", "ludique"], italique: true },
  { nom: "Albert Sans", classe: "sans", tons: ["chaleureux", "doux", "luxueux"], italique: true },
  { nom: "Schibsted Grotesk", classe: "sans", tons: ["sobre", "énergique"], italique: true },
  { nom: "Inter", classe: "sans", tons: ["froid", "sobre", "énergique"], italique: true },
  { nom: "Source Sans 3", classe: "sans", tons: ["sobre"], italique: true },
  { nom: "Work Sans", classe: "sans", tons: ["sobre", "chaleureux"], italique: true },
  { nom: "Public Sans", classe: "sans", tons: ["sobre", "froid"], italique: true },
  { nom: "Karla", classe: "sans", tons: ["chaleureux", "doux", "ludique"], italique: true },
  { nom: "Atkinson Hyperlegible Next", classe: "sans", tons: ["sobre", "doux"], italique: true },
  { nom: "Outfit", classe: "sans", tons: ["froid", "doux"], italique: false },
  { nom: "Plus Jakarta Sans", classe: "sans", tons: ["doux", "sobre", "ludique"], italique: true },
  { nom: "Onest", classe: "sans", tons: ["sobre", "froid"], italique: false },
  { nom: "Rethink Sans", classe: "sans", tons: ["sobre", "froid", "énergique"], italique: true },
  { nom: "Geist", classe: "sans", tons: ["froid", "sobre"], italique: true },
  { nom: "IBM Plex Sans", classe: "sans", tons: ["froid", "sobre"], italique: true },
  { nom: "Nunito Sans", classe: "sans", tons: ["doux", "ludique", "chaleureux"], italique: true },
  { nom: "Libre Franklin", classe: "sans", tons: ["sobre", "énergique"], italique: true },
  { nom: "Mulish", classe: "sans", tons: ["chaleureux", "luxueux", "doux"], italique: true },
  { nom: "Red Hat Text", classe: "sans", tons: ["froid", "énergique", "sobre"], italique: true },
  { nom: "Be Vietnam Pro", classe: "sans", tons: ["chaleureux", "énergique"], italique: true },
  { nom: "Lato", classe: "sans", tons: ["chaleureux", "sobre"], italique: true },
  { nom: "Jost", classe: "sans", tons: ["luxueux", "sobre"], italique: true },
  { nom: "Barlow", classe: "sans", tons: ["énergique", "sobre"], italique: true },
  { nom: "Archivo", classe: "sans", tons: ["énergique", "sobre", "froid"], italique: true },
  { nom: "Source Serif 4", classe: "serif", tons: ["sobre"], italique: true },
  { nom: "Literata", classe: "serif", tons: ["sobre", "doux"], italique: true },
  { nom: "Newsreader", classe: "serif", tons: ["sobre", "chaleureux"], italique: true },
  { nom: "Lora", classe: "serif", tons: ["doux", "chaleureux"], italique: true },
  { nom: "Crimson Pro", classe: "serif", tons: ["sobre", "doux"], italique: true },
  { nom: "Spectral", classe: "serif", tons: ["doux", "luxueux"], italique: true },
  { nom: "IBM Plex Mono", classe: "mono", tons: ["froid", "énergique"], italique: true },
  { nom: "Inter Tight", classe: "sans", tons: ["froid", "sobre", "énergique"], italique: true },
];

/* Deux noms de la même police : « Archivo (étendu, 125 %) », « Archivo Expanded », « Big Shoulders » et « Big Shoulders Display ». */
export const racinePolice = (nom) => String(nom || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\(.*?\)/g, ' ').replace(/[,;].*$/, ' ')
  .replace(/\b(display|text|expanded|condensed|extra|semi|narrow|variable|large|etendu|wdth|\d+)\b/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim();
/* Tirage stable : le même nom de projet donne toujours le même ordre, deux projets menés ensemble n'ont pas le même. */
const hasard = (cle) => createHash('sha256').update(String(cle)).digest().readUInt32BE(0) / 4294967296;
/* Ordre tiré au sort pour ce projet ; « poids » avantage un élément sans le rendre certain (une police qui a deux des tons du
   client sort plus souvent en tête, pas toujours : sinon deux projets du même ton recevaient la même première police). */
const melanger = (l, cle, poids = () => 0) => l.map((e) => ({ e, k: hasard(cle + '|' + (e.nom || e)) + poids(e) })).sort((a, b) => b.k - a.k).map((x) => x.e);

/* Trois polices de titres pour un projet : dans le ton du client, jamais celles des dernières maquettes (interdites : des racines),
   de genres différents (une avec empattements et une sans, quand le ton a les deux), chacune avec une police de texte qui lui va.
   tropVues : polices de texte déjà sur quatre des dix dernières maquettes ou plus, proposées en dernier. */
export function proposerPolices({ tons = [], depot = '', interdites = [], tropVues = [], couples = [], nombre = 3 } = {}) {
  const veut = tons.filter((t) => TONS.includes(t)), non = new Set(interdites.map(racinePolice)), vues = new Set(tropVues.map(racinePolice));
  const dejaCouple = new Set(couples.map(([a, b]) => racinePolice(a) + '|' + racinePolice(b)));
  const accord = (p) => (veut.length ? p.tons.filter((t) => veut.includes(t)).length : 1);
  const libres = melanger(POLICES_TITRES.filter((p) => accord(p) > 0 && !non.has(racinePolice(p.nom))), depot + '|titres', (p) => 0.35 * (accord(p) - 1));
  const choix = [];
  // Une avec empattements et une sans, seulement quand le ton en a assez des deux : sinon les mêmes sortiraient à chaque projet.
  const deuxClasses = ['serif', 'sans'].every((c) => libres.filter((p) => p.classe === c).length >= 8);
  for (const passe of [1, 2, 3]) for (const p of libres) {
    if (choix.length >= nombre || choix.includes(p)) continue;
    if (passe === 1 && ((deuxClasses && choix.length === 1 && choix[0].classe === p.classe) || choix.some((c) => c.genre === p.genre))) continue;
    if (passe === 2 && choix.some((c) => c.genre === p.genre)) continue;
    choix.push(p);
  }
  const pris = new Set();
  const texteDe = (p) => {
    // Une police de titres qui a toutes les graisses, sans empattements, peut faire le texte elle-même.
    const va = (t) => (veut.length ? t.tons.filter((x) => veut.includes(x)).length : 0) + t.tons.filter((x) => p.tons.includes(x)).length * 0.5;
    const cands = melanger(POLICES_TEXTE.filter((t) => t.classe === 'sans' && va(t) > 0 && racinePolice(t.nom) !== racinePolice(p.nom) && !pris.has(t.nom)), depot + '|texte|' + p.nom,
      (t) => 0.3 * va(t) - (vues.has(racinePolice(t.nom)) ? 5 : 0) - (dejaCouple.has(racinePolice(p.nom) + '|' + racinePolice(t.nom)) ? 5 : 0));
    const t = cands[0]?.nom || null; if (t) pris.add(t); return t;
  };
  return choix.map((p, i) => ({ titres: p.nom, genre: p.genre, tons: p.tons, graisses: p.graisses, variable: p.variable, italique: p.italique, note: p.note, texte: texteDe(p) }));
}
export const graissesLisibles = (p) => (p.variable ? `variable ${p.graisses[0]} à ${p.graisses[1]}` : p.graisses.length === 1 ? 'un seul gras' : `${p.graisses.length} graisses`);

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const args = process.argv.slice(2), tons = [], md = args.includes('--md');
  for (let i = 0; i < args.length; i++) if (args[i] === '--ton') tons.push(String(args[++i] || ''));
  const inconnus = tons.filter((t) => !TONS.includes(t));
  if (inconnus.length) { console.error(`ton inconnu : ${inconnus.join(', ')} (tons : ${TONS.join(', ')})`); process.exit(1); }
  const L = [];
  if (md) L.push('# Polices de qualité pour les maquettes', '', `Liste lue par \`outils/diversite.mjs\` pour proposer trois polices de titres par projet. Elle se modifie dans \`outils/polices.mjs\` (une ligne par police), puis \`node outils/polices.mjs --md > polices.md\`. ${POLICES_TITRES.length} polices de titres, ${POLICES_TEXTE.length} polices de texte, toutes libres et présentes dans le dépôt google/fonts ; lettres du français, graisses et italique vérifiés le 7 décembre 2026. Le choix et les tons sont un jugement de Claude, à corriger librement.`, '');
  for (const ton of tons.length ? tons : TONS) {
    const l = POLICES_TITRES.filter((p) => p.tons.includes(ton));
    L.push(md ? `## Ton ${ton} (${l.length} polices de titres)` : `\nTon ${ton} : ${l.length} polices de titres`, ...(md ? ['', '| Police | Genre | Graisses | Italique | Pour quoi |', '|---|---|---|---|---|'] : []));
    for (const p of l) L.push(md ? `| ${p.nom} | ${p.genre} | ${graissesLisibles(p)} | ${p.italique ? 'oui' : 'non'} | ${p.note} |` : `  ${p.nom.padEnd(24)} ${p.genre.padEnd(24)} ${graissesLisibles(p).padEnd(20)} ${p.italique ? 'italique' : '        '}  ${p.note}`);
    if (md) L.push('');
  }
  if (!tons.length) {
    L.push(md ? '## Polices de texte' : '\nPolices de texte', ...(md ? ['', '| Police | Genre | Tons | Italique |', '|---|---|---|---|'] : []));
    for (const t of POLICES_TEXTE) L.push(md ? `| ${t.nom} | ${t.classe === 'serif' ? 'avec empattements' : t.classe === 'mono' ? 'chasse fixe' : 'sans empattements'} | ${t.tons.join(', ')} | ${t.italique ? 'oui' : 'non'} |` : `  ${t.nom.padEnd(28)} ${t.classe.padEnd(6)} ${t.tons.join(', ')}`);
  }
  process.stdout.write(L.join('\n') + '\n');
}
