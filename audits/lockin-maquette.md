# lockin-maquette

<https://lockin-maquette.vercel.app> · audit du 02/12/2026 · dernier commit 084e412 du 01/12/2026

> Audit d'entrée en bibliothèque : script d'audit de la skill (standard sur 18 pages et passe des formats sur 13 tailles, v1 et v2), aperçu de l'accueil en films, inventaire de la bibliothèque et lecture des captures. Pas d'audit externe : la note est à confirmer.

## Verdict

**89/100 · Prête à envoyer · 0 défaut bloquant**

Consigne à bagages et boîtes à clés dans 8 villes, direction « Mains libres » : blanc des portes de casier, anthracite et jaune de la marque, titres Archivo larges en capitales. L'accueil s'ouvre sur quatre portes de casier à leur vraie hauteur qui s'ouvrent sur un vrai mur LOCKIN ; les outils (« Ça rentre ? », calculateur, réservation en 4 étapes) donnent la taille et le prix. v2 : franchise et 10 pages d'adresse sur un même modèle.

## Notes

| Critère | Note | Justification |
|---|---|---|
| 1. Effet « waouh » et niveau premium | 12/15 | Ouverture forte et propre au métier (portes XS à XL à l'échelle, intro LOCKIN qui file vers la porte XL, voile en deux portes), ruban de villes en mots géants, image qui s'ouvre en plein écran ; pas de scène WebGL ni d'objet spectaculaire à manipuler. |
| 2. Direction artistique et harmonie | 14/15 | Palette de la marque tenue sur 18 pages (clair, anthracite, jaune), aucun fond isolé, typographie franche, vraies photos des locaux en grand ; quelques sections typographiques (formules, règles). |
| 3. Animations et effets | 13/15 | Un effet par section partout : portes qui respirent, carte qui s'allume, bagages qui tombent, téléphone qui suit les étapes, prix qui roulent, code qui se compose, portes de fin de page ; tout reste sobre. |
| 4. Expérience ludique et interactions | 8/10 | Outil « Ça rentre ? » (bagages, taille, prix), calculateur, filtres gardés dans l'adresse, fiches qui se retournent, réservation simulée avec calendrier et billet ; pas d'objet à attraper. |
| 5. Tous les formats | 14/15 | 0 échec à l'audit standard et à la passe des formats après corrections (premiers écrans courts, téléphone à l'horizontale, sans JavaScript) ; Safari non vérifié ici. |
| 6. Contenu et fiabilité | 9/10 | 10 adresses, tarifs, règles et itinéraires repris du site ; incohérences du site actuel listées dans le README (Nancy, prix de Lyon, horaires des boîtes à clés, Amiens). |
| 7. Technique et performance | 10/10 | 0 % d'images lentes, 0,4 à 0,9 s de calcul au chargement sur téléphone ralenti, ouverture en 2,7 à 2,9 s, images WebP sous 300 Ko. |
| 8. Mise en ligne | 4/5 | En ligne sur l'adresse courte, dépôt relié à Vercel ; protection Vercel à désactiver à la première mise en ligne. |
| 9. Accessibilité | 5/5 | axe-core sans erreur, contrastes mesurés, carte décorative, formulaires avec erreurs lues, radios visibles, focus visible. |
| **Total** | **89/100** | |

## Points forts

- Les quatre portes de casier à leur vraie hauteur (40, 60, 70, 90 cm) : l'information et l'effet d'ouverture ne font qu'un.
- Couleurs, lettres LOCKIN et pictogrammes tirés des vrais locaux, photos réelles en grand.
- Outils qui répondent aux vraies questions : quelle taille, combien, où, comment y aller.
- Un modèle de page d'adresse qui sert dix adresses sans se répéter grâce aux photos et aux itinéraires.

## Défauts

### Bloquants

Aucun.

### Importants

1. **Safari** : Ouverture, voile et menu iPhone à vérifier sur un Mac (WebKit indisponible pendant l'audit). Effort : 10 min.

### Finition

1. **Sections typographiques** : Formules des boîtes à clés et règles des tarifs sans image : un visuel animé de plus les porterait. Effort : 30 min.
2. **Objet à manipuler** : Aucun objet à attraper sur l'accueil (choix de sobriété) ; une porte à ouvrir au doigt serait possible. Effort : 1 h.

## Mesures clés

| Mesure | Valeur |
|---|---|
| Script d'audit de la skill | standard : 0 échec(s), 2 à regarder, 0 non lancé(s) |
| Audit standard v2 | 18 pages, 0 échec |
| Fluidité | 0 % d'images lentes |
| Ouverture | 2,7 à 2,9 s |
| Temps v1 | environ 2 h 10 de travail |
