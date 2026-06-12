/** Identifiant unique d'une photographie de la sélection. */
export type PhotoId = string

/** Une photographie retenue pour l'exposition. */
export interface Photo {
  readonly id: PhotoId
  /** Nom du fichier dans `public/photos`. */
  readonly file: string
  /** Titre curatorial de l'œuvre. */
  readonly title: string
  /** Lieu de prise de vue. */
  readonly location: string
  /** Texte alternatif descriptif (accessibilité). */
  readonly alt: string
  readonly width: number
  readonly height: number
}

/** Une œuvre mise en avant en grand format, avec note curatoriale. */
export interface FeaturedWork {
  readonly photoId: PhotoId
  readonly kicker: string
  readonly note: string
}

interface CuratedGroup {
  readonly id: string
  /** Titre curatorial du groupe. */
  readonly title: string
  /** Note curatoriale : ce que le rapprochement révèle. */
  readonly note: string
  /** Pourquoi ces images fonctionnent ensemble. */
  readonly reason: string
}

/** Paire d'images en dialogue. */
export interface Diptych extends CuratedGroup {
  readonly photoIds: readonly [PhotoId, PhotoId]
}

/** Trio d'images en progression narrative. */
export interface Triptych extends CuratedGroup {
  readonly photoIds: readonly [PhotoId, PhotoId, PhotoId]
  /** Photo complémentaire affichée sous le triptyque. */
  readonly companionPhotoId?: PhotoId
}
