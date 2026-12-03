# spyderprod-maquette

<https://spyderprod-maquette.vercel.app> · audit du 03/12/2026 · dernier commit e8bf0fc du 03/12/2026

> Audit d'entrée en bibliothèque : script d'audit de la skill (v1 : audit complet, 0 échec ; v2 : audit standard, 0 échec), inventaire de la bibliothèque et lecture des captures. Pas d'audit externe : la note est à confirmer.

## Verdict

**88/100 · Prête à envoyer · 0 défaut bloquant**

Direction « Nuit électrique » : nuit bleue, cyan du logo et or des étincelles froides, titres Archivo étendu en capitales. L'accueil tient sur un moment propre au client, le quiz à la zapette qui apprend la FAQ en jouant, et sur une ouverture vivante (étincelles en WebGL calées sur la photo). Six pages dans un seul système, chacune avec sa composition d'ouverture.

## Notes

| Critère | Note | Justification |
|---|---|---|
| 1. Effet « waouh » et niveau premium | 13/15 | Le quiz à la zapette marque ; en v2, chaque section a son petit geste tiré du métier. |
| 2. Direction artistique et harmonie | 13/15 | Palette tenue sur toutes les pages (nuit, ivoire, une bande cyan), typographie franche ; photos réelles du client moyennes, compensées par des images générées cohérentes. |
| 3. Animations et effets | 14/15 | Intro, voile en iris, étincelles WebGL, écran du quiz qui s'allume, puis en v2 faders, gestes des cartes, pile d'avis, néon, gravure, horloge et tirage. |
| 4. Expérience ludique et interactions | 9/10 | Quiz complet (temps, score, son, clavier, zapette), prénom gravé en direct, filtres, statuts automatiques, devis prérempli. |
| 5. Tous les formats | 14/15 | Audit complet : 0 échec sur 13 tailles et tous les modes ; Safari non vérifié. |
| 6. Contenu et fiabilité | 9/10 | Prix sortis des affiches, FAQ, avis et matériel repris fidèlement ; incohérences du site actuel signalées ; tarif du DJ et avis récents absents. |
| 7. Technique et performance | 8/10 | Site statique généré, modules de la bibliothèque repris ; 5 % d'images lentes à la molette sur processeur ralenti à l'accueil. |
| 8. Mise en ligne | 4/5 | En ligne sur l'adresse courte, noindex, images de partage ; protection Vercel à désactiver par l'utilisateur. |
| 9. Accessibilité | 4/5 | Contrastes corrigés, clavier et focus, lecteurs d'écran pour le quiz ; zapette décorative. |
| **Total** | **88/100** | |

## Points forts

- Le quiz à la zapette : un vrai moment, tiré du jeu préféré des clients (cité dans les avis), qui porte des informations vraies et mène au devis.
- Étincelles froides en WebGL posées dans le repère de la photo, qui suivent la main.
- Prix et formules auparavant enfermés dans des affiches, passés en texte lisible.
- Une ouverture différente par page dans un système tenu.

## Défauts

### Bloquants

Aucun.

### Importants

1. **Photos réelles** : Les photos du client (flash, teinte rose) restent en moyen ; de meilleures photos de soirées remplaceraient des images générées. Effort : client.

### Finition

1. **Fins de pages** : Mariages et Gravure finissent par une bande cyan semblable ; varier la forme. Effort : 15 min.
2. **Safari** : Vérifier l'intro, le voile et le menu dans Safari sur Mac. Effort : 10 min.

## Mesures clés

| Mesure | Valeur |
|---|---|
| Script d'audit de la skill | standard : 0 échec(s), 16 à regarder, 1 non lancé(s) |
| Accueil | 8,1 écrans sur ordinateur, 10,5 sur téléphone |
| Moment | 99 % de l'écran sur ordinateur, 100 % sur téléphone |
| Audit | 6 passes, 15 échecs au premier passage, 0 à la fin |
| V2 | 9 effets propres sur le site, dont 6 sur l'accueil ; 8 sections sur 8 bougent au défilement sur l'accueil |
