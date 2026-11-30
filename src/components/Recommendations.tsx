"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, BadgeCheck, Quote } from "lucide-react";
import { featuredRecommendation as fr, recommendations } from "@/data/portfolio";
import { SectionHeading } from "./ui";

type R = (typeof recommendations)[number];

function Card({ r }: { r: R }) {
  return (
    <figure className="card group flex w-[320px] shrink-0 flex-col p-6 transition-colors duration-300 hover:border-brand-400/60 sm:w-[380px]">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-300 to-orange-600 text-sm font-bold text-zinc-950">
            {r.initials}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold">{r.name}</p>
            <p className="truncate text-[11px] text-brand-600 dark:text-brand-400">{r.role}</p>
          </div>
        </div>
        <Quote className="h-6 w-6 shrink-0 text-brand-400/40 transition group-hover:rotate-12 group-hover:text-brand-400" />
      </div>
      <blockquote className="flex-1 text-[13px] italic leading-relaxed text-zinc-600 dark:text-zinc-300">“{r.quote}”</blockquote>
      <figcaption className="mt-5 flex items-center justify-between gap-2 border-t border-zinc-200 pt-4 dark:border-white/[0.06]">
        <span className="truncate text-[11px] text-zinc-500">{r.org}</span>
        {r.link ? (
          <a href={r.link} target="_blank" rel="noreferrer" className="flex shrink-0 items-center gap-1 text-[10px] font-semibold text-green-500 hover:underline">
            <BadgeCheck className="h-3.5 w-3.5" /> Source <ArrowUpRight className="h-3 w-3" />
          </a>
        ) : (
          <span className="flex shrink-0 items-center gap-1 text-[10px] font-semibold text-green-500">
            <BadgeCheck className="h-3.5 w-3.5" /> Verified
          </span>
        )}
      </figcaption>
    </figure>
  );
}

export default function Recommendations() {
  if (recommendations.length === 0) return null;
  const row = [...recommendations, ...recommendations];

  return (
    <section id="recommendations" className="relative scroll-mt-20 py-20">
      <div className="container-x">
        <SectionHeading
          eyebrow="Social Proof"
          title="Recommended by"
          highlight="Institutions & Leaders"
          desc="Words from my research supervisor and the organisations who recognised my work — quoted directly from signed letters and certificates."
          center
        />
        <motion.figure
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="card relative mx-auto mb-10 max-w-4xl overflow-hidden p-7 sm:p-10"
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-500/10 blur-3xl" />
          <span className="pointer-events-none absolute right-6 top-2 select-none font-serif text-[120px] leading-none text-brand-400/15">&rdquo;</span>
          <div className="relative mb-5 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-green-500/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-green-500">Letter of Recommendation</span>
            <span className="text-[11px] text-zinc-500">{fr.date}</span>
          </div>
          <div className="relative space-y-4">
            {fr.excerpts.map((q, i) => (
              <motion.blockquote
                key={i}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.15 }}
                className="border-l-2 border-brand-400/60 pl-4 text-[15px] italic leading-relaxed text-zinc-700 dark:text-zinc-200 sm:text-base"
              >
                “{q}”
              </motion.blockquote>
            ))}
          </div>
          <figcaption className="relative mt-7 flex items-center gap-4 border-t border-zinc-200 pt-5 dark:border-white/10">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-300 to-orange-600 text-sm font-extrabold text-zinc-950">{fr.initials}</span>
            <div className="min-w-0">
              <p className="font-bold">{fr.name} <span className="text-xs font-medium text-zinc-500">{fr.credentials}</span></p>
              <p className="text-[12px] text-brand-600 dark:text-brand-400">{fr.role} · {fr.org}</p>
              <p className="text-[11px] text-zinc-500">{fr.relation}</p>
            </div>
          </figcaption>
        </motion.figure>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="mask-x pause-hover overflow-hidden py-2"
      >
        <div className="flex w-max gap-5 animate-marquee" style={{ animationDuration: "45s" }}>
          {row.map((r, i) => (
            <Card key={`${r.name}-${i}`} r={r} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
