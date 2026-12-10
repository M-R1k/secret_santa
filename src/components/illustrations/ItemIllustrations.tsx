import { useId } from 'react'

type IllusProps = { className?: string }

export function YarnIllustration({ className = '' }: IllusProps) {
  return (
    <svg viewBox="0 0 64 64" className={`pixel-crisp ${className}`} aria-hidden>
      <rect width="64" height="64" fill="#F1E7D2" />
      <circle cx="32" cy="36" r="18" fill="#C86B7A" />
      <circle cx="32" cy="36" r="14" fill="#E08A96" />
      <path d="M20 28c4-8 12-12 20-10M24 44c6 4 14 4 20 0" stroke="#8B3A48" strokeWidth="2" fill="none" />
      <rect x="44" y="12" width="6" height="20" fill="#B89B72" />
      <rect x="42" y="10" width="10" height="4" fill="#263E35" />
      <circle cx="47" cy="34" r="3" fill="#C8A45D" />
    </svg>
  )
}

export function BookIllustration({ className = '' }: IllusProps) {
  return (
    <svg viewBox="0 0 64 64" className={`pixel-crisp ${className}`} aria-hidden>
      <rect width="64" height="64" fill="#F1E7D2" />
      <rect x="14" y="10" width="36" height="44" fill="#263E35" />
      <rect x="18" y="14" width="28" height="36" fill="#F1E7D2" />
      <rect x="22" y="18" width="20" height="2" fill="#B89B72" />
      <rect x="22" y="24" width="16" height="2" fill="#B89B72" />
      <rect x="40" y="20" width="4" height="16" fill="#C8A45D" />
    </svg>
  )
}

export function BassIllustration({ className = '' }: IllusProps) {
  return (
    <svg viewBox="0 0 64 64" className={`pixel-crisp ${className}`} aria-hidden>
      <rect width="64" height="64" fill="#F1E7D2" />
      <path d="M18 48 L28 20 L32 18 L36 20 L46 48 Z" fill="#202521" />
      <rect x="30" y="8" width="4" height="12" fill="#B89B72" />
      <ellipse cx="32" cy="50" rx="10" ry="4" fill="#3d3d3d" />
      <rect x="42" y="38" width="10" height="6" rx="1" fill="#C8A45D" />
    </svg>
  )
}

export function TerminalIllustration({ className = '' }: IllusProps) {
  const clipId = useId()
  return (
    <svg viewBox="0 0 64 64" className={`pixel-crisp ${className}`} aria-hidden>
      <defs>
        <clipPath id={clipId}>
          <rect x="12" y="18" width="40" height="26" rx="1" />
        </clipPath>
      </defs>
      <rect width="64" height="64" fill="#F1E7D2" />
      <rect x="8" y="14" width="48" height="36" fill="#202521" />
      <rect x="12" y="18" width="40" height="26" fill="#263E35" />
      <g clipPath={`url(#${clipId})`}>
        <text
          x="13"
          y="29"
          fill="#C8A45D"
          fontSize="4.4"
          fontFamily="monospace"
          textLength="37"
          lengthAdjust="spacingAndGlyphs"
        >
          {'> git pull joy'}
        </text>
        <text x="13" y="38" fill="#7cb87c" fontSize="5.5" fontFamily="monospace">
          OK
        </text>
      </g>
      <rect x="22" y="52" width="20" height="4" fill="#B89B72" />
    </svg>
  )
}

export function PotionIllustration({ className = '' }: IllusProps) {
  return (
    <svg viewBox="0 0 64 64" className={`pixel-crisp ${className}`} aria-hidden>
      <rect width="64" height="64" fill="#F1E7D2" />
      <rect x="28" y="10" width="8" height="8" fill="#B89B72" />
      <path d="M24 18 H40 L36 52 H28 Z" fill="#5c3d2e" />
      <path d="M26 26 H38 L36 46 H28 Z" fill="#8B4513" />
      <rect x="26" y="30" width="12" height="8" fill="#C8A45D" opacity="0.8" />
      <rect x="30" y="14" width="4" height="4" fill="#263E35" />
    </svg>
  )
}

export function ChestIllustration({ className = '' }: IllusProps) {
  return (
    <svg viewBox="0 0 64 64" className={`pixel-crisp ${className}`} aria-hidden>
      <rect width="64" height="64" fill="#F1E7D2" />
      <rect x="10" y="28" width="44" height="24" fill="#5c4030" />
      <path d="M10 28 H54 L50 18 H14 Z" fill="#7a5238" />
      <rect x="28" y="32" width="8" height="12" fill="#C8A45D" />
      <rect x="12" y="36" width="40" height="2" fill="#3d2817" />
      <circle cx="20" cy="22" r="2" fill="#C8A45D" />
      <circle cx="44" cy="22" r="2" fill="#C8A45D" />
      <rect x="22" y="8" width="20" height="12" fill="#263E35" opacity="0.9" />
      <rect x="26" y="11" width="4" height="4" fill="#F1E7D2" />
      <rect x="32" y="11" width="4" height="4" fill="#F1E7D2" />
    </svg>
  )
}

/** Portrait depuis https://malbag-dev.netlify.app/ (fichier local public/avatars/malick.jpg) */
const MALICK_AVATAR_SRC = '/avatars/malick.jpg'

export function PixelAvatar({
  className = '',
  alt = 'Malick Baguiri',
}: IllusProps & { alt?: string }) {
  return (
    <img
      src={MALICK_AVATAR_SRC}
      alt={alt}
      width={112}
      height={112}
      loading="lazy"
      decoding="async"
      className={`block object-cover object-[center_22%] bg-deep ${className}`}
    />
  )
}

const illusMap = {
  yarn: YarnIllustration,
  knowledge: BookIllustration,
  bass: BassIllustration,
  developer: TerminalIllustration,
  energy: PotionIllustration,
  secret: ChestIllustration,
} as const

export function ItemIllustration({ id, className }: { id: keyof typeof illusMap; className?: string }) {
  const Comp = illusMap[id]
  return <Comp className={className} />
}