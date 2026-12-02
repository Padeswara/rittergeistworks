import { useState } from 'react'
import { AnimeReveal, SectionTag } from '../components/ui/AnimeReveal'

const stats = [
  { value: '15+', label: 'Public Repos' },
  { value: '03+', label: 'Years Building' },
  { value: '05', label: 'Featured Works' },
]

export default function About() {
  const [avatarErr, setAvatarErr] = useState(false)

  return (
    <section
      id="about"
      className="w-full border-t border-crimson-900/25 px-6 py-24 md:px-10 md:py-32"
    >
      <div className="grid w-full items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left: Profile Card with GitHub Avatar */}
        <AnimeReveal className="lg:col-span-5">
          <div className="group anime-slash-sweep relative aspect-[4/5] w-full overflow-hidden rounded-2xl border-2 border-crimson-500/60 bg-silver-200 shadow-[6px_6px_0_#167d8d] transition-transform duration-300 hover:-translate-y-1">
            <div className="bg-halftone pointer-events-none absolute inset-0 opacity-70" />

            {/* Tactical Corner Brackets */}
            <span className="pointer-events-none absolute top-3 left-3 z-10 h-3 w-3 border-t-2 border-l-2 border-crimson-900 transition-all duration-300 group-hover:border-crimson-500" />
            <span className="pointer-events-none absolute top-3 right-3 z-10 h-3 w-3 border-t-2 border-r-2 border-crimson-900 transition-all duration-300 group-hover:border-crimson-500" />
            <span className="pointer-events-none absolute bottom-3 left-3 z-10 h-3 w-3 border-b-2 border-l-2 border-crimson-900 transition-all duration-300 group-hover:border-crimson-500" />
            <span className="pointer-events-none absolute right-3 bottom-3 z-10 h-3 w-3 border-r-2 border-b-2 border-crimson-900 transition-all duration-300 group-hover:border-crimson-500" />

            <span className="pointer-events-none absolute top-3.5 left-8 z-10 font-mono text-[10px] font-bold tracking-widest text-crimson-900/80">
              PROFILE // RG-01
            </span>

            {!avatarErr ? (
              <div className="relative flex h-full w-full flex-col items-center justify-center p-8 text-center">
                <img
                  src="https://avatars.githubusercontent.com/u/119842555?v=4"
                  alt="Muhammad Padeswara Bimata Agung"
                  loading="lazy"
                  onError={() => setAvatarErr(true)}
                  className="h-44 w-44 rounded-2xl border-2 border-crimson-900 object-cover shadow-[5px_5px_0_#071b2b] transition-transform duration-300 group-hover:scale-105 md:h-52 md:w-52"
                />
                <span className="mt-5 font-logo text-lg font-extrabold text-crimson-900">
                  Rittergeist.
                </span>
                <span className="mt-1 font-mono text-xs text-crimson-900/70">
                  @Padeswara &bull; KG Media
                </span>
              </div>
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <div className="mb-3 h-16 w-16 rounded-full border-2 border-crimson-900 bg-crimson-500/80" />
                <span className="text-sm font-semibold text-crimson-900">
                  Padeswara Bima
                </span>
              </div>
            )}
          </div>
        </AnimeReveal>

        {/* Right: Real Bio */}
        <AnimeReveal delay={120} className="lg:col-span-7">
          <SectionTag index="01" title="About Me" />

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-crimson-900 md:text-4xl">
            Muhammad Padeswara Bimata Agung
          </h2>
          <p className="mt-1 text-base font-semibold text-crimson-500">
            UI Engineer at KG Media (Kompas Gramedia Media)
          </p>

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-crimson-900/80 md:text-base">
            <p>
              I&apos;m a UI Engineer and frontend developer with a background in
              Information Technology from{' '}
              <span className="font-semibold text-crimson-900">
                Universitas Brawijaya
              </span>{' '}
              and a strong foundation in User-Centered Design (UI/UX). At{' '}
              <span className="font-semibold text-crimson-900">
                KG Media (Kompas Gramedia)
              </span>
              , I craft interactive multimedia web experiences and special
              digital stories.
            </p>
            <p>
              Outside of editorial web engineering, I build personal creative
              tools, productivity web apps, and browser games under{' '}
              <span className="font-semibold text-crimson-900">
                Rittergeistworks
              </span>{' '}
              using React, Vite, Tailwind CSS, JavaScript, and Supabase.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-crimson-900/25 pt-8 sm:gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border-2 border-crimson-500/50 bg-silver-200 p-4 shadow-[4px_4px_0_#167d8d]"
              >
                <p className="font-logo text-2xl font-extrabold text-crimson-900 md:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-medium text-crimson-900/75 md:text-sm">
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
