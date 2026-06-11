import { useRef } from 'react'
import {
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion'

interface ParallaxResult<T extends HTMLElement> {
  ref: React.RefObject<T | null>
  /** Translation verticale (px) à appliquer à l'image. */
  y: MotionValue<number> | 0
}

/**
 * Parallaxe subtile liée au scroll : l'élément glisse de `amount` pixels
 * pendant sa traversée du viewport. Désactivée si l'utilisateur préfère
 * réduire les animations.
 */
export function useParallax<T extends HTMLElement = HTMLDivElement>(
  amount = 40,
): ParallaxResult<T> {
  const ref = useRef<T>(null)
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [amount, -amount])
  return { ref, y: prefersReducedMotion ? 0 : y }
}
