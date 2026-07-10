import { siteConfig } from "@/app/lib/config";
import {
  ArrowRightIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  TwitterIcon,
} from "@/app/components/Icons";
import { MagneticButton, Reveal, RotatingText } from "@/app/components/motion";

const socials = [
  { label: "GitHub", href: siteConfig.social.github, icon: GitHubIcon },
  { label: "LinkedIn", href: siteConfig.social.linkedin, icon: LinkedInIcon },
  { label: "Twitter", href: siteConfig.social.twitter, icon: TwitterIcon },
  { label: "Email", href: `mailto:${siteConfig.email}`, icon: MailIcon },
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-28 pb-16"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,#000_60%,transparent_100%)]"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.05)_1px,transparent_1px)] bg-[size:44px_44px] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)]" />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 right-[-10%] -z-10 size-[28rem] rounded-full bg-indigo-400/25 blur-3xl dark:bg-indigo-600/20"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/3 left-[-10%] -z-10 size-[24rem] rounded-full bg-fuchsia-300/20 blur-3xl dark:bg-fuchsia-700/15"
      />

      <div className="mx-auto flex w-full max-w-5xl flex-col">
        <Reveal
          trigger="mount"
          className="inline-flex w-fit items-center gap-2 rounded-full border border-zinc-900/10 bg-white/60 px-3 py-1 text-xs font-medium text-zinc-600 backdrop-blur-sm dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
        >
          <span className="size-1.5 rounded-full bg-emerald-500" />
          Available for new opportunities
        </Reveal>

        <Reveal trigger="mount" delay={0.08}>
          <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl md:text-6xl dark:text-white">
            Hi, I&apos;m {siteConfig.name} —{" "}
            <RotatingText
              words={siteConfig.roles}
              className="bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-orange-400 bg-clip-text text-transparent"
            />
          </h1>
        </Reveal>

        <Reveal trigger="mount" delay={0.16}>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
            {siteConfig.tagline}
          </p>
        </Reveal>

        <Reveal trigger="mount" delay={0.24} className="mt-10 flex flex-wrap items-center gap-4">
          <MagneticButton>
            <a
              href={siteConfig.resumeUrl}
              download
              className="group inline-flex items-center gap-2 rounded-full bg-zinc-900 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              <DownloadIcon className="size-4" />
              Download Resume
            </a>
          </MagneticButton>
          <MagneticButton>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-zinc-900/10 px-5 py-3 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-900/5 dark:border-white/15 dark:text-zinc-100 dark:hover:bg-white/10"
            >
              Contact Me
              <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </MagneticButton>
        </Reveal>

        <Reveal trigger="mount" delay={0.32} className="mt-12 flex items-center gap-3">
          {socials.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label={label}
              className="flex size-10 items-center justify-center rounded-full border border-zinc-900/10 text-zinc-600 transition-colors hover:border-zinc-900/20 hover:text-zinc-900 dark:border-white/10 dark:text-zinc-400 dark:hover:border-white/25 dark:hover:text-white"
            >
              <Icon className="size-[18px]" />
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
