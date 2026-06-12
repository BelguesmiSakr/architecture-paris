import type { Diptych, FeaturedWork, Triptych } from "../types/exhibition";
import type { SelectedPhotoId } from "./photos";

/** Image d'ouverture de l'exposition. */
export const HERO_PHOTO_ID: SelectedPhotoId = "pyramide-silhouettes";

export const EXHIBITION = {
  title: "Architecture Parisienne",
  subtitle: "Regards Urbains",
  author: "",
  year: "2026",
  context: "Projet scolaire de photographie",
} as const;

/** Texte du commissaire — introduction de l'exposition. */
export const INTRODUCTION: readonly string[] = [
  "Paris ne se visite pas, il se lit. Chaque façade y est une page : le gothique de Notre-Dame et de Saint-Eustache, l’ordre classique du Louvre, la discipline des toits haussmanniens, le verre de La Défense. Cette exposition rassemble trente-cinq photographies qui tentent cette lecture — non pas l’inventaire des monuments, mais l’observation patiente des formes urbaines : une nervure de pierre, l’arête d’une pyramide de verre, une loggia de bois bleu.",
  "Le regard suit un fil : celui du seuil. Arches, portails, passages — l’architecture parisienne ne cesse de cadrer la ville en elle-même, d’ouvrir un édifice sur un autre, un siècle sur un autre. Sous ces seuils passent des silhouettes ; c’est par elles que les bâtiments prennent leur mesure. Car l’architecture n’existe qu’habitée : entre le monument et la rue, entre la pierre et l’espace public, il y a toujours un corps qui marche, s’assoit, contemple.",
  "Le parcours commence dans l’épaisseur intérieure de Saint-Eustache — une flamme de bronze, des colonnes polychromes, l’orgue cadré par la tribune sculptée — traverse les vaisseaux gothiques et les cours classiques, s’attarde sur les façades habitées d’hier et d’aujourd’hui, et s’achève au crépuscule, sous la Grande Arche, là où l’axe historique de Paris se dissout dans le ciel.",
];

/** Œuvres majeures présentées seules, en grand format. */
export const FEATURED_WORKS: readonly FeaturedWork[] = [
  {
    photoId: "arche-pyramide",
    kicker: "Œuvre I",
    note: "Trois époques dans une seule ouverture : l’arche du palais, le verre de la Pyramide, les passants d’aujourd’hui. L’histoire de Paris comme une suite de seuils que l’on franchit.",
  },
  {
    photoId: "nd-drame",
    kicker: "Œuvre II",
    note: "La façade occidentale sous un ciel chargé : non plus le document, mais le drame. Les deux tours portent leur poids de siècles comme une masse météorologique.",
  },
  {
    photoId: "sainte-chapelle",
    kicker: "Œuvre III",
    note: "Le gothique flamboyant réduit à son essence graphique : gâble, pinacles, remplages. La pierre se lit ici comme une gravure — le trait avant la matière.",
  },
  {
    photoId: "rose-ombre",
    kicker: "Œuvre IV",
    note: "Dans l’obscurité de Saint-Eustache, la rose flotte au-dessus des lancettes embrasées. Toute l’expérience gothique condensée : l’ombre comme écrin de la lumière.",
  },
  {
    photoId: "grande-arche",
    kicker: "Œuvre V",
    note: "L’axe majeur s’achève dans un bassin : la Grande Arche doublée par son reflet, accord chaud et froid du couchant. Le monument moderne accepte enfin de se laisser contempler.",
  },
  {
    photoId: "pouce-crepuscule",
    kicker: "Œuvre VI",
    note: "Note finale : une sculpture en silhouette, un cadre de béton, un ciel brûlé. L’art, l’architecture et la nuit qui vient — l’exposition se referme sur ce trio.",
  },
];

