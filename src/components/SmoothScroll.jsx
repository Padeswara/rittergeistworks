import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function SmoothScroll({ children }) {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    if (hash) {
      if (hash === '#home') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
      const target = document.querySelector(hash)
      if (target) {
        const nav = document.querySelector('header > nav')
        const navHeight = nav ? nav.getBoundingClientRect().height : 69
        const top = Math.max(
          0,
          target.getBoundingClientRect().top + window.scrollY - navHeight,
        )
        window.scrollTo({ top, behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, hash, key])

  return children
}
