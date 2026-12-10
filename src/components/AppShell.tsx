import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { springBouncy, springSoft, tabPanel } from '../utils/motionPresets'
import type { InventoryItem } from '../config/inventory'
import { useGameState } from '../hooks/useGameState'
import { useKonami } from '../hooks/useKonami'
import { BassQuestView } from './BassQuestView'
import { EnergyToast } from './EnergyToast'
import { FinaleOverlay } from './FinaleOverlay'
import { IntroScreen } from './IntroScreen'
import { InventoryGrid } from './InventoryGrid'
import { ItemDetailModal } from './ItemDetailModal'
import { KnitQuestView } from './KnitQuestView'
import { LibraryView } from './LibraryView'
import { PlayerProfile } from './PlayerProfile'
import { TerminalView } from './TerminalView'
import { RpgButton } from './ui/RpgButton'

type Tab = 'profile' | 'inventory'
type Overlay = 'library' | 'bass' | 'knit' | 'terminal' | null

export function AppShell() {
  const {
    state,
    completeIntro,
    exploreItem,
    setBookMark,
    unlockAchievement,
    unlockBass,
    acceptKnitQuest,
    consumeEnergy,
    markFinaleShown,
    resetGame,
    patch,
    allItemsExplored,
    explorationCount,
    totalItems,
  } = useGameState()

  const [tab, setTab] = useState<Tab>('inventory')
  const [selected, setSelected] = useState<InventoryItem | null>(null)
  const [overlay, setOverlay] = useState<Overlay>(null)
  const [showFinale, setShowFinale] = useState(false)
  const [showEnergy, setShowEnergy] = useState(false)
  const [starTaps, setStarTaps] = useState(0)
  const [resetConfirm, setResetConfirm] = useState(false)
  const reduced = useReducedMotion()
  const tabDirection = useRef(0)

  const setTabWithDirection = (next: Tab) => {
    tabDirection.current = next === 'inventory' ? 1 : -1
    setTab(next)
  }

  const triggerSecretAchievement = useCallback(() => {
    if (state.starSecretFound && state.konamiUnlocked) return
    patch({ starSecretFound: true, konamiUnlocked: true })
    unlockAchievement('hidden-curiosity')
  }, [patch, state.starSecretFound, state.konamiUnlocked, unlockAchievement])

  useKonami(() => {
    patch({ konamiUnlocked: true })
    unlockAchievement('konami-code')
    if (!state.starSecretFound) patch({ starSecretFound: true })
  }, true)

  useEffect(() => {
    if (allItemsExplored && !state.finaleShown) {
      setShowFinale(true)
      markFinaleShown()
      unlockAchievement('professional-side-quester')
    }
  }, [allItemsExplored, state.finaleShown, markFinaleShown, unlockAchievement])

  const onStarTap = () => {
    const next = starTaps + 1
    setStarTaps(next)
    if (next >= 5) {
      setStarTaps(0)
      triggerSecretAchievement()
    }
  }

  const handleExploreItem = (itemId: string) => {
    exploreItem(itemId)
  }

  const handleAction = (action: InventoryItem['action']) => {
    switch (action) {
      case 'knit-quest':
        setOverlay('knit')
        break
      case 'library':
        setOverlay('library')
        break
      case 'bass':
        unlockBass()
        unlockAchievement('bass-initiate')
        setOverlay('bass')
        break
      case 'terminal':
        setOverlay('terminal')
        unlockAchievement('terminal-whisperer')
        break
      case 'energy':
        consumeEnergy()
        setShowEnergy(true)
        setTimeout(() => setShowEnergy(false), 3500)
        break
      case 'final':
        if (allItemsExplored) setShowFinale(true)
        break
    }
    setSelected(null)
  }

  return (
    <div className="app-shell parchment-bg text-deep">
      <AnimatePresence>
        {!state.introComplete && <IntroScreen key="intro" onComplete={completeIntro} />}
      </AnimatePresence>

      <header className="sticky top-0 z-40 vivid-header text-parchment px-3 py-3 sm:px-4 flex items-start justify-between gap-2 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <div className="min-w-0 flex-1">
          <button
            type="button"
            onClick={onStarTap}
            className="text-left group max-w-full"
            aria-label="Étoile mystérieuse"
          >
            <motion.span
              className="text-gold mr-1 inline-block text-lg"
              aria-hidden
              animate={
                reduced
                  ? {}
                  : {
                      rotate: [0, 8, -8, 0],
                      scale: [1, 1.12, 1],
                    }
              }
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              ✦
            </motion.span>
            <span className="text-xs sm:text-sm font-[family-name:var(--font-pixel)] font-bold block leading-tight">
              Pack quêtes secondaires
            </span>
          </button>
          <p className="text-[11px] sm:text-xs text-parchment/90 mt-1">
            Malick · {explorationCount}/{totalItems} butin
            {state.achievements.length > 0 && (
              <span className="ml-1" title="Succès">
                · 🏆 {state.achievements.length}
              </span>
            )}
          </p>
        </div>
        <RpgButton
          variant="ghost"
          className="!min-h-9 !px-2.5 !text-xs shrink-0 !border-parchment/50"
          onClick={() => setResetConfirm(true)}
          aria-label="Réinitialiser la progression"
        >
          <span className="sm:hidden" aria-hidden>
            ↺
          </span>
          <span className="hidden sm:inline">Réinitialiser</span>
        </RpgButton>
      </header>

      <main className="main-scroll">
        <div className="h-3 rpg-border-inset bg-white/80 mb-4 overflow-hidden rounded-md">
          <motion.div
            className="h-full progress-vivid origin-left"
            initial={false}
            animate={{ width: `${(explorationCount / totalItems) * 100}%` }}
            transition={reduced ? { duration: 0 } : springBouncy}
            role="progressbar"
            aria-valuenow={explorationCount}
            aria-valuemin={0}
            aria-valuemax={totalItems}
          />
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            custom={tabDirection.current}
            variants={tabPanel}
            initial={reduced ? false : 'initial'}
            animate="animate"
            exit={reduced ? undefined : 'exit'}
            className="will-change-transform"
          >
            {tab === 'profile' && <PlayerProfile bassUnlocked={state.bassUnlocked} />}
            {tab === 'inventory' && (
              <InventoryGrid exploredItems={state.exploredItems} onSelect={setSelected} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <nav className="bottom-nav-wrap" aria-label="Navigation principale">
        <div className="bottom-nav-inner flex gap-2 rpg-border vivid-header p-1.5 rounded-md">
          <RpgButton
            variant={tab === 'profile' ? 'secondary' : 'ghost'}
            className={`flex-1 !min-h-11 !text-sm ${tab === 'profile' ? '!text-deep !font-bold' : ''}`}
            onClick={() => setTabWithDirection('profile')}
          >
            Profil
          </RpgButton>
          <RpgButton
            variant={tab === 'inventory' ? 'secondary' : 'ghost'}
            className={`flex-1 !min-h-11 !text-sm ${tab === 'inventory' ? '!text-deep !font-bold' : ''}`}
            onClick={() => setTabWithDirection('inventory')}
          >
            Inventaire
          </RpgButton>
        </div>
      </nav>

      <ItemDetailModal
        item={selected}
        open={!!selected}
        onClose={() => setSelected(null)}
        explored={selected ? state.exploredItems.includes(selected.id) : false}
        allExplored={allItemsExplored}
        explorationCount={explorationCount}
        totalItems={totalItems}
        onExplore={() => selected && handleExploreItem(selected.id)}
        onAction={handleAction}
      />

      <LibraryView
        open={overlay === 'library'}
        onClose={() => setOverlay(null)}
        bookMarks={state.bookMarks}
        onSetMark={setBookMark}
      />
      <BassQuestView open={overlay === 'bass'} onClose={() => setOverlay(null)} />
      <KnitQuestView
        open={overlay === 'knit'}
        onClose={() => setOverlay(null)}
        accepted={state.knitQuestAccepted}
        onAccept={() => {
          acceptKnitQuest()
          unlockAchievement('yarn-quest')
        }}
      />
      <TerminalView
        open={overlay === 'terminal'}
        onClose={() => setOverlay(null)}
        state={state}
        onPatch={patch}
      />
      <FinaleOverlay open={showFinale} onClose={() => setShowFinale(false)} />
      <EnergyToast show={showEnergy} />

      <AnimatePresence>
        {resetConfirm && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-deep/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="rpg-border parchment-bg p-6 max-w-sm w-full text-deep text-center space-y-4"
              initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 8 }}
              transition={springSoft}
            >
              <p className="text-sm">Réinitialiser toute la progression sur cet appareil ?</p>
              <div className="flex gap-2">
                <RpgButton variant="secondary" className="flex-1" onClick={() => setResetConfirm(false)}>
                  Annuler
                </RpgButton>
                <RpgButton
                  variant="primary"
                  className="flex-1"
                  onClick={() => {
                    resetGame()
                    setResetConfirm(false)
                    setTabWithDirection('inventory')
                  }}
                >
                  Confirmer
                </RpgButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}