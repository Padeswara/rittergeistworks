import { useEffect, useRef } from 'react'

export default function AnimeEffects() {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5)

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width || window.innerWidth
      height = rect.height || window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const clouds = []
    const sfxTexts = []
    const speedLines = []
    let rafId = null

    const startLoop = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(tick)
      }
    }

    const makeCloudShape = () => {
      const lobes = []
      const topCount = 5
      for (let i = 0; i < topCount; i += 1) {
        const t = i / (topCount - 1)
        const ang = Math.PI * (1.08 + 0.84 * t)
        lobes.push({
          x: Math.cos(ang) * 20,
          y: Math.sin(ang) * 10 - 2,
          r: 8 + Math.sin(t * Math.PI) * 6.5,
          top: true,
          bias: 0.05 + Math.random() * 0.1,
        })
      }
      for (let j = 0; j < 3; j += 1) {
        const t = j / 2
        lobes.push({
          x: -16 + t * 32,
          y: 6,
          r: 7.5,
          top: false,
          bias: 0.05 + Math.random() * 0.1,
        })
      }
      lobes.push({ x: 0, y: -2, r: 14, top: false, bias: 0 })
      return lobes
    }

    const buildCloudPath = (lobes, life) => {
      const path = new Path2D()
      for (const l of lobes) {
        const shrink = Math.min(1, Math.max(0, (life - l.bias) / 0.32))
        const r = l.r * shrink
        if (r <= 0.3) continue
        path.moveTo(l.x + r, l.y)
        path.arc(l.x, l.y, r, 0, Math.PI * 2)
      }
      return path
    }

    const drawCelCloud = (c) => {
      const t = 1 - c.life
      const pop =
        t < 0.14
          ? 0.35 + (t / 0.14) * 0.85
          : t < 0.28
            ? 1.2 - ((t - 0.14) / 0.14) * 0.2
            : 1 + (t - 0.28) * 0.3
      const scale = (c.size / 31) * pop
      if (scale <= 0.01) return
      const path = buildCloudPath(c.shape, c.life)

      ctx.save()
      ctx.translate(c.x, c.y)
      ctx.rotate(c.rot)
      ctx.scale(c.flipX * scale, scale)
      ctx.lineJoin = 'round'
      ctx.lineCap = 'round'

      ctx.lineWidth = 4.5 / scale
      ctx.strokeStyle = '#000000'
      ctx.stroke(path)

      ctx.fillStyle = c.shadeFill
      ctx.fill(path)

      ctx.save()
      ctx.clip(path)
      ctx.translate(-3, -4)
      ctx.fillStyle = c.baseFill
      ctx.fill(path)
      ctx.restore()

      ctx.restore()
    }

    const tick = () => {
      ctx.clearRect(0, 0, width, height)

      for (let i = clouds.length - 1; i >= 0; i -= 1) {
        const c = clouds[i]
        c.x += c.vx
        c.y += c.vy
        c.vx *= 0.91
        c.vy *= 0.91
        c.vy -= 0.04
        c.life -= 0.025
        if (c.life <= 0) {
          clouds.splice(i, 1)
          continue
        }
        drawCelCloud(c)
      }

      // Comic / Anime SFX Tap Text (inspired by keshlo.vercel.app)
      for (let i = sfxTexts.length - 1; i >= 0; i -= 1) {
        const st = sfxTexts[i]
        st.progress += 0.027
        if (st.progress >= 1) {
          sfxTexts.splice(i, 1)
          continue
        }
        const p = st.progress
        const scale =
          p < 0.25
            ? 0.35 + (p / 0.25) * 0.8
            : p < 0.5
              ? 1.15 - ((p - 0.25) / 0.25) * 0.12
              : 1.03 - ((p - 0.5) / 0.5) * 0.18
        const offsetY = -12 - p * 34
        const alpha = p < 0.15 ? p / 0.15 : p > 0.65 ? 1 - (p - 0.65) / 0.35 : 1

        ctx.save()
        ctx.translate(st.x, st.y + offsetY)
        ctx.rotate(st.rot)
        ctx.scale(scale, scale)
        ctx.globalAlpha = Math.max(0, alpha)
        ctx.font = '900 italic 15px Poppins, sans-serif'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.lineJoin = 'round'
        ctx.lineWidth = 4.5
        ctx.strokeStyle = '#000000'
        ctx.strokeText(st.word, 0, 0)
        ctx.fillStyle = st.color
        ctx.fillText(st.word, 0, 0)
        ctx.restore()
      }

      // Tapered Manga Speed Lines on Scroll
      for (let i = speedLines.length - 1; i >= 0; i -= 1) {
        const sl = speedLines[i]
        sl.y += sl.vy
        sl.life -= 0.048
        if (sl.life <= 0) {
          speedLines.splice(i, 1)
          continue
        }
        ctx.save()
        ctx.globalAlpha = sl.life * sl.maxAlpha
        ctx.fillStyle = sl.color
        ctx.beginPath()
        ctx.moveTo(sl.x, sl.y)
        ctx.lineTo(sl.x + sl.width, sl.y + sl.len * 0.5)
        ctx.lineTo(sl.x, sl.y + sl.len)
        ctx.lineTo(sl.x - sl.width, sl.y + sl.len * 0.5)
        ctx.closePath()
        ctx.fill()
        ctx.restore()
      }

      if (clouds.length > 0 || sfxTexts.length > 0 || speedLines.length > 0) {
        rafId = requestAnimationFrame(tick)
      } else {
        rafId = null
      }
    }

    const onAnimationEnd = (e) => {
      if (e.animationName === 'btnClickSpring') {
        e.currentTarget?.classList?.remove('is-clicked')
      }
    }

    const onClick = (e) => {
      const btn = e.target?.closest?.('button, .btn-anime, .social-liquid')
      if (btn) {
        btn.classList.remove('is-clicked')
        // Trigger reflow so rapid repeated clicks replay the spring animation
        void btn.offsetWidth
        btn.classList.add('is-clicked')
        btn.addEventListener('animationend', onAnimationEnd, { once: true })
      }

      if (clouds.length > 0) return

      let rect = canvas.getBoundingClientRect()
      if (
        canvas.width === 0 ||
        Math.abs(rect.width - width) > 2 ||
        Math.abs(rect.height - height) > 2
      ) {
        resize()
        rect = canvas.getBoundingClientRect()
      }

      let x = e.clientX - rect.left
      let y = e.clientY - rect.top
      if (e.clientX === 0 && e.clientY === 0 && e.target?.getBoundingClientRect) {
        const elRect = e.target.getBoundingClientRect()
        x = elRect.left + elRect.width / 2 - rect.left
        y = elRect.top + elRect.height / 2 - rect.top
      }

      const sfxWords = ['POP!', 'WUSH!', 'TAP!', 'FLASH!', 'POW!', 'SHING!']
      sfxTexts.push({
        x,
        y,
        word: sfxWords[Math.floor(Math.random() * sfxWords.length)],
        rot: ((Math.random() * 16 - 8) * Math.PI) / 180,
        color: Math.random() > 0.45 ? '#eeeeee' : '#cb2957',
        progress: 0,
      })

      const isMobile = width < 768
      for (let i = 0; i < 3; i += 1) {
        const ang = (Math.PI * 2 * i) / 3 + (Math.random() - 0.5) * 0.4
        const spd = isMobile ? 2 + Math.random() * 1.8 : 2.6 + Math.random() * 2.4
        const isAccent = i === 0
        clouds.push({
          x: x + Math.cos(ang) * 12,
          y: y + Math.sin(ang) * 9,
          vx: Math.cos(ang) * spd * 1.15,
          vy: Math.sin(ang) * spd * 0.8 - 0.8,
          size: isMobile ? 16 + Math.random() * 5 : 20 + Math.random() * 8,
          rot: (Math.random() - 0.5) * 0.25,
          flipX: Math.random() > 0.5 ? 1 : -1,
          shape: makeCloudShape(),
          life: 1,
          baseFill: isAccent ? '#cb2957' : '#ffffff',
          shadeFill: isAccent ? '#961c3f' : '#dddddd',
        })
      }

      startLoop()
    }

    let lastScrollY = window.scrollY
    const onScroll = () => {
      const currentY = window.scrollY
      const delta = currentY - lastScrollY
      lastScrollY = currentY

      const absDelta = Math.abs(delta)
      if (absDelta < 12 || width < 768) return

      const dir = delta > 0 ? -1 : 1
      const spawnCount = Math.min(6, Math.floor(absDelta / 14))
      const marginZone = Math.max(54, (width - 1280) / 2)
      const isDark = document.documentElement.classList.contains('dark')
      const inkColor = isDark ? '#eeeeee' : '#000000'

      for (let i = 0; i < spawnCount; i += 1) {
        const isLeft = Math.random() > 0.5
        const x = isLeft
          ? 8 + Math.random() * Math.min(marginZone, 110)
          : width - 54 - Math.random() * Math.min(marginZone, 110)

        speedLines.push({
          x,
          y:
            dir < 0
              ? height * (0.25 + Math.random() * 0.7)
              : Math.random() * height * 0.7,
          vy: dir * (18 + Math.random() * 16),
          len: 75 + Math.random() * 125,
          width: Math.random() > 0.7 ? 2.4 : 1.3,
          maxAlpha: 0.25 + Math.random() * 0.3,
          life: 1,
          color: Math.random() > 0.5 ? inkColor : Math.random() > 0.25 ? '#cb2957' : '#dddddd',
        })
      }

      startLoop()
    }

    window.addEventListener('click', onClick, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', resize)
    window.visualViewport?.addEventListener('resize', resize)

    return () => {
      window.removeEventListener('click', onClick)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', resize)
      window.visualViewport?.removeEventListener('resize', resize)
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] h-full w-full"
    />
  )
}
