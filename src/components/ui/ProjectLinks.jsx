import { LuArrowUpRight, LuGlobe } from 'react-icons/lu'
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
      className={`group/gh relative inline-flex items-center gap-2 rounded-xl border border-crimson-900/20 bg-silver-200 font-semibold text-crimson-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-crimson-500 hover:bg-crimson-500 hover:text-[#eeeeee] active:scale-95 ${
        isMd ? 'px-4 py-2.5 text-sm' : 'px-3 py-1.5 text-xs'
      }`}
    >
      <SiGithub
        className={`transition-transform duration-300 group-hover/gh:scale-110 group-hover/gh:-rotate-6 ${
          isMd ? 'h-4 w-4' : 'h-3.5 w-3.5'
        }`}
      />
      <span className="relative">{text}</span>
      <LuArrowUpRight
        className={`transition-transform duration-300 group-hover/gh:translate-x-0.5 group-hover/gh:-translate-y-0.5 ${
          isMd ? 'h-4 w-4' : 'h-3.5 w-3.5'
        }`}
      />
    </a>
  )
}

export function VercelButton({ href, size = 'sm', label, isVercel = true }) {
  if (!href) return null

  const isMd = size === 'md'
  const text = label || 'Live Demo'

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`group/vc relative inline-flex items-center gap-2 rounded-xl border border-crimson-900 bg-crimson-900 font-semibold text-graphite-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-crimson-500 hover:bg-crimson-500 hover:text-[#eeeeee] active:scale-95 ${
        isMd ? 'px-5 py-2.5 text-sm' : 'px-3.5 py-1.5 text-xs'
      }`}
    >
      {isVercel ? (
        <SiVercel
          className={`transition-transform duration-300 group-hover/vc:-translate-y-0.5 ${
            isMd ? 'h-3 w-3' : 'h-2.5 w-2.5'
          }`}
        />
      ) : (
        <LuGlobe
          className={`transition-transform duration-300 group-hover/vc:-translate-y-0.5 ${
            isMd ? 'h-3.5 w-3.5' : 'h-3 w-3'
          }`}
        />
      )}

      <span className="relative">{text}</span>

      <LuArrowUpRight
        className={`transition-transform duration-300 group-hover/vc:translate-x-0.5 group-hover/vc:-translate-y-0.5 ${
          isMd ? 'h-4 w-4' : 'h-3.5 w-3.5'
        }`}
      />
    </a>
  )
}
