import { useMemo, useState } from 'react'
import { libraryBooks, libraryCategories, type Book, type LibraryCategory } from '../config/library'
import type { BookMark } from '../types/game'
import { ModalShell } from './ui/ModalShell'
import { RpgButton } from './ui/RpgButton'

function BookCover({ book }: { book: Book }) {
  return (
    <svg viewBox="0 0 80 110" className="w-full h-auto pixel-crisp shadow-md" aria-hidden>
      <rect width="80" height="110" fill={book.cover.front} />
      <rect x="0" y="0" width="12" height="110" fill={book.cover.spine} />
      <rect x="16" y="12" width="56" height="4" fill={book.cover.accent} opacity="0.9" />
      <rect x="16" y="22" width="48" height="3" fill="#F1E7D2" opacity="0.5" />
      <rect x="16" y="28" width="40" height="3" fill="#F1E7D2" opacity="0.35" />
      <text
        x="18"
        y="52"
        fill="#F1E7D2"
        fontSize="7"
        fontFamily="Georgia, serif"
        style={{ fontWeight: 'bold' }}
      >
        {book.title.length > 22 ? `${book.title.slice(0, 20)}…` : book.title}
      </text>
      <text x="18" y="98" fill={book.cover.accent} fontSize="6" fontFamily="sans-serif">
        {book.author.split(' ').slice(-1)[0]}
      </text>
    </svg>
  )
}

interface LibraryViewProps {
  open: boolean
  onClose: () => void
  bookMarks: Record<string, BookMark>
  onSetMark: (bookId: string, mark: BookMark | null) => void
}

export function LibraryView({ open, onClose, bookMarks, onSetMark }: LibraryViewProps) {
  const [cat, setCat] = useState<LibraryCategory | 'all'>('all')

  const filtered = useMemo(
    () => (cat === 'all' ? libraryBooks : libraryBooks.filter((b) => b.category === cat)),
    [cat],
  )

  return (
    <ModalShell open={open} onClose={onClose} title="Bibliothèque virtuelle" wide>
      <p className="text-sm text-deep/80 mb-4">
        Collection personnelle — marque tes lectures (sauvegardé sur cet appareil).
      </p>
      <div className="flex flex-wrap gap-2 mb-4">
        <RpgButton
          variant={cat === 'all' ? 'primary' : 'secondary'}
          className="!text-xs !min-h-9"
          onClick={() => setCat('all')}
        >
          Tous
        </RpgButton>
        {libraryCategories.map((c) => (
          <RpgButton
            key={c.id}
            variant={cat === c.id ? 'primary' : 'secondary'}
            className="!text-xs !min-h-9"
            onClick={() => setCat(c.id)}
          >
            {c.emoji} {c.label}
          </RpgButton>
        ))}
      </div>
      <ul className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {filtered.map((book) => {
          const mark = bookMarks[book.id]
          return (
            <li key={book.id} className="rpg-border-inset bg-parchment p-2 flex flex-col gap-2">
              <BookCover book={book} />
              <div>
                <p className="text-xs font-bold text-forest leading-tight">{book.title}</p>
                <p className="text-[10px] text-deep/60">{book.author}</p>
              </div>
              <p className="text-[11px] text-deep/80 leading-snug flex-1">{book.description}</p>
              <div className="flex gap-1 flex-wrap">
                <button
                  type="button"
                  onClick={() => onSetMark(book.id, mark === 'to-read' ? null : 'to-read')}
                  className={`text-[10px] px-2 py-1 border rounded-sm ${
                    mark === 'to-read'
                      ? 'bg-forest text-parchment border-forest'
                      : 'border-kraft text-deep'
                  }`}
                >
                  À lire
                </button>
                <button
                  type="button"
                  onClick={() => onSetMark(book.id, mark === 'read' ? null : 'read')}
                  className={`text-[10px] px-2 py-1 border rounded-sm ${
                    mark === 'read'
                      ? 'bg-gold text-deep border-gold'
                      : 'border-kraft text-deep'
                  }`}
                >
                  Déjà lu
                </button>
              </div>
            </li>
          )
        })}
      </ul>
    </ModalShell>
  )
}