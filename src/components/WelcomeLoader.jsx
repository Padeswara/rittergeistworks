import { useEffect, useState } from 'react'

export default function WelcomeLoader() {
  const [phase, setPhase] = useState(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'done'
    }
    return 'loading'
  })

  useEffect(() => {
    if (phase === 'done') return undefined

    const exitTimer = setTimeout(() => setPhase('exiting'), 2200)
    const doneTimer = setTimeout(() => setPhase('done'), 2800)

    return () => {
      clearTimeout(exitTimer)
      clearTimeout(doneTimer)
    }
  }, [phase])

  if (phase === 'done') return null

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-graphite-900 transition-all duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        phase === 'exiting'
          ? 'pointer-events-none -translate-y-4 opacity-0'
          : 'translate-y-0 opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-5">
        <div className="inline-flex items-center font-logo text-5xl font-extrabold tracking-tight text-crimson-900 select-none md:text-6xl">
          <span className="inline-block origin-right animate-[welcomeLetter_0.9s_cubic-bezier(0.22,1,0.36,1)_both]">
            R
          </span>
          <span className="inline-block origin-left animate-[welcomeLetter_0.9s_cubic-bezier(0.22,1,0.36,1)_0.18s_both] text-crimson-500">
            G
          </span>
        </div>

        <div className="h-[2px] w-40 overflow-hidden bg-crimson-900/15">
          <div className="h-full w-full origin-left animate-[welcomeBar_2.0s_cubic-bezier(0.22,1,0.36,1)_forwards] bg-crimson-500" />
        </div>
      </div>
    </div>
  )
}
