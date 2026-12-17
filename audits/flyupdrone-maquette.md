# flyupdrone-maquette

<https://flyupdrone-maquette.vercel.app> · audit du 17/12/2026 · dernier commit d00f283 du 17/12/2026

> Audit d'entrée en bibliothèque : script d'audit de la skill (complet, v11.2.4) sur la v2, aperçu en films, inventaire de la bibliothèque et lecture des captures. Pas d'audit externe : la note est à confirmer.

## Verdict

**85/100 · Prête à envoyer · 0 défaut bloquant**

Télépilote de drone à Vannes (audiovisuel et missions techniques). Direction « L'écran du télépilote » : gris papier, encre bleu nuit, orange des rubans de balisage, Space Grotesk. Le moment de l'accueil fait choisir son projet au visiteur : l'écran de vol change de vraie photo et de mode (photo, vidéo, suivi, inspection, thermo, ortho). Belle matière photo du client, partout en grand ; visée de drone en fil (réticule, coins, curseur).

## Notes

| Critère | Note | Justification |
|---|---|---|
| 1. Effet « waouh » et niveau premium | 12/15 | Ouverture en visée de drone et moment à la main sur sept vraies prises de vue ; la vidéo d'ouverture du client n'est pas encore posée. |
| 2. Direction artistique et harmonie | 13/15 | Palette tenue sur six pages, une composition d'ouverture par page, photos du client en grand. |
| 3. Animations et effets | 12/15 | Chaque section bouge (audit : toutes), petites animations du métier : coins de visée, dix jours ouvrés, tampons, traits de vol, banc de montage, pictos, plan de vol. |
| 4. Expérience ludique et interactions | 8/10 | Écran du télépilote au clic, au doigt, au clavier et au glissé ; visionneuse, filtres, devis en étapes avec jauge des jours ouvrés. |
| 5. Tous les formats | 14/15 | Audit complet : 0 échec sur 13 tailles et tous les modes ; moment entier à 320×568 et 1366×768. |
| 6. Contenu et fiabilité | 9/10 | Uniquement les données du site actuel (20 Mpx, 4K, 10 jours ouvrés, SNCF Réseau, Kergonan) ; lieux nommés seulement quand ils sont sûrs. |
| 7. Technique et performance | 9/10 | 0 % d'images lentes, intro sous 3 s, moins de 0,4 s de calcul au chargement sur téléphone ralenti. |
| 8. Mise en ligne | 4/5 | En ligne sur Vercel ; protection Vercel à désactiver, logo du client encore provisoire. |
| 9. Accessibilité | 4/5 | axe sans erreur, contrastes mesurés, boutons du moment en aria-pressed, visionneuse au clavier. |
| **Total** | **85/100** | |

## Points forts

- Le moment tient sur les vraies photos du client, y compris une vraie image thermique : rien de simulé.
- Une ouverture différente par page (visée plein cadre, scindée, titre puis bandeau, mosaïque, numéro en très grand).
- La visée de drone relie tout le site sans écraser le moment : réticule, coins, curseur, iris des transitions.

## Défauts

### Bloquants

Aucun.

### Importants

1. **Vidéo d'ouverture absente** : Le site Wix contient sept vidéos du client : à récupérer en .mp4 pour l'ouverture de l'accueil. Effort : 15 min.
2. **Logo provisoire** : Marque en réticule en attendant le logo FlyUp Drone. Effort : 10 min.

### Finition

1. **Safari non vérifié** : WebKit indisponible dans la session. Effort : 5 min.
2. **Rechargement de la page Audiovisuel** : 4,9 % d'écart à la même position (banc de montage en mouvement).

## Mesures clés

| Mesure | Valeur |
|---|---|
| Script d'audit de la skill | complet : 0 échec(s), 2 à regarder, 0 non lancé(s) |
