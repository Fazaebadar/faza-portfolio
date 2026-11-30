"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, Trophy, Code2 } from "lucide-react";
import { hackathons } from "@/data/portfolio";
import Image from "next/image";
import { SectionHeading } from "./ui";

export default function Hackathons() {
  return (
    <section id="hackathons" className="relative scroll-mt-20 py-20">
      <div className="container-x">
        <SectionHeading
          eyebrow="Hackathons & Competitions"
          title="Built Under"
          highlight="Pressure"
          desc="International hackathons and competitions where ideas turned into shipped products — and research."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {hackathons.map((h, i) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 40, rotateX: 12 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8 }}
              className="card group relative flex flex-col overflow-hidden p-6 [perspective:800px]"
            >
              {"image" in h && h.image && (
                <div className="relative -mx-6 -mt-6 mb-5 aspect-[16/9] overflow-hidden bg-zinc-100 dark:bg-ink-3">
                  <Image src={h.image} alt={h.title} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>
              )}
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-500/10 blur-2xl transition-opacity group-hover:opacity-100 md:opacity-40" />
              <div className="relative mb-5 flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-300 to-orange-600 text-zinc-950 shadow-[0_8px_30px_-8px_rgba(245,158,11,.8)]">
                  <Trophy className="h-5 w-5" />
                </span>
                <span className="rounded-full border border-brand-400/30 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-500">{h.type}</span>
              </div>
              <h3 className="relative text-lg font-bold">{h.title}</h3>
              <p className="relative mt-1 text-sm font-semibold text-brand-600 dark:text-brand-300">{h.project}</p>
              <p className="relative mt-1 flex items-center gap-1.5 text-[11px] text-zinc-500">
                <Calendar className="h-3 w-3" /> {h.date} · {h.org}
              </p>
              <p className="relative mt-4 text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-400">{h.desc}</p>
              <div className="relative mt-auto flex gap-4 pt-5">
                <a href={h.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-brand-500 hover:underline">
                  View <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                {"code" in h && h.code && (
                  <a href={h.code} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-500 hover:text-brand-500">
                    <Code2 className="h-3.5 w-3.5" /> Code
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
