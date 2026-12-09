import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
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
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <button
            type="button"
            className="absolute inset-0 bg-deep/80 backdrop-blur-sm"
            aria-label="Fermer"
            onClick={onClose}
          />
          <motion.div
            className={`relative w-full max-h-[92svh] overflow-y-auto rpg-border parchment-bg text-deep ${wide ? 'max-w-3xl' : 'max-w-lg'} sm:rounded-sm`}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 40 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-2 border-b-2 border-kraft/40 bg-parchment/95 px-4 py-3 backdrop-blur">
              <h2 id="modal-title" className="text-base sm:text-lg font-bold text-forest font-[family-name:var(--font-pixel)]">
                {title}
              </h2>
              <RpgButton variant="ghost" className="!min-h-9 !px-3 !py-1 !text-deep !border-deep/30" onClick={onClose}>
                ✕
              </RpgButton>
            </div>
            <div className="p-4 sm:p-6">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}