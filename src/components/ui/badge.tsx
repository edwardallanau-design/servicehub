import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-(--color-primary-glow) text-(--color-primary) border border-(--color-border-accent)',
        accent: 'bg-(--color-accent-glow) text-(--color-accent) border border-(--color-accent)/30',
        surface: 'bg-(--color-surface-raised) text-(--color-muted) border border-(--color-border)',
        outline: 'border border-(--color-border) text-(--color-muted)',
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
