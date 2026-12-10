import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { itemDisplayName, rarityLabels, type InventoryItem } from '../config/inventory'
import { springBouncy, staggerContainer, fadeUp } from '../utils/motionPresets'
import { ItemIllustration } from './illustrations/ItemIllustrations'
import { ModalShell } from './ui/ModalShell'
import { RpgButton } from './ui/RpgButton'

interface ItemDetailModalProps {
  item: InventoryItem | null
  open: boolean
  onClose: () => void
  explored: boolean
  allExplored: boolean
  explorationCount: number
  totalItems: number
  onExplore: () => void
  onAction: (action: InventoryItem['action']) => void
}

export function ItemDetailModal({
  item,
  open,
  onClose,
  explored,
  allExplored,
  explorationCount,
  totalItems,
  onExplore,
  onAction,
}: ItemDetailModalProps) {
  const reduced = useReducedMotion()
  if (!item) return null

  const handleAction = () => {
    onExplore()
    if (item.action === 'final') {
      if (allExplored) onAction(item.action)
      return
    }
    onAction(item.action)
  }

  const finalPending = item.action === 'final' && !allExplored

  return (
    <ModalShell open={open} onClose={onClose} title={`Objet ${item.slot} : ${itemDisplayName(item)}`}>
      <motion.div
        className="space-y-4"
        variants={staggerContainer}
        initial={reduced ? false : 'hidden'}
        animate="visible"
        key={item.id}
      >
        <motion.div className="flex justify-center" variants={fadeUp}>
          <motion.div
            animate={reduced ? {} : { y: [0, -6, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ItemIllustration
              id={item.id as 'yarn' | 'knowledge' | 'bass' | 'developer' | 'energy' | 'secret'}
              className="w-32 h-32 rpg-border rounded-md"
            />
          </motion.div>
        </motion.div>
        <motion.div className="text-center space-y-1" variants={fadeUp}>
          <p className="text-xs text-kraft font-[family-name:var(--font-pixel)]">
            {rarityLabels[item.rarity]}, {item.bonus}
          </p>
        </motion.div>
        <motion.p className="text-sm leading-relaxed text-deep" variants={fadeUp}>
          {item.description}
        </motion.p>
        <AnimatePresence>
          {explored && (
            <motion.p
              className="text-xs text-forest font-semibold text-center"
              initial={reduced ? false : { opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={springBouncy}
            >
              ★ Objet ajouté au journal de quête
            </motion.p>
          )}
        </AnimatePresence>
        <motion.div variants={fadeUp}>
          <RpgButton className="w-full" onClick={handleAction}>
            {finalPending
              ? `Enregistrer (${explorationCount}/${totalItems} explorés)`
              : item.actionLabel}
          </RpgButton>
        </motion.div>
        {!explored && (
          <motion.p className="text-[11px] text-center text-deep/50" variants={fadeUp}>
            L’action marque l’objet comme découvert.
          </motion.p>
        )}
      </motion.div>
    </ModalShell>
  )
}