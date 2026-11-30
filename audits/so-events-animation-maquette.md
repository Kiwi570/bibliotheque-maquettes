# so-events-animation-maquette

<https://so-events-animation-maquette.vercel.app> · audit du 30/11/2026 · dernier commit c74906f du 30/11/2026

> Audit d'entrée en bibliothèque : script d'audit de la skill (complet sur la v2, 0 échec), inventaire de la bibliothèque et lecture des captures Pas d'audit externe : la note est à confirmer.

## Verdict

**85/100 · Prête à envoyer · 0 défaut bloquant**

DJ, son et lumière à Dourdan : direction « La salle s'allume », fond nappe et champagne, nuit pour l'ouverture et l'appel, magenta du logo. L'intro fait s'allumer la vraie pyramide de coupes du client, le nuancier montre la même salle en trois couleurs ; six pages au même niveau, outils de devis et de playlist.

## Notes

| Critère | Note | Justification |
|---|---|---|
| 1. Effet « waouh » et niveau premium | 12/15 | Intro où la salle s'allume et nuancier sur trois vraies photos : forts et propres au métier ; pas d'objet manipulable ni de titre événement. |
| 2. Direction artistique et harmonie | 13/15 | Palette tenue sur les six pages, Playfair et Outfit, images Grok raccord avec les vraies salles ; photos du client au téléphone, correctes sans plus. |
| 3. Animations et effets | 12/15 | Un effet par section au moins (faisceaux, reflets en canvas, découpes, frise, égaliseurs, rideaux) ; peu d'effets spectaculaires au-delà de l'ouverture. |
| 4. Expérience ludique et interactions | 8/10 | Nuancier au défilement et aux pastilles, playlist des mariés, galerie filtrable avec visionneuse, devis en étapes prérempli par l'adresse. |
| 5. Tous les formats | 14/15 | Audit complet : 0 échec sur 13 tailles, avec et sans JavaScript, téléphone à l'horizontale compris. |
| 6. Contenu et fiabilité | 8/10 | Aucun prix ni avis inventé, « Tarifs sur devis » ; descriptions des prestations rédigées faute de texte, à valider par le client. |
| 7. Technique et performance | 9/10 | Ouverture sous 2,9 s, 0 à 1 % d'images lentes processeur ralenti, polices et images légères. |
| 8. Mise en ligne | 4/5 | En ligne sur Vercel et GitHub ; protection Vercel à retirer pour le client. |
| 9. Accessibilité | 5/5 | axe-core sans erreur, contrastes corrigés sur le fond champagne, navigation au clavier et visionneuse accessible. |
| **Total** | **85/100** | |

## Points forts

- La vraie salle du client qui s'allume depuis le sol à l'intro
- Nuancier : la même salle de Blanche de Castille en trois couleurs, au défilement
- Pages intérieures au niveau de l'accueil, ouverture propre à chaque page
- Devis prérempli depuis n'importe quel bouton (date, événement, prestation)

## Défauts

### Bloquants

Aucun.

### Importants

1. **Protection Vercel** : Vercel Authentication encore active au premier déploiement : le client tomberait sur une page de connexion. Effort : 1 min.
2. **Photos du client** : Prises au téléphone et recadrées pour retirer le filigrane : demander des originaux sans filigrane pour les grands formats. Effort : dépend du client.

### Finition

1. **Page Prestations longue** : Huit rangées alternées sur le même gabarit : on pourrait regrouper par familles. Effort : 30 min.
2. **Mention « Illustration générée » à 12 px** : Signalée à regarder par l'audit (texte de contenu sous 13 px). Effort : 2 min.

## Mesures clés

| Mesure | Valeur |
|---|---|
| Script d'audit de la skill | complet : 0 échec(s), 31 à regarder, 1 non lancé(s) |
| Ouverture (1366×768) | 2,8 à 2,9 s |
| Fluidité ordinateur | 0 à 1 % d'images lentes |
| Hauteur de l'accueil | 10,5 écrans sur ordinateur, 13 sur téléphone |
