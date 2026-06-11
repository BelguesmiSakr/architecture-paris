import { PHOTOS, type SelectedPhotoId } from '../data/photos'
import type { Photo } from '../types/exhibition'

/** URL publique d'une photographie (compatible avec une base non racine). */
export function photoUrl(photo: Photo): string {
  return `${import.meta.env.BASE_URL}photos/${photo.file}`
}

/** Résout un identifiant de la sélection en photographie. */
export function getPhoto(id: SelectedPhotoId): Photo {
  return PHOTOS[id]
}

/** Ratio d'affichage CSS (`width / height`). */
export function aspectRatio(photo: Photo): string {
  return `${photo.width} / ${photo.height}`
}
