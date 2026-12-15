import { FaLinkedin } from 'react-icons/fa6'
import { SiDiscord, SiGithub, SiInstagram } from 'react-icons/si'
import { Link } from 'react-router-dom'

const socials = [
  {
    name: 'GitHub',
    href: 'https://github.com/Padeswara',
    color: 'text-crimson-900',
    brandColor: '#cb2957',
    brandGlow: 'rgba(203, 41, 87, 0.5)',
    brandRing: 'rgba(203, 41, 87, 0.22)',
    Icon: SiGithub,
  },
  {
    name: 'Discord',
    href: 'https://discord.gg/nx7KrkSXB4',
    color: 'text-[#5865F2]',
    brandColor: '#5865F2',
    brandGlow: 'rgba(88, 101, 242, 0.55)',
    brandRing: 'rgba(88, 101, 242, 0.24)',
    Icon: SiDiscord,
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com/',
    color: 'text-[#E4405F]',
    brandColor: '#E4405F',
    brandGlow: 'rgba(228, 64, 95, 0.55)',
    brandRing: 'rgba(228, 64, 95, 0.24)',
    Icon: SiInstagram,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/padeswarabimata/',
    color: 'text-[#0A66C2]',
    brandColor: '#0A66C2',
    brandGlow: 'rgba(10, 102, 194, 0.55)',
    brandRing: 'rgba(10, 102, 194, 0.24)',
    Icon: FaLinkedin,
  },
]

export default function Footer() {
  return (
    <footer
      id="contact"
      className="w-full border-t border-crimson-900/25 bg-silver-200/75 px-6 py-12 md:px-10"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-start">
          {/* Left: RG Logo matching Navbar */}
          <div>
            <Link
              to="/#home"
              aria-label="RG Home"
              className="group inline-flex items-center font-logo text-2xl font-extrabold tracking-tight text-crimson-900"
            >
              <span className="inline-block origin-right transition-transform duration-200 ease-out group-hover:scale-150">
                R
              </span>
              <span className="inline-block origin-left text-crimson-500 transition-transform duration-200 ease-out delay-100 group-hover:scale-150">
                G
              </span>
            </Link>
          </div>

          {/* Right: Copy on top, Social Icons below */}
          <div className="max-w-xl lg:text-right">
            <h2 className="text-2xl font-bold tracking-tight text-crimson-900 md:text-3xl">
              Let&apos;s build something together.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-crimson-900/80 md:text-base">
              Have a creative web project, interactive experience, or
              collaboration in mind? Connect directly on any of these platforms.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 lg:justify-end">
              {socials.map(
                ({
                  name,
                  href,
                  color,
                  brandColor,
                  brandGlow,
                  brandRing,
                  Icon,
                }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={name}
                    style={{
                      '--brand-color': brandColor,
                      '--brand-glow': brandGlow,
                      '--brand-ring': brandRing,
                    }}
                    className={`social-liquid group relative flex h-12 w-12 items-center justify-center rounded-xl border border-crimson-900/15 bg-graphite-900 ${color}`}
                  >
                    <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
                      <span className="social-liquid-wave" />
                    </span>
                    <Icon className="relative z-10 h-5 w-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-125 group-hover:-rotate-12" />
                    <span className="pointer-events-none absolute -top-9 left-1/2 z-20 -translate-x-1/2 translate-y-2 whitespace-nowrap rounded-md bg-[#18191d] px-2 py-0.5 text-[11px] font-semibold text-[#eeeeee] opacity-0 shadow-md transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100">
                      {name}
                    </span>
                  </a>
                ),
              )}
            </div>
          </div>
        </div>

        <p className="border-t border-crimson-900/15 pt-6 text-center text-sm font-medium text-crimson-900/80">
          &copy; 2026 Rittergeistworks by Padeswaraa. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
