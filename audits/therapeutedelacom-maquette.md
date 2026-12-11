# therapeutedelacom-maquette

<https://therapeutedelacom-maquette.vercel.app> · audit du 11/12/2026 · dernier commit 75731d8 du 11/12/2026

> Audit d'entrée en bibliothèque : script d'audit de la skill (complet, v1 : 0 échec), aperçu en films de l'accueil, inventaire de la bibliothèque et lecture des captures Pas d'audit externe : la note est à confirmer.

## Verdict

**85/100 · Prête à envoyer · 0 défaut bloquant**

Consultante en communication pour petites entreprises et pros du bien-être. Direction « La consultation » : blanc franc, orange et bleu du logo, capitales Parkinsans, vraies photos du shooting en grand. Moment à la main : l'ordonnance qui s'écrit et se tamponne selon les symptômes cochés, et préremplit le motif du contact.

## Notes

| Critère | Note | Justification |
|---|---|---|
| 1. Effet « waouh » et niveau premium | 12/15 | Le moment de l'ordonnance tient le jeu de mots du client (thérapeute de la com') avec ses vraies formules ; le reste est propre et coloré, sans second effet marquant. |
| 2. Direction artistique et harmonie | 13/15 | Palette du logo tenue partout (blanc, bleu de marque, bleu profond, orange), capitales franches, cercles du logo déclinés avec mesure ; quelques sections restent typographiques. |
| 3. Animations et effets | 12/15 | Chaque section bouge (pastilles qui tombent, étiquettes qui rebondissent, tampon, signature, disques qui tournent, fiches qui se rangent) ; animations simples, pas de WebGL. |
| 4. Expérience ludique et interactions | 8/10 | Ordonnance à cocher, barre de résultat sur téléphone, formulaire en trois étapes prérempli par l'ordonnance, récapitulatif en direct. |
| 5. Tous les formats | 14/15 | Audit complet sans échec sur 13 tailles et trois modes ; écrans bas et tablette repris pendant l'audit standard. |
| 6. Contenu et fiabilité | 9/10 | Textes, formules et témoignages repris du site ; tarifs absents remplacés par une phrase vraie ; deux points à confirmer (Hautes-Alpes, PDF du scan express). |
| 7. Technique et performance | 9/10 | Site statique généré, images WebP par tailles, polices hébergées, intro sous 3 s ; quelques changements brusques au retour arrière à regarder. |
| 8. Mise en ligne | 4/5 | En ligne sur Vercel, relié à GitHub ; la protection Vercel était encore active à la mise en ligne. |
| 9. Accessibilité | 4/5 | Contrastes revus (boutons terracotta, étapes), clavier et lecteurs d'écran sur l'ordonnance (boutons aria-pressed, annonce). |
| **Total** | **85/100** | |

## Points forts

- L'ordonnance : un outil utile qui porte la marque du client et mène au contact avec le bon motif
- Vraies photos du shooting en grand, chaque page avec son ouverture propre
- Petites animations dans chaque section, sur téléphone aussi

## Défauts

### Bloquants

Aucun.

### Importants

1. **Protection Vercel** : Vercel Authentication à désactiver pour que le module Wix affiche la maquette. Effort : 2 min.

### Finition

1. **Sections typographiques** : Tarif, conviction, témoignage de Marie Bo et fin d'article sans visuel : acceptable, à enrichir si le client fournit d'autres photos. Effort : 15 min.
2. **Safari** : Non vérifié ici : intro, voile, menu sur iPhone et formulaire à regarder sur le Mac. Effort : 10 min.

## Mesures clés

| Mesure | Valeur |
|---|---|
| Script d'audit de la skill | complet : 0 échec(s), 11 à regarder, 1 non lancé(s) |
