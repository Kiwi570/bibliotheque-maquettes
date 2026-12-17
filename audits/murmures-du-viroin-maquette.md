# murmures-du-viroin-maquette

<https://murmures-du-viroin-maquette.vercel.app> · audit du 17/12/2026 · dernier commit 633703a du 17/12/2026

> Audit d'entrée en bibliothèque : script d'audit de la skill (complet, v11.2.4 : 0 échec, v2), aperçu en films, inventaire de la bibliothèque et lecture des captures. Pas d'audit externe : la note est à confirmer.

## Verdict

**92/100 · Prête à envoyer · 0 défaut bloquant**

Gîte rural au bord du Viroin : blanc lin, vert rivière et brique, Petrona en titres unis. Le moment, une roue des douze mois que l'on tourne à la main, ouvre en cercle la vraie photo du mois, donne la saison et le prix du week-end, et mène à la demande réglée sur ce mois. Toutes les images sont des photos du client. Version 2 après un audit qualitatif de l'expérience.

## Notes

| Critère | Note | Justification |
|---|---|---|
| 1. Effet « waouh » et niveau premium | 14/15 | La roue de l'année tirée des photos du client, avec invitation à tourner, photo qui s'ouvre en cercle et retour au mois du jour ; intro qui finit sur la pastille du mois ; pas de WebGL |
| 2. Direction artistique et harmonie | 14/15 | Palette tenue sur six pages, vert Viroin et vert pâle pour rythmer, brique pour l'action, médaillons ronds en fin de page ; meilleures photos du lieu en v2 |
| 3. Animations et effets | 14/15 | Chaque section bouge : feuilles qui tombent, lits qui tombent en place, marcheur sur le chemin, lits vus d'en haut qui se rapprochent, pictogrammes qui se dessinent, douze mois qui se remplissent, sentier, vapeur, onde |
| 4. Expérience ludique et interactions | 9/10 | Roue au doigt, à la souris et au clavier, calendrier, demande en trois étapes avec estimation, barre des saisons qui remplit la demande, visionneuse, filtres gardés dans l'adresse, cartes qui défilent sur téléphone |
| 5. Tous les formats | 14/15 | Audit complet sur 13 tailles sans échec ; accueil passé de 10,5 à 9 écrans sur téléphone et Autour de 16 à 13 |
| 6. Contenu et fiabilité | 9/10 | Faits repris du site, incohérences du client signalées dans le README ; répartition des couchages déduite, à confirmer |
| 7. Technique et performance | 9/10 | Socle, ouverture sous 3 s, 0 % d'images lentes, mouvement passé ; Safari non vérifié ici |
| 8. Mise en ligne | 5/5 | En ligne et publique sur Vercel, noindex, images de partage, vercel.json sans blocage d'iframe |
| 9. Accessibilité | 4/5 | Contrastes et zones tactiles tenus, roue et visionneuse au clavier, liste qui défile atteignable au clavier ; libellés SVG du plan décoratifs |
| **Total** | **92/100** | |

## Points forts

- Le moment répond à la vraie question du visiteur (quand venir, à quel prix) avec les vraies photos du client, mois par mois
- Petites trouvailles qui racontent le lieu : le marcheur du chemin à pied, les lits vus d'en haut, l'année des saisons en douze cases
- Aucune image générée, lieux compris

## Défauts

### Bloquants

Aucun.

### Importants

1. **Prix de moyenne saison absent** : Le site du client ne le donne pas : « Sur demande » sur la roue et la page Tarifs. Effort : à fournir par le client.

### Finition

1. **Photos des chambres** : Un peu floues, acceptées comme photos du lieu. Effort : nouvelles photos du client.
2. **Couchages et façade à confirmer** : Répartition des huit couchages déduite ; maison de brique de la carte À vélo à confirmer comme le gîte. Effort : une question au client.
3. **Retour arrière** : Changement brusque mesuré au retour sur la page du gîte (photo qui se recale). Effort : faible.

## Mesures clés

| Mesure | Valeur |
|---|---|
| Script d'audit de la skill | complet : 0 échec(s), 10 à regarder, 1 non lancé(s) |
