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

const innerOrbit = [
  {
    name: 'React',
    angle: 0,
    color: 'text-[#61DAFB]',
    Icon: SiReact,
  },
  {
    name: 'Vite',
    angle: 72,
    color: 'text-[#A855F7]',
    Icon: SiVite,
  },
  {
    name: 'Tailwind CSS',
    angle: 144,
    color: 'text-[#38BDF8]',
    Icon: SiTailwindcss,
  },
  {
    name: 'Figma',
    angle: 216,
    color: 'text-[#F24E1E]',
    Icon: SiFigma,
  },
  {
    name: 'Supabase',
    angle: 288,
    color: 'text-[#3ECF8E]',
    Icon: SiSupabase,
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
    angle: 51.4,
    color: 'text-[#1572B6]',
    Icon: SiCss,
  },
  {
    name: 'JavaScript',
    angle: 102.8,
    color: 'text-[#F7DF1E]',
    Icon: SiJavascript,
  },
  {
    name: 'Bootstrap',
    angle: 154.3,
    color: 'text-[#7952B3]',
    Icon: SiBootstrap,
  },
  {
    name: 'Laravel',
    angle: 205.7,
    color: 'text-[#FF2D20]',
    Icon: SiLaravel,
  },
  {
    name: 'CodeIgniter',
    angle: 257.1,
    color: 'text-[#EF4223]',
    Icon: SiCodeigniter,
  },
  {
    name: 'Flutter',
    angle: 308.6,
    color: 'text-[#42A5F5]',
    Icon: SiFlutter,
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
      <div className="group relative flex h-14 w-14 items-center justify-center rounded-2xl border border-crimson-900/15 bg-[#141416] shadow-md transition-transform duration-300 hover:scale-125 md:h-16 md:w-16">
        <Icon className={`h-7 w-7 md:h-8 md:w-8 ${item.color}`} />
        <span className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#141416] px-2 py-0.5 text-[11px] font-medium text-[#eeeeee] opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100">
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

        {/* Right: Orbital Stage */}
        <div className="flex items-center justify-center lg:col-span-6">
          <div className="orbit-stage relative flex h-[340px] w-[340px] items-center justify-center md:h-[480px] md:w-[480px]">
            {/* Soft #CB2957 ambient center glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(203,41,87,0.16)_0%,transparent_70%)] md:h-72 md:w-72"
            />

            {/* Orbit guide rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute rounded-full border border-crimson-900/15"
              style={{
                width: 'calc(var(--r-inner) * 2)',
                height: 'calc(var(--r-inner) * 2)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute rounded-full border border-dashed border-crimson-500/40"
              style={{
                width: 'calc(var(--r-outer) * 2)',
                height: 'calc(var(--r-outer) * 2)',
              }}
            />

            {/* Center RG core matching Navbar logo */}
            <div className="group relative z-10 flex cursor-pointer items-center justify-center">
              <span className="inline-flex items-center font-logo text-3xl font-extrabold tracking-tight text-crimson-900 md:text-4xl">
                <span className="inline-block origin-right transition-transform duration-200 ease-out group-hover:scale-150">
                  R
                </span>
                <span className="inline-block origin-left text-crimson-500 transition-transform duration-200 ease-out delay-100 group-hover:scale-150">
                  G
                </span>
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
