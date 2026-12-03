import { LuGraduationCap } from 'react-icons/lu'
import { AnimeReveal, SectionTag } from '../components/ui/AnimeReveal'

const educations = [
  {
    institution: 'BINUS University (BINUS Online)',
    degree: "Bachelor's Degree, Information Systems",
    period: 'Nov 2024 – Present',
    current: true,
    description:
      'Pursuing an undergraduate degree in Information Systems with a focus on enterprise systems, software engineering, and digital product strategy.',
    tags: ['Information Systems', 'Software Engineering'],
  },
  {
    institution: 'Universitas Brawijaya',
    degree: 'Associate Degree (Diploma), Information Technology',
    period: '2021 – 2024',
    current: false,
    description:
      'Built a strong foundation in web development, user-centered design, database systems, and modern frontend engineering.',
    tags: ['Web Development', 'CSS', 'UI/UX Design'],
  },
  {
    institution: 'SMAN 4 Bogor',
    degree: 'Mathematics and Natural Sciences (MIPA)',
    period: '2018 – 2021',
    current: false,
    description:
      'Completed high school education majoring in Mathematics and Natural Sciences, developing analytical thinking and problem-solving fundamentals.',
    tags: ['Mathematics', 'Natural Sciences'],
  },
]

export default function Education() {
  return (
    <section
      id="education"
      className="w-full border-t border-crimson-900/25 px-6 py-24 md:px-10 md:py-28"
    >
      <AnimeReveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <SectionTag title="Academic Background" />
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-crimson-900 md:text-4xl">
            Education
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-crimson-900/80">
          Academic journey from Mathematics &amp; Natural Sciences to
          Information Technology and Information Systems.
        </p>
      </AnimeReveal>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {educations.map((edu, idx) => (
          <AnimeReveal
            key={edu.institution}
            delay={idx * 90}
            className="h-full"
          >
            <div className="group anime-slash-sweep relative flex h-full flex-col overflow-hidden rounded-2xl border-2 border-crimson-500/70 bg-silver-200 p-6 shadow-[5px_5px_0_#cb2957] transition-all duration-300 hover:-translate-y-1 hover:border-crimson-900">
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-crimson-900/25 bg-graphite-900/75 text-crimson-500">
                  <LuGraduationCap className="h-5 w-5" />
                </span>

                <div className="flex flex-wrap items-center justify-end gap-2">
                  {edu.current && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-crimson-500 px-2.5 py-0.5 text-[10px] font-bold text-[#eeeeee]">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#eeeeee]" />
                      Current
                    </span>
                  )}
                  <span className="rounded-md border border-crimson-900/25 bg-graphite-900/75 px-2.5 py-1 font-mono text-[11px] font-semibold text-crimson-900">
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
                    className="rounded-md border border-crimson-900/30 bg-graphite-900/75 px-2 py-0.5 text-[11px] font-semibold text-crimson-900"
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
