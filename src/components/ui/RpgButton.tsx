import { motion, useReducedMotion } from 'framer-motion'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { springSnappy } from '../../utils/motionPresets'

interface RpgButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
  children: ReactNode
}

export function RpgButton({
  variant = 'primary',
  className = '',
  children,
  ...props
}: RpgButtonProps) {
  const reduced = useReducedMotion()
  const base =
    'min-h-11 px-4 py-2.5 font-semibold text-sm tracking-wide rounded-md border-2 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed'
  const variants = {
    primary:
      'bg-forest text-parchment border-gold shadow-[0_3px_0_#1b1330] hover:bg-forest-dark active:shadow-none active:translate-y-0.5',
    secondary:
      'bg-parchment text-deep border-kraft shadow-[0_3px_0_#1b1330] hover:bg-white active:shadow-none active:translate-y-0.5',
    ghost: 'bg-deep/20 text-parchment border-parchment/40 hover:border-gold hover:text-gold hover:bg-deep/35',
  }

  return (
    <motion.button
      type="button"
      className={`${base} ${variants[variant]} ${className}`}
      whileTap={reduced ? undefined : { scale: 0.97 }}
      whileHover={reduced ? undefined : { scale: 1.02 }}
      transition={springSnappy}
      {...props}
    >
      {children}
    </motion.button>
  )
}