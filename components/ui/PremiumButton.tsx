import { ReactNode } from 'react'
import Link from 'next/link'

interface PremiumButtonProps {
  children: ReactNode
  href?: string
  variant?: 'primary' | 'gold' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  onClick?: () => void
  disabled?: boolean
}

export default function PremiumButton({
  children,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  disabled = false,
}: PremiumButtonProps) {
  const variants = {
    primary: 'gradient-green text-white hover:shadow-glow',
    gold: 'gradient-gold text-primary hover:shadow-lg hover:shadow-accent/30',
    outline: 'border-2 border-primary/20 text-primary hover:bg-primary/5 hover:border-primary/40',
  }

  const sizes = {
    sm: 'px-5 py-2 text-sm',
    md: 'px-7 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  const classes = `${variants[variant]} ${sizes[size]} rounded-full font-semibold transition-all duration-300 hover:scale-105 inline-flex items-center justify-center gap-2 ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <button onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  )
}