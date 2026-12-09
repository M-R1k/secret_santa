import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface RpgButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
  children: ReactNode
}

export function RpgButton({
  variant = 'primary',
  className = '',
  children,
  ...props
}: RpgButtonProps) {
  const base =
    'min-h-11 px-5 py-2.5 font-semibold text-sm tracking-wide rounded-sm border-2 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]'
  const variants = {
    primary:
      'bg-forest text-parchment border-kraft shadow-[0_3px_0_#202521] hover:bg-[#2f4a40] active:shadow-none active:translate-y-0.5',
    secondary:
      'bg-parchment text-deep border-kraft shadow-[0_3px_0_#202521] hover:bg-[#e8dcc4] active:shadow-none active:translate-y-0.5',
    ghost: 'bg-transparent text-parchment border-kraft/50 hover:border-gold hover:text-gold',
  }

  return (
    <button type="button" className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  )
}