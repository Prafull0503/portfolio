import { skills } from "@/app/data/skills";
import { getSkillIcon } from "@/app/lib/skillIcons";
import { Reveal } from "@/app/components/motion";

export function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-16 px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <Reveal className="inline-flex w-fit items-center gap-2 rounded-full border border-zinc-900/10 bg-white/60 px-3 py-1 text-xs font-medium text-zinc-600 backdrop-blur-sm dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
          Skills
        </Reveal>

        <Reveal>
          <h2 className="mt-6 max-w-xl text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
            Tools &amp; technologies I work with
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((category, categoryIndex) => (
            <Reveal
              key={category.category}
              delay={categoryIndex * 0.08}
              className="rounded-2xl border border-zinc-900/10 bg-white/60 p-6 backdrop-blur-sm dark:border-white/10 dark:bg-white/5"
            >
              <h3 className="text-sm font-semibold tracking-wide text-zinc-500 uppercase dark:text-zinc-400">
                {category.category}
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => {
                  const Icon = getSkillIcon(skill.icon);
                  return (
                    <Reveal
                      key={skill.name}
                      delay={skillIndex * 0.04}
                      whileHover={{ y: -2, transition: { duration: 0.15 } }}
                      className="group flex items-center gap-2 rounded-xl border border-zinc-900/10 bg-white/70 px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:border-indigo-500/30 hover:text-zinc-900 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:border-indigo-400/30 dark:hover:text-white"
                    >
                      <Icon className="size-4 text-zinc-500 transition-colors group-hover:text-indigo-500 dark:text-zinc-400 dark:group-hover:text-indigo-400" />
                      {skill.name}
                    </Reveal>
                  );
                })}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
