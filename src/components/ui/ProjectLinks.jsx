import { LuArrowUpRight } from 'react-icons/lu'
import { SiGithub, SiVercel } from 'react-icons/si'

export function GithubButton({ href, size = 'sm', label }) {
  if (!href) return null

  const isMd = size === 'md'
  const text = label || (isMd ? 'Source Code' : 'GitHub')

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`group/gh relative inline-flex items-center gap-2 overflow-hidden rounded-xl border border-white/15 bg-zinc-900/90 font-medium text-zinc-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/35 hover:bg-zinc-800 hover:text-white hover:shadow-[0_6px_22px_-4px_rgba(255,255,255,0.16)] active:translate-y-0 active:scale-95 ${
        isMd ? 'px-4 py-2.5 text-sm' : 'px-3 py-1.5 text-xs'
      }`}
    >
      {/* Sweeping shimmer highlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 ease-out group-hover/gh:translate-x-full"
      />

      <SiGithub
        className={`transition-transform duration-300 group-hover/gh:scale-110 group-hover/gh:-rotate-6 ${
          isMd ? 'h-4 w-4' : 'h-3.5 w-3.5'
        }`}
      />

      <span className="relative">{text}</span>

      <LuArrowUpRight
        className={`opacity-60 transition-all duration-300 group-hover/gh:translate-x-0.5 group-hover/gh:-translate-y-0.5 group-hover/gh:opacity-100 ${
          isMd ? 'h-4 w-4' : 'h-3.5 w-3.5'
        }`}
      />
    </a>
  )
}

export function VercelButton({ href, size = 'sm', label }) {
  if (!href) return null

  const isMd = size === 'md'
  const text = label || 'Live Demo'

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`group/vc relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-white font-semibold text-graphite-900 shadow-[0_2px_12px_rgba(255,255,255,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-zinc-100 hover:shadow-[0_8px_26px_-2px_rgba(255,255,255,0.38)] active:translate-y-0 active:scale-95 ${
        isMd ? 'px-5 py-2.5 text-sm' : 'px-3.5 py-1.5 text-xs'
      }`}
    >
      {/* Sweeping gloss highlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-graphite-900/10 to-transparent transition-transform duration-700 ease-out group-hover/vc:translate-x-full"
      />

      {/* Live pulsing status dot */}
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
      </span>

      <SiVercel
        className={`transition-transform duration-300 group-hover/vc:-translate-y-0.5 ${
          isMd ? 'h-3 w-3' : 'h-2.5 w-2.5'
        }`}
      />

      <span className="relative">{text}</span>

      <LuArrowUpRight
        className={`transition-transform duration-300 group-hover/vc:translate-x-0.5 group-hover/vc:-translate-y-0.5 ${
          isMd ? 'h-4 w-4' : 'h-3.5 w-3.5'
        }`}
      />
    </a>
  )
}
