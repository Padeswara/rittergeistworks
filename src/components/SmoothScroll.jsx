import Lenis from 'lenis'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function SmoothScroll({ children }) {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    // Only intercept mouse wheel on desktop pointers. Leave mobile touch completely native (120Hz momentum)!
    const isTouch =
      typeof window !== 'undefined' &&
      (window.matchMedia('(pointer: coarse)').matches ||
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0)

    if (isTouch) {
      return
    }

    const lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 1.0,
      smoothWheel: true,
      syncTouch: false,
    })

    window.__lenis = lenis

    let rafId
    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      delete window.__lenis
    }
  }, [])

  useEffect(() => {
    const lenis = window.__lenis
    if (hash) {
      const id = hash.replace('#', '')
      const timer = setTimeout(() => {
        const el = document.getElementById(id)
        if (el) {
          if (lenis) {
            lenis.scrollTo(el, { offset: -72, duration: 1.1 })
          } else {
            el.scrollIntoView({ behavior: 'smooth' })
          }
        }
      }, 50)
      return () => clearTimeout(timer)
    }

    if (lenis) {
      lenis.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])

  return children
}
