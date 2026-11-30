"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, BookOpen, Lightbulb } from "lucide-react";
import { research, researchInterests } from "@/data/portfolio";
import { Reveal, SectionHeading, SpotlightCard } from "./ui";

export default function Research() {
  return (
    <section id="research" className="relative scroll-mt-20 py-20">
      <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-[600px] -translate-x-1/2 rounded-full bg-brand-500/[0.06] blur-[80px]" />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="Research"
          title="Research &"
          highlight="Publications"
          desc="Working toward intelligent and trustworthy AI — from verifying AI-generated code repairs to evaluating LLM-driven systems."
          center
        />

        <Reveal className="mb-12">
          <div className="flex flex-wrap justify-center gap-2.5">
            <span className="flex items-center gap-1.5 text-xs font-semibold text-zinc-500">
              <Lightbulb className="h-4 w-4 text-brand-500" /> Research interests:
            </span>
            {researchInterests.map((r, i) => (
              <motion.span
                key={r}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -3 }}
                className="rounded-full border border-brand-400/30 bg-brand-400/[0.07] px-3.5 py-1.5 text-xs font-medium text-brand-700 dark:text-brand-200"
              >
                {r}
              </motion.span>
            ))}
          </div>
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-2">
          {research.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.1} className={i === 0 ? "lg:col-span-2" : ""}>
              <SpotlightCard className={`card group h-full overflow-hidden p-6 transition-colors hover:border-brand-400/50 sm:p-7 ${i === 0 ? "lg:grid lg:grid-cols-[1fr_300px] lg:gap-10" : ""}`}>
                <div className="relative">
                  <div className={`relative mb-5 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 dark:border-white/10 dark:bg-ink-3 ${i === 0 ? "aspect-[16/7]" : "aspect-[16/9]"}`}>
                    <Image src={r.image} alt={r.title} fill sizes={i === 0 ? "(max-width:1024px) 100vw, 800px" : "(max-width:1024px) 100vw, 400px"} className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="mb-4 flex items-center gap-2">
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-400/10 text-brand-500">
                      <BookOpen className="h-4 w-4" />
                    </span>
                    <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${i === 0 ? "bg-green-500/15 text-green-500" : "bg-zinc-500/15 text-zinc-500 dark:text-zinc-400"}`}>
                      {r.status}
                    </span>
                  </div>
                  <h3 className={`font-bold leading-snug ${i === 0 ? "text-xl sm:text-2xl" : "text-base"}`}>{r.title}</h3>
                  <p className="mt-1.5 text-[12px] font-semibold text-brand-600 dark:text-brand-400">{r.venue}</p>
                  <p className="mt-2 text-[11px] italic text-zinc-500">{r.authors}</p>
                  <p className="mt-3 text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-400">{r.summary}</p>
                  <p className="mt-3 text-[12px] text-zinc-500">
                    <span className="font-semibold text-brand-500">My role:</span> {r.contribution}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-4">
                    <a href={r.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-brand-500 hover:underline">
                      {r.linkLabel} <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    {r.extra && (
                      <a href={r.extra.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-500 hover:text-brand-500 hover:underline">
                        {r.extra.label} <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
                {r.metrics.length > 0 && i === 0 && (
                  <div className="relative mt-6 grid grid-cols-3 gap-3 lg:mt-0 lg:grid-cols-1 lg:content-center">
                    {r.metrics.map((m) => (
                      <div key={m.v} className="rounded-xl border border-brand-400/20 bg-brand-400/[0.05] p-4 text-center">
                        <p className="text-2xl font-extrabold text-gradient sm:text-3xl">{m.k}</p>
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">{m.v}</p>
                      </div>
                    ))}
                  </div>
                )}
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
