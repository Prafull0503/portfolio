"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { siteConfig } from "@/app/lib/config";
import { contactSchema, type ContactFormValues } from "@/app/lib/contactSchema";
import { GitHubIcon, LinkedInIcon, MailIcon, TwitterIcon } from "@/app/components/Icons";
import { Reveal } from "@/app/components/motion";

const socials = [
  { label: "GitHub", href: siteConfig.social.github, icon: GitHubIcon },
  { label: "LinkedIn", href: siteConfig.social.linkedin, icon: LinkedInIcon },
  { label: "Twitter", href: siteConfig.social.twitter, icon: TwitterIcon },
  { label: "Email", href: `mailto:${siteConfig.email}`, icon: MailIcon },
];

const inputClass =
  "w-full rounded-xl border bg-white/70 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-500 outline-none transition-colors focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/20 dark:bg-white/5 dark:text-white dark:placeholder:text-zinc-400 dark:focus:border-indigo-400/50";

function fieldBorder(hasError: boolean) {
  return hasError
    ? "border-red-400/60 dark:border-red-400/50"
    : "border-zinc-900/10 dark:border-white/20";
}

type SubmitStatus = "idle" | "success" | "error";

export function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({ resolver: zodResolver(contactSchema) });

  const [status, setStatus] = useState<SubmitStatus>("idle");

  const onSubmit = async (data: ContactFormValues) => {
    setStatus("idle");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("Request failed");

      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative scroll-mt-16 px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <Reveal className="inline-flex w-fit items-center gap-2 rounded-full border border-zinc-900/10 bg-white/60 px-3 py-1 text-xs font-medium text-zinc-600 backdrop-blur-sm dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
          Contact
        </Reveal>

        <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-16">
          <Reveal>
            <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
              Let&apos;s work together
            </h2>

            <p className="mt-6 max-w-md text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
              Have a project in mind or just want to say hi? My inbox is always
              open — I&apos;ll do my best to get back to you within a couple of
              days.
            </p>

            <div className="mt-8 flex items-center gap-3">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  className="flex size-9 items-center justify-center rounded-full border border-zinc-900/10 text-zinc-600 transition-colors hover:border-zinc-900/20 hover:text-zinc-900 dark:border-white/10 dark:text-zinc-400 dark:hover:border-white/25 dark:hover:text-white"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="flex flex-col gap-5 rounded-2xl border border-zinc-900/10 bg-white/60 p-6 backdrop-blur-sm sm:p-8 dark:border-white/10 dark:bg-white/5"
            >
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className={`${inputClass} ${fieldBorder(!!errors.name)}`}
                  {...register("name")}
                />
                {errors.name && (
                  <p id="name-error" className="mt-1.5 text-xs text-red-500 dark:text-red-400">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={`${inputClass} ${fieldBorder(!!errors.email)}`}
                  {...register("email")}
                />
                {errors.email && (
                  <p id="email-error" className="mt-1.5 text-xs text-red-500 dark:text-red-400">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className={`${inputClass} resize-none ${fieldBorder(!!errors.message)}`}
                  {...register("message")}
                />
                {errors.message && (
                  <p id="message-error" className="mt-1.5 text-xs text-red-500 dark:text-red-400">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-zinc-900 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-70 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                {isSubmitting && (
                  <span
                    aria-hidden
                    className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
                  />
                )}
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>

              {status === "success" && (
                <p
                  role="status"
                  className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300"
                >
                  Thanks for reaching out! I&apos;ll get back to you soon.
                </p>
              )}

              {status === "error" && (
                <p
                  role="alert"
                  className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-700 dark:border-red-400/30 dark:bg-red-400/10 dark:text-red-300"
                >
                  Something went wrong sending your message. Please try again or
                  email me directly at {siteConfig.email}.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
