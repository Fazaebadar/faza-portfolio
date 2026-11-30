"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa6";
import Image from "next/image";
import { updates } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./ui";

export default function Updates() {
  if (updates.length === 0) return null;
  return (
    <section id="learning" className="relative scroll-mt-20 py-20">
      <div className="container-x">
        <SectionHeading
          eyebrow="Learning in Public"
          title="Always"
          highlight="Leveling Up"
          desc="Recent learning milestones I've shared with my network — every concept practised hands-on."
        />

        {updates.map((u) => (
          <Reveal key={u.title}>
            <article className="card group grid overflow-hidden lg:grid-cols-[1.1fr_1fr]">
              <div className="relative aspect-[1149/654] self-center overflow-hidden lg:m-4 lg:rounded-xl">
                <Image src={u.image} alt={u.title} fill sizes="(max-width:1024px) 100vw, 55vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-6 sm:p-8">
                <div className="mb-3 flex items-center gap-2">
                  <span className="flex items-center gap-1.5 rounded-full bg-[#0A66C2]/15 px-2.5 py-1 text-[10px] font-bold text-[#0A66C2] dark:text-sky-400">
                    <FaLinkedinIn className="h-3 w-3" /> LinkedIn post
                  </span>
                  <span className="text-[11px] text-zinc-500">{u.date}</span>
                </div>
                <h3 className="text-xl font-bold leading-snug">{u.title}</h3>
                <p className="mt-3 text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-400">{u.summary}</p>

                <p className="mt-5 text-[10px] font-bold uppercase tracking-wider text-brand-500">What I learned</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {u.learned.map((l, i) => (
                    <motion.span
                      key={l}
                      initial={{ opacity: 0, scale: 0.7 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + i * 0.05 }}
                      className="chip"
                    >
                      <Sparkles className="h-3 w-3 text-brand-500" /> {l}
                    </motion.span>
                  ))}
                </div>

                <p className="mt-5 text-[10px] font-bold uppercase tracking-wider text-brand-500">What I gained</p>
                <ul className="mt-2 space-y-1.5">
                  {u.gained.map((g) => (
                    <li key={g} className="flex items-center gap-2 text-[13px] text-zinc-700 dark:text-zinc-300">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-green-500" /> {g}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-x-2 gap-y-1 text-[11px] font-medium text-[#0A66C2] dark:text-sky-400">
                  {u.tags.map((t) => (
                    <span key={t}>#{t.replace(/\s/g, "")}</span>
                  ))}
                </div>

                <a href={u.link} target="_blank" rel="noreferrer" className="btn-ghost mt-6">
                  Read on LinkedIn <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
