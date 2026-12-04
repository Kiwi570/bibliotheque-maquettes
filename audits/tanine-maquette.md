# tanine-maquette

<https://tanine-maquette.vercel.app> · audit du 04/12/2026 · dernier commit e01bcab du 04/12/2026

> Audit d'entrée en bibliothèque : script d'audit de la skill (v3 : audit complet, 13 tailles, 0 échec), revue d'expérience page par page, inventaire de la bibliothèque et lecture des captures. Pas d'audit externe : la note est à confirmer.

## Verdict

**91/100 · Prête à envoyer · 0 défaut bloquant**

Direction « Michel arrive » : blanc du camion, vert d'eau des tables et rouge du logo, Young Serif et Figtree. Moment de l'accueil, « Michel s'ouvre » : le wine truck dessiné en code arrive au défilement, lève son volet et l'ardoise des trois formules vient en plein écran. La v2 a ajouté une petite mise en scène tirée du vin dans chaque section ; la v3, après un audit d'expérience, corrige le dévoilement de l'ardoise, remonte le prix d'appel, garde l'aperçu de la carte cadeau à côté du formulaire et ajoute pictos dessinés, verres qui trinquent et verre de l'appel pro.

## Notes

| Critère | Note | Justification |
|---|---|---|
| 1. Effet « waouh » et niveau premium | 13/15 | Michel qui s'ouvre sur l'ardoise, plus une petite surprise par section (guirlande, bouchon, petit camion, verres qui trinquent, verres du banquet) |
| 2. Direction artistique et harmonie | 13/15 | palette prise dans les photos du client et tenue partout ; Young Serif chaleureuse ; illustrations générées dans la même lumière |
| 3. Animations et effets | 14/15 | scène collante riche, ardoise qui se dévoile dans l'ordre ; pictos dessinés au trait sur trois sections, verres qui trinquent, verre du logo qui se remplit ; boucles à l'écran seulement ; pas de WebGL |
| 4. Expérience ludique et interactions | 9/10 | ardoise vers le devis prérempli, carte cadeau avec aperçu collant pendant la saisie, devis en étapes avec Clémence de vive voix à côté, verres qui trinquent au survol |
| 5. Tous les formats | 14/15 | audit complet sans échec ; ardoise recomposée pour tablette et téléphone à l'horizontale ; fiches des formules et pied de page raccourcis au téléphone |
| 6. Contenu et fiabilité | 9/10 | tout vient du site, de l'article et des avis réels ; incohérences de formules arbitrées avec l'utilisateur ; marchés sans horaires ; plus de « à compléter » dans les formulaires |
| 7. Technique et performance | 9/10 | intro sous 3 s ; 0 % d'images lentes au défilement sur toutes les pages, ordinateur et téléphone |
| 8. Mise en ligne | 5/5 | en ligne sur l'adresse courte, publique (protection standard : seules les adresses de déploiement sont verrouillées) |
| 9. Accessibilité | 5/5 | contrastes, clavier et axe-core sans erreur |
| **Total** | **91/100** | |

## Points forts

- Le moment est le métier : le camion ouvre son volet et l'ardoise montre les vrais prix.
- Chaque section a sa petite mise en scène tirée du vin, sans surcharge.
- Le verre du logo devient l'intro et les appels finals de l'accueil et de la page Professionnels.
- La carte cadeau se compose sous les yeux, à côté du formulaire.
- Une ouverture différente par page dans un seul système de couleurs.

## Défauts

### Bloquants

Aucun.

### Importants

1. **Safari non vérifié** : Intro, voile, scène de Michel et menu à vérifier sur Mac et iPhone. Effort : 15 min.

### Finition

1. **Sections de texte sans photo** : Occasions, ce qui est compris, avis et appel sur Particuliers, occasions sur Professionnels, ce que la carte permet : typographiques, animées par des pictos. Effort : 30 min.
2. **Rechargement au milieu de Particuliers** : 7 % d'écart après rechargement : en-tête caché et photo qui finit d'apparaître. Effort : 10 min.

## Mesures clés

| Mesure | Valeur |
|---|---|
| Script d'audit de la skill | complet : 0 échec(s), 9 à regarder, 1 non lancé(s) |
| Accueil | 12,4 écrans sur ordinateur, 15,1 sur téléphone (mesure de la v2, accueil inchangé) |
| Moment | 99 % de l'écran sur ordinateur, 100 % sur téléphone, 3,6 à 4,2 écrans |
| Effets du plan | 14 sur 14 présents |
| Fluidité | 0 % d'images lentes |
