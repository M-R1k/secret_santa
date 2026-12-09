import { motion, useReducedMotion } from 'framer-motion'
import { rarityLabels, type InventoryItem } from '../config/inventory'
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
    <ModalShell open={open} onClose={onClose} title={`Objet ${item.slot} — ${item.name}`}>
      <div className="space-y-4">
        <motion.div
          className="flex justify-center"
          initial={reduced ? false : { scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        >
          <ItemIllustration
            id={item.id as 'yarn' | 'knowledge' | 'bass' | 'developer' | 'energy' | 'secret'}
            className="w-32 h-32 rpg-border"
          />
        </motion.div>
        <div className="text-center space-y-1">
          <p className="text-xs text-kraft font-[family-name:var(--font-pixel)]">
            {rarityLabels[item.rarity]} · {item.bonus}
          </p>
          <p className="text-sm italic text-deep/80">{item.nameFr}</p>
        </div>
        <p className="text-sm leading-relaxed text-deep">{item.description}</p>
        {explored && (
          <p className="text-xs text-forest font-semibold">★ Objet ajouté au journal de quête</p>
        )}
        <RpgButton className="w-full" onClick={handleAction}>
          {finalPending
            ? `Enregistrer · ${explorationCount}/${totalItems} explorés`
            : item.actionLabel}
        </RpgButton>
        {!explored && (
          <p className="text-[11px] text-center text-deep/50">L’action marque l’objet comme découvert.</p>
        )}
      </div>
    </ModalShell>
  )
}