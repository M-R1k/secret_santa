import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { libraryBooks, libraryCategories, type Book, type LibraryCategory } from '../config/library'
import type { BookMark } from '../types/game'
import { springSoft } from '../utils/motionPresets'
import { ModalShell } from './ui/ModalShell'
import { RpgButton } from './ui/RpgButton'

function BookCover({ book, className = '' }: { book: Book; className?: string }) {
  const [imgError, setImgError] = useState(false)

  return (
    <div
      className={`relative w-full aspect-[80/110] max-h-40 sm:max-h-none rounded-sm overflow-hidden shadow-md rpg-border-inset flex bg-deep/5 ${className}`}
      aria-hidden
    >
      <div className="w-[11%] shrink-0 h-full" style={{ backgroundColor: book.cover.spine }} />
      <div className="relative flex-1 min-w-0 h-full bg-parchment">
        {!imgError ? (
          <img
            src={book.coverImage}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <div
            className="absolute inset-0 flex items-center justify-center p-2 text-center text-[10px] font-bold text-parchment font-serif leading-tight"
            style={{ backgroundColor: book.cover.front }}
          >
            {book.title}
          </div>
        )}
      </div>
      <div
        className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-deep/10 rounded-sm"
        aria-hidden
      />
    </div>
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
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const reduced = useReducedMotion()

  const filtered = useMemo(
    () => (cat === 'all' ? libraryBooks : libraryBooks.filter((b) => b.category === cat)),
    [cat],
  )

  const toggleBook = (bookId: string) => {
    setExpandedId((id) => (id === bookId ? null : bookId))
  }

  const filterBtnClass = '!text-xs !min-h-10 !px-3 w-full sm:w-auto sm:!min-h-9'

  return (
    <ModalShell open={open} onClose={onClose} title="Bibliothèque virtuelle" wide>
      <p className="text-xs sm:text-sm text-deep/80 mb-4 leading-relaxed">
        Touche une couverture pour le synopsis, puis marque tes lectures (sauvegarde locale).
      </p>
      <div className="mb-4">
        <p className="text-[11px] text-deep/60 mb-2 font-[family-name:var(--font-pixel)]">Filtrer par rayon</p>
        <div
          className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
          role="tablist"
          aria-label="Rayons de la bibliothèque"
        >
          <RpgButton
            variant={cat === 'all' ? 'primary' : 'secondary'}
            className={filterBtnClass}
            role="tab"
            aria-selected={cat === 'all'}
            onClick={() => {
              setCat('all')
              setExpandedId(null)
            }}
          >
            Tout le rayon
          </RpgButton>
          {libraryCategories.map((c) => (
            <RpgButton
              key={c.id}
              variant={cat === c.id ? 'primary' : 'secondary'}
              className={filterBtnClass}
              role="tab"
              aria-selected={cat === c.id}
              onClick={() => {
                setCat(c.id)
                setExpandedId(null)
              }}
            >
              {c.label}
            </RpgButton>
          ))}
        </div>
      </div>
      <ul className="library-books-grid">
        {filtered.map((book) => {
          const mark = bookMarks[book.id]
          const expanded = expandedId === book.id
          return (
            <li
              key={book.id}
              className={`rpg-border-inset bg-parchment p-2.5 sm:p-2 flex flex-col gap-2 rounded-sm transition-colors min-w-0 ${
                expanded ? 'ring-2 ring-gold bg-white/90' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => toggleBook(book.id)}
                className="library-book-trigger w-full text-left rounded-sm focus-visible:ring-2 ring-gold outline-none"
                aria-expanded={expanded}
                aria-label={`${book.title}, par ${book.author}. ${expanded ? 'Réduire' : 'Voir le synopsis'}`}
              >
                <div className="library-book-cover-wrap">
                  <BookCover book={book} />
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-center">
                  <p className="text-sm font-bold text-forest leading-snug line-clamp-3">{book.title}</p>
                  <p className="text-[11px] text-deep/60 mt-0.5 line-clamp-1">{book.author}</p>
                  <p className="text-[10px] text-kraft mt-1.5 font-semibold">
                    {expanded ? '▲ Masquer' : '▼ Synopsis'}
                  </p>
                </div>
              </button>

              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.div
                    initial={reduced ? false : { height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={reduced ? undefined : { height: 0, opacity: 0 }}
                    transition={springSoft}
                    className="overflow-hidden"
                  >
                    <motion.div
                      initial={reduced ? false : { y: -6 }}
                      animate={{ y: 0 }}
                      className="space-y-2 pt-1 border-t border-kraft/40"
                    >
                      <p className="text-xs text-deep/90 leading-relaxed">{book.description}</p>
                      <p className="text-[11px] text-forest font-bold italic">Envie de le lire ?</p>
                      <div className="flex flex-col min-[400px]:flex-row gap-2 flex-wrap">
                        <button
                          type="button"
                          onClick={() => onSetMark(book.id, mark === 'to-read' ? null : 'to-read')}
                          className={`text-xs px-3 py-2 border rounded-sm font-semibold min-h-10 flex-1 sm:flex-none sm:min-h-0 sm:py-1.5 sm:text-[10px] ${
                            mark === 'to-read'
                              ? 'bg-forest text-parchment border-forest'
                              : 'border-kraft text-deep hover:bg-forest/10'
                          }`}
                        >
                          À lire
                        </button>
                        <button
                          type="button"
                          onClick={() => onSetMark(book.id, mark === 'read' ? null : 'read')}
                          className={`text-xs px-3 py-2 border rounded-sm font-semibold min-h-10 flex-1 sm:flex-none sm:min-h-0 sm:py-1.5 sm:text-[10px] ${
                            mark === 'read'
                              ? 'bg-gold text-deep border-gold'
                              : 'border-kraft text-deep hover:bg-gold/20'
                          }`}
                        >
                          Déjà lu
                        </button>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              {!expanded && mark && (
                <span
                  className={`text-[9px] self-start px-1.5 py-0.5 rounded-sm font-bold ${
                    mark === 'read' ? 'bg-gold/30 text-deep' : 'bg-forest/15 text-forest'
                  }`}
                >
                  {mark === 'read' ? '✓ Lu' : '★ À lire'}
                </span>
              )}
            </li>
          )
        })}
      </ul>
    </ModalShell>
  )
}