import { useEffect, useRef, useState } from 'react'
import {
  LuArrowLeft,
  LuExternalLink,
  LuMonitor,
  LuSmartphone,
} from 'react-icons/lu'
import { Link, Navigate, useParams } from 'react-router-dom'
import { GithubButton, VercelButton } from '../components/ui/ProjectLinks'
import { projects } from '../data/projects'
import { ClientLogoBadge, ToolBadge } from '../sections/Projects'

function WidgetIframeStage({ src, title, nativeWidth, nativeHeight }) {
  const stageRef = useRef(null)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const el = stageRef.current
    if (!el) return undefined

    const updateScale = () => {
      const available = el.clientWidth
      if (available > 0) {
        setScale(Math.min(1, available / nativeWidth))
      }
    }

    updateScale()
    const observer = new ResizeObserver(updateScale)
    observer.observe(el)
    return () => observer.disconnect()
  }, [nativeWidth])

  return (
    <div
      ref={stageRef}
      className="flex w-full items-center justify-center overflow-hidden"
    >
      <div
        style={{
          width: `${Math.round(nativeWidth * scale)}px`,
          height: `${Math.round(nativeHeight * scale)}px`,
        }}
        className="relative shrink-0 overflow-hidden shadow-[0_12px_32px_-8px_rgba(0,0,0,0.5)]"
      >
        <iframe
          key={src}
          src={src}
          title={title}
          width={nativeWidth}
          height={nativeHeight}
          scrolling="no"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          style={{
            width: `${nativeWidth}px`,
            height: `${nativeHeight}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
          className="block border-0 bg-transparent"
        />
      </div>
    </div>
  )
}

export default function ProjectDetailPage() {
  const { slug } = useParams()
  const [imgError, setImgError] = useState(false)
  const [imgLoaded, setImgLoaded] = useState(false)
  const [deviceView, setDeviceView] = useState('desktop')

  const projectIndex = projects.findIndex((p) => p.slug === slug)
  if (projectIndex === -1) {
    return <Navigate to="/" replace />
  }

  const project = projects[projectIndex]
  const showImage = Boolean(project.image) && !imgError
  const hasDeviceVariants = Boolean(project.desktopUrl && project.mobileUrl)
  const activeDeviceUrl =
    deviceView === 'mobile' ? project.mobileUrl : project.desktopUrl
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
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            {project.client && (
              <span className="inline-block rounded-md bg-[#cb2957] px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-[#eeeeee] shadow-[0_2px_10px_-2px_rgba(203,41,87,0.5)]">
                {project.client}
              </span>
            )}
            <p className="text-xs font-bold tracking-widest text-crimson-900/65 uppercase">
              {project.category} &bull; {project.year}
            </p>
          </div>
          <h1 className="mt-2.5 break-words text-2xl font-bold tracking-tight text-crimson-900 sm:text-3xl md:text-5xl">
            {project.title}
          </h1>
        </div>

        {/* External Links */}
        {project.githubUrl || liveHref || hasDeviceVariants ? (
          <div className="flex flex-wrap items-center gap-3">
            <GithubButton
              href={project.githubUrl}
              size="md"
              label="GitHub Repository"
            />
            {hasDeviceVariants ? (
              <>
                <a
                  href={project.desktopUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-anime inline-flex items-center gap-2 rounded-lg border border-crimson-900/20 bg-[#eeeeee] px-4 py-2.5 text-sm font-semibold text-[#18191d] transition-all duration-200 hover:-translate-y-0.5 hover:border-crimson-500 hover:text-[#eeeeee] active:scale-95"
                >
                  <LuMonitor className="h-4 w-4" />
                  <span>Desktop Live</span>
                </a>
                <a
                  href={project.mobileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-anime inline-flex items-center gap-2 rounded-lg border border-crimson-900/20 bg-[#eeeeee] px-4 py-2.5 text-sm font-semibold text-[#18191d] transition-all duration-200 hover:-translate-y-0.5 hover:border-crimson-500 hover:text-[#eeeeee] active:scale-95"
                >
                  <LuSmartphone className="h-4 w-4" />
                  <span>Mobile Live</span>
                </a>
              </>
            ) : (
              <VercelButton
                href={liveHref}
                size="md"
                isVercel={isVercel}
                label={isVercel ? 'Visit Live Vercel' : 'Visit Live Site'}
              />
            )}
          </div>
        ) : (
          <span className="rounded-none border border-crimson-900/25 bg-silver-200 px-3.5 py-1.5 text-xs font-semibold text-crimson-900/70">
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

      {/* Large Capture / Interactive Widget Switcher */}
      {hasDeviceVariants ? (
        <div
          key={project.slug}
          className="surface-card relative mt-10 overflow-hidden rounded-none border border-crimson-900/15 bg-silver-200"
        >
          {/* Switcher Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-crimson-900/15 px-4 py-3 sm:px-6">
            <div className="inline-flex items-center rounded-md border border-crimson-900/20 bg-graphite-900/70 p-1">
              <button
                type="button"
                onClick={() => setDeviceView('desktop')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded px-3 py-1.5 text-xs font-bold transition-colors ${
                  deviceView === 'desktop'
                    ? 'bg-crimson-500 text-[#eeeeee]'
                    : 'text-crimson-900/70 hover:text-crimson-900'
                }`}
              >
                <LuMonitor className="h-3.5 w-3.5" />
                <span>Desktop</span>
              </button>
              <button
                type="button"
                onClick={() => setDeviceView('mobile')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded px-3 py-1.5 text-xs font-bold transition-colors ${
                  deviceView === 'mobile'
                    ? 'bg-crimson-500 text-[#eeeeee]'
                    : 'text-crimson-900/70 hover:text-crimson-900'
                }`}
              >
                <LuSmartphone className="h-3.5 w-3.5" />
                <span>Mobile</span>
              </button>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={activeDeviceUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-crimson-900/80 underline decoration-crimson-500 underline-offset-4 transition-colors hover:text-crimson-900"
              >
                <span>Open {deviceView === 'mobile' ? 'Mobile' : 'Desktop'}</span>
                <LuExternalLink className="h-3.5 w-3.5" />
              </a>
              <ClientLogoBadge project={project} />
            </div>
          </div>

          {/* Live Widget Viewport */}
          <div className="flex min-h-[260px] w-full flex-col items-center justify-center gap-3 bg-graphite-900/60 p-4 sm:min-h-[320px] sm:p-8">
            <WidgetIframeStage
              src={activeDeviceUrl}
              title={`${project.title} (${deviceView})`}
              nativeWidth={deviceView === 'mobile' ? 320 : 970}
              nativeHeight={deviceView === 'mobile' ? 150 : 250}
            />
            <span className="font-mono text-[11px] text-crimson-900/55">
              {deviceView === 'mobile' ? '320 × 150 px' : '970 × 250 px'}
            </span>
          </div>
        </div>
      ) : (
        <div
          key={project.slug}
          className="surface-card relative mt-10 aspect-[16/10] overflow-hidden rounded-none border border-crimson-900/15 bg-silver-200"
        >
          <ClientLogoBadge
            project={project}
            className="absolute top-3.5 right-3.5 z-[3] sm:top-5 sm:right-5"
          />
          {(!showImage || !imgLoaded) && (
            <div className="absolute inset-0 flex h-full w-full flex-col items-center justify-center p-5 text-center sm:p-8">
              <div className="mb-2.5 h-10 w-10 shrink-0 rounded-none bg-crimson-500 sm:mb-3 sm:h-12 sm:w-12" />
              <span className="line-clamp-2 max-w-full break-words text-sm font-bold text-crimson-900 sm:text-base">
                {project.title}
              </span>
              <span className="mt-1 text-xs font-medium text-crimson-900/65">
                {showImage ? 'Loading Preview...' : 'Project Preview Placeholder'}
              </span>
            </div>
          )}

          {showImage && (
            <img
              src={project.image}
              alt={project.title}
              decoding="async"
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgError(true)}
              className={`relative z-[1] h-full w-full object-cover object-top transition-opacity duration-500 ${
                imgLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
        </div>
      )}

      {/* Overview & Details */}
      <div className="mt-14 grid gap-10 border-t border-crimson-900/25 pt-12 lg:grid-cols-12">
        <div className="min-w-0 space-y-5 lg:col-span-8">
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

        <aside className="surface-card min-w-0 space-y-6 overflow-hidden rounded-none border border-crimson-900/15 bg-silver-200 p-6 lg:col-span-4">
          <div>
            <p className="text-xs font-bold tracking-wider text-crimson-900/60 uppercase">
              Client
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <ClientLogoBadge project={project} />
              <span className="inline-block max-w-full truncate rounded-md bg-[#cb2957] px-2.5 py-0.5 text-xs font-bold tracking-wide text-[#eeeeee] shadow-[0_2px_10px_-2px_rgba(203,41,87,0.5)]">
                {project.client || 'Personal Project'}
              </span>
            </div>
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
            {hasDeviceVariants ? (
              <div className="mt-1.5 flex flex-col gap-1.5">
                <a
                  href={project.desktopUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 truncate text-sm font-semibold text-crimson-900 underline decoration-crimson-500 underline-offset-4 hover:text-crimson-900/75"
                >
                  <LuMonitor className="h-3.5 w-3.5 shrink-0 text-crimson-500" />
                  <span className="truncate">Desktop Widget</span>
                </a>
                <a
                  href={project.mobileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 truncate text-sm font-semibold text-crimson-900 underline decoration-crimson-500 underline-offset-4 hover:text-crimson-900/75"
                >
                  <LuSmartphone className="h-3.5 w-3.5 shrink-0 text-crimson-500" />
                  <span className="truncate">Mobile Widget</span>
                </a>
              </div>
            ) : liveHref ? (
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
              className="surface-card group min-w-0 rounded-none border border-crimson-900/15 bg-silver-200 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-crimson-500/80 active:scale-[0.99]"
            >
              <div className="flex items-center justify-between gap-2 text-xs text-crimson-900/65">
                <span className="min-w-0 truncate font-semibold">
                  {other.category}
                </span>
                <span className="shrink-0 font-mono font-semibold">
                  {other.year}
                </span>
              </div>
              <h3 className="mt-2 line-clamp-2 break-words text-base font-bold text-crimson-900">
                {other.title}
              </h3>
              {other.client && (
                <span className="mt-2 inline-block max-w-full truncate rounded-md bg-[#cb2957] px-2 py-0.5 text-[10px] font-bold tracking-wide text-[#eeeeee]">
                  {other.client}
                </span>
              )}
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
