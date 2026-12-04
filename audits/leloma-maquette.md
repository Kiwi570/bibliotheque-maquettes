# leloma-maquette

<https://leloma-maquette.vercel.app> · audit du 04/12/2026 · dernier commit 4fdd61e du 04/12/2026

> Audit d'entrée en bibliothèque : script d'audit de la skill v11.2.2 (v1 : standard, formats, complet à 0 échec ; v2 après audit qualitatif : standard, passe des formats et relance ciblée à 0 échec ; v3 régie retravaillée : audit ciblé accueil et studios, 0 échec après deux relances), inventaire de la bibliothèque et lecture des captures. Pas d'audit externe : la note est à confirmer.

## Verdict

**89/100 · Prête à envoyer · 0 défaut bloquant**

Tiers-lieu audiovisuel à Massy, direction « La régie » : plateau dans le noir, bandes papier, rouge REC du logo (le point de LE L●MA). Le moment de l'accueil est une régie épinglée où le défilement pousse le levier du mélangeur : les trois studios passent à l'antenne avec leur plan coté, leurs mesures et leurs prix, tirés des fiches techniques publiées en images sur le site actuel.

## Notes

| Critère | Note | Justification |
|---|---|---|
| 1. Effet « waouh » et niveau premium | 13/15 | La régie reste le temps fort (levier, fondu puis volet, plans cotés centrés avec usages) ; l'ouverture en viseur avec collimateur ; la v2 ajoute des seconds temps : comparatif des studios à barres de surface, salle de réunion vue de dessus, curseur collimateur. |
| 2. Direction artistique et harmonie | 14/15 | Palette tenue partout (plateau #16161D, papier, rouge REC), League Spartan des fiches du client en capitales, une ouverture propre à chaque page ; les fins de page portent maintenant les choix propres à chaque page. |
| 3. Animations et effets | 14/15 | Chaque section bouge avec une animation tirée du métier (time-code, conducteur, levier des tarifs, piste de montage, ON AIR, prompteur, clap, table traçante, pellicule, projecteurs, chaises, incrustation, frise, rôles, badge, mire) ; la régie coupe en temps réel (fondu, volet) avec aperçu PVW, programme qui respire et chiffres qui défilent. |
| 4. Expérience ludique et interactions | 9/10 | Régie pilotable au doigt et au défilement, levier jour/semaine/mois, comparatif des studios avec devis prérempli, choix directs vers le devis en fin de page, incrustation sur fond vert, devis en trois étapes avec récapitulatif ; pas de calculateur de devis. |
| 5. Tous les formats | 13/15 | Audit complet sans échec sur 13 tailles et les trois modes ; Safari à vérifier sur le Mac. |
| 6. Contenu et fiabilité | 9/10 | Tarifs et fiches techniques sortis des images du site actuel ; faux témoignages de personnalités écartés ; manques et incohérences listés dans la fiche du README (logo, kits, studio photo, ateliers). |
| 7. Technique et performance | 9/10 | Ouvertures sous 3 s, 0 % d'images lentes, calcul au chargement sous 0,6 s sur téléphone ralenti. |
| 8. Mise en ligne | 4/5 | En ligne sur Vercel, noindex, images de partage ; la protection Vercel était à désactiver après la mise en ligne. |
| 9. Accessibilité | 4/5 | Contrastes et clavier conformes à l'audit ; voyants décoratifs masqués aux lecteurs d'écran. |
| **Total** | **89/100** | |

## Points forts

- La régie : le défilement pousse le levier, LOMA135, LOMA58 et studio photo passent à l'antenne avec plans cotés, mesures et prix réels
- Le point rouge du logo devient le voyant REC : intro, viseur, voile en iris
- Les tarifs des studios, publiés en images, passent en vrai texte
- Studios : comparatif des trois plateaux à la même échelle, avec devis prérempli par studio
- Une petite animation du métier dans chaque section, sur chaque page

## Défauts

### Bloquants

Aucun.

### Importants

Rien à signaler.

### Finition

1. **Photos du client** : Photos correctes mais sombres ou compressées : le studio photo a été débruité ; de meilleures photos des plateaux relèveraient la régie. Effort : client.
2. **Safari** : À vérifier sur le Mac. Effort : 10 min.

## Mesures clés

| Mesure | Valeur |
|---|---|
| Script d'audit de la skill | standard : 0 échec(s), 6 à regarder, 0 non lancé(s) |
| Audit complet v1 | 0 échec, 26 à regarder, Safari non lancé |
| Échecs au premier passage | 103 en v1, 0 en v2 |
| Audit v2 | 3 passes, 0 échec, 18 effets du plan vérifiés |
| Accueil | régie ramenée de 4,3 à 3,4 écrans en v3 |
