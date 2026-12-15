import { useEffect, useRef } from 'react'
import {
  SiBootstrap,
  SiCodeigniter,
  SiCss,
  SiFigma,
  SiFlutter,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiVite,
} from 'react-icons/si'

const ORBIT_RINGS = [
  {
    radiusRatio: 0.58,
    tiltX: 1.12,
    tiltY: -0.38,
    speed: 0.44,
    accent: true,
    items: [
      { name: 'React', color: 'text-[#61DAFB]', Icon: SiReact },
      { name: 'Vite', color: 'text-[#A855F7]', Icon: SiVite },
      { name: 'Tailwind CSS', color: 'text-[#38BDF8]', Icon: SiTailwindcss },
      { name: 'Figma', color: 'text-[#F24E1E]', Icon: SiFigma },
    ],
  },
  {
    radiusRatio: 0.88,
    tiltX: 1.2,
    tiltY: 0.56,
    speed: -0.3,
    accent: false,
    items: [
      { name: 'HTML5', color: 'text-[#E34F26]', Icon: SiHtml5 },
      { name: 'CSS3', color: 'text-[#1572B6]', Icon: SiCss },
      { name: 'JavaScript', color: 'text-[#F7DF1E]', Icon: SiJavascript },
      { name: 'Bootstrap', color: 'text-[#7952B3]', Icon: SiBootstrap },
    ],
  },
  {
    radiusRatio: 0.88,
    tiltX: -1.08,
    tiltY: -0.62,
    speed: 0.25,
    accent: true,
    items: [
      { name: 'Laravel', color: 'text-[#FF2D20]', Icon: SiLaravel },
      { name: 'CodeIgniter', color: 'text-[#EF4223]', Icon: SiCodeigniter },
      { name: 'Flutter', color: 'text-[#42A5F5]', Icon: SiFlutter },
      { name: 'Supabase', color: 'text-[#3ECF8E]', Icon: SiSupabase },
    ],
  },
]

const FLAT_ITEMS = ORBIT_RINGS.flatMap((ring, ringIdx) =>
  ring.items.map((item, idx) => ({
    ...item,
    ringIdx,
    baseAngle: (idx * Math.PI * 2) / ring.items.length,
  })),
)

