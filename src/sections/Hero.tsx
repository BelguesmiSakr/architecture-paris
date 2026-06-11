import { motion, useReducedMotion } from 'framer-motion'
import { HERO_PHOTO_ID, EXHIBITION } from '../data/exhibition'
import { getPhoto, photoUrl } from '../utils/photos'
import { EASE_MUSEUM } from '../utils/motion'

/** Salle d'entrée : image plein écran, titre en fondu, invitation au scroll. */
export function Hero() {
  const photo = getPhoto(HERO_PHOTO_ID)
  const prefersReducedMotion = useReducedMotion()

  return (
    <header className="relative h-svh min-h-[560px] overflow-hidden bg-night">
      <motion.img
        src={photoUrl(photo)}
        alt={photo.alt}
        className="absolute inset-0 h-full w-full object-cover"
        initial={
          prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.08 }
        }
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2.4, ease: EASE_MUSEUM }}
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-night/55 via-night/25 to-night/70"
        aria-hidden="true"
      />

      <div className="relative flex h-full flex-col items-center justify-center px-6 text-center text-paper">
        <motion.p
          className="text-[11px] font-medium uppercase tracking-cap text-paper/80"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.7, ease: EASE_MUSEUM }}
        >
          {EXHIBITION.context} — {EXHIBITION.year}
        </motion.p>

        <motion.h1
          className="mt-6 font-display text-5xl font-light leading-[1.05] sm:text-7xl md:text-8xl"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 1.0, ease: EASE_MUSEUM }}
        >
          Architecture
          <br />
          Parisienne
        </motion.h1>

        <motion.div
          className="mt-8 flex items-center gap-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 1.7, ease: EASE_MUSEUM }}
        >
          <span className="h-px w-10 bg-paper/60" aria-hidden="true" />
          <p className="font-display text-xl italic tracking-wide text-paper/90 sm:text-2xl">
            Regards Urbains
          </p>
          <span className="h-px w-10 bg-paper/60" aria-hidden="true" />
        </motion.div>
      </div>

      <motion.a
        href="#introduction"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-paper/80 transition-colors hover:text-paper"
        aria-label="Entrer dans l’exposition"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 2.4 }}
      >
        <motion.span
          className="block text-[10px] font-medium uppercase tracking-cap"
          animate={prefersReducedMotion ? undefined : { y: [0, 7, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          Entrer ↓
        </motion.span>
      </motion.a>
    </header>
  )
}
