import type { GAME_VERSION } from '../config/site'

export type BookMark = 'to-read' | 'read'

export interface GameState {
  version: typeof GAME_VERSION
  introComplete: boolean
  exploredItems: string[]
  bookMarks: Record<string, BookMark>
  achievements: string[]
  konamiUnlocked: boolean
  starSecretFound: boolean
  bassUnlocked: boolean
  finaleShown: boolean
  knitQuestAccepted: boolean
  energyConsumed: boolean
}

export const defaultGameState = (): GameState => ({
  version: 1,
  introComplete: false,
  exploredItems: [],
  bookMarks: {},
  achievements: [],
  konamiUnlocked: false,
  starSecretFound: false,
  bassUnlocked: false,
  finaleShown: false,
  knitQuestAccepted: false,
  energyConsumed: false,
})