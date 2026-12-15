import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

const PAD_Y = 16
const HIDE_DELAY_MS = 800

function getContentMetrics() {
  const header = document.querySelector('header')
  const main = document.querySelector('main')
  const footer = document.querySelector('footer')

  const navHeight = header ? Math.round(header.getBoundingClientRect().height) : 73
  const footerTop = footer ? footer.getBoundingClientRect().top : window.innerHeight
  const footerVisible = Math.max(0, window.innerHeight - footerTop)

  const contentMax = main
    ? Math.max(0, main.offsetTop + main.offsetHeight - window.innerHeight)
    : Math.max(0, document.documentElement.scrollHeight - window.innerHeight)

  return { navHeight, footerVisible, contentMax }
}

export default function RulerScrollbar() {
  const asideRef = useRef(null)
  const trackRef = useRef(null)
  const indicatorRef = useRef(null)
  const badgeTextRef = useRef(null)
  const isDraggingRef = useRef(false)
  const hideTimerRef = useRef(null)
  const rafRef = useRef(null)
  const metricsRef = useRef({ navHeight: 73, contentMax: 0 })

  const [trackHeight, setTrackHeight] = useState(0)
  const [maxScroll, setMaxScroll] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 1024px)').matches
      : false,
  )

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => setIsDesktop(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Direct DOM update: read-before-write to avoid forced layout thrashing
  const updateIndicatorDOM = useCallback(() => {
    if (
      !asideRef.current ||
      !indicatorRef.current ||
      !badgeTextRef.current ||
      !trackRef.current
    ) {
      return
    }

    const { navHeight, contentMax } = metricsRef.current
    const footer = document.querySelector('footer')
    const footerTop = footer
      ? footer.getBoundingClientRect().top
      : window.innerHeight
    const footerVisible = Math.max(0, window.innerHeight - footerTop)

    const currentScroll = Math.min(window.scrollY, contentMax)
    const computedTrackH = Math.max(
      1,
      window.innerHeight - navHeight - footerVisible,
    )
    const usable = Math.max(1, computedTrackH - PAD_Y * 2)
    const progress =
      contentMax > 0 ? Math.min(1, Math.max(0, currentScroll / contentMax)) : 0
    const indicatorTop = PAD_Y + progress * usable

    // Batch all DOM writes after reads
    asideRef.current.style.top = `${navHeight}px`
    asideRef.current.style.bottom = `${footerVisible}px`
    indicatorRef.current.style.transform = `translate3d(0, ${indicatorTop}px, 0)`
    badgeTextRef.current.textContent = `${Math.round(currentScroll)}px`
  }, [])

  const scheduleHide = useCallback(() => {
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current)
    hideTimerRef.current = setTimeout(() => {
      if (!isDraggingRef.current) {
        setIsVisible(false)
      }
    }, HIDE_DELAY_MS)
  }, [])

  const updateMetrics = useCallback(() => {
    const { navHeight, contentMax } = getContentMetrics()
    metricsRef.current = { navHeight, contentMax }
    setMaxScroll(contentMax)
    updateIndicatorDOM()
    if (trackRef.current) {
      setTrackHeight(trackRef.current.clientHeight)
    }
  }, [updateIndicatorDOM])

  useEffect(() => {
    if (!isDesktop) return undefined

    const initRaf = requestAnimationFrame(updateMetrics)

    const onScroll = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      rafRef.current = requestAnimationFrame(updateIndicatorDOM)

      setIsVisible((prev) => (prev ? prev : true))
      scheduleHide()
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', updateMetrics, { passive: true })

    const observer = new ResizeObserver(updateMetrics)
    const mainEl = document.querySelector('main')
    observer.observe(mainEl || document.documentElement)

    return () => {
      cancelAnimationFrame(initRaf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', updateMetrics)
      observer.disconnect()
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [isDesktop, updateMetrics, scheduleHide, updateIndicatorDOM])

  const scrollToClientY = useCallback(
    (clientY, immediate = false) => {
      if (!trackRef.current || maxScroll <= 0) return
      const rect = trackRef.current.getBoundingClientRect()
      const usable = Math.max(1, rect.height - PAD_Y * 2)
      const ratio = Math.min(
        1,
        Math.max(0, (clientY - rect.top - PAD_Y) / usable),
      )
      const target = ratio * maxScroll
      window.scrollTo({ top: target, behavior: immediate ? 'auto' : 'smooth' })
    },
    [maxScroll],
  )

  useEffect(() => {
    const onPointerMove = (e) => {
      if (!isDraggingRef.current) return
      scrollToClientY(e.clientY, true)
    }
    const onPointerUp = () => {
      if (isDraggingRef.current) {
        isDraggingRef.current = false
        scheduleHide()
      }
    }

    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)
    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
    }
  }, [scrollToClientY, scheduleHide])

  const usableHeight = Math.max(0, trackHeight - PAD_Y * 2)

  // Memoize static ticks - only recalculates when track height resizes
  const ticks = useMemo(() => {
    if (usableHeight <= 0) return []
    const tickStep = 10
    const tickCount = Math.floor(usableHeight / tickStep)
    const list = []
    for (let i = 0; i <= tickCount; i += 1) {
      const val = i * tickStep
      const top = PAD_Y + val
      const isMajor = val % 100 === 0
      const isMedium = !isMajor && val % 50 === 0
      list.push({ val, top, isMajor, isMedium })
    }
    return list
  }, [usableHeight])

  if (!isDesktop) return null

  return (
    <aside
      ref={asideRef}
      aria-label="Ruler scrollbar"
      className="fixed top-[73px] right-0 bottom-0 z-[45] hidden w-12 select-none md:block"
    >
      <div
        ref={trackRef}
        onPointerDown={(e) => {
          isDraggingRef.current = true
          if (hideTimerRef.current) clearTimeout(hideTimerRef.current)
          setIsVisible(true)
          scrollToClientY(e.clientY, false)
        }}
        className="relative h-full w-full cursor-ns-resize border-l border-crimson-900/25 bg-graphite-900/90"
      >
        {/* Ruler tick marks (memoized, clipped to track bounds) */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {ticks.map(({ val, top, isMajor, isMedium }) => (
            <div
              key={val}
              style={{ top: `${top}px` }}
              className="pointer-events-none absolute right-0 flex -translate-y-1/2 items-center"
            >
              {isMajor && val > 0 && val < usableHeight - 16 && (
                <span className="mr-1.5 font-mono text-[9px] font-semibold leading-none text-crimson-900/70">
                  {val}
                </span>
              )}
              <span
                className={`block h-px ${
                  isMajor
                    ? 'w-3.5 bg-crimson-900/70'
                    : isMedium
                      ? 'w-2.5 bg-crimson-900/45'
                      : 'w-1.5 bg-crimson-900/20'
                }`}
              />
            </div>
          ))}
        </div>

        {/* Active scroller needle + live px badge (Direct DOM transform) */}
        <div
          ref={indicatorRef}
          style={{ transform: `translate3d(0, ${PAD_Y}px, 0)` }}
          className={`pointer-events-none absolute top-0 right-0 flex items-center will-change-transform transition-opacity duration-300 ease-out ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <span
            ref={badgeTextRef}
            className="mr-1.5 -translate-y-1/2 rounded bg-crimson-500 px-1.5 py-0.5 font-mono text-[9px] font-bold leading-none whitespace-nowrap text-[#eeeeee]"
          >
            0px
          </span>
          <span className="block h-[2px] w-4 -translate-y-1/2 bg-crimson-900" />
        </div>
      </div>
    </aside>
  )
}
