import { useEffect, useRef, useState } from 'react'
import { LuBriefcase, LuMapPin } from 'react-icons/lu'
import { AnimeReveal, SectionTag } from '../components/ui/AnimeReveal'

const experiences = [
  {
    role: 'Creative Front End',
    company: 'KG Media Indonesia',
    type: 'Full-time',
    period: 'Jun 2025 – Present',
    shortPeriod: '2025 – Now',
    location: 'Jakarta, Indonesia • On-site',
    current: true,
    highlights: [
      'Developed visually appealing and interactive websites, campaign landing pages, and dedicated sub-channels (sub-kanal) for KG Media Indonesia and Kompas.com using HTML, CSS, JavaScript, Bootstrap, and Tailwind CSS, significantly enhancing user engagement. Also designed and built cross-device digital ad inventories and interactive display banners ensuring fast load times.',
      'Engineered browser-based mini-games for gamified marketing campaigns backed by UX and gameplay research to refine mechanics, animations, and user flows. Translated storyboards into AI-generated animated videos and collaborated with creative marketing to align interactive web assets with brand strategies and drive site traffic.',
    ],
    skills: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    role: 'Information Technology Developer',
    company: 'PT PLN Enjiniring',
    type: 'Internship',
    period: 'Feb 2025 – Apr 2025',
    shortPeriod: 'Feb 2025',
    location: 'Jakarta, Indonesia • On-site',
    current: false,
    highlights: [
      'Developed the Digital Visitor IT website interface using CodeIgniter 3 and Bootstrap 5 to enhance user experience, while redesigning the MATE PLN Enjiniring application interface with Flutter to improve accessibility and engagement. Collaborated with cross-functional teams to ensure seamless integration of new features.',
    ],
    skills: ['CodeIgniter 3', 'Bootstrap 5', 'Flutter'],
  },
  {
    role: 'Information Technology Developer',
    company: 'PT PLN Enjiniring',
    type: 'Internship',
    period: 'Oct 2023 – Dec 2023',
    shortPeriod: 'Oct 2023',
    location: 'Jakarta, Indonesia • On-site',
    current: false,
    highlights: [
      'Maintained and optimized the internal website using Laravel to enhance user experience and functionality. Set up a mini server for the internal IT team and installed and configured employee applications, improving operational efficiency and seamless access to daily tools and resources.',
    ],
    skills: ['Laravel', 'Web Development', 'IT Operations'],
  },
  {
    role: 'Frontend Developer',
    company: 'CyberLabs Official',
    type: 'Internship',
    period: 'Feb 2023 – Aug 2023',
    shortPeriod: 'Feb 2023',
    location: 'Bandung, Indonesia • Hybrid',
    current: false,
    highlights: [
      'Redesigned and redeveloped the HydroMarket website using Laravel and Bootstrap to create a modern, responsive UI/UX that significantly improved site engagement. Designed UI/UX prototypes in Figma to facilitate a streamlined development process.',
    ],
    skills: ['Laravel', 'Bootstrap', 'Figma'],
  },
]

