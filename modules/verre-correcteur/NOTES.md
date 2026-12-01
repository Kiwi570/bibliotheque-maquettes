# Verre correcteur

Origine :
- `heoloptic-maquette/debut` (ouverture de l’accueil, note 5) : photo des montures face à la mer, floue, et un verre rond cerclé de 56 rayons orange qui la rend nette à travers lui ; il se promène seul, se fait glisser, ses rayons tournent et il s’agrandit au défilement jusqu’à toute la photo.
- `heoloptic-maquette/les-montures-debut` (ouverture des montures, note 4) : même verre posé sur les lunettes, sans glisser ni promenade, puis toute la photo devient nette au défilement (`glisser: false, promenade: false`).

Le geste du métier d’opticien, mais il sert à tout ce qui « fait le point » : photographe, loupe d’un artisan, viseur, regard sur un produit, lecture d’un plan.

## Usage

```html
<section class="vco" data-module="verre-correcteur" aria-labelledby="vco-titre">
  <div class="vco__grille socle-cadre">
    <div class="vco__texte">
      <p class="socle-surtitre">…</p>
      <h1 class="vco__titre" id="vco-titre">…</h1>
      <p>…</p>
      <div class="vco__actions">…boutons…</div>
    </div>
    <div class="vco__visuel">
      <div class="vco__flou" aria-hidden="true"><img src="photo-floue-520.webp" alt=""></div>  <!-- facultatif : version floue pré-calculée -->
      <div class="vco__net"><img src="photo-1600.webp" alt="…" width="1600" height="1200"></div>  <!-- ou <picture> -->
      <div class="vco__verre" aria-hidden="true"></div>   <!-- les rayons y sont ajoutés par le module -->
      <p class="vco__aide" aria-hidden="true">Faites glisser le verre</p>
    </div>
  </div>
</section>
<script type="module">import { init } from './modules/verre-correcteur/module.js'; init(document.querySelector('.vco'), { focus: [.54, .56] });</script>
```

`init()` renvoie `{ mesure(), detruire() }` : `mesure()` donne la position et le diamètre du verre en pixels, l’ouverture au défilement (0 à 1) et l’état. `root.dataset.etat` vaut `promenade` (personne n’y a touché), `tenu` (au doigt ou à la souris) ou `pose`.

## Réglages

- `focus` ([.54, .56]) : départ du verre, en fraction du visuel. Poser le sujet de la photo à cet endroit (cadrage par `--vco-cadrage`, comme `object-position`).
- `promenade` (true), `amplitude` ([.06, .04]) : le verre décrit une lente courbe autour du point de départ ; elle s’arrête pour de bon au premier appui sur le verre, et dès que le verre commence à s’agrandir.
- `glisser` (true) : appui, capture du pointeur, lissage (0,22 par image) qui s’arrête de lui-même ; le verre reste dans le visuel.
- `agrandir` (true) : ScrollTrigger du centre du visuel au centre de l’écran jusqu’à son bas à 10 % ; le cercle grandit (courbe douce) jusqu’au coin le plus loin, le verre s’efface et grossit de 50 %, l’aide disparaît.
- `rayons` (56), `vitesse` (6°/s) : rayons longs et courts alternés entre les rayons 70 et 92 du viewBox, qui débordent du verre de 26 %.
- Flou : par défaut, la même image en CSS (`--vco-flou`, 7 px, légère désaturation) : aucun second téléchargement. Pour une grande photo sur téléphone, une version floue pré-calculée (520 px de large suffit) dans `.vco__flou` est plus légère : la classe `est-precalcule` coupe alors le filtre.
- Sans JavaScript : la photo nette seule, sans verre ni flou.

## Pièges

- **Téléphone : le verre doit tenir dans le premier écran**, au-dessus des barres fixes. Chez Héol Optic, titre, description, deux boutons et ligne d’information le poussaient sous la barre du bas (1 % du premier écran bougeait seul). Sous 760 px : retirer le bouton secondaire (déjà dans la barre du bas) et la description, garder un cadre de 58 svh au plus (`--vco-h`), et placer l’aide en haut à gauche (déjà fait dans module.css).
- Playwright et les tests : un élément qui bouge à chaque image n’est jamais « stable » ; un scénario de test glisse depuis `.vco__visuel`, au point de départ du verre, pas depuis `.vco__verre`.
- `touch-action: none` sur le verre seulement (le doigt le déplace) et `pan-y` sur le visuel : le défilement de la page reste possible partout ailleurs.
- La couche floue est agrandie de 6 % (`scale(1.06)`) pour que le flou ne laisse pas de bord clair ; ne pas la recadrer autrement que la couche nette.
- Le texte n’est jamais posé sur la photo : la zone floue n’est pas assez calme pour un texte lisible.

## Variantes

- Laissé de côté (identité) : le soleil-œil du logo de Héol Optic, l’intro qui glisse jusqu’au verre (`versObjet` du socle, `data-iris-centre` sur le verre), le badge « Faites glisser le verre » en marine.
- Ouverture plein cadre : mettre `.vco__visuel` en plein écran (hauteur de l’écran, sans rayon) et le texte dans une colonne au-dessus, sur la zone floue assombrie ; `glisser: false` si le texte couvre le verre.
- Plusieurs verres (avant et après, comparaison de verres) : une instance par visuel.
