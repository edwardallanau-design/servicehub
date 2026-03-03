import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center section-padding">
      <div className="text-center max-w-md">
        <p className="text-6xl font-bold text-gradient mb-4" style={{ fontFamily: 'var(--font-display)' }}>
          404
        </p>
        <h1 className="text-2xl font-bold text-[var(--color-foreground)] mb-3" style={{ fontFamily: 'var(--font-display)' }}>
          Page not found
        </h1>
        <p className="text-[var(--color-muted)] mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Button asChild>
          <Link href="/">Go Home</Link>
        </Button>
      </div>
    </section>
  )
}
