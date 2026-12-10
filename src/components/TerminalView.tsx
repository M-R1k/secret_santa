import { useEffect, useRef, useState } from 'react'
import { terminalQuickCommands, terminalWelcome } from '../config/terminal'
import type { GameState } from '../types/game'
import { runTerminalCommand } from '../utils/terminalCommands'
import { ModalShell } from './ui/ModalShell'
import { RpgButton } from './ui/RpgButton'

interface TerminalViewProps {
  open: boolean
  onClose: () => void
  state: GameState
  onPatch: (partial: Partial<GameState>) => void
}

export function TerminalView({ open, onClose, state, onPatch }: TerminalViewProps) {
  const [lines, setLines] = useState<string[]>([terminalWelcome])
  const [input, setInput] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) {
      setLines([terminalWelcome])
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [open])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight })
  }, [lines])

  const submit = (raw: string) => {
    const cmd = raw.trim()
    if (!cmd) return
    setLines((l) => [...l, `> ${cmd}`])
    const { output, sideEffects } = runTerminalCommand(cmd, state)
    if (sideEffects) onPatch(sideEffects)
    if (output === '__CLOSE__') {
      onClose()
      return
    }
    if (output) setLines((l) => [...l, output])
    setInput('')
  }

  return (
    <ModalShell open={open} onClose={onClose} title="Relique développeur : terminal" wide>
      <div className="rounded-sm bg-deep text-parchment font-mono text-xs sm:text-sm border-2 border-kraft overflow-hidden">
        <div ref={scrollRef} className="h-48 sm:h-56 overflow-y-auto p-3 space-y-1 whitespace-pre-wrap">
          {lines.map((line, i) => (
            <div key={`${i}-${line.slice(0, 8)}`} className={line.startsWith('>') ? 'text-gold' : 'text-parchment/90'}>
              {line}
            </div>
          ))}
        </div>
        <form
          className="flex items-center gap-1.5 border-t border-kraft/40 px-3 py-2 focus-within:shadow-[inset_0_0_0_2px_var(--color-gold)]"
          onSubmit={(e) => {
            e.preventDefault()
            submit(input)
          }}
        >
          <span className="shrink-0 text-gold leading-none select-none" aria-hidden="true">
            $
          </span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="terminal-command-input flex-1 min-w-0 border-0 bg-transparent p-0 text-parchment outline-none focus-visible:outline-none"
            aria-label="Commande terminal"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
          />
        </form>
      </div>
      <div className="mt-3">
        <p className="text-[10px] text-deep/60 mb-2">Raccourcis (mobile)</p>
        <div className="flex flex-wrap gap-2">
          {terminalQuickCommands.map((c) => (
            <RpgButton
              key={c}
              variant="secondary"
              className="!text-[10px] !min-h-8 !px-2"
              onClick={() => submit(c)}
            >
              {c}
            </RpgButton>
          ))}
        </div>
      </div>
    </ModalShell>
  )
}