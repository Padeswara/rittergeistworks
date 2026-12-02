import { useEffect, useRef, useState } from 'react'

export function AnimeReveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible
          ? 'translate-y-0 scale-100 opacity-100'
          : 'translate-y-6 scale-[0.985] opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  )
}

export function SectionTag({ index, title }) {
  return (
    <div className="inline-flex items-center gap-2.5 text-xs">
      <span className="rounded border border-crimson-900/40 bg-crimson-500 px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-graphite-900 shadow-[2px_2px_0_#2f4a63]">
        {index}
      </span>
      <span className="font-semibold tracking-widest text-crimson-900/80 uppercase">
        {title}
      </span>
    </div>
  )
}
