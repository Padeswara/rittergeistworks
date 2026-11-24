import { SiDiscord, SiGithub } from 'react-icons/si'

export default function Contact() {
  return (
    <section
      id="contact"
      className="w-full border-t border-white/10 px-6 py-24 md:px-10 md:py-32"
    >
      <div className="grid w-full gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <p className="text-xs font-medium tracking-widest text-zinc-500 uppercase">
            Get In Touch
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
            Lorem ipsum dolor sit amet.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-base">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad
            minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </p>

          <div className="mt-8 flex items-center gap-3">
            <a
              href="https://github.com/Padeswara"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-400 transition-colors hover:border-white/25 hover:bg-white/10 hover:text-white"
            >
              <SiGithub className="h-5 w-5" />
            </a>

            <a
              href="https://discord.gg/nx7KrkSXB4"
              target="_blank"
              rel="noreferrer"
              aria-label="Discord"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-400 transition-colors hover:border-white/25 hover:bg-white/10 hover:text-white"
            >
              <SiDiscord className="h-5 w-5" />
            </a>
          </div>
        </div>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="space-y-4 rounded-2xl bg-zinc-800/40 p-6 md:p-8 lg:col-span-7"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-xs font-medium text-zinc-400"
              >
                Lorem Name
              </label>
              <input
                id="contact-name"
                type="text"
                placeholder="Lorem ipsum"
                className="w-full rounded-lg border border-white/10 bg-graphite-900 px-4 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition focus:border-white/30"
              />
            </div>
            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block text-xs font-medium text-zinc-400"
              >
                Ipsum Email
              </label>
              <input
                id="contact-email"
                type="email"
                placeholder="lorem@ipsum.com"
                className="w-full rounded-lg border border-white/10 bg-graphite-900 px-4 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition focus:border-white/30"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-1.5 block text-xs font-medium text-zinc-400"
            >
              Dolor Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              placeholder="Lorem ipsum dolor sit amet, consectetur adipiscing elit..."
              className="w-full resize-none rounded-lg border border-white/10 bg-graphite-900 px-4 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition focus:border-white/30"
            />
          </div>

          <button
            type="submit"
            className="cursor-pointer rounded-lg bg-white px-6 py-2.5 text-sm font-medium text-graphite-900 transition hover:bg-zinc-200"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  )
}
