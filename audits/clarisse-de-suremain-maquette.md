# clarisse-de-suremain-maquette

<https://clarisse-de-suremain-maquette.vercel.app> · audit du 04/12/2026 · dernier commit 3fa1679 du 04/12/2026

> Audit d'entrée en bibliothèque : script d'audit de la skill (standard sur 11 pages en v3 après le complet de la v2, relances ciblées), inventaire de la bibliothèque et lecture des captures et des films de l'accueil Pas d'audit externe : la note est à confirmer.

## Verdict

**90/100 · Prête à envoyer · 0 défaut bloquant**

Direction « À la pipette » pour un petit domaine bio et biodynamique des Maranges : la cave en brun et chêne, l'or de la corde du logo, Gloock et Schibsted Grotesk, bilingue anglais et français. Le moment de l'accueil devient en v3 une planche de dégustation : la pipette tire les six cuvées une à une et remplit à chaque fois un verre de plus, la gamme se construit du blanc doré au rubis, jusqu'à un final avec demande de disponibilités. La v2 avait ajouté les interactions des pages intérieures (étagère cliquable, petite carte qui suit le pays, formulaire en trois étapes). 0 échec à l'audit standard de la v3.

## Notes

| Critère | Note | Justification |
|---|---|---|
| 1. Effet « waouh » et niveau premium | 14/15 | un vrai moment tiré du métier qui se construit : six verres qui restent pleins sur une planche, rythme qui accélère, lumière qui passe de l'or au rubis, final avec la gamme entière (4,9 écrans, 100 % de l'écran sur téléphone) ; pas de WebGL |
| 2. Direction artistique et harmonie | 14/15 | palette cave, chêne et lin tenue sur toutes les pages, logo vectorisé, photos du client chaudes et images Grok du même ton |
| 3. Animations et effets | 13/15 | une animation par section, une douzaine d'effets propres (pipette, clavier qui devient vigne, trait de la Côte, rature, épingles, étagère, 2,5 qui compte, corde des passeurs, tampon) |
| 4. Expérience ludique et interactions | 9/10 | verres, fûts et index de la planche cliquables, fiche finale avec demande de disponibilités, bouteilles de l'étagère qui mènent à leur fiche, petite carte qui suit le pays filtré, formulaire en trois étapes avec récapitulatif |
| 5. Tous les formats | 14/15 | audit complet sans échec en v2, audit standard sans échec en v3 (scène vérifiée à 320×568, 375×667 et 390×844) ; Safari non vérifié ici |
| 6. Contenu et fiabilité | 9/10 | aucun fait inventé, manques listés dans le README ; appellations de l'Arpète et des Noces données comme « Bourgogne », à confirmer |
| 7. Technique et performance | 9/10 | 0 % d'images lentes, ouverture en 2,4 à 2,7 s, 0,61 s de calcul au chargement sur l'accueil |
| 8. Mise en ligne | 4/5 | en ligne à l'adresse courte ; protection Vercel encore active au moment de l'ajout |
| 9. Accessibilité | 4/5 | axe sans erreur, contrastes mesurés ; mention « Illustration générée » à 13 px, au-dessus des dessins |
| **Total** | **90/100** | |

## Points forts

- le moment « la planche de dégustation » : la pipette tire chaque cuvée et remplit un verre de plus sur la planche ; les six verres restent, du blanc doré au rubis, jusqu'au final « Six verres, côte à côte »
- logo du client redessiné : signature vectorisée, chêne et corde détourés pour fond sombre, repris dans l'intro, le voile, le pied de page et le tampon
- loi Évin respectée : message sanitaire fixe et mention sur les mineurs sur chaque page, contenus limités au terroir et à l'élaboration
- Où trouver : treize adresses réelles dans huit pays, carte aux arcs depuis Sampigny, filtres par pays

## Défauts

### Bloquants

Aucun.

### Importants

1. **Bouteilles dessinées** : Quatre cuvées sur six n'ont qu'une bouteille dessinée en attendant leurs photos. Effort : photos à fournir.

### Finition

1. **Téléphone** : Le numéro est tronqué sur le site actuel : l'e-mail le remplace partout. Effort : numéro à fournir.
2. **Écran bas sans JavaScript** : À 844×390 sans JavaScript, l'information clé de l'accueil passe sous l'écran. Effort : 10 min.

## Mesures clés

| Mesure | Valeur |
|---|---|
| Script d'audit de la skill | standard : 0 échec(s), 11 à regarder, 1 non lancé(s) |
| Ouverture | 2,4 à 2,7 s depuis le premier octet, sur toutes les pages |
| Fluidité | 0 % d'images lentes |
| Premier écran qui bouge seul | 23 % (ordinateur), 18 % (téléphone) |
| Moment de l'accueil | 4,9 écrans, 99 % de l'écran sur ordinateur, 100 % sur téléphone |
