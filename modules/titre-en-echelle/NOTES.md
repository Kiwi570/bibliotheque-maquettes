# Titre en échelle de lecture

Origine : `heoloptic-maquette/appel` (fin de l’accueil, note 5) : la phrase écrite à l’arrière du camion de l’opticien (« Si vous n’arrivez pas à lire jusqu’au bout, c’est qu’il est temps de prendre rendez-vous ») en capitales de plus en plus petites sur neuf lignes, comme le tableau de lecture d’un opticien, puis le numéro en bouton géant.

Le geste vient de l’optique, mais l’échelle sert à toute phrase qui va du plus fort au plus fin : un appel final, un manifeste qui « descend » vers l’action, une liste de preuves, un compte à rebours.

## Usage

```html
<h2 class="ech" data-module="titre-en-echelle">
  <span class="ech__l">Si vous</span><span class="ech__l">n’arrivez</span><span class="ech__l">pas à lire</span>
  …
  <span class="ech__l">rendez-vous</span>
</h2>
<script type="module">import { init } from './modules/titre-en-echelle/module.js'; init(document.querySelector('.ech'));</script>
```

`init()` renvoie `{ jouer(), lire(), detruire() }`. Classes posées sur le titre : `est-actif`, `est-joue` (apparition finie), `est-lu` (dernière ligne lue, variante floue).

## Réglages

- `fin` (.22) : taille de la dernière ligne en part de la première ; les tailles suivent une progression géométrique (`--k` sur chaque ligne). Une ligne qui porte déjà `style="--k:…"` garde sa taille. Sans JavaScript, repli en CSS (0,827 par ligne, douze lignes au plus).
- `--ech-base` : taille de la première ligne (clamp de 3 à 8 rem ; 2,5 à 3,6 rem sous 760 px). Aucune ligne ne descend sous 0,85 rem.
- `duree` (.7 s), `decalage` (.13 s), `flou` (6 px) : chaque ligne monte de 18 px en passant du flou au net, l’une après l’autre, à l’entrée dans l’écran (`declencher: 'manuel'` pour la jouer dans une intro).
- `derniereFloue` (false) : la dernière ligne reste floue (2,4 px) jusqu’au survol, au toucher ou au focus du titre (qui reçoit `tabindex="0"`), puis reste nette. À réserver à une ligne dont le sens ne manque pas : elle n’est pas lisible avant le geste.
- `glisse` (22 px) : le titre glisse un peu plus lentement que la page (ScrollTrigger, scrub).
- Dernière ligne en `--ech-fin` (l’accent) ; capitales par défaut, `ech--casse-normale` pour garder les minuscules.

## Pièges

- Chez Héol Optic, la glisse de ±40 px faisait passer le titre sur le bouton du numéro posé dessous, sur téléphone (chevauchement à l’audit) : garder `glisse` plus petit que l’écart avec l’élément suivant (22 px par défaut, et au moins 14 px de marge).
- Interligne : 1,05 au moins. Avec une police à grand œil (Fraunces) à 1, la boîte de texte d’une ligne déborde sur la suivante et sur l’élément d’après.
- Chaque ligne reste un simple `span` en `display: block`, sans enfant décoratif : le texte du titre se lit d’un trait par les lecteurs d’écran (pas de `<br>` nécessaire).
- Ne pas couper une ligne en deux sur téléphone : des lignes courtes (un ou deux mots) tiennent à 320 px même en capitales.

## Variantes

- Laissé de côté (identité) : le petit sourire sous la dernière ligne, la photo du camion en vignette, le rappel express (nom, téléphone) posé dessous.
- Échelle montante (du plus petit au plus grand) : `fin` supérieur à 1 et `--ech-base` plus petit.
