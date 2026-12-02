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
    color: 'text-[#0284C7]',
    glow: 'hover:shadow-[4px_4px_0_#930031]',
    Icon: SiReact,
  },
  {
    name: 'Vite',
    angle: 120,
    color: 'text-[#930031]',
    glow: 'hover:shadow-[4px_4px_0_#930031]',
    Icon: SiVite,
  },
  {
    name: 'Tailwind CSS',
    angle: 240,
    color: 'text-[#0284C7]',
    glow: 'hover:shadow-[4px_4px_0_#930031]',
    Icon: SiTailwindcss,
  },
]

const outerOrbit = [
  {
    name: 'HTML5',
    angle: 0,
    color: 'text-[#E34F26]',
    glow: 'hover:shadow-[4px_4px_0_#930031]',
    Icon: SiHtml5,
  },
  {
    name: 'CSS3',
    angle: 90,
    color: 'text-[#1572B6]',
    glow: 'hover:shadow-[4px_4px_0_#930031]',
    Icon: SiCss,
  },
  {
    name: 'JavaScript',
    angle: 180,
    color: 'text-[#D97706]',
    glow: 'hover:shadow-[4px_4px_0_#930031]',
    Icon: SiJavascript,
  },
  {
    name: 'Bootstrap',
    angle: 270,
    color: 'text-[#7952B3]',
    glow: 'hover:shadow-[4px_4px_0_#930031]',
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
      <div className="group relative flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-crimson-500/60 bg-silver-200 shadow-[3px_3px_0_#5b91a3] transition-transform duration-300 hover:scale-125 hover:border-crimson-900 md:h-16 md:w-16">
        <Icon className="h-7 w-7 text-crimson-900 md:h-8 md:w-8" />
        <span className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-crimson-500 bg-graphite-900 px-2 py-0.5 text-[11px] font-semibold text-crimson-900 opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100">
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
      {/* Manga halftone dot matrix backdrop */}
      <div
        aria-hidden="true"
        className="bg-halftone pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_78%)]"
      />

      <div className="relative z-10 grid w-full items-center gap-12 lg:grid-cols-12">
        {/* Left: Personal Portfolio Copy */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-crimson-500/60 bg-silver-200 px-3.5 py-1.5 text-xs font-semibold text-crimson-900 shadow-[3px_3px_0_#5b91a3]">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-crimson-900 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-crimson-900" />
            </span>
            <span className="font-mono text-[11px] tracking-wider">
              SYS.ONLINE
            </span>
            <span className="text-crimson-900/40">//</span>
            <span>Rittergeistworks.</span>
          </div>

          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-crimson-900 md:text-5xl lg:text-6xl">
            Hi, I&apos;m{' '}
            <span className="inline-block rounded-lg bg-silver-200 px-2.5 text-crimson-900 shadow-[4px_4px_0_#5b91a3]">
              Padeswara.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-crimson-900/75 md:text-base">
            UI Engineer at <span className="font-semibold text-crimson-900">KG Media (Kompas Gramedia)</span>.
            Building interactive web experiences, digital storytelling, and
            creative web applications with clean UI/UX and modern frontend tech.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/#work"
              className="btn-anime rounded-xl border-2 border-crimson-900 bg-crimson-900 px-6 py-3 text-sm font-semibold text-graphite-900 shadow-[4px_4px_0_#5b91a3] hover:bg-crimson-500 hover:text-graphite-900"
            >
              View Projects
            </Link>
            <Link
              to="/#contact"
              className="rounded-xl border-2 border-crimson-500/70 bg-silver-200 px-6 py-3 text-sm font-semibold text-crimson-900 shadow-[4px_4px_0_#5b91a3] transition-all duration-200 hover:-translate-y-0.5 hover:border-crimson-900 hover:bg-crimson-500 hover:text-graphite-900"
            >
              Contact Me
            </Link>
          </div>
        </div>

        {/* Right: Orbital Stage */}
        <div className="flex items-center justify-center lg:col-span-6">
          <div className="orbit-stage relative flex h-[340px] w-[340px] items-center justify-center md:h-[480px] md:w-[480px]">
            {/* Tactical Anime HUD Corner Reticles */}
            <span aria-hidden="true" className="pointer-events-none absolute top-2 left-2 font-mono text-sm font-bold text-crimson-500/70">⌜</span>
            <span aria-hidden="true" className="pointer-events-none absolute top-2 right-2 font-mono text-sm font-bold text-crimson-500/70">⌝</span>
            <span aria-hidden="true" className="pointer-events-none absolute bottom-2 left-2 font-mono text-sm font-bold text-crimson-500/70">⌞</span>
            <span aria-hidden="true" className="pointer-events-none absolute right-2 bottom-2 font-mono text-sm font-bold text-crimson-500/70">⌟</span>

            {/* Soft teal ambient center glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(91,145,163,0.35)_0%,transparent_70%)] md:h-72 md:w-72"
            />

            {/* Orbit guide rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute rounded-full border-2 border-crimson-500/30"
              style={{
                width: 'calc(var(--r-inner) * 2)',
                height: 'calc(var(--r-inner) * 2)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute rounded-full border-2 border-dashed border-crimson-500/35"
              style={{
                width: 'calc(var(--r-outer) * 2)',
                height: 'calc(var(--r-outer) * 2)',
              }}
            />

            {/* Center RG core */}
            <div className="group relative z-10 flex h-20 w-20 cursor-pointer items-center justify-center rounded-2xl border-2 border-crimson-900 bg-crimson-900 shadow-[5px_5px_0_#5b91a3] transition-transform duration-300 hover:scale-105 md:h-24 md:w-24">
              <span className="inline-flex items-center font-logo text-2xl font-extrabold tracking-tight text-graphite-900 md:text-3xl">
                <span className="inline-block origin-right transition-transform duration-200 ease-out group-hover:scale-150">
                  R
                </span>
                <span className="inline-block origin-left transition-transform duration-200 ease-out delay-100 group-hover:scale-150">
                  G
                </span>
              </span>
              <span className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-crimson-500 bg-silver-200 px-2.5 py-0.5 text-xs font-semibold text-crimson-900 opacity-0 shadow-[2px_2px_0_#131b2b] transition-opacity duration-200 group-hover:opacity-100">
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
