import {
  SiBootstrap,
  SiCss,
  SiHtml5,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiVite,
} from 'react-icons/si'
import { Link } from 'react-router-dom'

const innerOrbit = [
  {
    name: 'React',
    angle: 0,
    color: 'text-[#61DAFB]',
    glow: 'hover:shadow-[0_0_28px_rgba(97,218,251,0.45)]',
    Icon: SiReact,
  },
  {
    name: 'Vite',
    angle: 120,
    color: 'text-[#A855F7]',
    glow: 'hover:shadow-[0_0_28px_rgba(168,85,247,0.45)]',
    Icon: SiVite,
  },
  {
    name: 'Tailwind CSS',
    angle: 240,
    color: 'text-[#38BDF8]',
    glow: 'hover:shadow-[0_0_28px_rgba(56,189,248,0.45)]',
    Icon: SiTailwindcss,
  },
]

const outerOrbit = [
  {
    name: 'HTML5',
    angle: 0,
    color: 'text-[#E34F26]',
    glow: 'hover:shadow-[0_0_28px_rgba(227,79,38,0.45)]',
    Icon: SiHtml5,
  },
  {
    name: 'CSS3',
    angle: 90,
    color: 'text-[#1572B6]',
    glow: 'hover:shadow-[0_0_28px_rgba(21,114,182,0.45)]',
    Icon: SiCss,
  },
  {
    name: 'JavaScript',
    angle: 180,
    color: 'text-[#F7DF1E]',
    glow: 'hover:shadow-[0_0_28px_rgba(247,223,30,0.4)]',
    Icon: SiJavascript,
  },
  {
    name: 'Bootstrap',
    angle: 270,
    color: 'text-[#7952B3]',
    glow: 'hover:shadow-[0_0_28px_rgba(121,82,179,0.5)]',
    Icon: SiBootstrap,
  },
]

function OrbitItem({ item, radiusVar, orbitClass }) {
  const { Icon } = item
  return (
    <div
      className={`orbit-item absolute top-1/2 left-1/2 ${orbitClass}`}
      style={{
        '--start-angle': `${item.angle}deg`,
        '--orbit-radius': `var(${radiusVar})`,
      }}
    >
      <div
        className={`group relative flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-800/85 shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-125 hover:bg-zinc-800 md:h-16 md:w-16 ${item.glow}`}
      >
        <Icon className={`h-7 w-7 md:h-8 md:w-8 ${item.color}`} />
        <span className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-zinc-800/95 px-2 py-0.5 text-[11px] font-medium text-zinc-200 opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100">
          {item.name}
        </span>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-73px)] w-full items-center overflow-hidden px-6 py-16 md:px-10"
    >
      <div className="grid w-full items-center gap-12 lg:grid-cols-12">
        {/* Left: Personal Portfolio Copy */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs text-zinc-400">
            <span className="h-2 w-2 rounded-full bg-zinc-400" />
            Personal Portfolio &bull; Rittergeistworks.
          </div>

          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
            Hi, I&apos;m{' '}
            <span className="text-zinc-400">Lorem Ipsum.</span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-zinc-400 md:text-base">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/#work"
              className="rounded-lg bg-white px-6 py-3 text-sm font-medium text-graphite-900 transition-colors hover:bg-zinc-200"
            >
              View Projects
            </Link>
            <Link
              to="/#contact"
              className="rounded-lg border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/[0.08]"
            >
              Contact Me
            </Link>
          </div>
        </div>

        {/* Right: Orbital Stage */}
        <div className="flex items-center justify-center lg:col-span-6">
          <div className="orbit-stage relative flex h-[340px] w-[340px] items-center justify-center md:h-[480px] md:w-[480px]">
            {/* Ambient center glow (GPU-efficient radial gradient without expensive blur filters) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.07)_0%,transparent_70%)] md:h-72 md:w-72"
            />

            {/* Orbit guide rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute rounded-full border border-white/[0.07]"
              style={{
                width: 'calc(var(--r-inner) * 2)',
                height: 'calc(var(--r-inner) * 2)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute rounded-full border border-dashed border-white/[0.07]"
              style={{
                width: 'calc(var(--r-outer) * 2)',
                height: 'calc(var(--r-outer) * 2)',
              }}
            />

            {/* Center RG core */}
            <div className="group relative z-10 flex h-20 w-20 cursor-pointer items-center justify-center rounded-2xl bg-zinc-800/90 shadow-[0_0_50px_rgba(255,255,255,0.08)] backdrop-blur-md transition-shadow duration-300 hover:shadow-[0_0_60px_rgba(255,255,255,0.16)] md:h-24 md:w-24">
              <span className="inline-flex items-center font-logo text-2xl font-extrabold tracking-tight text-white md:text-3xl">
                <span className="inline-block origin-right transition-transform duration-200 ease-out group-hover:scale-150">
                  R
                </span>
                <span className="inline-block origin-left transition-transform duration-200 ease-out delay-100 group-hover:scale-150">
                  G
                </span>
              </span>
              <span className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-zinc-800/95 px-2.5 py-0.5 text-xs font-medium text-zinc-200 opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100">
                Rittergeistworks.
              </span>
            </div>

            {/* Inner orbit */}
            {innerOrbit.map((item) => (
              <OrbitItem
                key={item.name}
                item={item}
                radiusVar="--r-inner"
                orbitClass="animate-orbit-inner"
              />
            ))}

            {/* Outer orbit */}
            {outerOrbit.map((item) => (
              <OrbitItem
                key={item.name}
                item={item}
                radiusVar="--r-outer"
                orbitClass="animate-orbit-outer"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
