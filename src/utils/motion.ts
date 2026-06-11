import type { Transition } from 'framer-motion'

/** Courbe douce commune à toutes les animations de l'exposition. */
export const EASE_MUSEUM = [0.22, 1, 0.36, 1] as const

/** Transition lente et élégante par défaut. */
export const SLOW_TRANSITION: Transition = {
  duration: 1.1,
  ease: EASE_MUSEUM,
}

/** Marge de déclenchement des révélations au scroll. */
export const VIEWPORT_ONCE = { once: true, margin: '-12% 0px' } as const
