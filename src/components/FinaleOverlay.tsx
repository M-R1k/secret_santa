import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { finaleMessage } from '../config/finale'
import { RpgButton } from './ui/RpgButton'

function PixelStar({ x, y, delay }: { x: number; y: number; delay: number }) {
  const reduced = useReducedMotion()
  return (
    <motion.span
      className="absolute text-gold text-xs pointer-events-none select-none"
      style={{ left: `${x}%`, top: `${y}%` }}
      initial={{ opacity: 0, scale: 0 }}
      animate={reduced ? { opacity: 0.8 } : { opacity: [0, 1, 0.6], scale: [0, 1.2, 1], y: [0, -12] }}
      transition={{ delay, duration: reduced ? 0 : 2, repeat: reduced ? 0 : Infinity, repeatDelay: 1.5 }}
      aria-hidden
    >
      ✦
    </motion.span>
  )
}

interface FinaleOverlayProps {
  open: boolean
  onClose: () => void
}

export function FinaleOverlay({ open, onClose }: FinaleOverlayProps) {
  const reduced = useReducedMotion()

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-deep/90 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-labelledby="finale-title"
        >
          {!reduced && (
            <>
              {Array.from({ length: 18 }).map((_, i) => (
                <PixelStar key={i} x={(i * 17) % 100} y={(i * 23) % 100} delay={i * 0.12} />
              ))}
            </>
          )}
          <motion.div
            className="relative max-w-md w-full rpg-border parchment-bg text-deep p-6 sm:p-8 text-center"
            initial={reduced ? {} : { scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', damping: 18 }}
          >
            <p className="text-xs font-[family-name:var(--font-pixel)] text-ember font-bold tracking-widest mb-2">
              {finaleMessage.achievementSubtitle}
            </p>
            <h2 id="finale-title" className="text-xl sm:text-2xl font-bold text-forest mb-4">
              {finaleMessage.achievementTitle}
            </h2>
            <p className="text-sm leading-relaxed mb-4">{finaleMessage.body}</p>
            <p className="text-base font-semibold text-forest">{finaleMessage.signOff}</p>
            <p className="text-sm text-kraft mt-1">Par {finaleMessage.author}</p>
            <RpgButton className="mt-6 w-full" variant="primary" onClick={onClose}>
              Retour à l&apos;aventure
            </RpgButton>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}