export default function Hero() {
  const stageRef = useRef(null)
  const backCanvasRef = useRef(null)
  const frontCanvasRef = useRef(null)
  const itemRefs = useRef([])
  const hoveredIdxRef = useRef(-1)

  useEffect(() => {
    const stage = stageRef.current
    const backCanvas = backCanvasRef.current
    const frontCanvas = frontCanvasRef.current
    if (!stage || !backCanvas || !frontCanvas) return undefined

    const backCtx = backCanvas.getContext('2d')
    const frontCtx = frontCanvas.getContext('2d')
    if (!backCtx || !frontCtx) return undefined

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    let size = stage.clientWidth || 360
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      size = stage.clientWidth || 360
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      for (const c of [backCanvas, frontCanvas]) {
        c.width = Math.floor(size * dpr)
        c.height = Math.floor(size * dpr)
      }
      backCtx.setTransform(dpr, 0, 0, dpr, 0, 0)
      frontCtx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    let rafId = null
    let inView = true
    let lastTime = performance.now()
    const ringPhases = ORBIT_RINGS.map((_, idx) => idx * 0.7)
    let precession = 0

    let camX = 0.14
    let camY = -0.18
    let targetCamX = 0.14
    let targetCamY = -0.18
    let isDragging = false
    let dragLastX = 0
    let dragLastY = 0

    const SEGMENTS = 48
    const RING_TRIG = ORBIT_RINGS.map((ring) => ({
      cosX: Math.cos(ring.tiltX),
      sinX: Math.sin(ring.tiltX),
      cosY: Math.cos(ring.tiltY),
      sinY: Math.sin(ring.tiltY),
    }))

    const renderFrame = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now

      const speedScale = hoveredIdxRef.current !== -1 ? 0.22 : 1
      if (!reducedMotion) {
        for (let r = 0; r < ORBIT_RINGS.length; r += 1) {
          ringPhases[r] += ORBIT_RINGS[r].speed * dt * speedScale
        }
        precession += dt * 0.09 * speedScale
      }

      camX += (targetCamX - camX) * 0.08
      camY += (targetCamY - camY) * 0.08

      const half = size / 2
      const maxR = size * 0.44
      const fov = size * 1.35
      const isDark = document.documentElement.classList.contains('dark')
      const baseRingRgb = isDark ? '238, 238, 238' : '0, 0, 0'

      // Precompute shared camera & precession trig once per frame
      const cosPrec = Math.cos(precession * 0.5)
      const sinPrec = Math.sin(precession * 0.5)
      const cosCamX = Math.cos(camX)
      const sinCamX = Math.sin(camX)
      const cosCamY = Math.cos(camY)
      const sinCamY = Math.sin(camY)

      backCtx.clearRect(0, 0, size, size)
      frontCtx.clearRect(0, 0, size, size)

      // Project a point on ring `r` at angle `theta` using precomputed trig
      const projectRingPoint = (rIdx, theta) => {
        const ring = ORBIT_RINGS[rIdx]
        const trig = RING_TRIG[rIdx]
        const radius = maxR * ring.radiusRatio
        const lx = Math.cos(theta) * radius
        const ly = Math.sin(theta) * radius

        // Ring local tilt (X, Y) + precession (Z)
        const y1 = ly * trig.cosX
        const z1 = ly * trig.sinX
        const x2 = lx * trig.cosY + z1 * trig.sinY
        const z2 = -lx * trig.sinY + z1 * trig.cosY
        const x3 = x2 * cosPrec - y1 * sinPrec
        const y3 = x2 * sinPrec + y1 * cosPrec

        // Interactive camera tilt (X, Y)
        const cy1 = y3 * cosCamX - z2 * sinCamX
        const cz1 = y3 * sinCamX + z2 * cosCamX
        const cx2 = x3 * cosCamY + cz1 * sinCamY
        const cz2 = -x3 * sinCamY + cz1 * cosCamY

        const persp = fov / (fov - cz2)
        return {
          sx: half + cx2 * persp,
          sy: half + cy1 * persp,
          z: cz2,
          persp,
        }
      }

      // 1. Batched 3D elliptical rings: only 6 stroke calls per frame (vs 216)
      for (let r = 0; r < ORBIT_RINGS.length; r += 1) {
        const ring = ORBIT_RINGS[r]
        let prev = projectRingPoint(r, 0)

        backCtx.beginPath()
        frontCtx.beginPath()

        for (let s = 1; s <= SEGMENTS; s += 1) {
          const theta = (s / SEGMENTS) * Math.PI * 2
          const curr = projectRingPoint(r, theta)
          const midZ = (prev.z + curr.z) * 0.5
          const ctx = midZ >= 0 ? frontCtx : backCtx
          ctx.moveTo(prev.sx, prev.sy)
          ctx.lineTo(curr.sx, curr.sy)
          prev = curr
        }

        backCtx.lineWidth = 1.05
        frontCtx.lineWidth = 1.55
        if (ring.accent) {
          backCtx.strokeStyle = 'rgba(203, 41, 87, 0.22)'
          frontCtx.strokeStyle = 'rgba(203, 41, 87, 0.50)'
        } else {
          backCtx.strokeStyle = `rgba(${baseRingRgb}, 0.12)`
          frontCtx.strokeStyle = `rgba(${baseRingRgb}, 0.28)`
        }
        backCtx.stroke()
        frontCtx.stroke()
      }

      // 2. Position each 3D icon with perspective scale, depth opacity, and z-index occlusion
      for (let i = 0; i < FLAT_ITEMS.length; i += 1) {
        const el = itemRefs.current[i]
        if (!el) continue
        const meta = FLAT_ITEMS[i]
        const theta = meta.baseAngle + ringPhases[meta.ringIdx]
        const pt = projectRingPoint(meta.ringIdx, theta)
        const depthNorm = Math.min(1, Math.max(0, (pt.z + maxR) / (maxR * 2)))
        const isHovered = hoveredIdxRef.current === i

        const scale = isHovered ? pt.persp * 1.22 : pt.persp * (0.78 + depthNorm * 0.34)
        const opacity = isHovered ? 1 : 0.38 + depthNorm * 0.62
        // Center RG core sits at z-index 50: z >= 0 passes IN FRONT (60..160), z < 0 passes BEHIND (11..49)
        const zIdx = isHovered
          ? 200
          : pt.z >= 0
            ? 65 + Math.round(depthNorm * 80)
            : 12 + Math.round(depthNorm * 34)

        el.style.transform = `translate3d(${pt.sx.toFixed(2)}px, ${pt.sy.toFixed(2)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`
        el.style.opacity = opacity.toFixed(3)
        el.style.zIndex = String(zIdx)
      }

      if (inView && !document.hidden) {
        rafId = requestAnimationFrame(renderFrame)
      } else {
        rafId = null
      }
    }

    const onPointerMove = (e) => {
      if (!inView && !isDragging) return
      const rect = stage.getBoundingClientRect()
      if (isDragging) {
        const dx = e.clientX - dragLastX
        const dy = e.clientY - dragLastY
        dragLastX = e.clientX
        dragLastY = e.clientY
        targetCamY = Math.max(-0.85, Math.min(0.85, targetCamY + dx * 0.006))
        targetCamX = Math.max(-0.85, Math.min(0.85, targetCamX - dy * 0.006))
        return
      }
      const nx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)
      const ny = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)
      if (Math.abs(nx) <= 1.3 && Math.abs(ny) <= 1.3) {
        targetCamY = nx * 0.38
        targetCamX = -ny * 0.32
      }
    }

    const onPointerDown = (e) => {
      isDragging = true
      dragLastX = e.clientX
      dragLastY = e.clientY
    }

    const onPointerUp = () => {
      isDragging = false
    }

    const onPointerLeave = () => {
      if (!isDragging) {
        targetCamX = 0.14
        targetCamY = -0.18
      }
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting
        if (inView && rafId === null) {
          lastTime = performance.now()
          rafId = requestAnimationFrame(renderFrame)
        }
      },
      { threshold: 0.05 },
    )
    io.observe(stage)

    const ro = new ResizeObserver(resize)
    ro.observe(stage)

    const onVisibilityChange = () => {
      if (!document.hidden && inView && rafId === null) {
        lastTime = performance.now()
        rafId = requestAnimationFrame(renderFrame)
      }
    }

    stage.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerup', onPointerUp, { passive: true })
    stage.addEventListener('pointerleave', onPointerLeave, { passive: true })
    document.addEventListener('visibilitychange', onVisibilityChange)

    rafId = requestAnimationFrame(renderFrame)

    return () => {
      io.disconnect()
      ro.disconnect()
      stage.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      stage.removeEventListener('pointerleave', onPointerLeave)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-73px)] w-full items-center overflow-hidden px-6 py-16 md:px-10"
    >
      <div className="relative z-10 grid w-full items-center gap-12 lg:grid-cols-12">
        {/* Left: Personal Portfolio Copy */}
        <div className="lg:col-span-6">
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-crimson-900 md:text-5xl lg:text-6xl">
            Hi, I&apos;m{' '}
            <span className="inline-block rounded-lg bg-crimson-500 px-2.5 text-[#eeeeee]">
              Padeswara.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-crimson-900/80 md:text-lg">
            Where{' '}
            <span className="font-semibold italic text-crimson-500">
              logic
            </span>{' '}
            breathes through the canvas, and{' '}
            <span className="font-semibold italic text-crimson-500">
              code
            </span>{' '}
            becomes poetry.
          </p>
        </div>

        {/* Right: Interactive 3D Gyroscopic Orbital Stage */}
        <div className="flex items-center justify-center lg:col-span-6">
          <div
            ref={stageRef}
            className="relative flex h-[360px] w-[360px] touch-pan-y items-center justify-center select-none md:h-[520px] md:w-[520px]"
          >
            {/* Soft #CB2957 ambient 3D core glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute z-[5] h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(203,41,87,0.18)_0%,transparent_70%)] md:h-76 md:w-76"
            />

            {/* Back hemisphere of 3D rings (passes behind RG core) */}
            <canvas
              ref={backCanvasRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[10] h-full w-full"
            />

            {/* Center RG core at z-[50] so icons & rings orbit both behind and in front */}
            <div className="group relative z-[50] flex cursor-pointer items-center justify-center">
              <span className="inline-flex items-center font-logo text-3xl font-extrabold tracking-tight text-crimson-900 md:text-5xl">
                <span className="inline-block origin-right transition-transform duration-200 ease-out group-hover:scale-150">
                  R
                </span>
                <span className="inline-block origin-left text-crimson-500 transition-transform duration-200 ease-out delay-100 group-hover:scale-150">
                  G
                </span>
              </span>
            </div>

            {/* Front hemisphere of 3D rings (passes in front of RG core) */}
            <canvas
              ref={frontCanvasRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[60] h-full w-full"
            />

            {/* 3D Projected Tech Icons */}
            {FLAT_ITEMS.map((item, idx) => {
              const { Icon } = item
              return (
                <div
                  key={item.name}
                  ref={(el) => {
                    itemRefs.current[idx] = el
                  }}
                  onPointerEnter={() => {
                    hoveredIdxRef.current = idx
                  }}
                  onPointerLeave={() => {
                    if (hoveredIdxRef.current === idx) {
                      hoveredIdxRef.current = -1
                    }
                  }}
                  className="group absolute top-0 left-0 will-change-[transform,opacity]"
                >
                  <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl border border-white/12 bg-[var(--card-bg)] shadow-[0_8px_20px_-6px_rgba(0,0,0,0.35)] transition-colors duration-200 group-hover:border-crimson-500 md:h-13 md:w-13">
                    <Icon className={`h-5 w-5 md:h-6 md:w-6 ${item.color}`} />
                    <span className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-crimson-500/40 bg-[var(--card-bg)] px-2 py-0.5 text-[11px] font-medium text-[#eeeeee] opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100">
                      {item.name}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
