"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { marqueeRows, skillTabs } from "@/data/portfolio";
import { TechIcon } from "./icons";
import { SectionHeading } from "./ui";

function MarqueeRow({ items, reverse }: { items: string[]; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className="mask-x pause-hover overflow-hidden py-1.5">
      <div className={`flex w-max gap-3 ${reverse ? "animate-marquee-rev" : "animate-marquee"}`}>
        {doubled.map((t, i) => (
          <span
            key={`${t}-${i}`}
            className="flex items-center gap-2 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-700 dark:border-white/[0.07] dark:bg-white/[0.03] dark:text-zinc-300"
          >
            <TechIcon name={t} className="h-4 w-4" /> {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const [tab, setTab] = useState(skillTabs[0].id);
  const current = skillTabs.find((t) => t.id === tab)!;

  return (
    <section id="skills" className="relative scroll-mt-20 py-16">
      <div className="mb-20 space-y-1">
        {marqueeRows.map((r, i) => (
          <MarqueeRow key={i} items={r} reverse={i % 2 === 1} />
        ))}
      </div>

      <div className="container-x">
        <SectionHeading
          eyebrow="AI Engineering & Research"
          title="Technical Skills"
          desc="A focused view of the tools I use to build intelligent systems, train models, and run reproducible research."
        >
          <div className="flex max-w-xl flex-wrap gap-2 md:justify-end">
            {skillTabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`relative rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition-colors ${
                  tab === t.id ? "text-zinc-950" : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                }`}
              >
                {tab === t.id && (
                  <motion.span layoutId="skill-tab" className="absolute inset-0 rounded-full bg-brand-400" transition={{ type: "spring", stiffness: 400, damping: 30 }} />
                )}
                <span className="relative">{t.label}</span>
              </button>
            ))}
          </div>
        </SectionHeading>

        <div className="min-h-[260px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              exit="exit"
              variants={{ show: { transition: { staggerChildren: 0.05 } } }}
            >
              {current.items.map((s) => (
                <motion.div
                  key={s}
                  variants={{
                    hidden: { opacity: 0, y: 16, scale: 0.95 },
                    show: { opacity: 1, y: 0, scale: 1 },
                    exit: { opacity: 0, y: -8, transition: { duration: 0.15 } },
                  }}
                  whileHover={{ y: -6 }}
                  className="card group flex flex-col items-center justify-center gap-3 px-3 py-6 text-center transition-colors hover:border-brand-400/50"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-zinc-100 transition group-hover:scale-110 dark:bg-white/[0.04]">
                    <TechIcon name={s} className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-semibold">{s}</span>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
