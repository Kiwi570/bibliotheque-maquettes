# 311films-maquette

<https://311films-maquette.vercel.app> · audit du 11/12/2026 · dernier commit f181237 du 11/12/2026

> Audit d'entrée en bibliothèque : script d'audit de la skill (complet sur 6 pages et 13 tailles, relances ciblées, profil de fluidité), revue de toutes les pages et de leurs états, inventaire de la bibliothèque et lecture des captures. Pas d'audit externe : la note est à confirmer.

## Verdict

**93/100 · Prête à envoyer · 0 défaut bloquant**

Direction « Plateau de nuit » pour une société de production audiovisuelle : noir et blanc du logo didone, accent rouge des voyants d'enregistrement, Antonio en titres unis. L'accueil s'ouvre en cinémascope après une amorce « 3 · 1 · 1 » et porte la claquette : on fait claquer le clap pour passer d'un film à l'autre dans un moniteur de tournage (REC, timecode, format). La v2, après une revue complète de l'expérience, ajoute le couloir d'affiches de métro, la régie « À l'antenne », les chapitres des réalisations, le curseur viseur et le carton de fin.

## Notes

| Critère | Note | Justification |
|---|---|---|
| 1. Effet « waouh » et niveau premium | 14/15 | La claquette devient un moniteur de tournage (coins du cadre, REC, timecode qui repart à chaque prise, format affiché) ; le couloir de métro donne enfin de la taille aux affiches. Il manque une vraie bande démo du client. |
| 2. Direction artistique et harmonie | 14/15 | Palette tenue (noir, noir 2, crème, rouge), titres unis Antonio, logo vectorisé, une ouverture par page, carton « Fin » commun. Deux sections de l'accueil restent typographiques (marques, métiers). |
| 3. Animations et effets | 14/15 | Chaque section bouge : régie dont une marque passe « À l'antenne », pistes de montage, couloir qui défile au défilement, générique, viseur, bague, étalonnage, pellicule, ardoise. L'ondulation WebGL de « Moteur ? » remplacée par une parallaxe, pour la fluidité. |
| 4. Expérience ludique et interactions | 9/10 | Clap au clic, au doigt et au clavier, filtres dans l'adresse, aperçu vidéo au survol, visionneuse avec compteur, brief en étapes avec ardoise, curseur viseur à la souris, menu téléphone avec appel direct. |
| 5. Tous les formats | 14/15 | 0 échec sur 13 tailles ; sur téléphone le film prend toute la largeur, collé au clap. Un film 16:9 reste une bande en portrait, c'est son format. |
| 6. Contenu et fiabilité | 9/10 | Aucun chiffre inventé ; marques déduites des images (Alterna Energies d'après le maillot) signalées à confirmer ; portrait de Jean non confirmé, non utilisé. |
| 7. Technique et performance | 10/10 | Vidéos réencodées (0,3 à 2,5 Mo), accueil à 3 % d'images lentes sur ordinateur ralenti (13 % avant le retrait du WebGL), 0 % sur téléphone, intro 2,5 s. |
| 8. Mise en ligne | 5/5 | noindex, images de partage, vercel.json sans cadre interdit, .vercelignore, déploiement GitHub vers Vercel automatique. |
| 9. Accessibilité | 4/5 | axe sans erreur, focus gardé dans la visionneuse, couloir et frise atteignables au clavier, contrastes mesurés ; Safari non vérifié ici. |
| **Total** | **93/100** | |

## Points forts

- Le moment : un clap qui coupe d'un film à l'autre dans un moniteur de tournage
- Les 15 vidéos du site Wix récupérées et intégrées
- L'intro amorce « 3 · 1 · 1 » qui devient le logo
- Le couloir d'affiches de métro qui défile au défilement
- Une ouverture distincte par page et un carton « Fin » commun

## Défauts

### Bloquants

Aucun.

### Importants

1. **Marques à confirmer** : Les films du site actuel n'ont pas de légende : marques déduites des images. Effort : faible.

### Finition

1. **Sections typographiques** : Les marques et les métiers de l'accueil restent sans image. Effort : faible.
2. **Deux affiches en grand** : Deux affiches LABAZ de qualité moyenne s'affichent en grand dans la claquette. Effort : faible.

## Mesures clés

| Mesure | Valeur |
|---|---|
| Script d'audit de la skill | complet : 0 échec(s), 5 à regarder, 0 non lancé(s) |
| Intro | 2,5 s |
| Fluidité de l'accueil | 3 % d'images lentes (ordinateur ralenti), 0 % sur téléphone |
| Audit complet v2 | 1 échec (fluidité), corrigé : 0 échec |
