import { siteConfig } from "@/app/lib/config";
import { CheckIcon } from "@/app/components/Icons";
import { Reveal } from "@/app/components/motion";

export function About() {
  return (
    <section id="about" className="relative scroll-mt-16 px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <Reveal className="inline-flex w-fit items-center gap-2 rounded-full border border-zinc-900/10 bg-white/60 px-3 py-1 text-xs font-medium text-zinc-600 backdrop-blur-sm dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
          About Me
        </Reveal>

        <div className="mt-10 grid gap-12 md:grid-cols-2 md:items-center md:gap-16">
          <Reveal>
            <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
              A little about who I am
            </h2>

            <p className="mt-6 text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
              {siteConfig.bio}
            </p>

            <ul className="mt-8 flex flex-col gap-3">
              {siteConfig.highlights.map((highlight) => (
                <li
                  key={highlight.label}
                  className="flex items-start gap-3 text-sm text-zinc-700 sm:text-base dark:text-zinc-300"
                >
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-indigo-500/10 text-indigo-500 dark:bg-indigo-400/10 dark:text-indigo-400">
                    <CheckIcon className="size-3" />
                  </span>
                  {highlight.label}
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Placeholder visual — swap for a real photo/illustration in public/images */}
          <Reveal delay={0.12} className="relative mx-auto aspect-square w-full max-w-sm">
            <div
              aria-hidden
              className="absolute -top-10 -right-10 size-40 rounded-full bg-indigo-400/25 blur-3xl dark:bg-indigo-600/20"
            />
            <div
              aria-hidden
              className="absolute -bottom-10 -left-10 size-40 rounded-full bg-fuchsia-300/25 blur-3xl dark:bg-fuchsia-700/15"
            />
            <div className="relative flex size-full items-center justify-center overflow-hidden rounded-3xl border border-zinc-900/10 bg-white/60 backdrop-blur-sm dark:border-white/10 dark:bg-white/5">
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.05)_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)]"
              />
              <span className="relative bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-orange-400 bg-clip-text text-8xl font-semibold text-transparent">
                {siteConfig.name.charAt(0)}
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
