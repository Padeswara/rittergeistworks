import { useState } from 'react'
import { LuArrowRight } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import { AnimeReveal, SectionTag } from '../components/ui/AnimeReveal'
import { projects } from '../data/projects'

export function ToolBadge({ name }) {
  return (
    <span className="inline-flex items-center rounded-md border border-crimson-900/40 bg-graphite-900/75 px-2 py-0.5 text-[11px] font-semibold text-crimson-900">
      {name}
    </span>
  )
}

function ProjectCard({ project, index }) {
  const [imgError, setImgError] = useState(false)
  const indexStr = String(index + 1).padStart(2, '0')

  return (
    <AnimeReveal delay={(index % 3) * 80} className="h-full">
      <Link
        to={`/projects/${project.slug}`}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border-2 border-crimson-900/25 bg-silver-200 shadow-[5px_5px_0_var(--shadow-ink)] transition-all duration-300 hover:-translate-y-1 hover:border-crimson-900 hover:shadow-[7px_7px_0_#cb2957] active:scale-[0.98]"
      >
        {/* Preview Capture or Palette Placeholder */}
        <div className="anime-slash-sweep relative aspect-[16/10] w-full overflow-hidden border-b-2 border-crimson-500/40 bg-graphite-900/75">
          {/* Tactical HUD Corner Brackets on Hover */}
          <span className="pointer-events-none absolute top-2.5 left-2.5 z-10 h-2.5 w-2.5 border-t-2 border-l-2 border-transparent transition-all duration-300 group-hover:border-crimson-900" />
          <span className="pointer-events-none absolute top-2.5 right-2.5 z-10 h-2.5 w-2.5 border-t-2 border-r-2 border-transparent transition-all duration-300 group-hover:border-crimson-900" />
          <span className="pointer-events-none absolute bottom-2.5 left-2.5 z-10 h-2.5 w-2.5 border-b-2 border-l-2 border-transparent transition-all duration-300 group-hover:border-crimson-900" />
          <span className="pointer-events-none absolute right-2.5 bottom-2.5 z-10 h-2.5 w-2.5 border-r-2 border-b-2 border-transparent transition-all duration-300 group-hover:border-crimson-900" />

          {!imgError && project.image ? (
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="bg-halftone flex h-full w-full flex-col items-center justify-center p-5 text-center">
              <div className="mb-2.5 flex h-10 w-10 items-center justify-center rounded-xl border-2 border-crimson-900/60 bg-crimson-500 font-mono text-xs font-bold text-[#eeeeee] shadow-[2px_2px_0_var(--shadow-ink)]">
                {indexStr}
              </div>
              <span className="text-sm font-semibold text-crimson-900">
                {project.title}
              </span>
              <span className="mt-0.5 text-xs text-crimson-900/65">
                Preview Placeholder
              </span>
            </div>
          )}
        </div>

        {/* Card Content */}
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 text-xs text-crimson-900/70">
            <span className="font-semibold">{project.category}</span>
            <span className="font-mono font-semibold">{project.year}</span>
          </div>

          <h3 className="mt-2 text-lg font-bold tracking-tight text-crimson-900 sm:text-xl">
            {project.title}
          </h3>

          {project.client && (
            <p className="mt-1 text-xs font-semibold text-crimson-500">
              Client: {project.client}
            </p>
          )}

          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-crimson-900/75">
            {project.summary}
          </p>

          {/* Tools / Tech Stack Badges */}
          {project.tools && project.tools.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.tools.map((tool) => (
                <ToolBadge key={tool} name={tool} />
              ))}
            </div>
          )}

          {/* Footer Action */}
          <div className="mt-auto pt-5 sm:pt-6">
            <div className="flex items-center justify-between border-t border-crimson-900/20 pt-4 text-xs font-bold text-crimson-900">
              <span>View Project Details</span>
              <LuArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-crimson-500" />
            </div>
          </div>
        </div>
      </Link>
    </AnimeReveal>
  )
}

export default function Projects() {
  return (
    <section
      id="work"
      className="w-full border-t border-crimson-900/25 px-5 py-20 sm:px-6 md:px-10 md:py-32"
    >
      <div className="w-full">
        <AnimeReveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <SectionTag title="Selected Work" />
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-crimson-900 md:text-4xl">
              Featured Projects
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-crimson-900/80">
            Selected web apps, utilities, and interactive browser games built
            with modern frontend tools and clean UI architecture.
          </p>
        </AnimeReveal>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <ProjectCard key={project.slug} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  )
}
