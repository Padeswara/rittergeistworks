import { useState } from 'react'
import { LuArrowLeft } from 'react-icons/lu'
import { Link, Navigate, useParams } from 'react-router-dom'
import { GithubButton, VercelButton } from '../components/ui/ProjectLinks'
import { projects } from '../data/projects'
import { ToolBadge } from '../sections/Projects'

export default function ProjectDetailPage() {
  const { slug } = useParams()
  const [imgError, setImgError] = useState(false)

  const projectIndex = projects.findIndex((p) => p.slug === slug)
  if (projectIndex === -1) {
    return <Navigate to="/" replace />
  }

  const project = projects[projectIndex]
  const liveHref = project.liveUrl || project.vercelUrl
  const isVercel = Boolean(project.vercelUrl)
  const otherProjects = projects
    .filter((p) => p.slug !== project.slug)
    .slice(0, 3)

  return (
    <div className="w-full px-6 py-12 md:px-10 md:py-20">
      {/* Back Button */}
      <Link
        to="/#work"
        className="group inline-flex items-center gap-2 text-sm font-semibold text-crimson-900/75 transition-colors hover:text-crimson-900"
      >
        <LuArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
        Back to Projects
      </Link>

      {/* Header */}
      <div className="mt-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-bold tracking-widest text-crimson-900/65 uppercase">
            {project.category} &bull; {project.year}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-crimson-900 md:text-5xl">
            {project.title}
          </h1>
        </div>

        {/* External Links */}
        {project.githubUrl || liveHref ? (
          <div className="flex flex-wrap items-center gap-3">
            <GithubButton
              href={project.githubUrl}
              size="md"
              label="GitHub Repository"
            />
            <VercelButton
              href={liveHref}
              size="md"
              isVercel={isVercel}
              label={isVercel ? 'Visit Live Vercel' : 'Visit Live Site'}
            />
          </div>
        ) : (
          <span className="rounded-lg border-2 border-crimson-900/30 bg-silver-200 px-3.5 py-1.5 text-xs font-semibold text-crimson-900/70">
            Links coming soon
          </span>
        )}
      </div>

      {/* Tools / Tech Stack Badges */}
      {project.tools && project.tools.length > 0 && (
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {project.tools.map((tool) => (
            <ToolBadge key={tool} name={tool} />
          ))}
        </div>
      )}

      {/* Large Capture / Palette Placeholder */}
      <div className="mt-10 overflow-hidden rounded-2xl border-2 border-crimson-500/70 bg-silver-200 shadow-[6px_6px_0_#cb2957]">
        {!imgError && project.image ? (
          <img
            src={project.image}
            alt={project.title}
            onError={() => setImgError(true)}
            className="aspect-[16/10] w-full object-cover object-top"
          />
        ) : (
          <div className="bg-halftone flex aspect-[16/10] w-full flex-col items-center justify-center p-8 text-center">
            <div className="mb-3 h-14 w-14 rounded-2xl border-2 border-crimson-900 bg-crimson-500 shadow-[3px_3px_0_#000000]" />
            <span className="text-base font-bold text-crimson-900">
              {project.title}
            </span>
            <span className="mt-1 text-xs font-medium text-crimson-900/65">
              Project Preview Placeholder
            </span>
          </div>
        )}
      </div>

      {/* Overview & Details */}
      <div className="mt-14 grid gap-10 border-t border-crimson-900/25 pt-12 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-8">
          <h2 className="text-xl font-bold text-crimson-900">
            Project Overview
          </h2>
          {project.description.map((paragraph, idx) => (
            <p
              key={idx}
              className="text-sm leading-relaxed text-crimson-900/80 md:text-base"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <aside className="space-y-6 rounded-2xl border-2 border-crimson-500/70 bg-silver-200 p-6 shadow-[5px_5px_0_#cb2957] lg:col-span-4">
          <div>
            <p className="text-xs font-bold tracking-wider text-crimson-900/60 uppercase">
              Client
            </p>
            <p className="mt-1 text-sm font-medium text-crimson-900">
              {project.client || 'Personal Project'}
            </p>
          </div>
          <div>
            <p className="text-xs font-bold tracking-wider text-crimson-900/60 uppercase">
              Tools &amp; Stack
            </p>
            <p className="mt-1 text-sm font-medium text-crimson-900">
              {project.tools && project.tools.length > 0
                ? project.tools.join(', ')
                : '—'}
            </p>
          </div>
          <div>
            <p className="text-xs font-bold tracking-wider text-crimson-900/60 uppercase">
              Live Deployment
            </p>
            {liveHref ? (
              <a
                href={liveHref}
                target="_blank"
                rel="noreferrer"
                className="mt-1 block truncate text-sm font-semibold text-crimson-900 underline decoration-crimson-500 underline-offset-4 hover:text-crimson-900/75"
              >
                {liveHref.replace('https://', '')}
              </a>
            ) : (
              <p className="mt-1 text-sm text-crimson-900/50">—</p>
            )}
          </div>
          <div>
            <p className="text-xs font-bold tracking-wider text-crimson-900/60 uppercase">
              Source Code
            </p>
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-1 block truncate text-sm font-semibold text-crimson-900 underline decoration-crimson-500 underline-offset-4 hover:text-crimson-900/75"
              >
                {project.githubUrl.replace('https://', '')}
              </a>
            ) : (
              <p className="mt-1 text-sm text-crimson-900/50">—</p>
            )}
          </div>
        </aside>
      </div>

      {/* Other Projects */}
      <div className="mt-20 border-t border-crimson-900/25 pt-12">
        <h2 className="text-xl font-bold text-crimson-900">More Projects</h2>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
          {otherProjects.map((other) => (
            <Link
              key={other.slug}
              to={`/projects/${other.slug}`}
              className="group rounded-2xl border-2 border-crimson-500/70 bg-silver-200 p-5 shadow-[4px_4px_0_#cb2957] transition hover:-translate-y-0.5 hover:border-crimson-900 hover:shadow-[5px_5px_0_var(--shadow-ink)] active:scale-[0.99]"
            >
              <div className="flex items-center justify-between text-xs text-crimson-900/65">
                <span className="font-semibold">{other.category}</span>
                <span className="font-mono font-semibold">{other.year}</span>
              </div>
              <h3 className="mt-2 text-base font-bold text-crimson-900">
                {other.title}
              </h3>
              {other.tools && other.tools.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {other.tools.slice(0, 3).map((t) => (
                    <ToolBadge key={t} name={t} />
                  ))}
                </div>
              )}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
