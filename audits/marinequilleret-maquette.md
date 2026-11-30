# marinequilleret-maquette

<https://marinequilleret-maquette.vercel.app> · audit du 30/11/2026 · dernier commit ea9b125 du 30/11/2026

> Audit d'entrée en bibliothèque : script d'audit de la skill (complet en v1 et en v2, puis relance ciblée), films de l'accueil, inventaire de la bibliothèque et lecture des captures. Pas d'audit externe : la note est à confirmer.

## Verdict

**86/100 · Prête à envoyer · 0 défaut bloquant**

Direction « Crayons de couleur » pour une graphiste et illustratrice de Montpellier : papier crème, bleu nuit, rouge brique, Caprasimo et Figtree. L'accueil est une table de travail : on attrape les projets et on les pose ailleurs, on tire le crayon pour colorier un croquis, Le Royaume Bleu s'ouvre en plein écran. Les 33 vrais projets du site sont filtrables par métier et par secteur, avec une visionneuse à lien propre.

## Notes

| Critère | Note | Justification |
|---|---|---|
| 1. Effet « waouh » et niveau premium | 12/15 | Intro « Hello ! » qui se colorie au crayon, table de travaux à manipuler dès le premier écran, plein écran du Royaume Bleu : vivant et personnel, sans effet spectaculaire de type WebGL. |
| 2. Direction artistique et harmonie | 14/15 | Un seul système sur six pages : crème, bleu nuit pour le croquis et l'appel, rouge brique en accent, couleur propre à chaque projet en pastille ; trait crayonné réservé au titre d'ouverture et à l'appel. |
| 3. Animations et effets | 13/15 | Coloriage de l'intro, cartes qui glissent avec élan, mots du plein écran qui s'écartent, polaroïds, lettre du formulaire, compteurs, ruban de logos avec pause. |
| 4. Expérience ludique et interactions | 9/10 | Table manipulable avec « Ranger la table », croquis à révéler en tirant le crayon (curseur clavier), filtres combinés métier et secteur, visionneuse à flèches et Échap, formulaire qui prépare l'e-mail. |
| 5. Tous les formats | 13/15 | Audit complet sans échec sur les formats, hors Safari (non lancé). Sur téléphone, le plein écran du Royaume Bleu laisse des bandes bleu nuit autour de l'illustration, gardée entière. |
| 6. Contenu et fiabilité | 8/10 | Textes, projets, crédits, citation et chiffres repris du site actuel ; images générées signalées. Mentions légales et politique de confidentialité à compléter. |
| 7. Technique et performance | 9/10 | Pages statiques générées, images en webp à plusieurs largeurs, versionnage ?v=N, GSAP et ScrollTrigger seulement, rien de bloquant à l'audit. |
| 8. Mise en ligne | 4/5 | En ligne sur Vercel à l'adresse courte, intégrable dans Wix ; la protection des déploiements était activée à la création et doit être coupée. |
| 9. Accessibilité | 4/5 | Curseur du croquis au clavier (role slider), filtres en aria-pressed, retour du focus après la visionneuse, contrastes corrigés ; le déplacement des cartes reste une action à la souris ou au doigt (les cartes restent des liens). |
| **Total** | **86/100** | |

## Points forts

- Accueil qui ressemble au métier : une table de travaux qu'on range et dérange
- Croquis Hérault Logement révélé en tirant le crayon, trois paires au choix
- Vrais projets du site : 33 fiches, filtres métier et secteur, rangement par année, visionneuse à lien propre
- Palette et typographie tenues sur toutes les pages, couleur de chaque projet reprise en pastille
- Contact qui prépare l'e-mail, type de projet prérempli depuis les prestations

## Défauts

### Bloquants

Aucun.

### Importants

1. **Mentions légales** : Mentions légales et politique de confidentialité à compléter avant une mise en service. Effort : faible.
2. **Safari** : Non lancé à l'audit : vérifier à la main le glisser des cartes et le curseur du croquis sur iPhone. Effort : faible.

### Finition

1. **Plein écran sur téléphone** : Bandes bleu nuit autour du Royaume Bleu en portrait ; un recadrage dédié au téléphone resterait possible. Effort : faible.
2. **Longueur de l'accueil** : 9,6 écrans sur ordinateur, 10,7 sur téléphone. Effort : moyen.

## Mesures clés

| Mesure | Valeur |
|---|---|
| Script d'audit de la skill | complet : 0 échec(s), 2 à regarder, 0 non lancé(s) |
| Intro | 2,8 s |
| Premier écran qui bouge seul | 16 % sur ordinateur, 17 % sur téléphone |
| Accueil | 9,6 écrans sur ordinateur, 10,7 sur téléphone |
