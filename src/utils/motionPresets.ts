import type { Transition, Variants } from 'framer-motion'

/** Ressort doux, idéal pour panneaux et modales */
export const springSoft: Transition = {
  type: 'spring',
  stiffness: 360,
  damping: 34,
  mass: 0.85,
}

export const springSnappy: Transition = {
  type: 'spring',
  stiffness: 480,
  damping: 36,
  mass: 0.65,
}

export const springBouncy: Transition = {
  type: 'spring',
  stiffness: 420,
  damping: 24,
  mass: 0.75,
}

export const easeOut: Transition = { duration: 0.35, ease: [0.22, 1, 0.36, 1] }

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: springSoft },
}

export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -12 },
  visible: { opacity: 1, y: 0, transition: springSoft },
}

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: springSnappy },
}

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.05 },
  },
}

export const tabPanel: Variants = {
  initial: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 28 : -28,
  }),
  animate: {
    opacity: 1,
    x: 0,
    transition: springSoft,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? -20 : 20,
    transition: { duration: 0.22, ease: [0.4, 0, 1, 1] },
  }),
}

export function motionDisabled(reduced: boolean | null) {
  return Boolean(reduced)
}