import { useEffect, useRef } from 'react'

export default function AnimeEffects() {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(pointer: coarse)').matches ||
      window.innerWidth < 768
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

    const jaggedBursts = []
    const smearArcs = []
    const clouds = []
    const wedges = []
    const shards = []
    const slashes = []
    const stars = []
    const speedLines = []

    let rafId = null

    const drawFourPointStar = (x, y, r, rot, color, alpha) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(rot)
      ctx.globalAlpha = Math.max(0, alpha)
      ctx.fillStyle = color
      ctx.strokeStyle = '#071b2b'
      ctx.lineWidth = 1.8
      ctx.beginPath()
      for (let i = 0; i < 4; i += 1) {
        const angle = (i * Math.PI) / 2
        const outerX = Math.cos(angle) * r
        const outerY = Math.sin(angle) * r
        const innerAngle = angle + Math.PI / 4
        const innerX = Math.cos(innerAngle) * (r * 0.22)
        const innerY = Math.sin(innerAngle) * (r * 0.22)
        if (i === 0) ctx.moveTo(outerX, outerY)
        else ctx.lineTo(outerX, outerY)
        ctx.lineTo(innerX, innerY)
      }
      ctx.closePath()
      ctx.fill()
      ctx.stroke()
      ctx.restore()
    }

    // Procedural cumulus-style anime cloud: big bumpy top lobes + flatter bottom + core
    const makeCloudShape = () => {
      const lobes = []
      const topCount = 5 + Math.floor(Math.random() * 3)
      for (let i = 0; i < topCount; i += 1) {
        const t = i / (topCount - 1)
        const ang = Math.PI * (1.08 + 0.84 * t)
        lobes.push({
          x: Math.cos(ang) * 21 + (Math.random() - 0.5) * 2.5,
          y: Math.sin(ang) * 11 - 2,
          r: 8 + Math.sin(t * Math.PI) * 7 + Math.random() * 3,
          top: true,
          bias: 0.04 + Math.random() * 0.12,
        })
      }
      const bottomCount = 3 + Math.floor(Math.random() * 2)
      for (let j = 0; j < bottomCount; j += 1) {
        const t = j / (bottomCount - 1)
        lobes.push({
          x: -17 + t * 34,
          y: 6 + Math.random() * 2,
          r: 7 + Math.random() * 2.5,
          top: false,
          bias: 0.04 + Math.random() * 0.12,
        })
      }
      // Solid core so the silhouette never has holes
      lobes.push({ x: 0, y: -2, r: 15, top: false, bias: 0 })
      return lobes
    }

    const buildCloudPath = (lobes, life) => {
      const path = new Path2D()
      for (const l of lobes) {
        // Each lobe shrinks away at a different time → cloud "breaks apart" like anime smoke
        const shrink = Math.min(1, Math.max(0, (life - l.bias) / 0.32))
        const r = l.r * shrink
        if (r <= 0.3) continue
        path.moveTo(l.x + r, l.y)
        path.arc(l.x, l.y, r, 0, Math.PI * 2)
      }
      return path
    }

    // Cel-shaded anime cumulus cloud: unified ink silhouette, bottom-right shadow crescents,
    // inner lobe crease lines, and top-left shine strokes
    const drawCelCloud = (c) => {
      const t = 1 - c.life
      const pop =
        t < 0.14
          ? 0.35 + (t / 0.14) * 0.85
          : t < 0.28
            ? 1.2 - ((t - 0.14) / 0.14) * 0.2
            : 1 + (t - 0.28) * 0.35
      const scale = (c.size / 31) * pop
      if (scale <= 0.01) return
      const path = buildCloudPath(c.shape, c.life)

      ctx.save()
      ctx.translate(c.x, c.y)
      ctx.rotate(c.rot)
      ctx.scale(c.flipX * scale, scale)
      ctx.lineJoin = 'round'
      ctx.lineCap = 'round'

      // 1. Cheap layered teal rim halo + crisp #071B2B navy ink outline
      ctx.lineWidth = 8 / scale
      ctx.strokeStyle = 'rgba(22, 125, 141, 0.38)'
      ctx.stroke(path)

      ctx.lineWidth = 5.2 / scale
      ctx.strokeStyle = '#071b2b'
      ctx.stroke(path)

      // 2. Fill whole cloud with the shadow tone first
      ctx.fillStyle = c.shadeFill
      ctx.fill(path)

      ctx.save()
      ctx.clip(path)

      // 3. Lit area = same silhouette shifted up-left → leaves cel shadow crescents bottom-right
      ctx.save()
      ctx.translate(-3, -4)
      ctx.fillStyle = c.baseFill
      ctx.fill(path)
      ctx.restore()

      // 4. Inner lobe crease lines (the classic drawn-cloud "bumps" inside the shape)
      ctx.globalAlpha = 0.75
      ctx.strokeStyle = c.creaseColor
      ctx.lineWidth = 1.5 / scale
      for (const l of c.shape) {
        if (!l.top) continue
        const shrink = Math.min(1, Math.max(0, (c.life - l.bias) / 0.32))
        const r = l.r * shrink
        if (r < 4) continue
        ctx.beginPath()
        ctx.arc(l.x, l.y, r, Math.PI * 0.12, Math.PI * 0.62)
        ctx.stroke()
      }

      // 5. Top-left anime shine strokes on the big lobes
      ctx.globalAlpha = 0.95
      ctx.strokeStyle = c.highlight
      ctx.lineWidth = 2.2 / scale
      for (const l of c.shape) {
        if (!l.top || l.r < 11) continue
        const shrink = Math.min(1, Math.max(0, (c.life - l.bias) / 0.32))
        const r = l.r * shrink
        if (r < 6) continue
        ctx.beginPath()
        ctx.arc(l.x, l.y, r * 0.62, Math.PI * 1.12, Math.PI * 1.42)
        ctx.stroke()
      }

      ctx.restore()
      ctx.restore()
    }

    const tick = () => {
      ctx.clearRect(0, 0, width, height)

      // 1. FILLED Jagged Sakuga Impact Burst (blazing crimson + white impact frame)
      for (let i = jaggedBursts.length - 1; i >= 0; i -= 1) {
        const b = jaggedBursts[i]
        b.progress += 0.055
        if (b.progress >= 1) {
          jaggedBursts.splice(i, 1)
          continue
        }
        const ease = 1 - (1 - b.progress) ** 3
        const outerR = b.maxR * ease
        const innerR = outerR * (0.34 + b.progress * 0.46)
        const alpha = 1 - b.progress

        ctx.save()
        ctx.translate(b.x, b.y)
        ctx.rotate(b.rot)

        // Build asymmetric spiky explosion silhouette
        ctx.beginPath()
        for (let p = 0; p < b.points * 2; p += 1) {
          const ang = (p * Math.PI) / b.points
          const jitter = p % 2 === 0 ? b.spikes[p / 2] : 1
          const rad = (p % 2 === 0 ? outerR * jitter : innerR)
          const px = Math.cos(ang) * rad
          const py = Math.sin(ang) * rad
          if (p === 0) ctx.moveTo(px, py)
          else ctx.lineTo(px, py)
        }
        ctx.closePath()

        // Early impact-frame bright fill (first 40% of animation)
        if (b.progress < 0.42) {
          ctx.globalAlpha = (1 - b.progress / 0.42) * 0.85
          ctx.fillStyle = b.progress < 0.14 ? '#eeeeee' : '#b9e4e8'
          ctx.fill()
        }

        // Bold #B9E4E8 jagged outline with #167D8D glow halo
        ctx.globalAlpha = alpha * 0.4
        ctx.strokeStyle = '#167d8d'
        ctx.lineWidth = Math.max(2.4, 7.5 * (1 - b.progress))
        ctx.stroke()

        ctx.globalAlpha = alpha
        ctx.strokeStyle = b.progress < 0.25 ? '#eeeeee' : '#b9e4e8'
        ctx.lineWidth = Math.max(1.2, 3.8 * (1 - b.progress))
        ctx.stroke()

        // Secondary outer #EEEEEE shockwave ring
        ctx.strokeStyle = '#eeeeee'
        ctx.lineWidth = Math.max(0.8, 1.8 * (1 - b.progress))
        ctx.beginPath()
        ctx.arc(0, 0, outerR * 1.12, 0, Math.PI * 2)
        ctx.stroke()

        ctx.restore()
      }

      // 2. Curved Sakuga Energy Smear Arcs
      for (let i = smearArcs.length - 1; i >= 0; i -= 1) {
        const a = smearArcs[i]
        a.progress += 0.065
        if (a.progress >= 1) {
          smearArcs.splice(i, 1)
          continue
        }
        const ease = 1 - (1 - a.progress) ** 2
        const r = a.radius * (0.65 + ease * 0.65)
        const startA = a.startAngle + ease * a.sweep * 0.7
        const endA = a.startAngle + a.sweep * (0.4 + ease * 0.9)
        const alpha = 1 - a.progress

        ctx.save()
        ctx.lineCap = 'round'
        ctx.globalAlpha = alpha * 0.35
        ctx.strokeStyle = '#167d8d'
        ctx.lineWidth = Math.max(2, a.width * 2 * (1 - a.progress))
        ctx.beginPath()
        ctx.arc(a.x, a.y, r, startA, endA)
        ctx.stroke()

        ctx.globalAlpha = alpha
        ctx.strokeStyle = a.color
        ctx.lineWidth = Math.max(1, a.width * (1 - a.progress))
        ctx.stroke()
        ctx.restore()
      }

      // 3. Cel-Shaded Puffy Anime Smoke Clouds
      for (let i = clouds.length - 1; i >= 0; i -= 1) {
        const c = clouds[i]
        c.x += c.vx
        c.y += c.vy
        c.vx *= 0.91
        c.vy *= 0.91
        c.vy -= 0.04
        c.life -= 0.021
        if (c.life <= 0) {
          clouds.splice(i, 1)
          continue
        }
        drawCelCloud(c)
      }

      // 4. Diagonal Blazing Katana Impact Slashes
      for (let i = slashes.length - 1; i >= 0; i -= 1) {
        const s = slashes[i]
        s.progress += 0.075
        if (s.progress >= 1) {
          slashes.splice(i, 1)
          continue
        }
        const len = s.maxLen * Math.sin(s.progress * Math.PI)
        const thick = Math.max(1, s.width * (1 - s.progress))
        const alpha = 1 - s.progress

        ctx.save()
        ctx.translate(s.x, s.y)
        ctx.rotate(s.angle)
        ctx.globalAlpha = alpha

        // Soft #167D8D outer halo
        ctx.globalAlpha = alpha * 0.4
        ctx.fillStyle = '#167d8d'
        ctx.beginPath()
        ctx.moveTo(-len * 1.08, 0)
        ctx.lineTo(0, -thick * 1.8)
        ctx.lineTo(len * 1.08, 0)
        ctx.lineTo(0, thick * 1.8)
        ctx.closePath()
        ctx.fill()

        // Outer #B9E4E8 blade diamond
        ctx.globalAlpha = alpha
        ctx.fillStyle = '#b9e4e8'
        ctx.beginPath()
        ctx.moveTo(-len, 0)
        ctx.lineTo(0, -thick)
        ctx.lineTo(len, 0)
        ctx.lineTo(0, thick)
        ctx.closePath()
        ctx.fill()

        // Razor #EEEEEE inner core
        ctx.fillStyle = '#eeeeee'
        ctx.beginPath()
        ctx.moveTo(-len * 0.85, 0)
        ctx.lineTo(0, -thick * 0.42)
        ctx.lineTo(len * 0.85, 0)
        ctx.lineTo(0, thick * 0.42)
        ctx.closePath()
        ctx.fill()

        ctx.restore()
      }

      // 5. Tapered Radial Sakuga Impact Wedges (sharp anime motion spikes)
      for (let i = wedges.length - 1; i >= 0; i -= 1) {
        const w = wedges[i]
        w.dist += w.speed
        w.speed *= 0.88
        w.life -= 0.045
        if (w.life <= 0) {
          wedges.splice(i, 1)
          continue
        }
        const len = w.len * w.life
        const halfW = w.width * w.life

        ctx.save()
        ctx.translate(w.x, w.y)
        ctx.rotate(w.angle)
        ctx.globalAlpha = Math.min(1, w.life * 1.4)
        ctx.fillStyle = w.color
        ctx.beginPath()
        ctx.moveTo(w.dist + len, 0)
        ctx.lineTo(w.dist, -halfW)
        ctx.lineTo(w.dist, halfW)
        ctx.closePath()
        ctx.fill()
        ctx.restore()
      }

      // 6. Flying Geometric Sakuga Debris Shards (with gravity)
      for (let i = shards.length - 1; i >= 0; i -= 1) {
        const sh = shards[i]
        sh.x += sh.vx
        sh.y += sh.vy
        sh.vy += 0.28
        sh.vx *= 0.97
        sh.rot += sh.vRot
        sh.life -= 0.028
        if (sh.life <= 0) {
          shards.splice(i, 1)
          continue
        }
        ctx.save()
        ctx.translate(sh.x, sh.y)
        ctx.rotate(sh.rot)
        ctx.globalAlpha = Math.min(1, sh.life * 1.6)
        ctx.fillStyle = sh.color
        ctx.strokeStyle = '#071b2b'
        ctx.lineWidth = 1.6
        ctx.beginPath()
        ctx.moveTo(0, -sh.size)
        ctx.lineTo(sh.size * 0.85, sh.size * 0.85)
        ctx.lineTo(-sh.size * 0.75, sh.size * 0.55)
        ctx.closePath()
        ctx.fill()
        ctx.stroke()
        ctx.restore()
      }

      // 7. 4-Point Cel Sparkle Stars
      for (let i = stars.length - 1; i >= 0; i -= 1) {
        const st = stars[i]
        st.x += st.vx
        st.y += st.vy
        st.rot += st.vRot
        st.life -= 0.036
        if (st.life <= 0) {
          stars.splice(i, 1)
          continue
        }
        const scale = Math.sin(st.life * Math.PI)
        drawFourPointStar(st.x, st.y, st.r * scale, st.rot, st.color, st.life)
      }

      // 8. Tapered Crimson Manga Speed Lines on Scroll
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

      const hasActive =
        jaggedBursts.length > 0 ||
        smearArcs.length > 0 ||
        clouds.length > 0 ||
        wedges.length > 0 ||
        shards.length > 0 ||
        slashes.length > 0 ||
        stars.length > 0 ||
        speedLines.length > 0

      if (hasActive) {
        rafId = requestAnimationFrame(tick)
      } else {
        rafId = null
      }
    }

    const startLoop = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(tick)
      }
    }

    const sparkPalette = ['#eeeeee', '#b9e4e8', '#167d8d', '#eeeeee']
    let nextBurstId = 1

    const spawnBurst = (x, y, isInteractive) => {
      // Allow at most 2 concurrent click cloud animations; ignore new clicks until one finishes
      const activeBursts = new Set(clouds.map((c) => c.burstId))
      if (activeBursts.size >= 2) return

      const burstId = nextBurstId
      nextBurstId += 1

      // 1. Filled Jagged Sakuga Impact Explosion
      const pts = isInteractive ? 13 : 10
      const spikes = Array.from({ length: pts }, () => 0.72 + Math.random() * 0.56)
      jaggedBursts.push({
        x,
        y,
        maxR: isInteractive ? 92 : 62,
        points: pts,
        spikes,
        rot: Math.random() * Math.PI,
        progress: 0,
      })

      // 2. Curved Sakuga Smear Arcs
      const arcCount = isInteractive ? 2 : 1
      for (let i = 0; i < arcCount; i += 1) {
        smearArcs.push({
          x,
          y,
          radius: isInteractive ? 34 + i * 18 : 26,
          startAngle: Math.random() * Math.PI * 2,
          sweep: 1.4 + Math.random() * 1.2,
          width: isInteractive ? 5 : 3.5,
          color: i === 0 ? '#b9e4e8' : '#eeeeee',
          progress: 0,
        })
      }

      // 3. Diagonal Blazing Katana Slash (double cross on interactive clicks!)
      const baseAngle = -Math.PI / 4 + (Math.random() - 0.5) * 0.3
      slashes.push({
        x,
        y,
        angle: baseAngle,
        maxLen: isInteractive ? 105 : 64,
        width: isInteractive ? 6.5 : 4.5,
        progress: 0,
      })
      if (isInteractive) {
        slashes.push({
          x,
          y,
          angle: baseAngle + Math.PI / 2 + (Math.random() - 0.5) * 0.2,
          maxLen: 70,
          width: 4.5,
          progress: 0,
        })
      }

      // 4. Procedural Cel-Shaded Anime Cumulus Clouds
      const cloudCount = isInteractive ? 6 : 3
      for (let i = 0; i < cloudCount; i += 1) {
        const ang = (Math.PI * 2 * i) / cloudCount + (Math.random() - 0.5) * 0.45
        const spd = isInteractive ? 3 + Math.random() * 3.5 : 2 + Math.random() * 2.3
        const isCrimsonCloud = i % 3 === 0
        clouds.push({
          burstId,
          x: x + Math.cos(ang) * 16,
          y: y + Math.sin(ang) * 12,
          vx: Math.cos(ang) * spd * 1.25,
          vy: Math.sin(ang) * spd * 0.8 - 0.9,
          size: isInteractive ? 24 + Math.random() * 12 : 17 + Math.random() * 7,
          rot: (Math.random() - 0.5) * 0.3,
          flipX: Math.random() > 0.5 ? 1 : -1,
          shape: makeCloudShape(),
          life: 1,
          baseFill: isCrimsonCloud ? '#b9e4e8' : '#eeeeee',
          shadeFill: isCrimsonCloud ? '#167d8d' : '#b9e4e8',
          creaseColor: isCrimsonCloud ? '#071b2b' : '#167d8d',
          highlight: '#ffffff',
        })
      }

      // 5. Sharp Tapered Radial Sakuga Impact Wedges
      const wedgeCount = isInteractive ? 12 : 8
      for (let i = 0; i < wedgeCount; i += 1) {
        const angle = (Math.PI * 2 * i) / wedgeCount + (Math.random() - 0.5) * 0.3
        wedges.push({
          x,
          y,
          angle,
          dist: 12,
          speed: isInteractive ? 7 + Math.random() * 7 : 5 + Math.random() * 5,
          len: isInteractive ? 26 + Math.random() * 24 : 18 + Math.random() * 16,
          width: isInteractive ? 4 + Math.random() * 3 : 3 + Math.random() * 2,
          life: 1,
          color: sparkPalette[i % sparkPalette.length],
        })
      }

      // 6. Flying Geometric Debris Shards (with gravity arc)
      const shardCount = isInteractive ? 9 : 5
      for (let i = 0; i < shardCount; i += 1) {
        const ang = -Math.PI + Math.random() * Math.PI
        const spd = isInteractive ? 4.5 + Math.random() * 6 : 3.2 + Math.random() * 4.5
        shards.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 2.2,
          size: isInteractive ? 5 + Math.random() * 5 : 4 + Math.random() * 3.5,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.32,
          life: 1,
          color: sparkPalette[i % sparkPalette.length],
        })
      }

      // 7. Crisp 4-Point Cel Sparkle Stars
      const starCount = isInteractive ? 4 : 2
      for (let i = 0; i < starCount; i += 1) {
        const angle = (Math.PI * 2 * i) / starCount + Math.random() * 0.8
        stars.push({
          x: x + Math.cos(angle) * (20 + Math.random() * 18),
          y: y + Math.sin(angle) * (20 + Math.random() * 18),
          vx: Math.cos(angle) * 1.4,
          vy: Math.sin(angle) * 1.4 - 0.6,
          r: isInteractive ? 9 + Math.random() * 6 : 7 + Math.random() * 4,
          rot: Math.random() * Math.PI,
          vRot: 0.08,
          life: 1,
          color: i % 2 === 0 ? '#eeeeee' : '#b9e4e8',
        })
      }

      startLoop()
    }

    const onPointerDown = (e) => {
      if (e.pointerType === 'touch' || width < 768) return

      const rect = canvas.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const isInteractive = Boolean(
        e.target?.closest?.('button, a, [role="button"], input[type="submit"]'),
      )
      spawnBurst(x, y, isInteractive)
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
          color: Math.random() > 0.65 ? '#eeeeee' : Math.random() > 0.3 ? '#b9e4e8' : '#167d8d',
        })
      }

      startLoop()
    }

    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', resize)

    return () => {
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', resize)
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <>
      {/* Desktop-only zero-idle-CPU canvas for custom Sakuga VFX */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[60] hidden h-full w-full md:block"
      />

      {/* Editorial Japanese Tech-Anime Left Margin HUD Watermark (Desktop XL+) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-[92px] bottom-8 left-4 z-30 hidden flex-col items-center justify-between select-none xl:flex"
      >
        <span className="font-mono text-[10px] font-bold text-crimson-900/50">+</span>
        <div className="flex items-center gap-2 [writing-mode:vertical-rl]">
          <span className="font-mono text-[10px] font-semibold tracking-[0.35em] text-crimson-900/35 uppercase">
            RITTERGEISTWORKS // PORTFOLIO // SYS.026
          </span>
        </div>
        <span className="font-mono text-[10px] font-bold text-crimson-900/50">+</span>
      </div>
    </>
  )
}
