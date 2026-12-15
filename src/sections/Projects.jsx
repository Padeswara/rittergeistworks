import { useState } from 'react'
import { LuArrowRight } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import { AnimeReveal, SectionTag } from '../components/ui/AnimeReveal'
import { projects } from '../data/projects'

export function ToolBadge({ name }) {
  return (
    <span className="inline-flex items-center rounded-md border border-crimson-900/15 bg-graphite-900/75 px-2 py-0.5 text-[11px] font-medium text-crimson-900/85">
      {name}
    </span>
  )
}

export function ClientLogoBadge({ project, className = '' }) {
  return (
    <div
      title={project.client || 'Personal Project'}
      className={`pointer-events-none flex items-center justify-center rounded-md border border-white/15 bg-black/55 px-2.5 py-1.5 backdrop-blur-sm transition-colors duration-300 group-hover:border-crimson-500/60 group-hover:bg-black/75 ${className}`}
    >
      {project.clientLogo ? (
        <img
          src={project.clientLogo}
          alt={project.client}
          loading="lazy"
          decoding="async"
          className={`w-auto max-w-[92px] object-contain opacity-95 ${
            project.clientLogoInvert ? 'h-3 brightness-0 invert' : 'h-4'
          }`}
        />
      ) : (
        <span
          aria-label="Rittergeistworks Personal Project"
          className="inline-flex items-center font-logo text-xs leading-none font-extrabold tracking-tight text-[#eeeeee]"
        >
          <span>R</span>
          <span className="text-[#cb2957]">G</span>
        </span>
      )}
    </div>
  )
}

function ProjectCard({ project, index }) {
  const [imgError, setImgError] = useState(false)
  const [imgLoaded, setImgLoaded] = useState(false)
  const indexStr = String(index + 1).padStart(2, '0')
  const showImage = Boolean(project.image) && !imgError

  return (
    <AnimeReveal delay={(index % 3) * 60} className="h-full min-w-0">
      <Link
        to={`/projects/${project.slug}`}
        className="surface-card group relative flex h-full min-w-0 flex-col overflow-hidden rounded-none border border-crimson-900/15 bg-silver-200 transition-all duration-300 hover:-translate-y-1 hover:border-crimson-500/80 hover:shadow-[0_10px_28px_-10px_rgba(203,41,87,0.28)] active:scale-[0.99]"
      >
        {/* Preview Capture or Placeholder */}
        <div className="anime-slash-sweep relative aspect-[16/10] w-full overflow-hidden border-b border-crimson-900/10 bg-graphite-900/75">
          {/* Corner Brackets on Hover */}
          <span className="pointer-events-none absolute top-2.5 left-2.5 z-10 h-2.5 w-2.5 border-t-2 border-l-2 border-transparent transition-all duration-300 group-hover:border-crimson-500" />
          <span className="pointer-events-none absolute top-2.5 right-2.5 z-10 h-2.5 w-2.5 border-t-2 border-r-2 border-transparent transition-all duration-300 group-hover:border-crimson-500" />
          <span className="pointer-events-none absolute bottom-2.5 left-2.5 z-10 h-2.5 w-2.5 border-b-2 border-l-2 border-transparent transition-all duration-300 group-hover:border-crimson-500" />
          <span className="pointer-events-none absolute right-2.5 bottom-2.5 z-10 h-2.5 w-2.5 border-r-2 border-b-2 border-transparent transition-all duration-300 group-hover:border-crimson-500" />

          {/* Client / Personal Brand Logo Badge (Top-Right) */}
          <ClientLogoBadge
            project={project}
            className="absolute top-3.5 right-3.5 z-[3]"
          />

          {/* Softly blurred thumbnail backdrop (when image exists) */}
          {showImage && (
            <>
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                decoding="async"
                onLoad={() => setImgLoaded(true)}
                onError={() => setImgError(true)}
                className={`absolute inset-0 h-full w-full scale-105 object-cover object-top blur-[3px] brightness-[0.68] transition-all duration-500 group-hover:scale-100 group-hover:blur-[1.5px] group-hover:brightness-[0.78] ${
                  imgLoaded ? 'opacity-100' : 'opacity-0'
                }`}
              />
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 bg-black/22 transition-opacity duration-500 ${
                  imgLoaded ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </>
          )}

          {/* Unified Keshlo-style centered placeholder */}
          <div className="relative z-[2] flex h-full w-full flex-col items-center justify-center px-4 py-3 text-center sm:p-5">
            <div className="mb-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-none bg-crimson-500 font-mono text-xs font-bold text-[#eeeeee] shadow-sm sm:mb-2.5 sm:h-10 sm:w-10">
              {indexStr}
            </div>
            <span
              className={`line-clamp-2 max-w-full break-words text-sm leading-snug font-semibold ${
                showImage && imgLoaded
                  ? 'text-[#eeeeee] drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]'
                  : 'text-crimson-900'
              }`}
            >
              {project.title}
            </span>
            <span
              className={`mt-0.5 line-clamp-1 max-w-full text-xs ${
                showImage && imgLoaded
                  ? 'text-[#eeeeee]/85 drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]'
                  : 'text-crimson-900/60'
              }`}
            >
              {project.category}
            </span>
          </div>
        </div>

        {/* Card Content */}
        <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 text-xs text-crimson-900/70">
            <span className="min-w-0 truncate font-semibold">
              {project.category}
            </span>
            <span className="shrink-0 font-mono font-semibold">
              {project.year}
            </span>
          </div>

          <h3 className="mt-2 break-words text-lg font-bold tracking-tight text-crimson-900 sm:text-xl">
            {project.title}
          </h3>

          {project.client && (
            <span className="mt-2 inline-block max-w-full self-start truncate rounded-md bg-[#cb2957] px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-[#eeeeee] shadow-[0_2px_10px_-2px_rgba(203,41,87,0.55)]">
              {project.client}
            </span>
          )}

          <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-crimson-900/75">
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
