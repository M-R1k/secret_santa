import { AnimatePresence } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'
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
    <div className="min-h-svh flex flex-col parchment-bg text-deep max-w-4xl mx-auto w-full">
      <AnimatePresence>
        {!state.introComplete && <IntroScreen key="intro" onComplete={completeIntro} />}
      </AnimatePresence>

      <header className="sticky top-0 z-40 rpg-border border-x-0 border-t-0 bg-forest text-parchment px-4 py-3 flex items-center justify-between gap-2">
        <div>
          <button
            type="button"
            onClick={onStarTap}
            className="text-left group"
            aria-label="Étoile mystérieuse"
          >
            <span className="text-gold mr-1 group-active:scale-125 inline-block transition-transform">✦</span>
            <span className="text-xs font-[family-name:var(--font-pixel)] block leading-tight">
              Side Quest Pack
            </span>
          </button>
          <p className="text-[10px] text-kraft/90">Joueur : Malick · {explorationCount}/{totalItems} loot</p>
        </div>
        <div className="flex gap-2 items-center">
          {state.achievements.length > 0 && (
            <span className="hidden sm:inline text-[10px] text-gold" title="Succès">
              🏆 {state.achievements.length}
            </span>
          )}
          <RpgButton
            variant="ghost"
            className="!min-h-9 !px-2 !text-xs"
            onClick={() => setResetConfirm(true)}
          >
            Reset
          </RpgButton>
        </div>
      </header>

      <main className="flex-1 p-4 pb-24">
        <div className="h-2 rpg-border-inset bg-parchment mb-4 overflow-hidden rounded-sm">
          <div
            className="h-full bg-gold transition-all duration-500"
            style={{ width: `${(explorationCount / totalItems) * 100}%` }}
            role="progressbar"
            aria-valuenow={explorationCount}
            aria-valuemin={0}
            aria-valuemax={totalItems}
          />
        </div>
        {tab === 'profile' && <PlayerProfile bassUnlocked={state.bassUnlocked} />}
        {tab === 'inventory' && (
          <InventoryGrid exploredItems={state.exploredItems} onSelect={setSelected} />
        )}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-40 flex justify-center p-3 pointer-events-none">
        <div className="pointer-events-auto flex gap-2 rpg-border bg-forest p-1.5 rounded-sm max-w-md w-full">
          <RpgButton
            variant={tab === 'profile' ? 'secondary' : 'ghost'}
            className={`flex-1 !min-h-10 ${tab !== 'profile' ? '!text-parchment' : ''}`}
            onClick={() => setTab('profile')}
          >
            Profil
          </RpgButton>
          <RpgButton
            variant={tab === 'inventory' ? 'secondary' : 'ghost'}
            className={`flex-1 !min-h-10 ${tab !== 'inventory' ? '!text-parchment' : ''}`}
            onClick={() => setTab('inventory')}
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

      {resetConfirm && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-deep/80">
          <div className="rpg-border parchment-bg p-6 max-w-sm w-full text-deep text-center space-y-4">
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
                  setTab('inventory')
                }}
              >
                Confirmer
              </RpgButton>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}