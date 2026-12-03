import { useState } from 'react'
import { LuMenu, LuMoon, LuSun, LuX } from 'react-icons/lu'
import { SiGithub } from 'react-icons/si'
import { Link } from 'react-router-dom'

const navLinks = [
  { label: 'Home', to: '/#home' },
  { label: 'About', to: '/#about' },
  { label: 'Work', to: '/#work' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : false,
  )

  const toggleTheme = () => {
    const next = !isDark
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
    setIsDark(next)
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-crimson-900/25 bg-graphite-900/90 backdrop-blur-md">
      <nav className="relative flex w-full items-center justify-between px-6 py-4 md:px-10">
        {/* Left: Logo */}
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

        {/* Center: Desktop Menu */}
        <ul className="hidden items-center gap-7 md:absolute md:left-1/2 md:flex md:-translate-x-1/2">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link
                to={link.to}
                className="group relative py-1 text-sm font-medium text-crimson-900/75 transition-colors hover:text-crimson-900"
              >
                {link.label}
                <span className="pointer-events-none absolute right-0 -bottom-0.5 left-0 h-[2px] origin-left scale-x-0 bg-crimson-500 transition-transform duration-300 ease-out group-hover:scale-x-100" />
              </Link>
            </li>
          ))}
        </ul>

        {/* Right: Theme Toggle, GitHub, Contact Button */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="cursor-pointer rounded-md p-2 text-crimson-900/75 transition-colors hover:bg-silver-200 hover:text-crimson-900"
          >
            {isDark ? (
              <LuSun className="h-5 w-5" />
            ) : (
              <LuMoon className="h-5 w-5" />
            )}
          </button>

          <a
            href="https://github.com/Padeswara"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="rounded-md p-2 text-crimson-900/75 transition-colors hover:bg-silver-200 hover:text-crimson-900"
          >
            <SiGithub className="h-5 w-5" />
          </a>

          <Link
            to="/#contact"
            className="btn-anime rounded-lg border border-crimson-900 bg-crimson-900 px-4 py-2 text-sm font-semibold text-graphite-900 hover:border-crimson-500 hover:bg-crimson-500 hover:text-[#eeeeee]"
          >
            Contact
          </Link>
        </div>

        {/* Mobile actions: Theme Toggle + Hamburger */}
        <div className="flex items-center gap-1 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg p-2 text-crimson-900 transition-colors hover:bg-silver-200"
          >
            {isDark ? (
              <LuSun className="h-5 w-5" />
            ) : (
              <LuMoon className="h-5 w-5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg p-2 text-crimson-900 transition-colors hover:bg-silver-200"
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
        </div>
      </nav>

      {/* Mobile dropdown with smooth accordion & staggered item animation */}
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out md:hidden ${
          menuOpen
            ? 'grid-rows-[1fr] border-t border-crimson-900/20 opacity-100'
            : 'pointer-events-none grid-rows-[0fr] border-t border-transparent opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="space-y-3 bg-silver-200/70 px-6 py-4">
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
                    className="block rounded-lg px-3 py-2 text-sm font-medium text-crimson-900/80 transition-colors hover:bg-silver-200 hover:text-crimson-900"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div
              className={`flex items-center justify-between border-t border-crimson-900/20 pt-3 transition-all duration-300 ease-out ${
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
                  className="rounded-xl border border-crimson-900/25 bg-graphite-900/60 p-2 text-crimson-900 transition-colors hover:bg-crimson-500 hover:text-[#eeeeee]"
                >
                  <SiGithub className="h-5 w-5" />
                </a>
              </div>
              <Link
                to="/#contact"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg bg-crimson-900 px-4 py-2 text-sm font-semibold text-graphite-900 transition-colors hover:bg-crimson-500 hover:text-[#eeeeee]"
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
