import { useState } from 'react'
import type { Photo } from '../types/exhibition'
import { aspectRatio, photoUrl } from '../utils/photos'

interface LazyImageProps {
  photo: Photo
  /** Attribut `sizes` pour le rendu responsive. */
  sizes?: string
  /** Charge immédiatement (réservé au hero). */
  eager?: boolean
  /** Zoom doux au survol. */
  hoverZoom?: boolean
  className?: string
  imgClassName?: string
}

/**
 * Image paresseuse : réserve son ratio (zéro layout shift), apparaît en
 * fondu une fois décodée, zoom optionnel au survol.
 */
export function LazyImage({
  photo,
  sizes = '100vw',
  eager = false,
  hoverZoom = false,
  className = '',
  imgClassName = '',
}: LazyImageProps) {
  const [loaded, setLoaded] = useState(false)

  return (
    <div
      className={`group overflow-hidden bg-paper-deep ${className}`}
      style={{ aspectRatio: aspectRatio(photo) }}
    >
      <img
        src={photoUrl(photo)}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes={sizes}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={[
          'h-full w-full object-cover',
          'transition-[opacity,transform,filter] duration-[1200ms] ease-out',
          loaded ? 'opacity-100' : 'opacity-0',
          hoverZoom
            ? 'motion-safe:group-hover:scale-[1.045] motion-safe:duration-[1600ms]'
            : '',
          imgClassName,
        ].join(' ')}
      />
    </div>
  )
}
