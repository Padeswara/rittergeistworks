import { LuGraduationCap } from 'react-icons/lu'
import { AnimeReveal, SectionTag } from '../components/ui/AnimeReveal'

const educations = [
  {
    institution: 'BINUS University (BINUS Online)',
    degree: "Bachelor's Degree, Information Systems",
    period: 'Nov 2024 – Present',
    current: true,
    description:
      'Pursuing an undergraduate degree in Information Systems alongside full-time frontend engineering work.',
    tags: ['Information Systems', 'Software Engineering'],
  },
  {
    institution: 'Universitas Brawijaya',
    degree: 'Associate Degree (Diploma), Information Technology',
    period: '2021 – 2024',
    current: false,
    description:
      'Focused on web development, user-centered UI/UX design, databases, and frontend fundamentals.',
    tags: ['Web Development', 'CSS', 'UI/UX Design'],
  },
  {
    institution: 'SMAN 4 Bogor',
    degree: 'Mathematics and Natural Sciences (MIPA)',
    period: '2018 – 2021',
    current: false,
    description:
      'High school major in Mathematics and Natural Sciences.',
    tags: ['Mathematics', 'Natural Sciences'],
  },
]

export default function Education() {
  return (
    <section
      id="education"
      className="w-full border-t border-crimson-900/15 px-6 py-24 md:px-10 md:py-28"
    >
      <AnimeReveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <SectionTag title="Education" />
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-crimson-900 md:text-4xl">
            Academic Background
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-crimson-900/75">
          From Mathematics &amp; Natural Sciences to Information Technology and
          Information Systems.
        </p>
      </AnimeReveal>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {educations.map((edu, idx) => (
          <AnimeReveal
            key={edu.institution}
            delay={idx * 70}
            className="h-full"
          >
            <div className="surface-card group anime-slash-sweep relative flex h-full flex-col overflow-hidden rounded-none border border-crimson-900/15 bg-silver-200 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-crimson-500/70">
              {/* Corner Brackets on Hover */}
              <span className="pointer-events-none absolute top-2.5 left-2.5 z-10 h-2.5 w-2.5 border-t-2 border-l-2 border-transparent transition-all duration-300 group-hover:border-crimson-500" />
              <span className="pointer-events-none absolute top-2.5 right-2.5 z-10 h-2.5 w-2.5 border-t-2 border-r-2 border-transparent transition-all duration-300 group-hover:border-crimson-500" />
              <span className="pointer-events-none absolute bottom-2.5 left-2.5 z-10 h-2.5 w-2.5 border-b-2 border-l-2 border-transparent transition-all duration-300 group-hover:border-crimson-500" />
              <span className="pointer-events-none absolute right-2.5 bottom-2.5 z-10 h-2.5 w-2.5 border-r-2 border-b-2 border-transparent transition-all duration-300 group-hover:border-crimson-500" />
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-crimson-900/15 bg-graphite-900/75 text-crimson-500">
                  <LuGraduationCap className="h-5 w-5" />
                </span>

                <div className="flex flex-wrap items-center justify-end gap-2">
                  {edu.current && (
                    <span className="rounded-full bg-crimson-500 px-2.5 py-0.5 text-[10px] font-bold text-[#eeeeee]">
                      Current
                    </span>
                  )}
                  <span className="rounded-md border border-crimson-900/15 bg-graphite-900/75 px-2.5 py-1 font-mono text-[11px] font-medium text-crimson-900/85">
                    {edu.period}
                  </span>
                </div>
              </div>

              <h3 className="mt-5 text-lg font-bold tracking-tight text-crimson-900">
                {edu.institution}
              </h3>
              <p className="mt-1 text-sm font-semibold text-crimson-500">
                {edu.degree}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-crimson-900/80">
                {edu.description}
              </p>

              <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                {edu.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-none border border-crimson-900/30 bg-graphite-900/75 px-2 py-0.5 text-[11px] font-semibold text-crimson-900"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </AnimeReveal>
        ))}
      </div>
    </section>
  )
}
