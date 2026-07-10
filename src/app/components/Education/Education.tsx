import { education } from "@/app/data/education";
import { Reveal } from "@/app/components/motion";

export function Education() {
  return (
    <section id="education" className="relative scroll-mt-16 px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <Reveal className="inline-flex w-fit items-center gap-2 rounded-full border border-zinc-900/10 bg-white/60 px-3 py-1 text-xs font-medium text-zinc-600 backdrop-blur-sm dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
          Education
        </Reveal>

        <Reveal>
          <h2 className="mt-6 max-w-xl text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
            Where I&apos;ve studied
          </h2>
        </Reveal>

        <div className="relative mt-10">
          <div
            aria-hidden
            className="absolute top-2 bottom-2 left-[3px] hidden w-px -translate-x-1/2 bg-zinc-900/10 sm:block dark:bg-white/10"
          />

          <ol className="flex flex-col gap-10">
            {education.map((item, index) => (
              <li key={`${item.institution}-${item.duration}`} className="relative sm:pl-10">
                <span
                  aria-hidden
                  className="absolute top-6 left-[3px] hidden size-2.5 -translate-x-1/2 rounded-full border-2 border-white bg-indigo-500 sm:block dark:border-black dark:bg-indigo-400"
                />

                <Reveal
                  delay={index * 0.08}
                  className="rounded-2xl border border-zinc-900/10 bg-white/60 p-6 backdrop-blur-sm dark:border-white/10 dark:bg-white/5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                      {item.degree}
                    </h3>
                    <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                      {item.duration}
                      {item.location ? ` · ${item.location}` : ""}
                    </span>
                  </div>

                  <p className="mt-1 text-sm font-medium text-indigo-500 dark:text-indigo-400">
                    {item.institution}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
