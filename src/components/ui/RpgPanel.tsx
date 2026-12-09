import type { ReactNode } from 'react'

interface RpgPanelProps {
  children: ReactNode
  className?: string
  parchment?: boolean
}

export function RpgPanel({ children, className = '', parchment = false }: RpgPanelProps) {
  return (
    <div
      className={`rpg-border rounded-sm ${parchment ? 'parchment-bg text-deep' : 'bg-forest/90 text-parchment'} ${className}`}
    >
      {children}
    </div>
  )
}