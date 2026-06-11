import { motion, useReducedMotion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'
import { EASE_MUSEUM, VIEWPORT_ONCE } from '../utils/motion'

type RevealEffect = 'fade' | 'up' | 'scale'

interface RevealProps {
  children: ReactNode
  /** Type de révélation au scroll. */
  effect?: RevealEffect
  /** Délai (s) — utile pour échelonner une grille. */
  delay?: number
  /** Durée (s). */
  duration?: number
  className?: string
}

const VARIANTS: Record<RevealEffect, Variants> = {
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  up: {
    hidden: { opacity: 0, y: 48 },
    visible: { opacity: 1, y: 0 },
  },
  scale: {
    hidden: { opacity: 0, scale: 1.04 },
    visible: { opacity: 1, scale: 1 },
  },
}

/** Enveloppe de révélation au scroll — douce, lente, une seule fois. */
export function Reveal({
  children,
  effect = 'up',
  delay = 0,
  duration = 1.1,
  className,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion()

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      variants={VARIANTS[effect]}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      transition={{ duration, delay, ease: EASE_MUSEUM }}
    >
      {children}
    </motion.div>
  )
}
