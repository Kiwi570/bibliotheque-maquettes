# communik-maquette

<https://communik-maquette.vercel.app> · audit du 17/12/2026 · dernier commit c499bd0 du 17/12/2026

> Audit d'entrée en bibliothèque : script d'audit de la skill (complet, puis deux relances ciblées, v1), inventaire de la bibliothèque et lecture des captures. Pas d'audit externe : la note est à confirmer.

## Verdict

**84/100 · À peaufiner · 0 défaut bloquant**

Direction « Au-dessus du brouillard » pour un coach, formateur et médiateur lausannois : fond nuit, brume et accent d'aube, Newsreader et DM Sans. Le moment de l'accueil est une montée à travers une mer de brouillard dessinée en WebGL, qui mène à trois cimes cliquables (coaching, formation, médiation). Les quatre pages intérieures reprennent le même système avec une ouverture propre et une petite animation chacune.

## Notes

| Critère | Note | Justification |
|---|---|---|
| 1. Effet « waouh » et niveau premium | 12/15 | Le brouillard qui se lève, tiré de la vraie identité du client (sa vidéo et ses photos au-dessus de la mer de brouillard), donne un vrai moment ; le reste de l'accueil est plus classique. |
| 2. Direction artistique et harmonie | 13/15 | Palette nuit, brume et aube tenue partout ; les dix illustrations générées sont très cohérentes avec la direction (murs bleus, aube, brouillard). |
| 3. Animations et effets | 13/15 | Douze petites animations propres au métier en plus du moment, une dans chaque section ; aucune n'est gratuite. |
| 4. Expérience ludique et interactions | 8/10 | Brume qui s'écarte au doigt, trois cimes cliquables, diagnostic en quatre questions sans score ; peu d'autres manipulations. |
| 5. Tous les formats | 13/15 | Audit complet à zéro échec après corrections ; les étiquettes des cimes restent serrées sur téléphone. |
| 6. Contenu et fiabilité | 9/10 | Tous les textes viennent du site actuel ; aucun prix, horaire ni témoignage inventé ; photos de banques d'images écartées. |
| 7. Technique et performance | 8/10 | Brouillard WebGL avec repli CSS et contenu lisible sans JavaScript ; 5 % d'images lentes sur ordinateur au processeur ralenti. |
| 8. Mise en ligne | 4/5 | En ligne, mais l'adresse courte était prise : communik-maquette-gray.vercel.app ; protection Vercel à désactiver. |
| 9. Accessibilité | 4/5 | axe-core sans erreur ; diagnostic et formulaire utilisables au clavier ; contrôle Safari à faire sur le Mac. |
| **Total** | **84/100** | |

## Points forts

- Un moment tiré de la vraie identité du client, la mer de brouillard, et non de son seul nom.
- Des illustrations générées d'une grande cohérence, qui remplacent des photos de banques d'images.
- Une animation propre au métier dans chaque section, sur l'accueil comme sur les pages intérieures.

## Défauts

### Bloquants

Aucun.

### Importants

1. **Étiquettes des cimes sur téléphone** : Les trois étiquettes du sommet sont serrées sur 390 px ; une version plus lisible les placerait sous la chaîne de montagnes. Effort : 30 min.
2. **Photo du client trop petite** : Le coucher de soleil sur le brouillard (1000 px) reste en moyen : l'original en pleine définition permettrait de l'afficher en grand. Effort : à fournir.

### Finition

1. **Fluidité du brouillard** : 5 % d'images lentes au processeur ralenti sur ordinateur ; la résolution du brouillard pourrait encore baisser en défilement. Effort : 15 min.
2. **Contrôle de la souris immobile** : Retiré sur le canvas : le brouillard bouge seul et le contrôle ne peut pas trancher ; l'effet du pointeur s'éteint en une seconde dans le code.

## Mesures clés

| Mesure | Valeur |
|---|---|
| Script d'audit de la skill | complet : 0 échec(s), 2 à regarder, 0 non lancé(s) |
| Adresse en ligne | https://communik-maquette-gray.vercel.app |
| Ouvertures | 2,5 à 2,7 s depuis le premier octet |
