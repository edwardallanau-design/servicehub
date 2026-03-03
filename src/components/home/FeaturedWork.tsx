import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ProjectCard } from '@/components/portfolio/ProjectCard'
import type { Project } from '@/payload-types'

interface FeaturedWorkProps {
  projects: Project[]
}

export function FeaturedWork({ projects }: FeaturedWorkProps) {
  if (!projects.length) return null

  return (
    <section className="section-padding bg-(--color-surface)">
      <div className="container-site">
        {/* Section header */}
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-(--color-accent) mb-3">Our work</p>
          <h2 className="text-(length:--text-display) font-bold text-(--color-foreground) mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            Projects we&apos;re <span className="text-gradient">proud of.</span>
          </h2>
          <p className="text-(--color-muted) leading-relaxed">
            A selection of recent work across industries — websites, apps, and digital experiences.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 mb-10">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              client={project.client}
              tagline={project.tagline ?? undefined}
              tags={project.tags ?? undefined}
              coverImage={project.coverImage}
              slug={project.slug ?? undefined}
            />
          ))}
        </div>

        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-sm font-medium text-(--color-primary) hover:gap-3 transition-all duration-200"
        >
          See all projects <ArrowRight size={15} />
        </Link>
      </div>
    </section>
  )
}
