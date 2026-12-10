import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { springBouncy } from '../utils/motionPresets'

export function EnergyToast({ show }: { show: boolean }) {
  const reduced = useReducedMotion()

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed left-1/2 z-[60] rpg-border parchment-bg text-deep px-4 py-3 text-sm max-w-[calc(100vw-1.5rem)] text-center bottom-[calc(5.5rem+env(safe-area-inset-bottom))] shadow-lg"
          style={{ x: '-50%' }}
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.95 }}
          transition={springBouncy}
        >
          +50 énergie, buff « débogage serein » activé pour 4 h (durée inventée).
        </motion.div>
      )}
    </AnimatePresence>
  )
}