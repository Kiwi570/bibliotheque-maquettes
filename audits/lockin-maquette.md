# lockin-maquette

<https://lockin-maquette.vercel.app> · audit du 04/12/2026 · dernier commit 980b321 du 04/12/2026

> Audit d'entrée en bibliothèque : script d'audit de la skill (complet sur 18 pages et 13 tailles en v3, standard en v1 et v2), aperçu de l'accueil en films, captures écran par écran de 11 pages, inventaire de la bibliothèque. Pas d'audit externe : la note est à confirmer.

## Verdict

**93/100 · Prête à envoyer · 0 défaut bloquant**

Consigne à bagages et boîtes à clés dans 8 villes, direction « Mains libres » : blanc des portes de casier, anthracite et jaune de la marque, titres Archivo larges en capitales. L'accueil s'ouvre sur quatre casiers à leur vraie hauteur dont les portes s'ouvrent sur les bagages qui y entrent et le prix ; les outils (« Ça rentre ? », calculateur, réservation en 4 étapes) donnent la taille et le prix. v2 : franchise et 10 pages d'adresse ; v3 : audit complet de l'expérience et ajustements sur tout le site.

## Notes

| Critère | Note | Justification |
|---|---|---|
| 1. Effet « waouh » et niveau premium | 13/15 | Ouverture propre au métier et utile : quatre casiers à l'échelle dont les portes s'ouvrent sur les bagages qui y entrent et le prix, intro LOCKIN qui file vers la porte XL, voile en deux portes, ruban de villes en mots géants, image qui s'ouvre en plein écran ; pas de scène WebGL. |
| 2. Direction artistique et harmonie | 14/15 | Palette de la marque tenue sur 18 pages (clair, anthracite, jaune), typographie franche, vraies photos en grand, mêmes bagages dessinés de l'accueil à la réservation ; quatre sections restent typographiques. |
| 3. Animations et effets | 14/15 | Un effet par section partout : portes et bagages qui se posent, carte qui s'allume, bagages qui tombent, téléphone qui suit les étapes, prix qui roulent, trajet qui se dessine, carte postale qui se pose, portes de fin de page. |
| 4. Expérience ludique et interactions | 9/10 | Casiers de l'ouverture qui s'ouvrent au survol et mènent à leur fiche, « Ça rentre ? », calculateur, filtres gardés dans l'adresse, fiches qui se retournent, réservation simulée avec mur des casiers, total en direct et billet. |
| 5. Tous les formats | 14/15 | Audit complet (13 tailles, tous les modes, 18 pages) à 0 échec après correction du timbre à 320 px ; Safari non vérifié ici. |
| 6. Contenu et fiabilité | 9/10 | 10 adresses, tarifs, règles et itinéraires repris du site ; incohérences du site actuel listées dans le README (Nancy, prix de Lyon, horaires des boîtes à clés, Amiens). |
| 7. Technique et performance | 10/10 | 0 % d'images lentes sur toutes les pages, ouverture en 2,7 s depuis le premier octet, images WebP, aucun calcul lourd au défilement. |
| 8. Mise en ligne | 5/5 | En ligne sur l'adresse courte, dépôt relié à Vercel, page publique sans connexion. |
| 9. Accessibilité | 5/5 | axe-core sans erreur, contrastes mesurés, casiers de l'ouverture accessibles au clavier, carte décorative, formulaires avec erreurs lues, focus visible. |
| **Total** | **93/100** | |

## Points forts

- Les quatre casiers à leur vraie hauteur s'ouvrent sur ce qui y rentre et le prix : l'information, l'effet et le jeu ne font qu'un.
- Couleurs, lettres LOCKIN et pictogrammes tirés des vrais locaux, photos réelles en grand, un seul dessin de bagages sur tout le site.
- Outils qui répondent aux vraies questions : quelle taille, combien, où, comment y aller.
- Un modèle de page d'adresse qui sert dix adresses sans se répéter (photos, itinéraires, carte postale de la ville).

## Défauts

### Bloquants

Aucun.

### Importants

1. **Safari** : Ouverture, voile et menu iPhone à vérifier sur un Mac (WebKit indisponible pendant l'audit). Effort : 10 min.

### Finition

1. **Sections typographiques** : Formules des boîtes à clés, règles des tarifs, apport et histoire de la franchise sans image : un visuel animé de plus les porterait. Effort : 45 min.
2. **Longueur de l'accueil** : 11,4 écrans de défilement pour 8 à 10 visés (scène plein écran comprise). Effort : 20 min.

## Mesures clés

| Mesure | Valeur |
|---|---|
| Script d'audit de la skill | standard : 0 échec(s), 5 à regarder, 1 non lancé(s) |
| Audit complet v3 | 18 pages, 13 tailles, 0 échec |
| Fluidité | 0 % d'images lentes |
| Ouverture | 2,7 s |
| Temps v3 | environ 2 h 10, audit complet compris |
