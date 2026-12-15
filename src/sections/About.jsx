import { useState } from 'react'
import { AnimeReveal, SectionTag } from '../components/ui/AnimeReveal'
import { projects } from '../data/projects'

const stats = [
  { value: '15+', label: 'Public Repos' },
  { value: '3+', label: 'Years Building' },
  { value: String(projects.length), label: 'Featured Projects' },
]

export default function About() {
  const [avatarErr, setAvatarErr] = useState(false)

  return (
    <section
      id="about"
      className="w-full border-t border-crimson-900/15 px-6 py-24 md:px-10 md:py-28"
    >
      <div className="grid w-full items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left: Profile Card with GitHub Avatar */}
        <AnimeReveal className="lg:col-span-5">
          <div className="surface-card group anime-slash-sweep relative aspect-[4/5] w-full overflow-hidden rounded-none border border-crimson-900/15 bg-silver-200 transition-colors duration-200 hover:border-crimson-500/70">
            {/* Corner Brackets on Hover */}
            <span className="pointer-events-none absolute top-3 left-3 z-10 h-3 w-3 border-t-2 border-l-2 border-crimson-900/40 transition-all duration-300 group-hover:border-crimson-500" />
            <span className="pointer-events-none absolute top-3 right-3 z-10 h-3 w-3 border-t-2 border-r-2 border-crimson-900/40 transition-all duration-300 group-hover:border-crimson-500" />
            <span className="pointer-events-none absolute bottom-3 left-3 z-10 h-3 w-3 border-b-2 border-l-2 border-crimson-900/40 transition-all duration-300 group-hover:border-crimson-500" />
            <span className="pointer-events-none absolute right-3 bottom-3 z-10 h-3 w-3 border-r-2 border-b-2 border-crimson-900/40 transition-all duration-300 group-hover:border-crimson-500" />
            {!avatarErr ? (
              <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                <img
                  src="https://avatars.githubusercontent.com/u/119842555?v=4"
                  alt="Muhammad Padeswara Bimata Agung"
                  loading="lazy"
                  onError={() => setAvatarErr(true)}
                  className="h-44 w-44 rounded-none border border-crimson-900/20 object-cover transition-transform duration-300 group-hover:scale-[1.03] md:h-52 md:w-52"
                />
                <span className="mt-5 font-logo text-lg font-extrabold text-crimson-900">
                  Rittergeist.
                </span>
                <span className="mt-1 font-mono text-xs text-crimson-900/65">
                  @Padeswara &bull; KG Media
                </span>
              </div>
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <div className="mb-3 h-16 w-16 rounded-full bg-crimson-500" />
                <span className="text-sm font-semibold text-crimson-900">
                  Padeswara Bima
                </span>
              </div>
            )}
          </div>
        </AnimeReveal>

        {/* Right: Bio */}
        <AnimeReveal delay={100} className="lg:col-span-7">
          <SectionTag title="About Me" />

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-crimson-900 md:text-4xl">
            Muhammad Padeswara Bimata Agung
          </h2>
          <p className="mt-2 inline-block border-b-2 border-crimson-500 pb-0.5 text-base font-semibold text-crimson-900/90">
            Frontend Developer
          </p>

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-crimson-900/80 md:text-base">
            <p>
              Creative Frontend Developer at{' '}
              <span className="font-semibold text-crimson-900">KG Media</span>{' '}
              with an Information Technology background. I bridge the gap between
              concept and code, turning ideas into intuitive user flows,
              responsive landing pages, and interactive web products.
            </p>
            <p>
              Experienced in building dynamic web experiences using{' '}
              <span className="font-semibold text-crimson-900">
                React, Tailwind CSS, Vite, and modern JavaScript
              </span>
              , with a strong focus on design craftsmanship and user engagement.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-crimson-900/15 pt-8 sm:gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="surface-card rounded-none border border-crimson-900/15 bg-silver-200 p-4"
              >
                <p className="font-logo text-2xl font-extrabold text-crimson-900 md:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-medium text-crimson-900/70 md:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </AnimeReveal>
      </div>
    </section>
  )
}
