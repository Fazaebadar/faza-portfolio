"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, X } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import Image from "next/image";
import { useEffect, useState } from "react";
import { profile, projectFilters, projects, type Project } from "@/data/portfolio";
import { SectionHeading } from "./ui";

export default function Projects() {
  const [filter, setFilter] = useState<(typeof projectFilters)[number]>("All Projects");
  const [open, setOpen] = useState<Project | null>(null);
  const list = filter === "All Projects" ? projects : projects.filter((p) => p.category.includes(filter as Project["category"][number]));

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <section id="projects" className="relative scroll-mt-20 py-20">
      <div className="container-x">
        <SectionHeading
          eyebrow="Projects Created"
          title="Selected Works"
          desc="Multi-agent systems, reinforcement learning, RAG assistants and research-grade tooling — built end to end."
        >
          <div className="flex flex-wrap gap-2 md:justify-end">
            {projectFilters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`relative rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition-colors ${
                  filter === f ? "text-zinc-950" : "border border-zinc-200 text-zinc-500 hover:text-zinc-900 dark:border-white/10 dark:text-zinc-400 dark:hover:text-white"
                }`}
              >
                {filter === f && <motion.span layoutId="proj-filter" className="absolute inset-0 rounded-full bg-brand-400" />}
                <span className="relative">{f}</span>
              </button>
            ))}
          </div>
        </SectionHeading>

        <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.article
                layout
                key={p.title}
                initial={{ opacity: 0, y: 50, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setOpen(p)}
                className="card group flex cursor-pointer flex-col overflow-hidden p-3 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-400/60 hover:shadow-[0_20px_60px_-20px_rgba(245,158,11,.35)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-ink-3">
                  <Image src={p.image} alt={p.title} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  {p.badge && (
                    <span className="absolute left-2.5 top-2.5 rounded-md bg-black/70 px-2 py-1 text-[10px] font-semibold text-brand-300 backdrop-blur">{p.badge}</span>
                  )}
                  <span className="absolute right-2.5 top-2.5 grid h-8 w-8 translate-y-1 place-items-center rounded-lg bg-black/60 text-white opacity-0 backdrop-blur transition group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-3 pt-4">
                  <h3 className="text-lg font-bold transition-colors group-hover:text-brand-500">{p.title}</h3>
                  <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-zinc-500 dark:text-zinc-400">{p.tagline}</p>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                    {p.tech.slice(0, 3).map((t) => (
                      <span key={t} className="rounded-md bg-zinc-100 px-2 py-0.5 text-[10px] font-semibold text-zinc-700 dark:bg-white/[0.06] dark:text-zinc-300">
                        {t}
                      </span>
                    ))}
                    {p.tech.length > 3 && (
                      <span className="rounded-md bg-zinc-100 px-2 py-0.5 text-[10px] font-semibold text-zinc-500 dark:bg-white/[0.06]">+{p.tech.length - 3}</span>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-10 flex justify-center">
          <a href={profile.socials.github} target="_blank" rel="noreferrer" className="btn-ghost">
            <FaGithub className="h-4 w-4" /> View all projects on GitHub
          </a>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[80] grid place-items-center bg-black/70 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/10 bg-white dark:bg-ink-2"
              role="dialog"
              aria-modal="true"
              aria-label={open.title}
            >
              <button onClick={() => setOpen(null)} aria-label="Close" className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-black/60 text-white backdrop-blur">
                <X className="h-4 w-4" />
              </button>
              <div className="relative aspect-[16/9]">
                <Image src={open.image} alt={open.title} fill sizes="768px" className="object-cover" />
              </div>
              <div className="p-6 sm:p-8">
                {open.badge && <p className="eyebrow mb-2">{open.badge}</p>}
                <h3 className="text-2xl font-bold">{open.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{open.tagline}</p>
                <ul className="mt-5 space-y-2.5">
                  {open.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {open.tech.map((t) => (
                    <span key={t} className="chip">{t}</span>
                  ))}
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  {open.code && (
                    <a href={open.code} target="_blank" rel="noreferrer" className="btn-ghost">
                      <FaGithub className="h-4 w-4" /> Source Code
                    </a>
                  )}
                  {open.demo && (
                    <a href={open.demo} target="_blank" rel="noreferrer" className="btn-primary">
                      <ExternalLink className="h-4 w-4" /> Live / Showcase
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
