# Pantin à croix

Origine :
- `panoptikum-maquette/debut` (ouverture de l’accueil) : le logo de la compagnie de marionnettes pend par deux fils à une croix de bois. La croix tangue seule ; sur ordinateur, elle suit la souris et le logo suit en pendule ; un clic ou un toucher le fait sauter, et il salue une fois l’intro finie.

Le geste du marionnettiste, mais il sert à tout ce qui « tient à un fil » : enseigne suspendue, mobile, étiquette de prix, logo d’un atelier, titre d’un spectacle, jouet.

## Usage

```html
<section class="ouverture">
  <div class="pac">                                   <!-- largeur : --pac-w -->
    <div class="pac__objet"><img src="logo-1000.webp" alt="Nom de la marque" width="1000" height="101"></div>
    <p class="pac__aide" aria-hidden="true">Bougez la souris : la croix mène le logo</p>
  </div>
  <h1>…</h1>
</section>
<script type="module">import { init } from './modules/pantin-a-croix/module.js'; const pantin = await init(document.querySelector('.pac'));</script>
```

La croix (SVG en bois) et les deux fils sont ajoutés par le module s’ils manquent ; on peut aussi les écrire soi-même (`svg.pac__croix`, `span.pac__fil.pac__fil--g` et `--d`), par exemple pour les avoir sans JavaScript.

`init()` renvoie `{ saluer(force), mesure(), detruire() }` : `saluer(1)` fait sauter l’objet (à appeler une fois l’intro finie, en dehors de la ligne de temps de l’intro) ; `mesure()` donne le décalage de la croix, l’angle de l’objet, l’inclinaison de la croix, le saut et l’état. `root.dataset.etat` vaut `repos` puis `mene` dès que la souris a mené la croix (l’aide s’efface).

## Réglages

- Physique : la croix rejoint sa cible par un ressort critique (raideur 55), sans osciller ; l’objet est un pendule dont le point d’attache bouge (accélération de la croix divisée par la longueur du fil), amorti (3,4), raideur 34 ; le défilement rapide ajoute un petit couple. Le saut est un ressort vertical (160, amorti 9), la croix n’en prend qu’un quart.
- Les fils sont deux `span` de 1,5 px, recalculés à chaque image (position, longueur, angle) entre les anneaux de la croix (à 5 % et 95 % de sa largeur) et les points d’attache de l’objet (16 % et 84 % de sa largeur). La croix fait 75,56 % de la largeur de l’objet : ses anneaux tombent juste au-dessus des points d’attache.
- La boucle (`socle.boucle`) s’arrête hors écran et onglet caché.
- Tailles par défaut : 38 vw (240 à 560 px) sur ordinateur, fils de 14 vh ; 76 vw sur téléphone, fils de 8 svh ; plus compact sous 640 px de haut et sous 500 px (paysage).

## Pièges

- **Téléphone : 2,5 degrés au plus** (`angleTelephone`). Chez Panoptikum, un logo de 76 vw qui penchait davantage sortait de l’écran par ses coins.
- **Premier écran sur un ordinateur bas** (1000 × 560) : croix, fils et logo ajoutent près de 200 px au-dessus du titre ; le bouton principal et l’information clé passaient sous l’écran. Le CSS du module réduit l’objet et les fils sous 640 px de haut ; dans la page, masquer aussi le paragraphe d’introduction à cette hauteur.
- **Le salut après l’intro se lance à part** (`gsap.delayedCall(2.7, () => pantin.saluer(.8))`), jamais en fin de ligne de temps de l’intro : sinon l’intro s’allonge et l’audit la trouve trop lente à finir après un coup de molette.
- Le tangage au repos doit rester visible (16 px sur ordinateur) : à 9 px, l’aperçu en films trouvait que rien ne bougeait seul dans le premier écran (7 % au lieu de 8 %).
- L’intro du socle qui glisse jusqu’à l’objet (`data-iris-centre` sur l’image) mesure l’objet à sa place : le tangage est faible à ce moment, cela tombe juste.
- L’aide « Bougez la souris » est à droite de la croix : elle disparaît sous 1100 px de large, sans souris, et dès que la souris a mené la croix ; la croix ne va pas plus loin que 120 px à droite pour ne pas la recouvrir avant.

## Variantes

- Laissé de côté (identité) : le logo de Panoptikum, la poursuite de lumière de l’intro, le fond de photo SALZA.
- Titre suspendu plutôt que logo : mettre le `h1` dans `.pac__objet` ; garder `angle` bas (4 à 5 degrés) pour la lecture.
- Sans souris, l’objet peut aussi sauter tout seul de temps en temps (`setInterval(() => pantin.saluer(.5), 6000)`) pour inviter au toucher.
