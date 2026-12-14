# shiatsu-montreux-esther-maquette

<https://shiatsu-montreux-esther-maquette.vercel.app> · audit du 14/12/2026 · dernier commit 0c59ffa du 14/12/2026

> Audit d'entrée en bibliothèque : script d'audit de la skill (standard, puis passe des formats complète et relance ciblée), inventaire de la bibliothèque et lecture des captures. Pas d'audit externe : la note est à confirmer.

## Verdict

**83/100 · À peaufiner · 0 défaut bloquant**

Direction « Pression » : papier, encre et un seul point vermillon, grille suisse et titres Host Grotesk pour une praticienne de shiatsu à Montreux. Le moment est l'ouverture même : on presse la vraie photo des mains d'Esther, la pression descend des doigts aux pouces puis aux paumes, avec la séance et le prix de chaque palier. Six pages et la 404, vraies photos d'Esther au travail.

## Notes

| Critère | Note | Justification |
|---|---|---|
| 1. Effet « waouh » et niveau premium | 12/15 | Le moment tient sur la vraie photo du client et dit le métier (shi, le doigt ; atsu, la pression) ; le reste de l'accueil reste plus classique. |
| 2. Direction artistique et harmonie | 13/15 | Palette tenue sur tout le site (papier, encre, vermillon), ensō redessiné, sceau 指圧 ; deux sections encre par page au plus. |
| 3. Animations et effets | 12/15 | Une petite animation par section (appui, cadrans, langues, étoiles, enveloppe, onde, sceau, frise, tampons, prix qui comptent) ; rien de lourd. |
| 4. Expérience ludique et interactions | 8/10 | Moment à la main, réservation simulée par jours réels, carte cadeau composée en direct, saisons chinoises calculées. |
| 5. Tous les formats | 13/15 | Zéro échec sur 13 tailles après corrections ; premiers écrans recomposés en 320×568, 844×390 et 1000×560. |
| 6. Contenu et fiabilité | 9/10 | Prix, horaires, parcours et avis repris du site ; promesses de soin retirées ; dates des saisons calculées. |
| 7. Technique et performance | 8/10 | Site statique généré, fluidité passée, WebGL non utilisé ; 4 passes d'audit pour arriver à zéro. |
| 8. Mise en ligne | 4/5 | En ligne ; protection Vercel à désactiver par l'utilisateur au moment de l'ajout. |
| 9. Accessibilité | 4/5 | Moment utilisable au clavier (Espace ou Entrée maintenus), contrastes vérifiés, visionneuse en dialog natif. |
| **Total** | **83/100** | |

## Points forts

- Le moment sur la vraie photo des mains, qui explique le mot shiatsu
- Ouvertures toutes différentes : photo à presser, sceau, prix géants, portrait rond, carte posée, horaires géants
- Contenu fidèle et prudent (aucune promesse de soin)

## Défauts

### Bloquants

Aucun.

### Importants

1. **Sections typographiques** : Tarifs, avis et formulaires sans photo : voulu, mais l'accueil gagnerait une image de plus vers les avis. Effort : faible.

### Finition

1. **Retour arrière** : Le bouton Réserver de la fiche du moment réapparaît en s'animant au retour arrière. Effort : faible.

## Mesures clés

| Mesure | Valeur |
|---|---|
| Script d'audit de la skill | complet : 0 échec(s), 8 à regarder, 0 non lancé(s) |
