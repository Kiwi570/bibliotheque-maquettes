# cirenza-maquette

<https://cirenza-maquette.vercel.app> · audit du 30/11/2026 · dernier commit 8e643a9 du 26/11/2026

> Audit d'entrée en bibliothèque : mise à jour du 30 novembre 2026 (v7.2, commit 8e643a9 du 26 novembre) : CHANGELOG v7.2 (un seul compte de paiement), inventaire de la bibliothèque (pages en deux langues, captures 1440 et 390 sans le bandeau de cookies ni la suggestion de langue) et lecture des captures ; reprend l'audit du 26 novembre (v7.1), maquette antérieure au script d'audit de la skill. Pas d'audit externe : la note est à confirmer.

## Verdict

**81/100 · À peaufiner · 0 défaut bloquant**

Direction « Strates » pour une peintre de La Clusaz, ancienne chercheuse sur les glaciers : la série « A Record of Time » lue comme une carotte de glace, cire ambrée à gratter, salles d'œuvres qui défilent à l'horizontale, altimètre dans la marge. Depuis le 11 novembre, deux listes de retours de Lisa : navigation « Artist | Espace », pages de l'Espace redécoupées, œuvres disponibles avec prix, inscriptions aux retraites, éditeur d'horaires, recherche, pages légales et référencement. La v7.2 simplifie la vente : un seul panier et un seul paiement à la SAS de l'Espace. Très complet et prêt à brancher sur Wix, toujours plus éditorial que spectaculaire.

## Notes

| Critère | Note | Justification |
|---|---|---|
| 1. Effet « waouh » et niveau premium | 10/15 | Intro en cire qui fond et cire à gratter : belles idées ; après, une suite de blocs éditoriaux sobres, peu de surprise. |
| 2. Direction artistique et harmonie | 13/15 | Calcaire, granite, ambre de cire et bleu glacier, Fraunces et Plex Mono : élégant et propre à l'artiste ; deux couleurs pour deux entités. |
| 3. Animations et effets | 11/15 | Salles horizontales épinglées, carottage de la biographie, carte en courbes de niveau, révélations ; moteur maison sans bibliothèque. |
| 4. Expérience ludique et interactions | 9/10 | Cire à gratter, Voir au mur, loupe, deux paniers, filtres, éditeur d'horaires avec aperçu, recherche, formulaires d'inscription. |
| 5. Tous les formats | 13/15 | Captures 1440 et 390 propres sur les 51 pages. |
| 6. Contenu et fiabilité | 10/10 | Deux listes de retours de la cliente traitées point par point, contenus inventés retirés, pages légales vérifiées ; quelques prix de cours encore en exemple. |
| 7. Technique et performance | 6/10 | Aucune erreur, mais 60 Mo d'images : trop lourd. |
| 8. Mise en ligne | 5/5 | SEO et GEO complets (titres uniques, hreflang, données structurées, llms.txt), 145 redirections, copie sur un site Wix headless. |
| 9. Accessibilité | 4/5 | Intro passable au clavier, couleurs et cadrage des œuvres intacts au repos. |
| **Total** | **81/100** | |

## Points forts

- La cire ambrée à gratter pour découvrir la peinture.
- Les séries rangées en colonne stratigraphique.
- Les salles d'œuvres qui défilent à l'horizontale, avec « Voir au mur ».
- Une maison, deux côtés : deux couleurs, deux paniers, deux encaissements.

## Défauts

### Bloquants

Aucun.

### Importants

1. **Poids** : 60 Mo d'images : tailles et qualité à revoir. Effort : moyen.
2. **Effet** : en dehors de l'intro et du grattage, les pages se lisent comme un beau magazine sans grand moment. Effort : moyen.

### Finition

1. **Exemples** : remplacer les durées et prix d'exemple des cours quand Lisa envoie ses tarifs. Effort : petit.
2. **Safari** : WebGL de l'intro et salles épinglées à contrôler sous WebKit. Effort : petit.
