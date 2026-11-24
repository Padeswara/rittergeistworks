import { useState } from 'react'
import { LuArrowRight } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import { projects } from '../data/projects'

const badgeColors = {
  React: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20',
  TypeScript: 'bg-blue-500/10 text-blue-300 border-blue-500/20',
  Vite: 'bg-purple-500/10 text-purple-300 border-purple-500/20',
  'Tailwind CSS': 'bg-sky-500/10 text-sky-300 border-sky-500/20',
  Supabase: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
  SheetJS: 'bg-teal-500/10 text-teal-300 border-teal-500/20',
  HTML5: 'bg-orange-500/10 text-orange-300 border-orange-500/20',
  CSS3: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20',
  JavaScript: 'bg-yellow-500/10 text-yellow-300 border-yellow-500/20',
}

export function ToolBadge({ name }) {
  const color =
    badgeColors[name] || 'bg-zinc-700/40 text-zinc-300 border-white/10'
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium transition-colors ${color}`}
    >
      {name}
    </span>
  )
}

function ProjectCard({ project, index }) {
  const [imgError, setImgError] = useState(false)
  const indexStr = String(index + 1).padStart(2, '0')

  return (
    <Link
      to={`/projects/${project.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-800/35 transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-zinc-800/55 active:scale-[0.99]"
    >
      {/* Preview Capture or Grey Fallback */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-800">
        {!imgError && project.image ? (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-zinc-800/90 p-5 text-center transition-colors group-hover:bg-zinc-800">
            <div className="mb-2.5 flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-700/60 font-mono text-xs font-semibold text-zinc-400">
              {indexStr}
            </div>
            <span className="text-sm font-medium text-zinc-300">
              {project.title}
            </span>
            <span className="mt-0.5 text-xs text-zinc-500">
              Grey Placeholder
            </span>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
          <span className="font-medium text-zinc-400">{project.category}</span>
          <span className="font-mono">{project.year}</span>
        </div>

        <h3 className="mt-2 text-lg font-semibold tracking-tight text-white transition-colors group-hover:text-zinc-200 sm:text-xl">
          {project.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-400">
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
          <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs font-medium text-zinc-300 transition-colors group-hover:text-white">
            <span>View Project Details</span>
            <LuArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </div>
        </div>
      </div>
    </Link>
  )
}

export default function Projects() {
  return (
    <section
      id="work"
      className="w-full border-t border-white/10 px-5 py-20 sm:px-6 md:px-10 md:py-32"
    >
      <div className="w-full">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium tracking-widest text-zinc-500 uppercase">
              Selected Work
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
              Featured Projects
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <ProjectCard key={project.slug} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  )
}
