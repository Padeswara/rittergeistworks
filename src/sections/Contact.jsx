import { useState } from 'react'
import { LuCheck, LuX } from 'react-icons/lu'
import { SiDiscord, SiGithub } from 'react-icons/si'
import { AnimeReveal, SectionTag } from '../components/ui/AnimeReveal'

export default function Contact() {
  const [toastOpen, setToastOpen] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setToastOpen(true)
    setTimeout(() => setToastOpen(false), 3200)
  }

  return (
    <section
      id="contact"
      className="w-full border-t border-crimson-900/25 px-6 py-24 md:px-10 md:py-32"
    >
      <div className="grid w-full gap-12 lg:grid-cols-12 lg:gap-14">
        <AnimeReveal className="lg:col-span-5">
          <SectionTag index="03" title="Get In Touch" />

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-crimson-900 md:text-4xl">
            Let&apos;s build something together.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-crimson-900/80 md:text-base">
            Have a creative web project, interactive experience, or
            collaboration in mind? Reach out via the form or connect directly on
            GitHub and Discord.
          </p>

          <div className="mt-8 flex items-center gap-3">
            <a
              href="https://github.com/Padeswara"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-crimson-500/60 bg-silver-200 text-[#EEEEEE] shadow-[3px_3px_0_#167d8d] transition-all duration-200 hover:-translate-y-0.5 hover:border-crimson-900 hover:bg-crimson-500/25"
            >
              <SiGithub className="h-5 w-5" />
            </a>

            <a
              href="https://discord.gg/nx7KrkSXB4"
              target="_blank"
              rel="noreferrer"
              aria-label="Discord"
              className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-crimson-500/60 bg-silver-200 text-[#5865F2] shadow-[3px_3px_0_#167d8d] transition-all duration-200 hover:-translate-y-0.5 hover:border-crimson-900 hover:bg-crimson-500/25"
            >
              <SiDiscord className="h-5 w-5" />
            </a>
          </div>
        </AnimeReveal>

        <AnimeReveal delay={120} className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="relative space-y-4 rounded-2xl border-2 border-crimson-500/60 bg-silver-200 p-6 shadow-[6px_6px_0_#167d8d] md:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-semibold text-crimson-900"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="John Doe"
                  className="w-full rounded-lg border-2 border-crimson-900/40 bg-graphite-900/50 px-4 py-2.5 text-sm font-medium text-crimson-900 placeholder-crimson-900/45 outline-none transition focus:border-crimson-900 focus:bg-graphite-900/80"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-semibold text-crimson-900"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-lg border-2 border-crimson-900/40 bg-graphite-900/50 px-4 py-2.5 text-sm font-medium text-crimson-900 placeholder-crimson-900/45 outline-none transition focus:border-crimson-900 focus:bg-graphite-900/80"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-semibold text-crimson-900"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                placeholder="Tell me about your project or idea..."
                className="w-full resize-none rounded-lg border-2 border-crimson-900/40 bg-graphite-900/50 px-4 py-2.5 text-sm font-medium text-crimson-900 placeholder-crimson-900/45 outline-none transition focus:border-crimson-900 focus:bg-graphite-900/80"
              />
            </div>

            <button
              type="submit"
              className="btn-anime cursor-pointer rounded-xl border-2 border-crimson-900 bg-crimson-900 px-6 py-2.5 text-sm font-semibold text-graphite-900 shadow-[3px_3px_0_#167d8d] hover:bg-crimson-500 hover:text-crimson-900"
            >
              Send Message
            </button>
          </form>
        </AnimeReveal>
      </div>

      {/* Custom Sakuga Cel-Shaded Toast Notification */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed right-6 bottom-6 z-50 flex items-center gap-3 rounded-xl border-2 border-crimson-900 bg-silver-200 px-4 py-3 text-sm font-bold text-crimson-900 shadow-[4px_4px_0_#167d8d] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          toastOpen
            ? 'translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none translate-y-4 scale-90 opacity-0'
        }`}
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-crimson-900 text-graphite-900">
          <LuCheck className="h-4 w-4" />
        </span>
        <span className="italic">Message sent!</span>
        <button
          type="button"
          onClick={() => setToastOpen(false)}
          aria-label="Close notification"
          className="ml-1 rounded p-1 text-crimson-900/70 transition hover:bg-crimson-500/40 hover:text-crimson-900"
        >
          <LuX className="h-4 w-4" />
        </button>
      </div>
    </section>
  )
}
