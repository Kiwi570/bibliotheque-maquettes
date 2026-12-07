# Leçons des projets

Lu par la skill maquette-premium-client au début de chaque projet, avant de proposer les directions : lire **tous les fichiers du dossier `lecons/`**. Il n'y reste que les leçons qui ne sont pas encore devenues une règle de la skill ou un correctif du socle, de l'audit ou des outils.

- **Un fichier par projet** : `lecons/<projet>.md` (nom du dépôt sans « -maquette »), une leçon par ligne. Deux projets menés en même temps n'écrivent jamais dans le même fichier : leurs ajouts ne se gênent pas.
- Format d'une ligne : `- AAAA-MM-JJ · projet · problème : … · cause : … · règle : …` ; jamais un défaut propre à un client.
- Une leçon s'ajoute en fin de projet, une fois validée par l'utilisateur. Claude la propose d'après le journal du projet (`journaux/`) et son rapport d'audit.
- Une leçon propre à un module va dans son `NOTES.md`, pas ici.
- **Pendant un projet, la skill ne se modifie jamais** (ni carte de mise à jour, ni zip) : même une leçon qui revient d'un projet à l'autre reste ici. Elle devient une règle de la skill à la prochaine **mise à jour de la skill**, faite dans une conversation à part, qui lit tout le dossier `lecons/`, puis retire les leçons devenues règles ou correctifs (git garde leur trace).
- Le dossier peut être vide : toutes les leçons sont alors devenues des règles de la skill. **Dernier tri : 7 décembre 2026 (skill v11.2.4) : le dossier est vide.** Les 50 leçons qui attendaient (27 gardées au tri du 4 décembre, 23 ajoutées depuis par neuf projets) ont été relues une à une : 48 sont devenues un correctif d'outil (socle, audit, pipeline d'images), un piège de `socle/README.md` de la skill ou une règle de SKILL.md ; 2 ont été écartées (leloma, « index.json refusé » : réglé en v11.2.3 ; sliimstudio, « agrandir à 1 320 px » : contraire à la v11.2.3). Le détail est dans `VERSIONS.md` de la skill, partie v11.2.4. Faire la prochaine mise à jour dès qu'une quinzaine de leçons attendent.
- Ancien format : les leçons écrites ici avant le 7 novembre 2026 ont été rangées dans `lecons/`.
