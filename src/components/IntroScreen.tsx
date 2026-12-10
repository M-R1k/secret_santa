import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { introLines, introTagline, introTagline2, introTitle } from '../config/intro'
import { springBouncy } from '../utils/motionPresets'
import { RpgButton } from './ui/RpgButton'

interface IntroScreenProps {
  onComplete: () => void
}

export function IntroScreen({ onComplete }: IntroScreenProps) {
  const reduced = useReducedMotion()
  const [lineIndex, setLineIndex] = useState(0)
  const [phase, setPhase] = useState<'boot' | 'title'>('boot')
  const [currentText, setCurrentText] = useState('')

  useEffect(() => {
    if (phase !== 'boot') return
    const line = introLines[lineIndex]
    if (!line) {
      setPhase('title')
      return
    }
    let char = 0
    setCurrentText('')
    const step = reduced ? line.length : 1
    const interval = setInterval(() => {
      char += step
      setCurrentText(line.slice(0, char))
      if (char >= line.length) {
        clearInterval(interval)
        setTimeout(() => setLineIndex((i) => i + 1), reduced ? 200 : 600)
      }
    }, reduced ? 0 : 28)
    return () => clearInterval(interval)
  }, [lineIndex, phase, reduced])

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-deep text-parchment p-6 scanlines overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
    >
      <button
        type="button"
        onClick={onComplete}
        className="absolute top-4 right-4 text-kraft text-sm underline-offset-2 hover:text-gold hover:underline z-10"
      >
        Passer →
      </button>

      <div className="w-full max-w-md font-[family-name:var(--font-pixel)] text-left rpg-border vivid-header p-4 sm:p-6 min-h-[200px] rounded-md">
        <AnimatePresence mode="wait">
          {phase === 'boot' ? (
            <motion.div key="boot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <p className="text-gold text-xs mb-4">M@LICK:/boot$</p>
              <p className="text-sm sm:text-base leading-relaxed whitespace-pre-wrap">{currentText}</p>
              <span className="inline-block w-2 h-4 bg-gold animate-pulse ml-1 align-middle" />
            </motion.div>
          ) : (
            <motion.div
              key="title"
              className="text-center space-y-4"
              initial={reduced ? {} : { opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={springBouncy}
            >
              <p className="text-gold text-xs tracking-widest">CHARGEMENT TERMINÉ</p>
              <h1 className="text-lg sm:text-xl text-parchment leading-snug">{introTitle}</h1>
              <div className="text-kraft text-sm space-y-1">
                <p>{introTagline}</p>
                <p>{introTagline2}</p>
              </div>
              <RpgButton className="mt-4 w-full sm:w-auto" onClick={onComplete}>
                Ouvrir mon inventaire
              </RpgButton>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}