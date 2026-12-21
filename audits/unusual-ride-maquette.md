# unusual-ride-maquette

<https://unusual-ride-maquette.vercel.app> · audit du 21/12/2026 · dernier commit 088620d du 21/12/2026

> Audit d'entrée en bibliothèque : script d'audit de la skill (complet, v2), inventaire de la bibliothèque et lecture des captures ordinateur et téléphone de chaque page. Pas d'audit externe : la note est à confirmer.

## Verdict

**85/100 · Prête à envoyer · 0 défaut bloquant**

Direction « Du café à la bière fraîche » : ciel de Provence, bleu nuit et jaune du logo, Mona Sans très large et Hanken Grotesk. L'accueil s'ouvre sur une ligne de crête qui devient le bord de la vidéo de drone, puis une scène dessinée plein écran suit une sortie entière au défilement, du café du matin à la bière du soir, avec la lumière qui tourne. Les pages intérieures gardent le même soin : roue-horloge des quatre heures, tour de pédale calculé sur les vraies transmissions, briefing dessiné en direct, carte de la Provence.

## Notes

| Critère | Note | Justification |
|---|---|---|
| 1. Effet « waouh » et niveau premium | 12/15 | Ouverture forte (crête qui découpe la vidéo de drone) et moment plein écran qui raconte toute la sortie ; le reste de l'accueil est plus classique (cartes vélos, formules). |
| 2. Direction artistique et harmonie | 13/15 | Palette tenue sur toutes les pages (ciel, nuit, jaune), même crête de l'intro au menu, dessins au trait cohérents ; fond craie limité à la bande du guide. |
| 3. Animations et effets | 13/15 | Chaque section bouge : chaîne et plateau qui tournent, reliefs tracés, soleil des formules, roue-horloge, fil du déroulé, panneaux qui pivotent, sonnette, petits vélos. |
| 4. Expérience ludique et interactions | 8/10 | Le groupe saute quand on le salue, fil cliquable du moment, tour de pédale à deux vitesses, briefing qui redessine le profil, poteau indicateur ; peu de jeu sur Contact. |
| 5. Tous les formats | 13/15 | Audit complet sans échec sur les quatorze tailles, scène du moment à 96 % de l'écran en 320×568 ; Safari non vérifié. |
| 6. Contenu et fiabilité | 8/10 | Tarifs de l'office de tourisme marqués indicatifs, incohérences du site actuel listées et non reprises (groupe, durée, avis) ; photos Unsplash du Luberon et du Verdon gardées en vignettes. |
| 7. Technique et performance | 9/10 | Vidéo en boucle de 2,9 Mo ajoutée après l'ouverture et jamais sur téléphone en portrait, polices en sous-ensembles, CLS nul, 3 % d'images lentes au défilement ralenti. |
| 8. Mise en ligne | 5/5 | En ligne à l'adresse courte, protection Vercel coupée, noindex, affichage dans un cadre autorisé. |
| 9. Accessibilité | 4/5 | axe sans échec, clavier et menu vérifiés, vrais boutons dans le moment ; mention « Illustration générée » à 12 px. |
| **Total** | **85/100** | |

## Points forts

- Le moment « Du café à la bière fraîche » : une sortie entière dessinée en code, cinq étapes, six lumières, quatre cyclistes animés par cinématique inverse
- La ligne de crête des Alpilles relie l'intro, la vidéo de drone, le voile de transition et le menu
- Les vélos : la distance parcourue en un tour de pédale, calculée sur les vraies transmissions des quatre vélos
- Réserver : trois créneaux à soleil, un briefing qui redessine le profil de la route, un billet récapitulatif
- Bilingue complet, barre Appeler et Réserver sur téléphone

## Défauts

### Bloquants

Aucun.

### Importants

1. **Tarifs à confirmer** : Les prix viennent de l'office de tourisme ; le prix du vélo de route n'est pas connu (« donné à la réservation »). Effort : client.
2. **Photos du Luberon et du Verdon** : Images Unsplash reprises du site actuel, gardées en petit. Effort : client.

### Finition

1. **Mention des illustrations** : « Illustration générée » à 12 px, sous le minimum de 13 px pour les légendes. Effort : 5 min.
2. **Safari** : Intro, voile, scène collante et barre fixe à vérifier sur Mac et iPhone. Effort : 10 min.

## Mesures clés

| Mesure | Valeur |
|---|---|
| Script d'audit de la skill | complet : 0 échec(s), 49 à regarder, 1 non lancé(s) |
| Temps de la v1 | 120 min de travail pour 120 prévues, 10 passes d'audit |
| Moment | 99 % de l'écran sur ordinateur, 100 % sur téléphone, 96 % en 320×568 |
