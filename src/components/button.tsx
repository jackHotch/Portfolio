import { cn } from '@/lib/utils'
import type { ComponentProps } from 'react'

type Variant = 'primary' | 'secondary'

type ButtonProps = ComponentProps<'button'> & {
  variant?: Variant
}

const base = ''

const variants: Record<Variant, string> = {
  primary: 'bg-hot',
  secondary: 'border border-neon/50',
}

export const Button = ({ variant = 'primary', type = 'button', children, className, ...props }: ButtonProps) => {
  return (
    <button type={type} className={cn(base, variants[variant], className)} {...props}>
      {children}
    </button>
  )
}
