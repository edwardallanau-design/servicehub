import Image from 'next/image'
import { Github, Linkedin, Twitter } from 'lucide-react'
import type { Media } from '@/payload-types'

interface TeamMemberCardProps {
  name: string
  role: string
  bio?: string
  photo?: number | Media | null
  socialLinks?: {
    linkedin?: string | null
    github?: string | null
    twitter?: string | null
  }
}

export function TeamMemberCard({ name, role, bio, photo, socialLinks }: TeamMemberCardProps) {
  const imageUrl =
    photo && typeof photo === 'object' && 'url' in photo && photo.url ? photo.url : null
  const imageAlt =
    photo && typeof photo === 'object' && 'alt' in photo && photo.alt ? photo.alt : name

  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <div className="flex flex-col items-center text-center p-6 rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] transition-all duration-300 hover:border-[var(--color-border-accent)]">
      {/* Photo */}
      <div className="relative mb-4 h-20 w-20 overflow-hidden rounded-full ring-2 ring-[var(--color-border)] hover:ring-[var(--color-primary)]/50 transition-all">
        {imageUrl ? (
          <Image src={imageUrl} alt={imageAlt} fill className="object-cover" />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] flex items-center justify-center">
            <span className="text-lg font-bold text-white" style={{ fontFamily: 'var(--font-display)' }}>
              {initials}
            </span>
          </div>
        )}
      </div>

      <h3 className="font-bold text-[var(--color-foreground)] mb-0.5" style={{ fontFamily: 'var(--font-display)' }}>
        {name}
      </h3>
      <p className="text-sm text-[var(--color-primary)] mb-3">{role}</p>

      {bio && (
        <p className="text-xs text-[var(--color-muted)] leading-relaxed mb-4 line-clamp-3">{bio}</p>
      )}

      {/* Social links */}
      {socialLinks && (
        <div className="flex gap-2.5 mt-auto">
          {socialLinks.linkedin && (
            <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
              className="text-[var(--color-subtle)] hover:text-[var(--color-primary)] transition-colors">
              <Linkedin size={15} />
            </a>
          )}
          {socialLinks.github && (
            <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"
              className="text-[var(--color-subtle)] hover:text-[var(--color-primary)] transition-colors">
              <Github size={15} />
            </a>
          )}
          {socialLinks.twitter && (
            <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter"
              className="text-[var(--color-subtle)] hover:text-[var(--color-primary)] transition-colors">
              <Twitter size={15} />
            </a>
          )}
        </div>
      )}
    </div>
  )
}
