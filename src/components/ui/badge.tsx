import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-[var(--color-primary-glow)] text-[var(--color-primary)] border border-[var(--color-border-accent)]',
        accent: 'bg-[var(--color-accent-glow)] text-[var(--color-accent)] border border-[var(--color-accent)]/30',
        surface: 'bg-[var(--color-surface-raised)] text-[var(--color-muted)] border border-[var(--color-border)]',
        outline: 'border border-[var(--color-border)] text-[var(--color-muted)]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
