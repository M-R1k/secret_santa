import { motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { bassQuestSteps, bassTracks, type BassDifficulty, type BassTrack } from '../config/bass'
import { fadeUp, springSoft, staggerContainer } from '../utils/motionPresets'
import {
  youtubeThumbnailUrl,
  youtubeThumbFallbackOrder,
  type YoutubeThumbQuality,
} from '../utils/youtube'
import { ModalShell } from './ui/ModalShell'

interface BassQuestViewProps {
  open: boolean
  onClose: () => void
}

const levelTheme: Record<
  BassDifficulty,
  {
    label: string
    barColors: string[]
    baseHeights: number[]
    barWidth: string
    borderAccent: string
    badge: string
  }
> = {
  beginner: {
    label: 'Débutant',
    barColors: ['bg-sky', 'bg-forest', 'bg-sky', 'bg-forest-dark', 'bg-sky', 'bg-forest', 'bg-sky', 'bg-forest'],
    baseHeights: [2, 3, 2, 4, 3, 2, 4, 3],
    barWidth: '52%',
    borderAccent: 'border-l-4 border-l-sky',
    badge: 'bg-sky/20 text-forest-dark border-sky',
  },
  inspiration: {
    label: 'Inspiration',
    barColors: ['bg-ember', 'bg-gold', 'bg-kraft', 'bg-ember', 'bg-gold', 'bg-ember', 'bg-kraft', 'bg-gold'],
    baseHeights: [3, 5, 4, 6, 5, 7, 4, 6],
    barWidth: '86%',
    borderAccent: 'border-l-4 border-l-ember',
    badge: 'bg-ember/15 text-ember border-ember/50',
  },
}

function WaveformBars({ difficulty, className = '' }: { difficulty: BassDifficulty; className?: string }) {
  const reduced = useReducedMotion()
  const theme = levelTheme[difficulty]

  return (
    <div
      className={`flex items-end justify-end gap-0.5 h-9 sm:h-10 ${className}`}
      aria-hidden
      title={`Niveau ${theme.label}`}
    >
      {theme.baseHeights.map((h, i) => {
        const minH = h * 3
        const maxH = h * (difficulty === 'inspiration' ? 6.5 : 4.5)
        return (
          <motion.span
            key={i}
            className={`w-1 sm:w-1.5 rounded-full ${theme.barColors[i % theme.barColors.length]}`}
            initial={{ height: minH }}
            animate={
              reduced
                ? { height: (minH + maxH) / 2 }
                : { height: [minH, maxH, minH + 2, maxH - 2, minH] }
            }
            transition={{
              duration: 0.9 + (i % 3) * 0.15,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.07,
            }}
          />
        )
      })}
    </div>
  )
}

function YouTubeThumb({ track }: { track: BassTrack }) {
  const [qualityIndex, setQualityIndex] = useState(0)
  const quality = youtubeThumbFallbackOrder[qualityIndex] as YoutubeThumbQuality | undefined
  const thumb = quality ? youtubeThumbnailUrl(track.listenUrl, quality) : null
  const failed = !thumb || qualityIndex >= youtubeThumbFallbackOrder.length

  const onThumbError = () => {
    setQualityIndex((i) => i + 1)
  }

  return (
    <div className="relative shrink-0 w-16 h-16 sm:w-[4.5rem] sm:h-[4.5rem] rounded-md rpg-border-inset overflow-hidden bg-forest shadow-inner">
      {!failed && thumb ? (
        <img
          key={thumb}
          src={thumb}
          alt=""
          width={72}
          height={72}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
          onError={onThumbError}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-forest-dark text-parchment text-xl" aria-hidden>
          ♪
        </div>
      )}
      <span
        className="absolute bottom-0.5 right-0.5 w-6 h-6 rounded-full bg-ember text-parchment text-[9px] font-bold flex items-center justify-center border border-parchment shadow-sm pointer-events-none"
        aria-hidden
      >
        ▶
      </span>
    </div>
  )
}

function BassTrackCard({ track }: { track: BassTrack }) {
  const reduced = useReducedMotion()
  const theme = levelTheme[track.difficulty]

  return (
    <motion.li
      variants={fadeUp}
      className={`rpg-border rounded-md overflow-hidden bg-white/70 ${theme.borderAccent}`}
      layout={!reduced}
    >
      <div className="flex gap-3 p-3 sm:p-4">
        <YouTubeThumb track={track} />
        <div className="min-w-0 flex-1 flex flex-col gap-1.5">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <span
                className={`inline-block mb-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border ${theme.badge}`}
              >
                {theme.label}
              </span>
              <p className="text-lg sm:text-xl font-extrabold uppercase tracking-tight text-forest leading-none truncate">
                {track.artist}
              </p>
              <p className="text-xs sm:text-sm font-semibold text-deep/85 leading-snug mt-1">{track.title}</p>
            </div>
            <WaveformBars difficulty={track.difficulty} className="shrink-0 mt-1" />
          </div>
          <p className="text-xs text-deep/75 leading-relaxed">{track.note}</p>
          <a
            href={track.listenUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex items-center justify-center gap-2 self-start min-h-9 px-3 py-1.5 text-xs font-bold rounded-md border-2 border-forest bg-forest text-parchment shadow-[0_2px_0_#1b1330] hover:bg-forest-dark active:translate-y-0.5 active:shadow-none transition-transform"
          >
            <span aria-hidden>▶</span>
            Écouter le morceau
          </a>
        </div>
      </div>
      <motion.div
        className={`h-1.5 ${
          track.difficulty === 'beginner'
            ? 'bg-gradient-to-r from-sky via-forest to-sky'
            : 'bg-gradient-to-r from-ember via-gold to-kraft'
        }`}
        style={{ width: theme.barWidth }}
        aria-hidden
        animate={reduced ? {} : { opacity: [0.75, 1, 0.85] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.li>
  )
}

function TrackSection({ title, tracks }: { title: string; tracks: BassTrack[] }) {
  const reduced = useReducedMotion()

  return (
    <section className="mb-6 last:mb-0">
      <h3 className="text-sm font-bold text-forest mb-3 flex items-center gap-2">
        <span aria-hidden>♪</span>
        {title}
      </h3>
      <motion.ul
        className="space-y-3"
        variants={staggerContainer}
        initial={reduced ? false : 'hidden'}
        animate="visible"
      >
        {tracks.map((t) => (
          <BassTrackCard key={t.id} track={t} />
        ))}
      </motion.ul>
    </section>
  )
}

export function BassQuestView({ open, onClose }: BassQuestViewProps) {
  const beginners = bassTracks.filter((t) => t.difficulty === 'beginner')
  const inspiration = bassTracks.filter((t) => t.difficulty === 'inspiration')
  const reduced = useReducedMotion()

  return (
    <ModalShell open={open} onClose={onClose} title="Joueur de basse : niveau 01" wide>
      <motion.p
        className="text-sm text-deep/80 mb-5 leading-relaxed"
        initial={reduced ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={springSoft}
      >
        Première quête basse : chaque lien ouvre le morceau sur YouTube (aucune lecture automatique ici).
      </motion.p>
      <section className="mb-6">
        <h3 className="text-sm font-bold text-forest font-[family-name:var(--font-pixel)] mb-3">
          Progression fictive
        </h3>
        <ol className="space-y-3">
          {bassQuestSteps.map((s) => (
            <li key={s.step} className="flex gap-3 rpg-border-inset p-3 bg-parchment/80 rounded-md">
              <span className="shrink-0 w-8 h-8 flex items-center justify-center bg-forest text-parchment text-xs font-bold rounded-sm">
                {s.step}
              </span>
              <div>
                <p className="text-sm font-semibold text-deep">{s.title}</p>
                <p className="text-xs text-deep/75 mt-0.5">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <TrackSection title="Débutant : à essayer" tracks={beginners} />
      <TrackSection title="Inspiration : écouter et absorber" tracks={inspiration} />
    </ModalShell>
  )
}