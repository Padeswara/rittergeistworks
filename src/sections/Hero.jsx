import {
  SiBootstrap,
  SiCss,
  SiHtml5,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiVite,
} from 'react-icons/si'

const innerOrbit = [
  {
    name: 'React',
    angle: 0,
    color: 'text-[#61DAFB]',
    Icon: SiReact,
  },
  {
    name: 'Vite',
    angle: 120,
    color: 'text-[#A855F7]',
    Icon: SiVite,
  },
  {
    name: 'Tailwind CSS',
    angle: 240,
    color: 'text-[#38BDF8]',
    Icon: SiTailwindcss,
  },
]

const outerOrbit = [
  {
    name: 'HTML5',
    angle: 0,
    color: 'text-[#E34F26]',
    Icon: SiHtml5,
  },
  {
    name: 'CSS3',
    angle: 90,
    color: 'text-[#1572B6]',
    Icon: SiCss,
  },
  {
    name: 'JavaScript',
    angle: 180,
    color: 'text-[#F7DF1E]',
    Icon: SiJavascript,
  },
  {
    name: 'Bootstrap',
    angle: 270,
    color: 'text-[#7952B3]',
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
      <div className="group relative flex h-14 w-14 items-center justify-center rounded-2xl border-0 bg-[#141416] shadow-[3px_3px_0_#cb2957] transition-transform duration-300 hover:scale-125 md:h-16 md:w-16">
        <Icon className={`h-7 w-7 md:h-8 md:w-8 ${item.color}`} />
        <span className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-crimson-500 bg-[#141416] px-2 py-0.5 text-[11px] font-semibold text-[#eeeeee] opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100">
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
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-crimson-900 md:text-5xl lg:text-6xl">
            Hi, I&apos;m{' '}
            <span className="inline-block rounded-lg bg-crimson-500 px-2.5 text-[#eeeeee] shadow-[4px_4px_0_var(--shadow-ink)]">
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

        {/* Right: Orbital Stage */}
        <div className="flex items-center justify-center lg:col-span-6">
          <div className="orbit-stage relative flex h-[340px] w-[340px] items-center justify-center md:h-[480px] md:w-[480px]">
            {/* Tactical Anime HUD Corner Reticles */}
            <span aria-hidden="true" className="pointer-events-none absolute top-2 left-2 font-mono text-sm font-bold text-crimson-500">⌜</span>
            <span aria-hidden="true" className="pointer-events-none absolute top-2 right-2 font-mono text-sm font-bold text-crimson-500">⌝</span>
            <span aria-hidden="true" className="pointer-events-none absolute bottom-2 left-2 font-mono text-sm font-bold text-crimson-500">⌞</span>
            <span aria-hidden="true" className="pointer-events-none absolute right-2 bottom-2 font-mono text-sm font-bold text-crimson-500">⌟</span>

            {/* Soft #CB2957 ambient center glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(203,41,87,0.18)_0%,transparent_70%)] md:h-72 md:w-72"
            />

            {/* Orbit guide rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute rounded-full border-2 border-crimson-900/20"
              style={{
                width: 'calc(var(--r-inner) * 2)',
                height: 'calc(var(--r-inner) * 2)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute rounded-full border-2 border-dashed border-crimson-500/50"
              style={{
                width: 'calc(var(--r-outer) * 2)',
                height: 'calc(var(--r-outer) * 2)',
              }}
            />

            {/* Center RG core */}
            <div className="group relative z-10 flex h-20 w-20 cursor-pointer items-center justify-center rounded-2xl border-2 border-crimson-900 bg-crimson-900 shadow-[5px_5px_0_#cb2957] transition-transform duration-300 hover:scale-105 md:h-24 md:w-24">
              <span className="inline-flex items-center font-logo text-2xl font-extrabold tracking-tight text-graphite-900 md:text-3xl">
                <span className="inline-block origin-right transition-transform duration-200 ease-out group-hover:scale-150">
                  R
                </span>
                <span className="inline-block origin-left transition-transform duration-200 ease-out delay-100 group-hover:scale-150">
                  G
                </span>
              </span>
              <span className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-crimson-500 bg-silver-200 px-2.5 py-0.5 text-xs font-semibold text-crimson-900 opacity-0 shadow-[2px_2px_0_#cb2957] transition-opacity duration-200 group-hover:opacity-100">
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
