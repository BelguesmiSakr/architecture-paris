import type { Photo } from '../types/exhibition'
import { LazyImage } from './LazyImage'

interface FigureProps {
  photo: Photo
  sizes?: string
  hoverZoom?: boolean
  /** Masque la légende (quand elle est portée par le groupe). */
  hideCaption?: boolean
  className?: string
}

/** Photographie légendée, à la manière d'un cartel d'exposition. */
export function Figure({
  photo,
  sizes,
  hoverZoom = true,
  hideCaption = false,
  className = '',
}: FigureProps) {
  return (
    <figure className={className}>
      <LazyImage photo={photo} sizes={sizes} hoverZoom={hoverZoom} />
      {hideCaption ? null : (
        <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-b border-line pb-3">
          <span className="font-display text-lg italic leading-snug">
            {photo.title}
          </span>
          <span className="shrink-0 text-[10px] font-medium uppercase tracking-cap text-ink-faint">
            {photo.location}
          </span>
        </figcaption>
      )}
    </figure>
  )
}
