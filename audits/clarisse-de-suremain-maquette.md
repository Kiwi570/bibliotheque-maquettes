# clarisse-de-suremain-maquette

<https://clarisse-de-suremain-maquette.vercel.app> · audit du 04/12/2026 · dernier commit a7e8e46 du 04/12/2026

> Audit d'entrée en bibliothèque : script d'audit de la skill (complet sur 11 pages et 13 tailles, relances ciblées), inventaire de la bibliothèque et lecture des captures Pas d'audit externe : la note est à confirmer.

## Verdict

**88/100 · Prête à envoyer · 0 défaut bloquant**

Direction « À la pipette » pour un petit domaine bio et biodynamique des Maranges : la cave en brun et chêne, l'or de la corde du logo, Gloock et Schibsted Grotesk, bilingue anglais et français. Le moment de l'accueil fait tirer les six cuvées une à une à la pipette au défilement, sur une cave voûtée en fond, avec une liste qui se touche. La v2, faite après une revue complète, ajoute des interactions (étagère cliquable, petite carte qui suit le pays, formulaire en trois étapes) et rend les grandes photos visibles sur téléphone. 0 échec à l'audit complet.

## Notes

| Critère | Note | Justification |
|---|---|---|
| 1. Effet « waouh » et niveau premium | 13/15 | un vrai moment tiré du métier (la pipette sur 5,5 écrans, cave voûtée en fond, goutte et surface qui ondule, 100 % de l'écran sur téléphone) ; pas de WebGL |
| 2. Direction artistique et harmonie | 14/15 | palette cave, chêne et lin tenue sur toutes les pages, logo vectorisé, photos du client chaudes et images Grok du même ton |
| 3. Animations et effets | 13/15 | une animation par section, une douzaine d'effets propres (pipette, clavier qui devient vigne, trait de la Côte, rature, épingles, étagère, 2,5 qui compte, corde des passeurs, tampon) |
| 4. Expérience ludique et interactions | 8/10 | index de la pipette cliquable, bouteilles de l'étagère qui mènent à leur fiche, petite carte qui suit le pays filtré, formulaire en trois étapes avec récapitulatif |
| 5. Tous les formats | 14/15 | 13 tailles et trois modes sans échec à l'audit complet ; Safari non vérifié ici |
| 6. Contenu et fiabilité | 9/10 | aucun fait inventé, manques listés dans le README ; appellations de l'Arpète et des Noces données comme « Bourgogne », à confirmer |
| 7. Technique et performance | 9/10 | 0 % d'images lentes, ouverture en 2,6 s, 0,56 s de calcul au chargement |
| 8. Mise en ligne | 4/5 | en ligne à l'adresse courte ; protection Vercel encore active au moment de l'ajout |
| 9. Accessibilité | 4/5 | axe sans erreur, contrastes mesurés ; mention « Illustration générée » à 12 px |
| **Total** | **88/100** | |

## Points forts

- le moment « À la pipette » : la pipette plonge dans chaque fût, se remplit de la couleur du vin, verse au verre, et la fiche de la cuvée s'affiche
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
| Script d'audit de la skill | complet : 0 échec(s), 5 à regarder, 0 non lancé(s) |
| Ouverture | 2,4 à 2,7 s depuis le premier octet, sur toutes les pages |
| Fluidité | au plus 1 % d'images lentes |
| Premier écran qui bouge seul | 22 % (ordinateur), 14 % (téléphone) |
