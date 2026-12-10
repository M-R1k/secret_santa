import { motion, useReducedMotion } from 'framer-motion'
import { inventoryItems, itemDisplayName, rarityLabels, type InventoryItem } from '../config/inventory'
import { fadeUp, springSoft, staggerContainer } from '../utils/motionPresets'
import { ItemIllustration } from './illustrations/ItemIllustrations'
import { RpgPanel } from './ui/RpgPanel'

const rarityColors: Record<InventoryItem['rarity'], string> = {
  common: 'border-deep/50 bg-white/60',
  rare: 'border-sky bg-sky/10',
  epic: 'border-purple-500 bg-purple-500/10',
  legendary: 'border-gold bg-gold/15 shadow-[0_0_12px_rgba(255,214,10,0.35)]',
  unique: 'border-forest bg-forest/10',
}

interface InventoryGridProps {
  exploredItems: string[]
  onSelect: (item: InventoryItem) => void
}

export function InventoryGrid({ exploredItems, onSelect }: InventoryGridProps) {
  const reduced = useReducedMotion()

  return (
    <div className="space-y-4">
      <motion.p
        className="text-sm text-deep/85 font-[family-name:var(--font-pixel)] leading-snug"
        initial={reduced ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={springSoft}
      >
        Touche un objet pour l&apos;inspecter ({exploredItems.length}/{inventoryItems.length} découverts)
      </motion.p>
      <motion.ul
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 sm:gap-3"
        variants={staggerContainer}
        initial={reduced ? false : 'hidden'}
        animate="visible"
      >
        {inventoryItems.map((item) => {
          const discovered = exploredItems.includes(item.id)
          return (
            <motion.li key={item.id} variants={fadeUp} layout={!reduced}>
              <motion.button
                type="button"
                onClick={() => onSelect(item)}
                className={`w-full text-left rpg-border rounded-md border-2 p-4 ${rarityColors[item.rarity]} focus-visible:ring-2 ring-gold`}
                whileTap={reduced ? undefined : { scale: 0.98 }}
                whileHover={reduced ? undefined : { y: -3, transition: springSoft }}
              >
                <div className="flex flex-row items-center gap-3 sm:flex-col sm:items-stretch sm:gap-3">
                  <motion.div
                    className="shrink-0"
                    animate={discovered && !reduced ? { rotate: [0, -2, 2, 0] } : {}}
                    transition={{ duration: 0.5 }}
                  >
                    <ItemIllustration
                      id={item.id as 'yarn' | 'knowledge' | 'bass' | 'developer' | 'energy' | 'secret'}
                      className="w-[4.5rem] h-[4.5rem] rpg-border-inset rounded-sm sm:mx-auto sm:w-20 sm:h-20"
                    />
                  </motion.div>
                  <div className="min-w-0 flex-1 sm:text-center">
                    <span className="text-[10px] text-kraft font-[family-name:var(--font-pixel)] font-bold">
                      #{item.slot}
                    </span>
                    <p className="text-sm font-bold text-forest leading-snug line-clamp-2 sm:line-clamp-3">
                      {itemDisplayName(item)}
                    </p>
                    <p className="text-xs text-deep/70 mt-0.5">{rarityLabels[item.rarity]}</p>
                    {discovered && (
                      <motion.span
                        className="inline-block mt-2 text-[10px] bg-forest text-parchment px-2 py-0.5 rounded-md font-semibold"
                        initial={reduced ? false : { opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={springSoft}
                      >
                        ✓ Exploré
                      </motion.span>
                    )}
                  </div>
                </div>
              </motion.button>
            </motion.li>
          )
        })}
      </motion.ul>
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...springSoft, delay: 0.2 }}
      >
        <RpgPanel parchment className="p-4 text-sm text-deep leading-relaxed">
          <span className="text-ember font-bold">Astuce :</span> Chaque objet du coffret physique a son écho ici.
          Certains ouvrent des zones secrètes.
        </RpgPanel>
      </motion.div>
    </div>
  )
}