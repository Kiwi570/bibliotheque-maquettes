# clarisse-de-suremain-maquette

<https://clarisse-de-suremain-maquette.vercel.app> · audit du 04/12/2026 · dernier commit ba5f29e du 04/12/2026

> Audit d'entrée en bibliothèque : script d'audit de la skill (standard sur 11 pages, passe des formats sur 13 tailles, relances ciblées), inventaire de la bibliothèque et lecture des captures Pas d'audit externe : la note est à confirmer.

## Verdict

**86/100 · Prête à envoyer · 0 défaut bloquant**

Direction « À la pipette » pour un petit domaine bio et biodynamique des Maranges : la cave en brun et chêne, l'or de la corde du logo, Gloock et Schibsted Grotesk, bilingue anglais et français. Le moment de l'accueil fait tirer les six cuvées une à une à la pipette au défilement, avec la fiche de chaque vin et une demande préremplie. Cinq pages au même niveau, une animation par section, 0 échec à l'audit de la skill.

## Notes

| Critère | Note | Justification |
|---|---|---|
| 1. Effet « waouh » et niveau premium | 12/15 | un vrai moment tiré du métier (la pipette sur 5,5 écrans, 100 % de l'écran sur téléphone), intro où le chêne du logo pousse puis glisse sur la photo ; pas de WebGL |
| 2. Direction artistique et harmonie | 14/15 | palette cave, chêne et lin tenue sur toutes les pages, logo vectorisé, photos du client chaudes et images Grok du même ton |
| 3. Animations et effets | 13/15 | une animation par section, une douzaine d'effets propres (pipette, clavier qui devient vigne, trait de la Côte, rature, épingles, étagère, 2,5 qui compte, corde des passeurs, tampon) |
| 4. Expérience ludique et interactions | 7/10 | défilement qui pilote la scène, filtres gardés dans l'adresse, formulaire prérempli ; peu d'objets à manipuler à la main |
| 5. Tous les formats | 14/15 | 13 tailles et trois modes sans échec ; Safari non vérifié ici |
| 6. Contenu et fiabilité | 9/10 | aucun fait inventé, manques listés dans le README ; appellations de l'Arpète et des Noces données comme « Bourgogne », à confirmer |
| 7. Technique et performance | 9/10 | 0 % d'images lentes, ouverture en 2,6 s, 0,56 s de calcul au chargement |
| 8. Mise en ligne | 4/5 | en ligne à l'adresse courte ; protection Vercel encore active au moment de l'ajout |
| 9. Accessibilité | 4/5 | axe sans erreur, contrastes mesurés ; mention « Illustration générée » à 12 px |
| **Total** | **86/100** | |

## Points forts

- le moment « À la pipette » : la pipette plonge dans chaque fût, se remplit de la couleur du vin, verse au verre, et la fiche de la cuvée s'affiche
- logo du client redessiné : signature vectorisée, chêne et corde détourés pour fond sombre, repris dans l'intro, le voile, le pied de page et le tampon
- loi Évin respectée : message sanitaire fixe et mention sur les mineurs sur chaque page, contenus limités au terroir et à l'élaboration
- Où trouver : treize adresses réelles dans huit pays, carte aux arcs depuis Sampigny, filtres par pays

## Défauts

### Bloquants

Aucun.

### Importants

1. **Protection Vercel** : Vercel Authentication est active sur le projet : la cliente ne peut pas voir le site tant qu'elle n'est pas désactivée. Effort : 1 min.
2. **Bouteilles dessinées** : Quatre cuvées sur six n'ont qu'une silhouette dessinée en attendant leurs photos. Effort : photos à fournir.

### Finition

1. **Mention IA** : La mention « Illustration générée » fait 12 px (style du socle). Effort : 5 min.
2. **Téléphone** : Le numéro est tronqué sur le site actuel : l'e-mail le remplace partout. Effort : numéro à fournir.

## Mesures clés

| Mesure | Valeur |
|---|---|
| Script d'audit de la skill | rapide : 0 échec(s), 4 à regarder, 1 non lancé(s) |
| Ouverture (1366×768) | 2,6 s depuis le premier octet |
| Fluidité | 0 % d'images lentes |
| Accueil | 11,8 écrans (ordinateur), 13,8 (téléphone) |
