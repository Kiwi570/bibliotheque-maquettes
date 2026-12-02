# Ballon à gonfler

Origine :
- `panoptikum-maquette/mr-fragile` (section Mr Fragile de l’accueil) : le ballon rouge du spectacle jeune public, entre le texte et la photo. On garde le doigt dessus, il se gonfle, tremble, éclate en « Pop », puis repousse.

Un jouet qui tient en un bouton : spectacle jeune public, fête, anniversaire, crèche, boulangerie (« gonflé à bloc »), promotion à faire éclater, association. La couleur du ballon est l’accent du site.

## Usage

```html
<div class="bag">
  <button type="button" class="bag__bouton" aria-label="Gonfler le ballon" aria-describedby="bag-aide"></button>
  <p class="bag__aide" id="bag-aide">Maintenez appuyé pour le gonfler<span class="socle-sr"> (au clavier : Entrée, plusieurs fois)</span></p>
</div>
<script type="module">import { init } from './modules/ballon-a-gonfler/module.js'; init(document.querySelector('.bag'));</script>
```

Le dessin du ballon (SVG : corps, nœud, reflet, ficelle, éclats) et le texte « Pop » sont ajoutés dans le bouton par le module s’ils manquent. `init()` renvoie `{ eclater(), mesure(), detruire() }` ; `root.dataset.etat` vaut `repos`, `gonfle` ou `eclate`.

## Réglages

- Appui (souris ou doigt, capture du pointeur) : la taille croît de `vitesse` par seconde, de plus en plus vite ; elle tremble dans le dernier quart ; à `max` (1,8), éclatement : le corps grossit et s’efface en 0,1 s, les éclats partent du nœud, « Pop » rebondit, la ficelle tombe ; 1 s plus tard le corps repousse (rebond élastique). Relâché avant, il se dégonfle à `degonfle` par seconde.
- Clavier : chaque Entrée ou espace ajoute `cran` (0,2), et le ballon attend 1,2 s la touche suivante avant de se dégonfler ; quatre touches le font éclater.
- Défilement : le bouton monte de `montee` px quand la section arrive (de 95 % à 25 % de l’écran, lissé) et se balance selon la vitesse (ressort amorti, 10 degrés au plus).

## Pièges

- **La montée s’applique au bouton seul, jamais au bloc qui porte l’aide.** Chez Panoptikum, tout le bloc montait : à l’instant de la mesure, l’aide était encore 150 px plus bas et la section (overflow: clip) la coupait (« texte coupé » à l’audit).
- `touch-action: none` sur le bouton seul : on peut le tenir au doigt sans faire défiler la page ; le reste de la section défile normalement. Pas de menu contextuel ni de sélection au long appui (`-webkit-touch-callout`, `user-select`, `contextmenu`).
- Le ballon grandit vers le haut, depuis son nœud : garder de la place au-dessus (`--bag-place`), sinon il déborde sur le texte voisin une fois gonflé.
- Un clic de souris (detail 1) ne compte pas comme un cran : seul l’appui maintenu gonfle ; le clic au clavier (detail 0) gonfle d’un cran.
- Dans une grille à trois colonnes (texte, ballon, photo), repasser à une colonne sous 760 px et centrer le ballon.

## Variantes

- Laissé de côté (identité) : la couleur et le dessin propres au spectacle Mr Fragile, la photo du décor.
- Récompense à l’éclatement : écouter `root.dataset.etat` (MutationObserver) ou appeler son code après `eclater()` pour révéler un code promo, une date, une surprise.
- Plusieurs ballons de couleurs différentes : une instance par `.bag`, `--bag-couleur` sur chacun.
