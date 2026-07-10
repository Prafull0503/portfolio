"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import type { Project } from "@/app/types";
import { ExternalLinkIcon, GitHubIcon } from "@/app/components/Icons";
import { Reveal } from "@/app/components/motion";

interface ProjectCardProps {
  project: Project;
  index: number;
  showImage: boolean;
}

export function ProjectCard({ project, index, showImage }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    // Touch/coarse pointers: skip entirely, no listeners attached.
    if (window.matchMedia("(pointer: coarse)").matches) return;

    function handleMove(event: MouseEvent) {
      const rect = el!.getBoundingClientRect();
      el!.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
      el!.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
    }
    function handleEnter() {
      el!.addEventListener("mousemove", handleMove);
      el!.style.setProperty("--spot-opacity", "1");
    }
    function handleLeave() {
      el!.removeEventListener("mousemove", handleMove);
      el!.style.setProperty("--spot-opacity", "0");
    }

    el.addEventListener("mouseenter", handleEnter);
    el.addEventListener("mouseleave", handleLeave);
    return () => {
      el.removeEventListener("mouseenter", handleEnter);
      el.removeEventListener("mouseleave", handleLeave);
      el.removeEventListener("mousemove", handleMove);
    };
  }, []);

  return (
    <Reveal
      ref={cardRef}
      delay={index * 0.08}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border bg-white/60 backdrop-blur-sm transition-shadow duration-300 hover:shadow-xl dark:bg-white/5 ${
        project.featured
          ? "border-indigo-500/30 shadow-[0_0_30px_-10px_rgba(99,102,241,0.35)] dark:border-indigo-400/30 dark:shadow-[0_0_30px_-10px_rgba(129,140,248,0.25)]"
          : "border-zinc-900/10 dark:border-white/10"
      }`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: "var(--spot-opacity, 0)",
          background:
            "radial-gradient(360px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(129,140,248,0.18), transparent 70%)",
        }}
      />

      {project.featured && (
        <span className="absolute top-3 right-3 z-10 inline-flex items-center rounded-full border border-indigo-500/30 bg-white/80 px-2.5 py-1 text-[11px] font-medium text-indigo-600 backdrop-blur-sm dark:border-indigo-400/30 dark:bg-black/50 dark:text-indigo-300">
          Featured
        </span>
      )}

      <div className="relative aspect-video w-full overflow-hidden">
        {showImage ? (
          <Image
            src={project.imagePath}
            alt={project.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-white/60 dark:bg-white/5">
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.05)_1px,transparent_1px)] bg-[size:28px_28px] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)]"
            />
            <span className="relative bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-orange-400 bg-clip-text text-5xl font-semibold text-transparent">
              {project.title.charAt(0)}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">{project.title}</h3>

        <p className="flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-xl border border-zinc-900/10 bg-white/70 px-3 py-2 text-sm font-medium text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {(project.githubLink || project.liveDemoLink) && (
          <div className="mt-2 flex items-center gap-3">
            {project.githubLink && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View source of ${project.title} on GitHub`}
                className="flex size-9 items-center justify-center rounded-full border border-zinc-900/10 text-zinc-600 transition-colors hover:border-zinc-900/20 hover:text-zinc-900 dark:border-white/10 dark:text-zinc-400 dark:hover:border-white/25 dark:hover:text-white"
              >
                <GitHubIcon className="size-4" />
              </a>
            )}

            {project.liveDemoLink && (
              <a
                href={project.liveDemoLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View live demo of ${project.title}`}
                className="flex size-9 items-center justify-center rounded-full border border-zinc-900/10 text-zinc-600 transition-colors hover:border-zinc-900/20 hover:text-zinc-900 dark:border-white/10 dark:text-zinc-400 dark:hover:border-white/25 dark:hover:text-white"
              >
                <ExternalLinkIcon className="size-4" />
              </a>
            )}
          </div>
        )}
      </div>
    </Reveal>
  );
}
