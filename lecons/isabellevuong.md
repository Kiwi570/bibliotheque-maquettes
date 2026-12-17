# Leçons · isabellevuong

- 2026-12-17 · isabellevuong · problème : CLS de 0,057 sur téléphone à la fin de l'intro de la page Projets, la section d'ouverture remontait de 65 px · cause : le décalage sous l'en-tête était une marge (margin-top: var(--entete-h)) sur le premier enfant d'une section sans padding ; cette marge se replie à travers la section, et le verrou de défilement de l'intro change le contexte de mise en page, donc la position · règle : décaler une section sous l'en-tête par son propre padding-top, jamais par la marge de son premier enfant.
