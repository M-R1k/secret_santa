import { bassQuestSteps, bassTracks } from '../config/bass'
import { ModalShell } from './ui/ModalShell'

interface BassQuestViewProps {
  open: boolean
  onClose: () => void
}

export function BassQuestView({ open, onClose }: BassQuestViewProps) {
  const beginners = bassTracks.filter((t) => t.difficulty === 'beginner')
  const inspiration = bassTracks.filter((t) => t.difficulty === 'inspiration')

  return (
    <ModalShell open={open} onClose={onClose} title="Bass Player — Level 01" wide>
      <p className="text-sm text-deep/80 mb-4">
        Première quête basse — écoute via les liens (aucune lecture automatique ici).
      </p>
      <section className="mb-6">
        <h3 className="text-sm font-bold text-forest font-[family-name:var(--font-pixel)] mb-3">
          Progression fictive
        </h3>
        <ol className="space-y-3">
          {bassQuestSteps.map((s) => (
            <li key={s.step} className="flex gap-3 rpg-border-inset p-3 bg-parchment/80">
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
      <section className="mb-6">
        <h3 className="text-sm font-bold text-forest mb-2">Débutant — à essayer</h3>
        <ul className="space-y-3">
          {beginners.map((t) => (
            <li key={t.id} className="border-2 border-kraft/50 p-3 rounded-sm">
              <p className="font-semibold text-sm text-deep">
                {t.artist} — {t.title}
              </p>
              <p className="text-xs text-deep/70 mt-1">{t.note}</p>
              <a
                href={t.listenUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 text-xs text-forest underline font-semibold"
              >
                Écouter sur YouTube ↗
              </a>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h3 className="text-sm font-bold text-forest mb-2">Inspiration — écouter & absorber</h3>
        <ul className="space-y-3">
          {inspiration.map((t) => (
            <li key={t.id} className="border-2 border-kraft/50 p-3 rounded-sm">
              <p className="font-semibold text-sm text-deep">
                {t.artist} — {t.title}
              </p>
              <p className="text-xs text-deep/70 mt-1">{t.note}</p>
              <a
                href={t.listenUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 text-xs text-forest underline font-semibold"
              >
                Écouter sur YouTube ↗
              </a>
            </li>
          ))}
        </ul>
      </section>
    </ModalShell>
  )
}