import { useCallback, useEffect, useState } from 'react'
import { inventoryItems } from '../config/inventory'
import { STORAGE_KEY } from '../config/site'
import { defaultGameState, type BookMark, type GameState } from '../types/game'

function loadState(): GameState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultGameState()
    const parsed = JSON.parse(raw) as GameState
    if (parsed.version !== 1) return defaultGameState()
    return { ...defaultGameState(), ...parsed }
  } catch {
    return defaultGameState()
  }
}

function saveState(state: GameState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

export function useGameState() {
  const [state, setState] = useState<GameState>(loadState)

  useEffect(() => {
    saveState(state)
  }, [state])

  const patch = useCallback((partial: Partial<GameState>) => {
    setState((s) => ({ ...s, ...partial }))
  }, [])

  const completeIntro = useCallback(() => patch({ introComplete: true }), [patch])

  const exploreItem = useCallback((itemId: string) => {
    setState((s) => {
      if (s.exploredItems.includes(itemId)) return s
      const exploredItems = [...s.exploredItems, itemId]
      return { ...s, exploredItems }
    })
  }, [])

  const setBookMark = useCallback((bookId: string, mark: BookMark | null) => {
    setState((s) => {
      const bookMarks = { ...s.bookMarks }
      if (mark === null) delete bookMarks[bookId]
      else bookMarks[bookId] = mark
      return { ...s, bookMarks }
    })
  }, [])

  const unlockAchievement = useCallback((id: string) => {
    setState((s) => {
      if (s.achievements.includes(id)) return s
      return { ...s, achievements: [...s.achievements, id] }
    })
  }, [])

  const unlockBass = useCallback(() => patch({ bassUnlocked: true }), [patch])

  const acceptKnitQuest = useCallback(() => patch({ knitQuestAccepted: true }), [patch])

  const consumeEnergy = useCallback(() => patch({ energyConsumed: true }), [patch])

  const markFinaleShown = useCallback(() => patch({ finaleShown: true }), [patch])

  const resetGame = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    setState(defaultGameState())
  }, [])

  const allItemsExplored =
    inventoryItems.every((i) => state.exploredItems.includes(i.id))

  const explorationCount = state.exploredItems.length
  const totalItems = inventoryItems.length

  return {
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
  }
}