import { motion, useReducedMotion } from 'framer-motion'
import { inventoryItems, rarityLabels, type InventoryItem } from '../config/inventory'
import { ItemIllustration } from './illustrations/ItemIllustrations'
import { RpgPanel } from './ui/RpgPanel'

const rarityColors: Record<InventoryItem['rarity'], string> = {
  common: 'border-deep/40',
  rare: 'border-blue-800/50',
  epic: 'border-purple-800/60',
  legendary: 'border-gold',
  unique: 'border-teal-800/60',
}

interface InventoryGridProps {
  exploredItems: string[]
  onSelect: (item: InventoryItem) => void
}

export function InventoryGrid({ exploredItems, onSelect }: InventoryGridProps) {
  const reduced = useReducedMotion()

  return (
    <div className="space-y-3">
      <p className="text-xs text-parchment/80 font-[family-name:var(--font-pixel)]">
        Tap un objet pour l&apos;inspecter · {exploredItems.length}/{inventoryItems.length} découverts
      </p>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        {inventoryItems.map((item, i) => {
          const discovered = exploredItems.includes(item.id)
          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => onSelect(item)}
              className={`text-left rpg-border parchment-bg p-3 rounded-sm border-2 ${rarityColors[item.rarity]} focus-visible:ring-2 ring-gold`}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileTap={reduced ? undefined : { scale: 0.98 }}
            >
              <div className="flex gap-2 items-start">
                <ItemIllustration
                  id={item.id as 'yarn' | 'knowledge' | 'bass' | 'developer' | 'energy' | 'secret'}
                  className="w-14 h-14 shrink-0 rpg-border-inset"
                />
                <div className="min-w-0">
                  <span className="text-[10px] text-kraft font-[family-name:var(--font-pixel)]">
                    #{item.slot}
                  </span>
                  <p className="text-xs font-bold text-forest leading-tight truncate">{item.name}</p>
                  <p className="text-[10px] text-deep/60">{rarityLabels[item.rarity]}</p>
                  {discovered && (
                    <span className="inline-block mt-1 text-[10px] bg-forest text-parchment px-1.5 py-0.5 rounded-sm">
                      ✓ Exploré
                    </span>
                  )}
                </div>
              </div>
            </motion.button>
          )
        })}
      </div>
      <RpgPanel className="p-3 text-xs text-parchment/90">
        <span className="text-gold">Tip:</span> Chaque objet du coffret physique a son écho ici. Certains ouvrent des zones secrètes.
      </RpgPanel>
    </div>
  )
}