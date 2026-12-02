# panoptikum-maquette

<https://panoptikum-maquette.vercel.app> · audit du 02/12/2026 · dernier commit 79c29d5 du 02/12/2026

> Audit d'entrée en bibliothèque : script d’audit de la skill (complet, v2 : 0 échec sur 546 mesures et 14 pages), inventaire de la bibliothèque, aperçu en films et lecture des captures Pas d'audit externe : la note est à confirmer.

## Verdict

**85/100 · Prête à envoyer · 0 défaut bloquant**

Compagnie bruxelloise de marionnettes et de théâtre d’objet, direction « Les fils » : tout ce qui compte pend à des fils. À l’ouverture, le logo pend à une croix de bois que la souris mène ; le répertoire glisse suspendu à une perche, SALZA s’ouvre en plein écran, le ballon de Mr Fragile se gonfle et éclate. La v2, issue d’un audit UX, a ajouté le jeu, remis les fiches dans l’ordre d’un programmateur (bande « En pratique », dates repliées) et réchauffé la palette.

## Notes

| Critère | Note | Justification |
|---|---|---|
| 1. Effet « waouh » et niveau premium | 12/15 | ouverture forte (photo SALZA, poursuite de lumière, logo qui descend sur ses fils puis pantin à croix) ; plein écran SALZA ; manque un second temps aussi fort en milieu d’accueil |
| 2. Direction artistique et harmonie | 13/15 | noir, charbon chaud et papier, un seul rouge réservé aux boutons et aux objets ; Bricolage condensé en titres géants ; fils et perche donnent un motif commun à toutes les pages |
| 3. Animations et effets | 13/15 | fils en ressorts selon la vitesse, perche horizontale, plein écran, mots géants, trait dessiné, tournée qui s’allume dans l’ordre des dates ; rien de gratuit |
| 4. Expérience ludique et interactions | 8/10 | pantin à croix mené par la souris, logo qui saute, ballon à gonfler, cartes qui penchent vers la souris, carte de tournée qui répond ; sur téléphone, le jeu se réduit au toucher |
| 5. Tous les formats | 14/15 | 0 échec à l’audit complet (14 formats, sans JavaScript, sans WebGL) ; ouverture des fiches recomposée sur téléphone ; accueil long sur téléphone (11,4 écrans) |
| 6. Contenu et fiabilité | 8/10 | textes, dates et presse repris du site actuel sans rien inventer ; images Grok marquées ; mentions légales et fiches techniques à compléter par la compagnie |
| 7. Technique et performance | 8/10 | pages générées depuis les données, images WebP aux formats affichés ; 4 % d’images lentes au défilement avec processeur ralenti |
| 8. Mise en ligne | 5/5 | GitHub et Vercel, adresse courte, noindex, pas de blocage d’iframe |
| 9. Accessibilité | 4/5 | ballon et cartes au clavier, focus visible, contrastes corrigés ; la bulle de la carte n’existe qu’à la souris et au toucher (les dates restent dans les listes) |
| **Total** | **85/100** | |

## Points forts

- Pantin à croix à l’ouverture : la croix tangue, suit la souris, le logo suit en pendule et saute au clic
- Ballon de Mr Fragile à gonfler en appui long, qui éclate et repousse, utilisable au clavier
- Répertoire suspendu à une perche qui glisse au défilement
- Fiches spectacles dans l’ordre d’un programmateur : teaser à côté de Programmer, bande « En pratique », dates repliées
- Tournée repliée par année et carte qui donne les dates d’une ville

## Défauts

### Bloquants

Aucun.

### Importants

1. **Safari** : non vérifié ici (WebKit indisponible) : à regarder sur Mac et iPhone. Effort : 15 min.
2. **Informations à fournir** : mentions légales, fiches techniques de sept spectacles, confirmation des « 6 éditions » de Charleville. Effort : client.

### Finition

1. **Accueil sur téléphone** : 11,4 écrans, dont un écran presque vide au début du plein écran SALZA. Effort : 30 min.
2. **Fluidité** : 4 % d’images de plus de 50 ms au défilement avec processeur ralenti 4 fois. Effort : 30 min.

## Mesures clés

| Mesure | Valeur |
|---|---|
| Script d'audit de la skill | complet : 0 échec(s), 52 à regarder, 1 non lancé(s) |
| Accueil | 9,3 écrans sur ordinateur (11,5 en v1), 11,4 sur téléphone |
| Page Spectacles | 7,5 écrans sur ordinateur (12,7 en v1), 8 sur téléphone (15,5 en v1) |
| Premier écran | 8 % bouge seul en 2 s, 8 % réagit à la souris |
