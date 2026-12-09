import { inventoryItems } from '../config/inventory'
import { playerProfile } from '../config/player'
import type { GameState } from '../types/game'

export function runTerminalCommand(
  input: string,
  state: GameState,
): { output: string; sideEffects?: Partial<GameState> } {
  const trimmed = input.trim()
  const lower = trimmed.toLowerCase()
  const parts = lower.split(/\s+/)
  const cmd = parts[0]

  if (cmd === 'help') {
    return {
      output: `Commandes disponibles:
  help          — cette aide
  whoami        — identité joueur
  inventory     — objets découverts
  knit [--debug]— lore tricot
  bass          — statut compétence basse
  sudo <cmd>    — permissions spéciales (?)
  secret        — pour les curieux
  exit          — fermer le terminal`,
    }
  }

  if (cmd === 'whoami') {
    return {
      output: `${playerProfile.name} — ${playerProfile.className}
Spec: ${playerProfile.specialization}
Explored: ${state.exploredItems.length}/${inventoryItems.length} items`,
    }
  }

  if (cmd === 'inventory') {
    const list =
      state.exploredItems.length === 0
        ? '(vide — va fouiller le coffret physique !)'
        : state.exploredItems
            .map((id) => inventoryItems.find((i) => i.id === id)?.name ?? id)
            .join('\n  • ')
    return { output: `Inventory dump:\n  • ${list}` }
  }

  if (cmd === 'knit') {
    if (parts.includes('--debug')) {
      return { output: 'Error: dropped stitch detected.\nTry: knit --retry --patience=high' }
    }
    return {
      output: `> knit pattern="side-quest"
Loop 42/∞ — tension OK.
// Le tricot est du code que tu peux tenir dans les mains.`,
    }
  }

  if (cmd === 'bass') {
    return {
      output: state.bassUnlocked
        ? 'Bass skill: UNLOCKED · groove +1'
        : 'Bass skill: LOCKED · ouvre le kit dans l’inventaire.',
    }
  }

  if (cmd === 'sudo') {
    const sub = parts.slice(1).join(' ')
    if (sub === 'unlock-all-skills') {
      return {
        output: 'Permission denied. Side quests must be completed manually.',
      }
    }
    if (sub === 'malick-is-awesome') {
      return {
        output: 'Command recognized. Morale +100 (non stackable).',
        sideEffects: {},
      }
    }
    return { output: `sudo: ${sub || '?'} — insufficient festive permissions.` }
  }

  if (cmd === 'secret') {
    return {
      output: `Les étoiles près du titre sont suspectes…
ASTUCE mobile: tape 5 fois l’étoile dorée.
ASTUCE clavier: séquence Konami classique.`,
    }
  }

  if (cmd === 'exit') {
    return { output: '__CLOSE__' }
  }

  if (trimmed === '') return { output: '' }

  return { output: `bash: ${cmd}: command not found. Type 'help'.` }
}