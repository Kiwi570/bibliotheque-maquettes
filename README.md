# Bibliothèque des maquettes

Les maquettes déjà livrées, classées (fiches maquettes, fiches de sections, moments), et des modules de code testés, pour démarrer chaque nouvelle maquette client.
Règle d'or : on réutilise la mécanique, jamais l'identité (aucun texte, logo, photo, couleur ni police d'un client dans les modules). Une idée se transpose, elle ne se recopie pas.

Ce README est la référence pour les outils. Pour la démarche (ce qui est obligatoire ou non, les budgets, l'ordre des étapes), c'est la skill maquette-premium-client qui fait foi. Chaque outil décrit ses options en tête de son fichier. Réécrit le 4 décembre 2026 pour la skill v11.2.

## Au début d'un projet (Claude)

Lire `taxonomie.json` (les valeurs permises) et les fichiers de `lecons/` (il n'y reste que les leçons pas encore intégrées à la skill). Ne pas lire `index.json` en entier ni parcourir `medias/` : la recherche les remplace.

**Avant de nommer le dépôt d'une nouvelle maquette** : `node outils/nom-libre.mjs <nom>` répond LIBRE ou PRIS (fiche déjà dans la bibliothèque, dépôt GitHub existant) et montre les maquettes au nom ou au client proche. Deux fois en décembre 2026, une maquette a pris le nom d'une ancienne du même client, et son zip a été décompressé dans le dossier de l'ancienne.

1. **Les favorites** : `node outils/vitrine.mjs --favoris --activite … --metier "…" --depot <client>-maquette` écrit `_suivi/favoris.jpg`. Quatre favorites (`--nombre`), deux proches du client au plus, les autres tirées au sort pour ce projet. Pour chacune : l'accueil, **son moment en deux images** prises en cours de route, avec sa famille, sa forme et sa phrase à trois temps, puis l'ouverture et une section d'une page intérieure. C'est le niveau visé sur tout le site, jamais un modèle. La liste des favorites est dans `favoris.json` : `node outils/favori.mjs <nom> --pourquoi "…"` ajoute, `--retirer` retire, sans argument affiche.
2. **Les moments** : `node outils/chercher.mjs --moments --activite <activité> --metier "…"` montre cinq moments du catalogue (`moments.json`) : deux proches du métier, trois d'autres métiers. Deux des cinq au moins ne sont pas des scènes au défilement. En tête, la famille du moment des trois dernières maquettes, à ne pas refaire, et le nombre de scènes au défilement parmi les dix dernières : au moins une direction du projet propose un moment qui répond à la main, sur place, ou qui joue tout seul. `--max 8` pour en voir plus.
3. **La variété et les polices** : `node outils/diversite.mjs --ton <ton du client> --depot <client>-maquette` compte, sur les dix dernières maquettes, ce qui s'est répété : famille et forme du moment (en trois groupes : scène au défilement, à la main sur place, tout seul), fond dominant, traitement des titres, polices (titres, texte, couple), plan de l'accueil. « Trop semblable » : une même valeur sur plus de la moitié. La direction contre-pied part de là. **La police de titres des dix dernières maquettes est interdite** : l'outil les liste et propose trois polices de titres dans le ton du client, tirées de la liste de qualité (`outils/polices.mjs`, lisible dans `polices.md`), chacune avec une police de texte. `node outils/diversite.mjs --police "<titres>" --texte "<texte>"` dit LIBRE ou INTERDITE (code 1).
4. **Les dernières** : `node outils/chercher.mjs --dernieres 3` détaille les trois dernières maquettes (plan, familles d'effets de l'accueil, moment, modules, voile) : ne rien leur reprendre de visible.
5. **Les sections et les modules** : `node outils/chercher.mjs --activite restauration --metier pizzeria --besoin vendre --ton chaleureux --role ouverture`. Ce qui décrit le client départage le classement (métier, activité et activités voisines, besoins, ambiance) ; ce que doit être la section filtre (`--role`, `--animation`, `--interaction`, `--famille`, `--plan`, `--impact`, `--module`, `--note-min`). Chaque résultat dit pourquoi il remonte. Lire ensuite les fiches retenues (`sections/<maquette>/<id>.json`, `modules/<nom>/module.json` et `NOTES.md`).
6. **Le palmarès** (`palmares/planches/<rôle>.jpg`) montre les meilleures sections de chaque rôle : une source d'idées pour une section précise, pas une barre à dépasser. Les notes sur 100 et les notes de sections sont données par la conversation qui a fait la maquette : ce qui plaît à l'utilisateur, ce sont ses favorites et ses notes wouhaou.

À la construction :

7. **Assembler** un module : poser `palette.json` (couleurs, polices) dans `assemblages/projet/`, puis `node outils/assembler.mjs <module> … --sortie assemblages/projet`. Page autonome, rien n'est effacé (`--ecraser` pour refaire `index.html`).
8. **Tester** : `node outils/tester-module.mjs assemblages/projet/index.html --captures` (14 formats, sans WebGL, console, décalages, éléments collants, scénario de clics, texte de 12 px, cibles de 44 px).
9. **Adapter** : copier le dossier dans le projet, remplacer les contenus neutres, garder les classes et les `data-*` décrits dans chaque `NOTES.md`.
10. **Images** : suivre `images/README.md`. Sept commandes : récupérer, analyser, grok, provisoires (visuels d'attente aux tailles de Grok), vérifier-grok, produire, partage. Jamais d'image générée pour un lieu réel nommé ni pour le lieu du client : `grok.mjs` et `produire.mjs` la refusent. Claude n'écrit que `plan-images.json`.

`vitrine.mjs` sans `--favoris` (six ouvertures de la bibliothèque choisies pour le projet) et `intention.mjs` (planche d'intention des versions 10) existent toujours, mais la skill ne les demande plus.

## Le moment de l'accueil

Depuis la skill v11.2, chaque accueil a un moment : un endroit, un seul, où le visiteur voit ou essaie quelque chose qui n'existe que dans ce métier.

- `moments.json` est le catalogue : pour chaque maquette qui en a un, son moment principal (et les moments secondaires des favorites), avec sa **famille** (le trajet, ce qu'il y a derrière ou dessous, le temps qui passe, le geste, la matière vivante, l'outil utile), sa **forme** (qui le fait avancer : le défilement, la main, les deux, ou personne), sa phrase à trois temps (« Le visiteur… Il comprend… Il peut ensuite… »), sa mécanique, les activités où l'idée se transpose, et ses deux images (`moments/<dépôt>/`).
- La **note wouhaou** (1 « propre, attendu », 2 « un vrai moment », 3 « je la mettrais en favorite ») existe en deux versions, jamais mêlées. Celle de l'utilisateur (`wouhaou`) est la référence : on ne la lui demande plus (décision du 17 décembre 2026), il la donne quand il veut, et `node outils/moments.mjs <dépôt> --wouhaou 2` l'écrit dans les notes manuelles, la fiche et le catalogue. Celle de Claude (`wouhaou_provisoire`, `par: "Claude"`) est donnée à l'ajout de la maquette, en regardant le film du moment : `"wouhaou_claude": 2` dans les notes manuelles, ou `node outils/moments.mjs <dépôt> --note-claude 2`. Elle compte pour moitié dans `chercher.mjs --moments` et s'efface dès que l'utilisateur donne la sienne.
- `node outils/moments.mjs` résume le catalogue : familles, formes, notes, maquettes sans note, et les moments notés 2 ou 3 au moins deux fois dans la même famille et la même forme. Un moment ne devient un module qu'après deux usages réussis de la même mécanique.
- La fiche maquette garde un résumé (`moment` : nom, section, famille, forme ; `wouhaou`) et le traitement des titres de l'accueil (`titres`, mesuré par `identite.mjs`). `valider.mjs` vérifie que la fiche et le catalogue disent la même chose.

## Ajouter une maquette (fin de projet)

Avant de commencer :
- le projet est un **clone Git de son dépôt GitHub**, à côté de la bibliothèque : `git clone https://github.com/Kiwi570/<dépôt>.git ~/Downloads/<dépôt>` (l'inventaire lit son dernier commit ; un dossier dézippé ne suffit pas) ;
- la **fiche d'audit** (note sur 100, verdict, points forts, défauts) s'écrit avant les fiches : `node outils/fiche-audit.mjs <fiche.json>` (format en tête du script) ;
- Claude ne peut pas pousser sur GitHub : il commite dans sa copie et livre un **bundle** (`git bundle create bibliotheque-<projet>.bundle origin/main..HEAD`) avec un seul bloc Terminal, sans # ni apostrophe : `cd ~/Downloads/bibliotheque-maquettes && node outils/recevoir.mjs ~/Downloads/bibliotheque-<projet>.bundle`. `recevoir.mjs` met le dossier à jour, reçoit le bundle, valide et pousse ; rien n'est poussé si la validation échoue. Si une autre conversation a poussé entre-temps, il rejoue l'ajout sur la dernière version (fichiers du projet repris du bundle ; index, moments et palmarès régénérés) au lieu de s'arrêter sur « divergent branches ». Il s'arrête sans rien changer si un même fichier a été modifié des deux côtés : la conversation refait alors son bundle après un `git pull`.

1. `node outils/ajouter.mjs <dépôt>` : inventaire (captures 1440 et 390, vidéos), identité (palette, polices, traitement des titres), forme du voile et journal du projet ; écrit le gabarit `notes-manuelles/<dépôt>.json` et une planche contact s'il manque.
2. Compléter le gabarit en regardant la planche (valeurs dans `taxonomie.json`, format en tête de `outils/fiches.mjs`) : rôle, description, note et pièges de chaque section ; pour la maquette, `plan` (le plan de l'accueil), `moment` (nom, section qui porte `data-moment`, famille, forme, la phrase à trois temps des directions, mécanique, activités où l'idée se transpose) et `wouhaou` (la note de l'utilisateur, `null` s'il ne l'a pas donnée ; à défaut, celle du journal du projet est reprise).
3. `node outils/ajouter.mjs <dépôt> --sans-inventaire` : fiches, liens vers les modules, report du moment dans `moments.json` et ses deux images, `index.json`, palmarès, validation (zéro erreur). Les champs déduits (métier, luminosité, ton, besoins, familles d'effets, impact) se remplissent tout seuls ; une valeur écrite dans les notes manuelles l'emporte.
4. Leçons : proposer à l'utilisateur 0 à 3 leçons générales d'après le journal et le rapport d'audit ; écrire celles qu'il valide dans `lecons/<projet>.md` (format dans `lecons.md`). Pendant un projet, la skill ne se modifie jamais.
5. Un seul commit, un seul push.

## Conventions des modules

- `module.js` exporte `init(root, options)` et obtient GSAP, ScrollTrigger, SplitText, Flip, Lenis ou OGL par `pret([...])` de `socle/socle.js` (chargés à la demande) ; il ne les instancie jamais.
- Identité uniquement par variables (`--couleur-fond`, `--couleur-texte`, `--couleur-accent`, `--couleur-secondaire`, `--police-titres`, `--police-texte`, `--police-mono`, `--rayon`, `--espace`). `--entete-h` et `--barres-h` sont mesurées par le socle sur `[data-entete]` et `[data-barre]`.
- Section épinglée : `[data-epingle]`, classe `est-epingle` pendant l'épinglage, éléments qui doivent tenir dans l'écran marqués `[data-tient]` ; tout `position: sticky` collé est aussi vérifié.
- `module.json` déclare sa **provenance** : `projet` (tiré d'une ou plusieurs maquettes validées, citées dans `origine` en `dépôt/section`) ou `à part` (créé hors projet, pas encore servi : `origine` vide, `NOTES.md` qui dit « **Créé à part** » en tête). Un module créé à part se teste sur le projet avant d'être promis.
- `module.json` déclare ses emplacements d'images (`images` : rôle, sélecteur, nombre, ratio, largeur source, zone calme pour le texte) ; `scenario.json` (clics, saisie) est joué et filmé par le testeur.
- Une fiche de section cite son module principal (`module`) et tous ses modules (`modules`, principal en tête).
- Pas de mode calme (décision de l'utilisateur, 12 novembre 2026) : ni bouton, ni suivi du réglage de l'appareil. Les mentions qui restent dans d'anciennes fiches sont historiques.
- **Pas de nouveau module de scène tant qu'un moment n'a pas réussi deux fois** (deux maquettes notées 2 ou 3 par l'utilisateur, même mécanique, séparable de l'identité).

## Outils livrés avec la skill

Une session de projet peut refuser de lancer du code téléchargé depuis GitHub. Les scripts de `outils/` et `images/` sont donc aussi livrés dans la skill (`bibliotheque/`), copiés dans le projet en `_biblio/` ; le clone ne sert que de données. Chaque outil trouve seul les données : variable `BIBLIO`, sinon le dossier parent de l'outil, sinon `bibliotheque-maquettes` dans le dossier courant, son parent ou `~/Downloads`.

**Un outil se modifie toujours ici, jamais dans la copie, et chaque changement d'outil demande une nouvelle version de la skill** : `node outils/vers-skill.mjs <dossier de la skill>`. Une copie en retard a fait échouer cinq ajouts en décembre 2026 (« index.json trop lourd »).

Si `npm ci` échoue (registre bloqué) : `mkdir -p node_modules && ln -sfn "$(npm root -g)/sharp" node_modules/sharp && ln -sfn "$(npm root -g)/playwright" node_modules/playwright`.

## Autres outils

- `node outils/valider.mjs` : contrôle de toute la bibliothèque (taxonomie, poids, chemins, modules, catalogue des moments). Zéro erreur avant tout push.
- `node outils/temps.mjs` : temps réel de chaque étape face à son budget, d'après `journaux/` (`--toutes`, `--json`).
- `node outils/manques.mjs` : écrit `manques.md`, les sections animées notées 4 ou 5 sans film.
- `node outils/indexer.mjs`, `palmares.mjs`, `relier-modules.mjs` : relancés par `ajouter.mjs`.

## Contenu

`favoris.json` favorites de l'utilisateur · `polices.md` polices de qualité par ton (écrit par `node outils/polices.mjs --md`) · `moments.json` et `moments/` catalogue des moments et leurs images · `maquettes/` fiches maquettes · `sections/` fiches sections · `modules/` modules · `socle/` socle des modules · `audits/` rapports d'audit · `journaux/` journaux des projets · `lecons/` leçons pas encore intégrées à la skill (`lecons.md`) · `inventaire/` relevés automatiques · `notes-manuelles/` jugements humains · `medias/` captures et vidéos · `palmares/` planches par rôle · `outils/` scripts · `images/` pipeline d'images · `taxonomie.json` listes fermées · `index.json` index allégé, pour le site de consultation.
