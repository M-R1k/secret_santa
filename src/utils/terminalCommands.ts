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
      output: `Commandes disponibles :
  help          : cette aide
  whoami        : identité du joueur
  inventory     : objets découverts
  knit [debug]  : lore tricot
  bass          : statut compétence basse
  sudo <cmd>    : permissions spéciales (?)
  secret        : pour les curieux
  exit          : fermer le terminal`,
    }
  }

  if (cmd === 'whoami') {
    return {
      output: `${playerProfile.name}, ${playerProfile.className}
Spé : ${playerProfile.specialization}
Explorés : ${state.exploredItems.length}/${inventoryItems.length} objets`,
    }
  }

  if (cmd === 'inventory') {
    const list =
      state.exploredItems.length === 0
        ? '(vide : va fouiller le coffret physique !)'
        : state.exploredItems
            .map((id) => inventoryItems.find((i) => i.id === id)?.name ?? id)
            .join('\n  • ')
    return { output: `Inventaire :\n  • ${list}` }
  }

  if (cmd === 'knit') {
    if (parts.includes('debug') || parts.includes('--debug')) {
      return { output: 'Erreur : maille détectée.\nEssaie : knit retry patience=élevée' }
    }
    return {
      output: `> knit pattern="side-quest"
Boucle 42/∞, tension OK.
// Le tricot est du code que tu peux tenir dans les mains.`,
    }
  }

  if (cmd === 'bass') {
    return {
      output: state.bassUnlocked
        ? 'Compétence basse : DÉBLOQUÉE, groove +1'
        : 'Compétence basse : VERROUILLÉE, ouvre le kit dans l’inventaire.',
    }
  }

  if (cmd === 'sudo') {
    const sub = parts.slice(1).join(' ')
    if (sub === 'unlock-all-skills') {
      return {
        output: 'Permission refusée. Les quêtes annexes se terminent à la main.',
      }
    }
    if (sub === 'malick-is-awesome') {
      return {
        output: 'Commande reconnue. Moral +100 (non cumulable).',
        sideEffects: {},
      }
    }
    return { output: `sudo: ${sub || '?'} : permissions festives insuffisantes.` }
  }

  if (cmd === 'secret') {
    return {
      output: `Les étoiles près du titre sont suspectes…
ASTUCE mobile : tape 5 fois l’étoile dorée.
ASTUCE clavier : séquence Konami classique.`,
    }
  }

  if (cmd === 'exit') {
    return { output: '__CLOSE__' }
  }

  if (trimmed === '') return { output: '' }

  return { output: `bash: ${cmd}: commande introuvable. Tape « help ».` }
}