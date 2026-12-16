# Leçons · jonglerie-maquette

- 2026-12-16 · jonglerie · problème : les audits rapides lancés en arrière-plan avec nohup ont été arrêtés pendant la question de l’aperçu (une heure et demie sans réponse), et rien n’avait été audité au retour · cause : une passe lancée par nohup ne survit pas à une longue question bloquante de la conversation · règle : lancer chaque passe d’audit avec l’outil d’arrière-plan de la session et attendre sa fin avant de poser une question bloquante ; ne jamais compter sur une passe nohup laissée derrière une question.
