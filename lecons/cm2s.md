# Leçons · cm2s-maquette

- 2026-12-17 · cm2s · problème : « effet du plan absent » à l'audit rapide ciblé de /realisation, alors que l'effet existait sur l'accueil · cause : le data-effet du moment était posé par le JavaScript de l'accueil (module vue-eclatee porté dans le projet), et l'audit ciblé d'une autre page ne charge pas l'accueil · règle : tout data-effet listé dans _audit/config.json s'écrit dans le HTML généré, jamais seulement par le JavaScript.
