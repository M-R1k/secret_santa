import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { easeOut, springSoft } from '../../utils/motionPresets'
import { RpgButton } from './RpgButton'

interface ModalShellProps {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  wide?: boolean
}

export function ModalShell({ open, onClose, title, children, wide }: ModalShellProps) {
  const reduced = useReducedMotion()

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex w-full max-w-[100vw] items-end sm:items-center justify-center p-0 sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <motion.button
            type="button"
            className="absolute inset-0 bg-deep/80 backdrop-blur-sm"
            aria-label="Fermer"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={easeOut}
          />
          <motion.div
            className={`modal-panel relative max-h-[min(92svh,100dvh)] overflow-y-auto overflow-x-hidden rpg-border parchment-bg text-deep ${
              wide ? 'modal-panel--wide' : 'modal-panel--narrow'
            } rounded-t-2xl sm:rounded-md pb-[env(safe-area-inset-bottom,0px)]`}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 48, scale: 0.96 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 32, scale: 0.98 }}
            transition={springSoft}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-2 border-b-2 border-kraft/40 bg-parchment/95 px-4 py-3 backdrop-blur">
              <h2
                id="modal-title"
                className="text-base sm:text-lg font-bold text-forest font-[family-name:var(--font-pixel)] line-clamp-2 text-left min-w-0 flex-1 pr-2"
              >
                {title}
              </h2>
              <RpgButton variant="ghost" className="!min-h-9 !px-3 !py-1 !text-deep !border-deep/30" onClick={onClose}>
                ✕
              </RpgButton>
            </div>
            <motion.div
              className="p-3 sm:p-6 min-w-0"
              initial={reduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...springSoft, delay: 0.06 }}
            >
              {children}
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}