function MobileExperienceCard({ item }) {
  return (
    <div className="surface-card anime-slash-sweep relative overflow-hidden rounded-none border border-crimson-900/15 bg-silver-200 p-6">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-bold text-crimson-900">{item.role}</h3>
            {item.current && (
              <span className="inline-flex items-center gap-1 rounded-none bg-crimson-500 px-2 py-0.5 text-[10px] font-bold text-[#eeeeee]">
                Current
              </span>
            )}
          </div>
          <p className="mt-1 text-sm font-semibold text-crimson-500">
            {item.company} &bull; {item.type}
          </p>
        </div>
        <span className="rounded-none border border-crimson-900/25 bg-graphite-900/70 px-2.5 py-1 font-mono text-[11px] font-semibold text-crimson-900">
          {item.period}
        </span>
      </div>

      <p className="mt-2 flex items-center gap-1.5 text-xs text-crimson-900/65">
        <LuMapPin className="h-3.5 w-3.5 shrink-0" />
        <span>{item.location}</span>
      </p>

      <div className="mt-4 space-y-3 border-t border-crimson-900/15 pt-4">
        {item.highlights.map((paragraph) => (
          <p
            key={paragraph}
            className="text-sm leading-relaxed text-crimson-900/85"
          >
            {paragraph}
          </p>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {item.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-none border border-crimson-900/30 bg-graphite-900/75 px-2 py-0.5 text-xs font-semibold text-crimson-900"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Experience() {
  const trackRef = useRef(null)
  const progressBarRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    let rafId = null

    const updateFromScroll = () => {
      rafId = null
      const track = trackRef.current
      if (!track || window.innerWidth < 1024) return

      const rect = track.getBoundingClientRect()
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight)
      const passed = Math.min(scrollable, Math.max(0, -rect.top + 73))
      const ratio = passed / scrollable

      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${Math.round(ratio * 100)}%`
      }

      const nextIdx = Math.min(
        experiences.length - 1,
        Math.floor(ratio * experiences.length),
      )
      setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx))
    }

    const onScroll = () => {
      if (rafId !== null) return
      rafId = requestAnimationFrame(updateFromScroll)
    }

    updateFromScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [])

  const scrollToStep = (idx) => {
    const track = trackRef.current
    if (!track) return
    const scrollable = Math.max(1, track.offsetHeight - window.innerHeight)
    const stepRatio = (idx + 0.15) / experiences.length
    const trackTop = window.scrollY + track.getBoundingClientRect().top - 73
    const target = trackTop + stepRatio * scrollable
    window.scrollTo({ top: target, behavior: 'smooth' })
  }

  const activeItem = experiences[activeIndex]

  return (
    <section
      id="experience"
      className="w-full border-t border-crimson-900/25 px-6 py-20 [content-visibility:visible] md:px-10 lg:py-0"
    >
      {/* Mobile & Tablet (< lg): Clean Stacked Timeline */}
      <div className="lg:hidden">
        <AnimeReveal>
          <SectionTag title="Career Path" />
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-crimson-900">
            Work Experience
          </h2>
        </AnimeReveal>

        <div className="relative mt-10 space-y-6 border-l-2 border-crimson-500/40 pl-6">
          {experiences.map((item, idx) => (
            <AnimeReveal
              key={`${item.company}-${item.period}`}
              delay={idx * 70}
              className="relative"
            >
              <span
                aria-hidden="true"
                className={`absolute top-6 -left-[31px] h-3.5 w-3.5 rounded-full border-2 border-crimson-900 ${
                  item.current ? 'bg-crimson-500' : 'bg-graphite-900'
                }`}
              />
              <MobileExperienceCard item={item} />
            </AnimeReveal>
          ))}
        </div>
      </div>

      {/* Desktop (lg+): Pinned Scroll + Horizontal Stepper + Asymmetric Split */}
      <div ref={trackRef} className="relative hidden lg:block lg:h-[400vh]">
        <div className="sticky top-[73px] flex h-[calc(100vh-73px)] flex-col justify-center overflow-hidden py-10">
          {/* Top Header & Horizontal Progress Stepper */}
          <div className="flex flex-col gap-6 border-b border-crimson-900/15 pb-8">
            <div className="flex items-end justify-between gap-6">
              <div>
                <SectionTag title="Career Path" />
                <h2 className="mt-2 text-4xl font-bold tracking-tight text-crimson-900">
                  Work Experience
                </h2>
              </div>
              <span className="font-mono text-xs font-medium text-crimson-900/55">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(experiences.length).padStart(2, '0')}
              </span>
            </div>

            {/* Horizontal Timeline Bar */}
            <div className="relative pt-4">
              <div
                aria-hidden="true"
                className="absolute top-[22px] right-0 left-0 h-[2px] bg-crimson-900/15"
              />
              <div
                ref={progressBarRef}
                aria-hidden="true"
                style={{ width: '0%' }}
                className="absolute top-[22px] left-0 h-[2px] bg-crimson-500 transition-[width] duration-150 ease-out"
              />

              <div className="grid grid-cols-4 gap-4">
                {experiences.map((item, idx) => {
                  const isActive = idx === activeIndex
                  const isPassed = idx < activeIndex
                  return (
                    <button
                      key={`${item.company}-${item.period}`}
                      type="button"
                      onClick={() => scrollToStep(idx)}
                      className="group relative cursor-pointer pt-5 text-left"
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute top-0 left-0 h-3.5 w-3.5 rounded-full border-2 transition-all duration-300 ${
                          isActive
                            ? 'scale-125 border-crimson-900 bg-crimson-500 shadow-[0_0_0_4px_rgba(203,41,87,0.2)]'
                            : isPassed
                              ? 'border-crimson-500 bg-crimson-500'
                              : 'border-crimson-900/40 bg-graphite-900 group-hover:border-crimson-900'
                        }`}
                      />
                      <span
                        className={`block font-mono text-[11px] font-semibold transition-colors ${
                          isActive
                            ? 'text-crimson-500'
                            : 'text-crimson-900/55 group-hover:text-crimson-900/80'
                        }`}
                      >
                        {item.shortPeriod}
                      </span>
                      <span
                        className={`mt-0.5 block truncate text-sm font-bold transition-colors ${
                          isActive
                            ? 'text-crimson-900'
                            : 'text-crimson-900/50 group-hover:text-crimson-900/85'
                        }`}
                      >
                        {item.company}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Bottom Asymmetric Reveal Stage */}
          <div
            key={activeIndex}
            className="mt-10 grid h-[350px] animate-[fadeSlideUp_0.4s_cubic-bezier(0.22,1,0.36,1)_both] items-start gap-10 lg:grid-cols-12"
          >
            {/* Left Identity Column */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="font-logo text-5xl font-extrabold leading-none text-crimson-500">
                  {String(activeIndex + 1).padStart(2, '0')}
                </span>
                {activeItem.current && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-crimson-500 bg-crimson-500 px-3 py-1 text-xs font-bold text-[#eeeeee]">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#eeeeee]" />
                    Current Role
                  </span>
                )}
              </div>

              <h3 className="mt-5 text-3xl font-bold tracking-tight text-crimson-900">
                {activeItem.role}
              </h3>

              <p className="mt-2 flex items-center gap-2 text-base font-semibold text-crimson-500">
                <LuBriefcase className="h-4 w-4 shrink-0" />
                <span>
                  {activeItem.company} &bull; {activeItem.type}
                </span>
              </p>

              <div className="mt-4 space-y-1.5 text-xs font-medium text-crimson-900/70">
                <p className="font-mono font-semibold text-crimson-900">
                  {activeItem.period}
                </p>
                <p className="flex items-center gap-1.5">
                  <LuMapPin className="h-3.5 w-3.5 shrink-0" />
                  <span>{activeItem.location}</span>
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {activeItem.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-none border border-crimson-900/30 bg-silver-200 px-2.5 py-1 text-xs font-semibold text-crimson-900"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Contributions Card */}
            <div className="lg:col-span-7">
              <div className="surface-card group anime-slash-sweep relative rounded-none border border-crimson-900/20 bg-silver-200 shadow-[5px_5px_0_#cb2957] transition-colors duration-200 hover:border-crimson-500/70">
                {/* Corner Brackets (always visible) */}
                <span className="pointer-events-none absolute top-2.5 left-2.5 z-10 h-2.5 w-2.5 border-t-2 border-l-2 border-crimson-500/75 transition-colors duration-300 group-hover:border-crimson-500" />
                <span className="pointer-events-none absolute top-2.5 right-2.5 z-10 h-2.5 w-2.5 border-t-2 border-r-2 border-crimson-500/75 transition-colors duration-300 group-hover:border-crimson-500" />
                <span className="pointer-events-none absolute bottom-2.5 left-2.5 z-10 h-2.5 w-2.5 border-b-2 border-l-2 border-crimson-500/75 transition-colors duration-300 group-hover:border-crimson-500" />
                <span className="pointer-events-none absolute right-2.5 bottom-2.5 z-10 h-2.5 w-2.5 border-r-2 border-b-2 border-crimson-500/75 transition-colors duration-300 group-hover:border-crimson-500" />

                <div className="flex h-[340px] flex-col p-8">
                  <p className="font-mono text-xs font-semibold tracking-wider text-crimson-500 uppercase">
                    Key Contributions
                  </p>
                  <div className="relative mt-5 min-h-0 flex-1">
                    <div
                      data-lenis-prevent
                      className="custom-scrollbar max-h-[240px] space-y-4 overflow-y-auto overscroll-contain pr-2 pb-8"
                    >
                      {activeItem.highlights.map((paragraph) => (
                        <p
                          key={paragraph}
                          className="text-base leading-relaxed text-crimson-900/85"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute right-0 bottom-0 left-0 h-12 bg-gradient-to-t from-silver-200 via-silver-200/80 to-transparent"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
