# 6cantons-maquette

<https://6cantons-maquette.vercel.app> · audit du 03/12/2026 · dernier commit e0930b8 du 03/12/2026

> Audit d'entrée en bibliothèque : script d'audit de la skill v11.2 (standard sur 7 pages, mesures et écran sur les 13 formats de l'audit complet, passes ciblées), aperçu en films et lecture des captures Pas d'audit externe : la note est à confirmer.

## Verdict

**86/100 · Prête à envoyer · 0 défaut bloquant**

Direction « La carte du temps » pour un centre de ski de fond et de raquette des Laurentides : neige froide, vert sapin du logo, rouge des chalets, Archivo étroit comme les panneaux des sentiers. Le moment de l'accueil fait tracer les 13 sentiers sur la carte du réseau au fil d'une horloge qui avance au défilement. Pages intérieures utiles : plan filtrable, « Combien êtes-vous ? », calculateur, réservation en trois étapes.

## Notes

| Critère | Note | Justification |
|---|---|---|
| 1. Effet « waouh » et niveau premium | 12/15 | Un vrai moment tiré des données du client (durées, longueurs, niveaux, refuges sur le tracé), plein écran sur ordinateur et téléphone ; intro badge et slogan manuscrit qui s'ouvre en cercle. Tracés simplifiés à la main d'après la carte, un peu raides. |
| 2. Direction artistique et harmonie | 13/15 | Palette tirée du logo, des affiches et du chalet d'accueil, tenue sur les sept pages ; typographie de signalétique ; photos du client en grand. Quelques sections typographiques plus sages. |
| 3. Animations et effets | 12/15 | Carte du temps, neige en canvas, intro vers l'objet, voile en iris, bibliothèque (lignes, rideau, parallaxe, zoom, trace). Peu d'effets propres en dehors du moment, par choix. |
| 4. Expérience ludique et interactions | 9/10 | Plan des sentiers filtrable qui s'allume, « Combien êtes-vous ? » avec prix, calculateur de journée, réservation préremplie avec total nuit par nuit, cartes officielles agrandissables. |
| 5. Tous les formats | 13/15 | 0 échec sur les 13 formats de l'audit complet (mesures et tenue à l'écran), sans JavaScript compris ; premier écran complet du 320×568 au 2560×1440. |
| 6. Contenu et fiabilité | 9/10 | Tarifs 2026-2027, horaires et sentiers relus dans les images du site actuel ; incohérences signalées (horaires 2025, boucle du Pécan) ; prévente et ouverture calculées à la date du lieu. |
| 7. Technique et performance | 9/10 | Ouverture en 2,5 s, 0 % d'images lentes au défilement, moins d'1 s de calcul sur téléphone ralenti ; pages générées depuis les données. |
| 8. Mise en ligne | 5/5 | noindex, images de partage par page, en-têtes, affichage en cadre permis, adresse courte. |
| 9. Accessibilité | 4/5 | axe-core sans erreur, contrastes mesurés, focus et clavier ; la carte du moment est décorative et doublée par la liste. |
| **Total** | **86/100** | |

## Points forts

- La carte du temps : les 13 sentiers se tracent dans l'ordre de leur durée, la caméra s'ouvre jusqu'à La Rose, horloge et kilomètres comptés.
- Toutes les données cachées dans des images du site actuel (tarifs, horaires, cartes, état des sentiers) devenues du texte utile.
- Un seul système sur sept pages, ouvertures différentes par page (plein cadre, scindée, typographique, formulaire d'abord).

## Défauts

### Bloquants

Aucun.

### Importants

1. **Tracés simplifiés** : Les sentiers de la carte du temps sont redessinés à la main d'après la carte officielle : à reprendre sur un fichier vectoriel du centre si disponible. Effort : 1 h.
2. **Safari non vérifié** : WebKit indisponible dans la session : vérifier l'ouverture, le voile et le menu sur un Mac. Effort : 15 min.

### Finition

1. **Photos d'intérieur** : Attribution des photos d'intérieur aux chalets à confirmer par le client. Effort : 5 min.
2. **Sections typographiques** : Prévente, tarifs et règlements sans visuel : volontaire, à regarder.

## Mesures clés

| Mesure | Valeur |
|---|---|
| Script d'audit de la skill | standard : 0 échec(s), 4 à regarder, 0 non lancé(s) |
| Ouverture | 2,5 s depuis le premier octet |
| Fluidité | 0 % d'images lentes, ordinateur et téléphone |
| Accueil | 12,8 écrans dont 4,7 pour la carte du temps |
