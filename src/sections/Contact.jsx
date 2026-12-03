import { FaLinkedin } from 'react-icons/fa6'
import { SiDiscord, SiGithub, SiInstagram } from 'react-icons/si'
import { AnimeReveal, SectionTag } from '../components/ui/AnimeReveal'

const socials = [
  {
    name: 'GitHub',
    href: 'https://github.com/Padeswara',
    color: 'text-crimson-900',
    Icon: SiGithub,
  },
  {
    name: 'Discord',
    href: 'https://discord.gg/nx7KrkSXB4',
    color: 'text-[#5865F2]',
    Icon: SiDiscord,
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com/',
    color: 'text-[#E4405F]',
    Icon: SiInstagram,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/padeswarabimata/',
    color: 'text-[#0A66C2]',
    Icon: FaLinkedin,
  },
]

export default function Contact() {
  return (
    <section
      id="contact"
      className="w-full border-t border-crimson-900/25 px-6 py-20 md:px-10 md:py-24"
    >
      <AnimeReveal className="flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
        {/* Left: RG Logo + Heading */}
        <div className="max-w-xl">
          <div className="mb-5 flex items-center gap-3.5">
            <a
              href="#home"
              aria-label="Back to top"
              className="group inline-flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-crimson-900 bg-crimson-900 font-logo text-lg font-extrabold tracking-tight text-graphite-900 shadow-[4px_4px_0_#cb2957] transition-transform duration-200 hover:scale-105"
            >
              <span className="inline-block origin-right transition-transform duration-200 ease-out group-hover:scale-125">
                R
              </span>
              <span className="inline-block origin-left transition-transform duration-200 ease-out delay-75 group-hover:scale-125">
                G
              </span>
            </a>
            <SectionTag title="Get In Touch" />
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-crimson-900 md:text-4xl">
            Let&apos;s build something together.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-crimson-900/80 md:text-base">
            Have a creative web project, interactive experience, or
            collaboration in mind? Connect directly on any of these platforms.
          </p>
        </div>

        {/* Right: Social Icons (GitHub, Discord, Instagram, LinkedIn) */}
        <div className="flex flex-wrap items-center gap-3.5">
          {socials.map(({ name, href, color, Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={name}
              title={name}
              className={`flex h-12 w-12 items-center justify-center rounded-xl border-2 border-crimson-500/70 bg-silver-200 ${color} shadow-[3px_3px_0_#cb2957] transition-all duration-200 hover:-translate-y-0.5 hover:border-crimson-900 hover:bg-crimson-500/20`}
            >
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </div>
      </AnimeReveal>
    </section>
  )
}
