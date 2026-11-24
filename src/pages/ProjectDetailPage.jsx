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
  const otherProjects = projects
    .filter((p) => p.slug !== project.slug)
    .slice(0, 3)

  return (
    <div className="w-full px-6 py-12 md:px-10 md:py-20">
      {/* Back Button */}
      <Link
        to="/#work"
        className="group inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
      >
        <LuArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
        Back to Projects
      </Link>

      {/* Header */}
      <div className="mt-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium tracking-widest text-zinc-500 uppercase">
            {project.category} &bull; {project.year}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white md:text-5xl">
            {project.title}
          </h1>
        </div>

        {/* External Links */}
        {(project.githubUrl || project.vercelUrl) ? (
          <div className="flex flex-wrap items-center gap-3">
            <GithubButton
              href={project.githubUrl}
              size="md"
              label="GitHub Repository"
            />
            <VercelButton
              href={project.vercelUrl}
              size="md"
              label="Visit Live Vercel"
            />
          </div>
        ) : (
          <span className="rounded-lg border border-white/10 bg-white/[0.02] px-3.5 py-1.5 text-xs text-zinc-500">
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

      {/* Large Capture / Grey Placeholder */}
      <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-zinc-800 shadow-2xl">
        {!imgError && project.image ? (
          <img
            src={project.image}
            alt={project.title}
            onError={() => setImgError(true)}
            className="aspect-[16/10] w-full object-cover object-top"
          />
        ) : (
          <div className="flex aspect-[16/10] w-full flex-col items-center justify-center bg-zinc-800/90 p-8 text-center">
            <div className="mb-3 h-14 w-14 rounded-2xl bg-zinc-700/60" />
            <span className="text-base font-medium text-zinc-400">
              {project.title}
            </span>
            <span className="mt-1 text-xs text-zinc-500">
              Grey Image Placeholder
            </span>
          </div>
        )}
      </div>

      {/* Overview & Details */}
      <div className="mt-14 grid gap-10 border-t border-white/10 pt-12 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-8">
          <h2 className="text-xl font-semibold text-white">Project Overview</h2>
          {project.description.map((paragraph, idx) => (
            <p
              key={idx}
              className="text-sm leading-relaxed text-zinc-400 md:text-base"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <aside className="space-y-6 rounded-2xl border border-white/10 bg-zinc-800/35 p-6 lg:col-span-4">
          <div>
            <p className="text-xs font-medium tracking-wider text-zinc-500 uppercase">
              Client / Author
            </p>
            <p className="mt-1 text-sm text-zinc-400">Lorem Ipsum Dolor</p>
          </div>
          <div>
            <p className="text-xs font-medium tracking-wider text-zinc-500 uppercase">
              Tools &amp; Stack
            </p>
            <p className="mt-1 text-sm text-zinc-300">
              {project.tools && project.tools.length > 0
                ? project.tools.join(', ')
                : '—'}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium tracking-wider text-zinc-500 uppercase">
              Live Deployment
            </p>
            {project.vercelUrl ? (
              <a
                href={project.vercelUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-1 block truncate text-sm text-white underline underline-offset-4 hover:text-zinc-300"
              >
                {project.vercelUrl.replace('https://', '')}
              </a>
            ) : (
              <p className="mt-1 text-sm text-zinc-500">—</p>
            )}
          </div>
          <div>
            <p className="text-xs font-medium tracking-wider text-zinc-500 uppercase">
              Source Code
            </p>
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-1 block truncate text-sm text-white underline underline-offset-4 hover:text-zinc-300"
              >
                {project.githubUrl.replace('https://', '')}
              </a>
            ) : (
              <p className="mt-1 text-sm text-zinc-500">—</p>
            )}
          </div>
        </aside>
      </div>

      {/* Other Projects */}
      <div className="mt-20 border-t border-white/10 pt-12">
        <h2 className="text-xl font-semibold text-white">More Projects</h2>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
          {otherProjects.map((other) => (
            <Link
              key={other.slug}
              to={`/projects/${other.slug}`}
              className="group rounded-2xl border border-white/10 bg-zinc-800/35 p-5 transition hover:border-white/20 hover:bg-zinc-800/60 active:scale-[0.99]"
            >
              <div className="flex items-center justify-between text-xs text-zinc-500">
                <span className="font-medium text-zinc-400">
                  {other.category}
                </span>
                <span className="font-mono">{other.year}</span>
              </div>
              <h3 className="mt-2 text-base font-semibold text-white group-hover:text-zinc-200">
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
