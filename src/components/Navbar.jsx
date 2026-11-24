import { useState } from 'react'
import { LuMenu, LuX } from 'react-icons/lu'
import { SiDiscord, SiGithub } from 'react-icons/si'
import { Link } from 'react-router-dom'

const navLinks = [
  { label: 'Home', to: '/#home' },
  { label: 'About', to: '/#about' },
  { label: 'Work', to: '/#work' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-graphite-900/80 backdrop-blur-md">
      <nav className="flex w-full items-center justify-between px-6 py-4 md:px-10">
        {/* Left: Logo + Menu */}
        <div className="flex items-center gap-10">
          <Link
            to="/#home"
            aria-label="RG Home"
            className="group inline-flex items-center font-logo text-2xl font-extrabold tracking-tight text-white"
          >
            <span className="inline-block origin-right transition-transform duration-200 ease-out group-hover:scale-150">
              R
            </span>
            <span className="inline-block origin-left transition-transform duration-200 ease-out delay-100 group-hover:scale-150">
              G
            </span>
          </Link>

          <ul className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.to}
                  className="text-sm font-normal text-zinc-400 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: GitHub, Discord, Contact Button */}
        <div className="hidden items-center gap-4 md:flex">
          <a
            href="https://github.com/Padeswara"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="rounded-md p-2 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            <SiGithub className="h-5 w-5" />
          </a>

          <a
            href="https://discord.gg/nx7KrkSXB4"
            target="_blank"
            rel="noreferrer"
            aria-label="Discord"
            className="rounded-md p-2 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            <SiDiscord className="h-5 w-5" />
          </a>

          <Link
            to="/#contact"
            className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-graphite-900 transition-colors hover:bg-zinc-200"
          >
            Contact
          </Link>
        </div>

        {/* Mobile menu button with morph animation */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg p-2 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white md:hidden"
        >
          <span className="sr-only">Toggle navigation</span>
          <LuMenu
            className={`absolute h-5 w-5 transition-all duration-300 ${
              menuOpen
                ? 'rotate-90 scale-75 opacity-0'
                : 'rotate-0 scale-100 opacity-100'
            }`}
          />
          <LuX
            className={`absolute h-5 w-5 transition-all duration-300 ${
              menuOpen
                ? 'rotate-0 scale-100 opacity-100'
                : '-rotate-90 scale-75 opacity-0'
            }`}
          />
        </button>
      </nav>

      {/* Mobile dropdown with smooth accordion & staggered item animation */}
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out md:hidden ${
          menuOpen
            ? 'grid-rows-[1fr] border-t border-white/10 opacity-100'
            : 'pointer-events-none grid-rows-[0fr] border-t border-transparent opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="space-y-3 px-6 py-4">
            <ul className="space-y-1">
              {navLinks.map((link, idx) => (
                <li
                  key={link.label}
                  className={`transition-all duration-300 ease-out ${
                    menuOpen
                      ? 'translate-y-0 opacity-100'
                      : '-translate-y-2 opacity-0'
                  }`}
                  style={{
                    transitionDelay: menuOpen ? `${idx * 45 + 50}ms` : '0ms',
                  }}
                >
                  <Link
                    to={link.to}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm text-zinc-400 transition-colors hover:bg-white/5 hover:text-white active:bg-white/10"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div
              className={`flex items-center justify-between border-t border-white/10 pt-3 transition-all duration-300 ease-out ${
                menuOpen
                  ? 'translate-y-0 opacity-100'
                  : '-translate-y-2 opacity-0'
              }`}
              style={{
                transitionDelay: menuOpen
                  ? `${navLinks.length * 45 + 60}ms`
                  : '0ms',
              }}
            >
              <div className="flex items-center gap-3">
                <a
                  href="https://github.com/Padeswara"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="rounded-xl border border-white/10 bg-white/[0.04] p-2 text-zinc-400 transition-colors hover:border-white/20 hover:text-white"
                >
                  <SiGithub className="h-5 w-5" />
                </a>
                <a
                  href="https://discord.gg/nx7KrkSXB4"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Discord"
                  className="rounded-xl border border-white/10 bg-white/[0.04] p-2 text-zinc-400 transition-colors hover:border-white/20 hover:text-white"
                >
                  <SiDiscord className="h-5 w-5" />
                </a>
              </div>
              <Link
                to="/#contact"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-graphite-900 transition-colors hover:bg-zinc-200"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
