# e-mmo-maquette

<https://e-mmo-maquette.vercel.app> · audit du 11/12/2026 · dernier commit afd79ca du 11/12/2026

> Audit d'entrée en bibliothèque : script d'audit de la skill v11.2.4 (complet en v1 et en v3 : 0 échec), aperçu en films, relecture écran par écran de la v2, inventaire de la bibliothèque et lecture des captures. Pas d'audit externe : la note est à confirmer.

## Verdict

**89/100 · Prête à envoyer · 0 défaut bloquant**

Agence immobilière agréée IPI à Bruxelles. Direction « La maison bruxelloise » : pierre claire, marine et sable du logo, brique pour les boutons, Gloock et Schibsted Grotesk. Moment au défilement et à la main : une façade bruxelloise dessinée qui s'allume fenêtre après fenêtre, un métier et son vrai prix par fenêtre. Le client n'avait que des photos de banque d'images : en v3 l'identité est entièrement dessinée (façade, plan, cachet, onze pictogrammes d'articles), avec neuf objets générés.

## Notes

| Critère | Note | Justification |
|---|---|---|
| 1. Effet « waouh » et niveau premium | 13/15 | La maison qui s'allume au défilement est un vrai moment propre au métier (affiche orange « À vendre » avec le numéro, porte qui s'ouvre à la fin) ; le reste de l'accueil reste sobre, sans WebGL. |
| 2. Direction artistique et harmonie | 15/15 | Palette du logo tenue sur six pages, un seul système d'illustration dessiné (façade, plan, cachet, pictogrammes au trait, tuiles colorées par sujet), chaque page avec son ouverture propre. |
| 3. Animations et effets | 14/15 | Une animation par section et une petite animation propre presque partout (clé sur le trait, coches, cachet, affiches, mètre, serrure, ticket, tampon, onde) ; une scène collante pour le moment. |
| 4. Expérience ludique et interactions | 8/10 | Façade à fenêtres-boutons avec démonstration qui s'arrête au premier geste, calcul de la commission de location, filtres d'articles gardés dans l'adresse, formulaire prérempli. |
| 5. Tous les formats | 14/15 | Audit complet sans échec sur 13 tailles et trois modes ; la maison occupe 99 % de l'écran sur ordinateur, 97 % sur téléphone, 88 % sur petit téléphone. |
| 6. Contenu et fiabilité | 8/10 | Grille tarifaire réelle (extraite d'une image), mentions IPI et AXA, onze articles résumés avec leur date ; aucune photo réelle de bien, d'agence ni d'équipe, forfait de vente sans montant. |
| 7. Technique et performance | 9/10 | Site statique généré, images WebP par tailles, polices hébergées, boucles arrêtées hors écran ; fluidité dans les seuils. |
| 8. Mise en ligne | 4/5 | Dépôt et Vercel en place, noindex, images de partage par page ; la protection Vercel est à désactiver. |
| 9. Accessibilité | 4/5 | Fenêtres en vrais boutons nommés, fiches annoncées, contrastes conformes ; mention « Illustration générée » à 12 px. |
| **Total** | **89/100** | |

## Points forts

- La maison qui s'allume au défilement raconte les métiers avec les prix du client
- Identité entièrement dessinée, cohérente de l'accueil au contact, sans aucune photo de banque d'images
- La grille tarifaire, enfermée dans une image sur le site actuel, devient une page lisible avec un calcul

## Défauts

### Bloquants

Aucun.

### Importants

1. **Photos réelles** : Aucune photo de l'agence, de l'équipe ni des biens : à demander au client (liste dans le README). Effort : faible.

### Finition

1. **Mention IA à 12 px** : La mention « Illustration générée » reste à 12 px sur ordinateur. Effort : faible.
2. **Articles** : Les articles complets du blog ne sont pas repris (résumés seulement). Effort : moyen.

## Mesures clés

| Mesure | Valeur |
|---|---|
| Script d'audit de la skill | complet : 0 échec(s), 16 à regarder, 1 non lancé(s) |
| Audit complet v3 | 0 échec, 16 à regarder |
| Moment | scène de 5,2 écrans, 99 à 100 % de l'écran |
| Accueil | 12,1 écrans ordinateur, 15,1 téléphone ; premier écran qui bouge seul : 8 % ordinateur, 13 % téléphone |
