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
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-graphite-900 transition-all duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        phase === 'exiting'
          ? 'pointer-events-none -translate-y-4 opacity-0'
          : 'translate-y-0 opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-5">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 120 64"
          className="h-20 w-36 text-crimson-900 md:h-24 md:w-44"
        >
          <text
            x="60"
            y="47"
            textAnchor="middle"
            className="font-logo text-[46px] font-extrabold tracking-tight"
          >
            <tspan
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinejoin="round"
              strokeDasharray="220"
              className="animate-[welcomeSvgDraw_1.7s_cubic-bezier(0.22,1,0.36,1)_forwards]"
            >
              R
            </tspan>
            <tspan
              fill="#cb2957"
              stroke="#cb2957"
              strokeWidth="1.2"
              strokeLinejoin="round"
              strokeDasharray="220"
              className="animate-[welcomeSvgDraw_1.9s_cubic-bezier(0.22,1,0.36,1)_0.15s_both]"
            >
              G
            </tspan>
          </text>
        </svg>

        <div className="h-[2px] w-40 overflow-hidden bg-crimson-900/15">
          <div className="h-full w-full origin-left animate-[welcomeBar_2.0s_cubic-bezier(0.22,1,0.36,1)_forwards] bg-crimson-500" />
        </div>
      </div>
    </div>
  )
}
