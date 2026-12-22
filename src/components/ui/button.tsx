import { cn } from '@/lib/utils'
import Link from 'next/link'
import type { ComponentProps } from 'react'

type Variant = 'primary' | 'secondary'

type ButtonProps = ComponentProps<'button'> & {
  variant?: Variant
}

const base =
  'relative isolate inline-flex items-center justify-center gap-2 px-6 py-3 chamfer-md font-mono text-label ' +
  'uppercase tracking-label transition duration-200 ease-snap disabled:pointer-events-none disabled:opacity-50'

/* Hover shine: a skewed band of light sweeps across once per hover (keyframe `shine` in globals.css).
   It sits above the label, and the chamfer's clip-path keeps it inside the button. */
const shine =
  'before:pointer-events-none before:absolute before:inset-y-0 before:-left-[70%] before:w-[45%] ' +
  'before:-skew-x-20 before:bg-linear-to-r before:from-transparent before:via-white/55 before:to-transparent ' +
  'hover:before:animate-shine focus-visible:before:animate-shine'

const variants: Record<Variant, string> = {
  primary: 'bg-hot text-void hover:shadow-glow-hot hover:brightness-110',
  secondary:
    'chamfer-border [--line:color-mix(in_oklab,var(--neon)_50%,transparent)] hover:[--line:var(--neon)] ' +
    'text-neon hover:bg-neon/10',
}

export const buttonStyles = (variant: Variant = 'primary', className?: string) =>
  cn(base, shine, variants[variant], className)

export const Button = ({ variant = 'primary', type = 'button', className, ...props }: ButtonProps) => (
  <button type={type} className={buttonStyles(variant, className)} {...props} />
)

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: Variant }

export const ButtonLink = ({ variant = 'primary', className, ...props }: ButtonLinkProps) => (
  <Link className={buttonStyles(variant, className)} {...props} />
)
