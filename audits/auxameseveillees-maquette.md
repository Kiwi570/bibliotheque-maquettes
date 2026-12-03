# auxameseveillees-maquette

<https://auxameseveillees-maquette.vercel.app> · audit du 03/12/2026 · dernier commit 346b889 du 03/12/2026

> Audit d'entrée en bibliothèque : script d'audit de la skill (standard, passe des formats sur 13 tailles, relance ciblée : 0 échec), inventaire de la bibliothèque et lecture des captures Pas d'audit externe : la note est à confirmer.

## Verdict

**83/100 · À peaufiner · 0 défaut bloquant**

Direction « L'aube sur le lac » : lait d'aube, heure bleue et orange d'aurore, Gloock en titres, le symbole du logo redessiné en SVG (intro, voile, rail). Le moment de l'accueil fait se lever le jour sur un lac dessiné en code et éclaire un à un les cinq domaines avec leurs pratiques et leurs praticiennes. Photos Grok de grande qualité, annuaire filtrable avec fiches en panneau, agenda calculé ; la carte du contact reste un peu maigre.

## Notes

| Critère | Note | Justification |
|---|---|---|
| 1. Effet « waouh » et niveau premium | 12/15 | Ouverture au lac à l'heure bleue avec le logo en soleil, moment du lever du jour plein écran ; la scène du moment reste une illustration plate. |
| 2. Direction artistique et harmonie | 13/15 | Palette tenue sur les six pages (crème, heure bleue, aurore), Gloock très grand, photos Grok cohérentes ; carte du contact fine et peu lisible de loin. |
| 3. Animations et effets | 12/15 | Intro du logo qui se lève puis glisse vers le soleil, voile en iris, ciel et soleil au défilement, onde WebGL sur l'ouverture ; pages intérieures sur les apparitions du socle. |
| 4. Expérience ludique et interactions | 7/10 | Rail des cinq domaines, filtres de l'annuaire gardés dans l'adresse, fiche en panneau, calendrier du mois ; le moment ne se manipule qu'au défilement. |
| 5. Tous les formats | 13/15 | 13 tailles mesurées, sans JavaScript et sans WebGL, 0 échec à la dernière passe ; premiers écrans des écrans bas resserrés. |
| 6. Contenu et fiabilité | 9/10 | Données réelles du site, dates passées marquées « Terminé », aucune promesse de soin, phrases d'attente vraies ; deux domaines de praticiennes déduits, à confirmer. |
| 7. Technique et performance | 8/10 | Ouvertures sous 2,5 s, défilement à 7 % d'images lentes sur l'accueil (ordinateur ralenti), aucune erreur de console. |
| 8. Mise en ligne | 5/5 | noindex, images de partage par page, vercel.json sans blocage de cadre, mise en ligne faite. |
| 9. Accessibilité | 4/5 | axe sans erreur, focus gardé dans la fiche, rail en boutons ; les paliers cachés du moment ne se lisent qu'un à la fois. |
| **Total** | **83/100** | |

## Points forts

- Le moment de l'accueil : le jour se lève sur le lac en défilant, et chaque palier éclaire un domaine avec ses pratiques et ses praticiennes réelles.
- Le symbole du logo redessiné en SVG relie l'intro, l'en-tête, le voile, le rail du moment et le favicon.
- Annuaire filtrable (domaine, ville) gardé dans l'adresse, fiche de chaque praticienne dans un panneau avec son propre lien.
- Agenda calculé à l'heure de Paris : prochain 20 en très grand, calendrier du mois, dates passées marquées « Terminé ».
- Photos Grok remarquables et cohérentes (lac, salle du soir, cinq domaines), toutes marquées « Illustration générée ».

## Défauts

### Bloquants

Aucun.

### Importants

1. **Carte du contact** : Le schéma du réseau (Annecy, Chambéry, Fayence, Martinique) est fin et peu lisible ; un fond de relief ou une carte plus généreuse lui donnerait le niveau du reste. Effort : 30 min.
2. **Portraits petits** : Les photos d'Audrey Cinti et d'Angélique Roland font environ 400 px de large ; celle de Céline Andreo la montre devant un ordinateur. Effort : fournies par le client.

### Finition

1. **Safari** : Non vérifié ici (WebKit indisponible) : intro, voile, menu sur iPhone. Effort : 10 min sur le Mac.
2. **Fluidité** : 7 % d'images lentes au défilement de l'accueil sur ordinateur ralenti (sous le seuil de 10 %). Effort : 15 min.

## Mesures clés

| Mesure | Valeur |
|---|---|
| Script d'audit de la skill | complet : 0 échec(s), 17 à regarder, 0 non lancé(s) |
| Ouverture / | 2,4 s depuis le premier octet |
| Moment de l'accueil | 99 % de l'écran sur ordinateur, 94 % sur téléphone, scène de 5,2 écrans |
| Journal | environ 1 h 30 de travail, moment construit en 9 min, 4 passes d'audit |
