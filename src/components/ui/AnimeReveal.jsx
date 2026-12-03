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

export function SectionTag({ title }) {
  return (
    <div className="inline-flex items-center text-xs">
      <span className="font-semibold tracking-widest text-crimson-900/80 uppercase">
        {title}
      </span>
    </div>
  )
}
