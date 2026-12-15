import { useEffect, useRef, useState } from 'react'

const CLICKABLE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, summary, [tabindex]:not([tabindex="-1"])'
const TEXT_SELECTOR = 'p, h1, h2, h3, h4, h5, h6, span, li'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [enabled, setEnabled] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  )

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const onChange = () => setEnabled(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!enabled) return undefined

    let mouseX = -100
    let mouseY = -100
    let ringX = -100
    let ringY = -100
    let visible = false
    let isHovering = false
    let isText = false
    let isPressed = false
    let rafId = null

    const updateClasses = () => {
      if (!dotRef.current || !ringRef.current) return
      const mode = isHovering ? 'clickable' : isText ? 'text' : 'default'
      dotRef.current.dataset.mode = mode
      dotRef.current.dataset.pressed = isPressed ? 'true' : 'false'
      ringRef.current.dataset.mode = mode
      ringRef.current.dataset.pressed = isPressed ? 'true' : 'false'
    }

    const render = () => {
      ringX += (mouseX - ringX) * 0.22
      ringY += (mouseY - ringY) * 0.22

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`
        dotRef.current.style.opacity = visible && !isHovering && !isText ? '1' : '0'
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`
        ringRef.current.style.opacity = visible ? '1' : '0'
      }

      if (
        visible &&
        (Math.abs(mouseX - ringX) > 0.2 || Math.abs(mouseY - ringY) > 0.2)
      ) {
        rafId = requestAnimationFrame(render)
      } else {
        rafId = null
      }
    }

    const startLoop = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(render)
      }
    }

    const onPointerMove = (e) => {
      if (e.pointerType === 'touch') return
      mouseX = e.clientX
      mouseY = e.clientY
      if (!visible) {
        ringX = mouseX
        ringY = mouseY
        visible = true
      }

      const target = e.target
      const hoveringClickable = Boolean(target?.closest?.(CLICKABLE_SELECTOR))
      const hoveringText =
        !hoveringClickable && Boolean(target?.closest?.(TEXT_SELECTOR))

      if (hoveringClickable !== isHovering || hoveringText !== isText) {
        isHovering = hoveringClickable
        isText = hoveringText
        updateClasses()
      }

      startLoop()
    }

    const onPointerDown = (e) => {
      if (e.pointerType === 'touch') return
      isPressed = true
      updateClasses()
    }

    const onPointerUp = () => {
      if (isPressed) {
        isPressed = false
        updateClasses()
      }
    }

    const onMouseLeave = () => {
      visible = false
      if (dotRef.current) dotRef.current.style.opacity = '0'
      if (ringRef.current) ringRef.current.style.opacity = '0'
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('pointerup', onPointerUp, { passive: true })
    document.addEventListener('mouseleave', onMouseLeave)

    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointerup', onPointerUp)
      document.removeEventListener('mouseleave', onMouseLeave)
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <>
      {/* Outer ring: inverts text with mix-blend-difference when over text, turns into #CB2957 square reticle on clickable items */}
      <div
        ref={ringRef}
        aria-hidden="true"
        data-mode="default"
        data-pressed="false"
        className="pointer-events-none fixed top-0 left-0 z-[70] h-7 w-7 rounded-full border border-crimson-900/60 bg-transparent opacity-0 transition-[width,height,border-color,border-radius,background-color] duration-200 ease-out will-change-transform data-[mode=text]:h-11 data-[mode=text]:w-11 data-[mode=text]:border-0 data-[mode=text]:bg-white data-[mode=text]:mix-blend-difference data-[mode=clickable]:h-10 data-[mode=clickable]:w-10 data-[mode=clickable]:rounded-none data-[mode=clickable]:border-2 data-[mode=clickable]:border-crimson-500 data-[mode=clickable]:bg-transparent data-[pressed=true]:h-6 data-[pressed=true]:w-6"
      />

      {/* Inner core dot: hidden when hovering clickable items or text */}
      <div
        ref={dotRef}
        aria-hidden="true"
        data-mode="default"
        data-pressed="false"
        className="pointer-events-none fixed top-0 left-0 z-[70] h-2 w-2 rounded-full bg-crimson-900 opacity-0 transition-[width,height,background-color,opacity] duration-150 ease-out will-change-transform data-[mode=text]:h-0 data-[mode=text]:w-0 data-[mode=clickable]:h-0 data-[mode=clickable]:w-0 data-[pressed=true]:h-1.5 data-[pressed=true]:w-1.5"
      />
    </>
  )
}
