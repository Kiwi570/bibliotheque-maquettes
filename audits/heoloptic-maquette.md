# heoloptic-maquette

<https://heoloptic-maquette.vercel.app> · audit du 01/12/2026 · dernier commit 7095dc6 du 01/12/2026

> Audit d'entrée en bibliothèque : script d’audit de la skill (complet, v2 : 0 échec), inventaire de la bibliothèque et lecture des captures. Pas d'audit externe : la note est à confirmer.

## Verdict

**86/100 · Prête à envoyer · 0 défaut bloquant**

Direction « Héol, le soleil du Cap » : sable, encre marine, bleu mer et l’orange du logo, Fraunces et Atkinson Hyperlegible Next pour une clientèle souvent âgée. L’accueil se joue avec un verre correcteur qui rend nette la photo des montures, parle aux trois publics, déroule la tournée avec le camion et finit en test de vue. Pages intérieures solides mais moins fortes que l’accueil, et beaucoup d’illustrations générées en attendant de vraies photos.

## Notes

| Critère | Note | Justification |
|---|---|---|
| 1. Effet « waouh » et niveau premium | 12/15 | verre correcteur manipulable en ouverture et fin en échelle de lecture : deux moments forts propres au métier ; pages intérieures plus classiques |
| 2. Direction artistique et harmonie | 13/15 | palette tenue partout, typographie cohérente et lisible ; les illustrations générées restent dans la même lumière que les photos du client |
| 3. Animations et effets | 12/15 | mise au point des photos, tournée épinglée, chiffres qui comptent, route qui se trace, rangée à élan ; quelques sections intérieures n’ont qu’une apparition |
| 4. Expérience ludique et interactions | 8/10 | verre à faire glisser, onglets « Pour qui ? », vérificateur de commune sur la carte, rangée à attraper, galerie filtrable, demande préremplie avec récapitulatif |
| 5. Tous les formats | 14/15 | audit complet sans échec de 320 à 1920 px ; tournée simplifiée en liste sur téléphone |
| 6. Contenu et fiabilité | 8/10 | tout est sourcé (site, conditions commerciales, presse) ; liste des communes et textes « Pour qui ? » à valider, aucun avis client, illustrations générées signalées |
| 7. Technique et performance | 9/10 | 0 % d’images lentes, 0,4 à 0,6 s de calcul au chargement sur téléphone ralenti, intro sous 3 s |
| 8. Mise en ligne | 5/5 | en ligne sur l’adresse courte, noindex, en-têtes conformes |
| 9. Accessibilité | 5/5 | police pour malvoyants, contrastes vérifiés, clavier et axe-core sans erreur |
| **Total** | **86/100** | |

## Points forts

- Le verre correcteur : l’effet signature est le geste du métier, et il se manipule.
- La fin de l’accueil reprend la phrase du camion en échelle de lecture d’opticien.
- « Votre commune est-elle sur la tournée ? » répond tout de suite et allume la ville sur la carte.
- Lisibilité pensée pour des visiteurs âgés : Atkinson Hyperlegible Next, corps de texte de 17 à 19 px, numéro toujours visible.

## Défauts

### Bloquants

Aucun.

### Importants

1. **Accueil long** : environ 12 écrans sur ordinateur, tournée épinglée comprise (8 à 10 attendus). Effort : 1 h pour fusionner conditions et zone.
2. **Illustrations générées** : 13 images Grok pour les lieux, services et ouvertures intérieures, faute de photos réelles de visite et de l’atelier. Effort : dès réception des photos du client.
3. **Objet d’ouverture** : Le service et Contact s’ouvrent depuis le centre de l’écran, pas depuis un objet de la page. Effort : 30 min.

### Finition

1. **Étapes sur téléphone** : la tournée y devient une liste sans visuel. Effort : 30 min.
2. **Retour avant** : un court instant sans image à l’ouverture du Service en navigation avant (déjà en v1, socle).

## Mesures clés

| Mesure | Valeur |
|---|---|
| Script d'audit de la skill | complet : 0 échec(s), 17 à regarder, 1 non lancé(s) |
| Intro | 2,7 à 2,9 s |
| Fluidité | 0 % d’images lentes (ordinateur et téléphone) |
| Vitesse | 0,40 à 0,58 s de calcul au chargement |