/** Paires en dialogue. */
export const DIPTYCHS: readonly Diptych[] = [
  {
    id: "dialogue-des-ciels",
    title: "Dialogue des ciels",
    photoIds: ["institut-coupole", "tour-verre"],
    note: "La coupole de l’Institut et la tour de verre regardent le même ciel parisien — l’une le couronne, l’autre s’y dissout.",
    reason:
      "Deux verticalités, deux siècles : la pierre sculptée répond à la grille de verre, et les nuages servent de fond commun aux deux ambitions. Le contraste ancien/moderne est porté par une même contre-plongée.",
  },
  {
    id: "seuils",
    title: "Seuils",
    photoIds: ["passage-silhouettes", "arche-cour-carree"],
    note: "Deux passages du Louvre : l’un est une scène pour les passants, l’autre une lentille braquée sur la façade classique.",
    reason:
      "Même motif — l’arche en ombre, le cadre dans le cadre — décliné en deux usages : le seuil habité et le seuil contemplatif. La répétition de la géométrie fait série ; la variation du sujet fait récit.",
  },
  {
    id: "nervures",
    title: "Nervures",
    photoIds: ["nervures", "eustache-croisee"],
    note: "La voûte vue de très près, puis de très loin : le dessin de la structure, puis l’espace qu’elle engendre.",
    reason:
      "Le gros plan abstrait donne la grammaire ; le grand angle donne la phrase. Ensemble, ils montrent que l’ornement gothique n’est jamais décoratif : c’est la structure elle-même qui dessine.",
  },
  {
    id: "facades-habitees",
    title: "Façades habitées",
    photoIds: ["loggias-bleues", "toits-haussmann"],
    note: "Loger Paris, hier et aujourd’hui : la pile de loggias bleues du nouveau quartier face à la bande de zinc haussmannienne.",
    reason:
      "Deux systèmes répétitifs de l’habitat — lucarnes contre loggias, zinc contre bois peint — photographiés avec la même frontalité. La rime formelle révèle la parenté des deux ordres domestiques.",
  },
  {
    id: "louvre-deux-temps",
    title: "Le Louvre, deux temps",
    photoIds: ["pyramide-arete", "cour-carree-sepia"],
    note: "L’arête de verre de 1989 et les façades du Grand Siècle : le même palais, à trois cents ans d’écart.",
    reason:
      "L’opposition est totale — matière, époque, géométrie — mais le lieu est un. Le diptyque condense la thèse de l’exposition : à Paris, la modernité ne remplace pas l’histoire, elle s’y adosse.",
  },
];

/** Trios en progression narrative. */
export const TRIPTYCHS: readonly Triptych[] = [
  {
    id: "elevations-saint-eustache",
    title: "Élévations — Saint-Eustache",
    photoIds: ["eustache-transept", "eustache-nef", "lanterne"],
    note: "De la rue au ciel : la façade du transept, puis la nef qui monte, puis la lanterne qui aspire le regard.",
    reason:
      "Progression spatiale exacte de la visite : on approche, on entre, on lève les yeux. Chaque image augmente l’angle vertical de la précédente — un travelling immobile vers le haut.",
  },
  {
    id: "notre-dame-lecture",
    title: "Notre-Dame, lecture verticale",
    photoIds: ["nd-portail", "nd-rose", "nd-elevation"],
    note: "La façade lue comme une page, de bas en haut : le portail, la rose, puis l’élévation entière qui s’élance.",
    reason:
      "Trois cadrages successifs de la même façade — détail, fragment, ensemble — restituent la lecture médiévale du frontispice : on entre par le récit sculpté, on s’élève par la lumière, on finit dans les tours.",
  },
  {
    id: "interieur-saint-eustache",
    title: "L’ornement intérieur — Saint-Eustache",
    photoIds: ["eustache-flamme", "eustache-colonnes", "eustache-orgue"],
    companionPhotoId: "eustache-tribune",
    note: "Trois saisies intimistes du même édifice : la flamme de bronze dans l’ombre, les colonnes polychromes, l’orgue cadré par la tribune sculptée.",
    reason:
      "Série centrée sur l’ornement et la lumière de Saint-Eustache plutôt que sur son espace. Là où le triptyque des élévations montait vers le ciel, celui-ci descend vers le détail — la cire, la polychromie, la pierre taillée — pour rappeler que le gothique est aussi un art de la surface.",
  },
];

/** Galerie finale : les œuvres restantes de la sélection. */
export const FINAL_GALLERY: readonly SelectedPhotoId[] = [
  "haussmann-ciel",
  "institut-facade",
  "sacre-coeur",
  "ecoute",
  "canal-village",
  "pavillon-drapeau",
  "hotel-ville-nuit",
  "loggias-turquoise",
  "mosquee-nuit",
];
