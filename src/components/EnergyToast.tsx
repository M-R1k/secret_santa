import { motion, useReducedMotion } from 'framer-motion'

export function EnergyToast({ show }: { show: boolean }) {
  const reduced = useReducedMotion()
  if (!show) return null
  return (
    <motion.div
      className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[60] rpg-border parchment-bg text-deep px-4 py-3 text-sm max-w-[90vw] text-center"
      initial={reduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
    >
      +50 énergie · Buff « debug serein » activé pour 4 h (durée inventée).
    </motion.div>
  )
}