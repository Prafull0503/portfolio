import fs from "node:fs";
import path from "node:path";
import { projects } from "@/app/data/projects";
import { Reveal } from "@/app/components/motion";
import { ProjectCard } from "./ProjectCard";

function hasLocalImage(imagePath: string): boolean {
  return fs.existsSync(path.join(process.cwd(), "public", imagePath));
}

export function Projects() {
  return (
    <section id="projects" className="relative scroll-mt-16 px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <Reveal className="inline-flex w-fit items-center gap-2 rounded-full border border-zinc-900/10 bg-white/60 px-3 py-1 text-xs font-medium text-zinc-600 backdrop-blur-sm dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
          Projects
        </Reveal>

        <Reveal>
          <h2 className="mt-6 max-w-xl text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
            A few things I&apos;ve shipped
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              showImage={hasLocalImage(project.imagePath)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
