import Image from 'next/image'
import { Reveal } from '@/components/reveal'
import { award, stats } from '@/lib/achievements'

export function hasAchievements() {
  return Boolean(award) || stats.length > 0
}

/** Award card + stat tiles. Used on the homepage and on /achievements. */
export function AchievementsShowcase() {
  return (
    <div className="grid items-start gap-6 lg:grid-cols-2 lg:gap-8">
      {award && (
        <Reveal className="h-full">
          <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sky-900/40 bg-[#040b1b]/80 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/25 hover:shadow-[0_30px_80px_-45px_rgba(56,189,248,0.45)]">
            <div className="relative overflow-hidden border-b border-white/[0.06] bg-[#061225]">
              <Image
                src={award.image.src}
                alt={award.image.alt}
                width={award.image.width}
                height={award.image.height}
                sizes="(min-width: 1024px) 600px, 100vw"
                className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </div>

            <div className="flex flex-1 flex-col p-6 sm:p-7">
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-amber-400/90">
                {award.label}
              </span>
              <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-white">
                {award.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">
                {award.description}
              </p>
            </div>
          </article>
        </Reveal>
      )}

      {stats.length > 0 && (
        <div className="grid gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={(index + 1) * 80}>
              <div className="rounded-2xl border border-sky-900/40 bg-[#040b1b]/80 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/25 hover:shadow-[0_30px_80px_-45px_rgba(56,189,248,0.45)] sm:p-9">
                <p className="bg-gradient-to-r from-[#5ec8ff] via-[#078cff] to-[#3ad4ff] bg-clip-text text-5xl font-semibold tracking-[-0.04em] text-transparent sm:text-6xl">
                  {stat.value}
                </p>
                <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em] text-white">
                  {stat.label}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {stat.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  )
}

/** Homepage section. */
export function Achievements() {
  if (!hasAchievements()) {
    return null
  }

  return (
    <section
      id="achievements"
      className="relative overflow-hidden bg-[#020817] py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-[25%] h-[500px] w-[850px] -translate-x-1/2 rounded-full bg-blue-600/[0.05] blur-[160px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-9 bg-sky-400" />
                <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#7bc4ff]/80">
                  Achievements
                </span>
              </div>

              <h2 className="max-w-3xl text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">
                Milestones we&apos;re
                <span className="block bg-gradient-to-r from-[#5ec8ff] via-[#078cff] to-[#3ad4ff] bg-clip-text text-transparent">
                  proud of.
                </span>
              </h2>
            </div>
          </div>
        </Reveal>

        <div className="mt-14">
          <AchievementsShowcase />
        </div>
      </div>
    </section>
  )
}
