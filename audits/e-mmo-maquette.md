# e-mmo-maquette

<https://e-mmo-maquette.vercel.app> · audit du 11/12/2026 · dernier commit f0ccd96 du 11/12/2026

> Audit d'entrée en bibliothèque : script d'audit de la skill v11.2.4 (complet en v1 : 0 échec ; v2 : standard complet et formats de l'accueil, 0 échec), aperçu en films, inventaire de la bibliothèque et lecture des captures. Pas d'audit externe : la note est à confirmer.

## Verdict

**88/100 · Prête à envoyer · 0 défaut bloquant**

Agence immobilière agréée IPI à Bruxelles. Direction « La maison bruxelloise » : pierre claire, marine et sable du logo, brique pour les boutons, Gloock et Schibsted Grotesk. Moment au défilement et à la main (v2) : une façade bruxelloise dessinée qui s'allume fenêtre après fenêtre, un métier et son vrai prix par fenêtre ; le client n'avait que des photos de banque d'images, l'identité vient du dessin en code et de neuf objets générés.

## Notes

| Critère | Note | Justification |
|---|---|---|
| 1. Effet « waouh » et niveau premium | 13/15 | La maison qui s'allume au défilement est un vrai moment propre au métier (affiche orange « À vendre » avec le numéro, porte qui s'ouvre à la fin) ; le reste de l'accueil reste sobre, sans WebGL. |
| 2. Direction artistique et harmonie | 14/15 | Palette tirée du logo tenue sur six pages, deux fonds de la même famille, Gloock très grande ; chaque page a son ouverture (porte en arche, bandeau, 0 € géant, Une, plan dessiné, tableau à clés). |
| 3. Animations et effets | 14/15 | Une animation par section et une petite animation propre presque partout (clé sur le trait, coches, cachet, affiches, mètre, serrure, ticket, tampon, onde) ; une scène collante pour le moment. |
| 4. Expérience ludique et interactions | 8/10 | Façade à fenêtres-boutons avec démonstration qui s'arrête au premier geste, calcul de la commission de location, filtres d'articles gardés dans l'adresse, formulaire prérempli. |
| 5. Tous les formats | 14/15 | Audit complet sans échec sur 13 tailles et trois modes ; la maison occupe 99 % de l'écran sur ordinateur, 97 % sur téléphone, 88 % sur petit téléphone. |
| 6. Contenu et fiabilité | 8/10 | Grille tarifaire réelle (extraite d'une image), mentions IPI et AXA, articles résumés ; aucune photo réelle de bien, d'agence ni d'équipe, forfait de vente sans montant. |
| 7. Technique et performance | 9/10 | Site statique généré, images WebP par tailles, polices hébergées, boucles arrêtées hors écran ; fluidité dans les seuils. |
| 8. Mise en ligne | 4/5 | Dépôt et Vercel en place, noindex, images de partage par page ; la protection Vercel est à désactiver. |
| 9. Accessibilité | 4/5 | Fenêtres en vrais boutons nommés, fiches annoncées, contrastes conformes ; mention « Illustration générée » à 12 px. |
| **Total** | **88/100** | |

## Points forts

- Le moment raconte le métier avec les données du client : six métiers et leur prix sur une façade bruxelloise
- Identité construite sans aucune photo réelle : dessin en code et objets générés, jamais un faux bien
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
| Script d'audit de la skill | complet : 0 échec(s), 2 à regarder, 0 non lancé(s) |
| Audit | v1 complet : 0 échec ; v2 standard et formats de l'accueil : 0 échec |
| Moment | scène de 5,2 écrans, 99 à 100 % de l'écran sur tous les formats |
| Accueil | 12,5 écrans ordinateur, 15,2 téléphone |
