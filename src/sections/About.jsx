const stats = [
  { value: '12+', label: 'Lorem Projects' },
  { value: '03+', label: 'Ipsum Years' },
  { value: '100%', label: 'Dolor Sit Amet' },
]

export default function About() {
  return (
    <section
      id="about"
      className="w-full border-t border-white/10 px-6 py-24 md:px-10 md:py-32"
    >
      <div className="grid w-full items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left: Solid Grey Image Placeholder */}
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-zinc-700/60">
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
              <div className="mb-3 h-16 w-16 rounded-full bg-zinc-600" />
              <span className="text-sm font-medium text-zinc-400">
                Lorem Ipsum Dolor
              </span>
              <span className="mt-1 text-xs text-zinc-500">
                800 &times; 1000 Grey Placeholder
              </span>
            </div>
          </div>
        </div>

        {/* Right: Grey Name + Lorem Ipsum Bio */}
        <div className="lg:col-span-7">
          <p className="text-xs font-medium tracking-widest text-zinc-500 uppercase">
            About Me
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-400 md:text-4xl">
            Lorem Ipsum Dolor
          </h2>
          <p className="mt-1 text-base font-medium text-zinc-500">
            Consectetur Adipiscing Elit &bull; Frontend Developer
          </p>

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-zinc-400 md:text-base">
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </p>
            <p>
              Duis aute irure dolor in reprehenderit in voluptate velit esse
              cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
              cupidatat non proident, sunt in culpa qui officia deserunt mollit
              anim id est laborum.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-logo text-2xl font-extrabold text-white md:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-zinc-500 md:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
