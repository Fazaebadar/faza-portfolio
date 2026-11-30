"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Download, Sparkles } from "lucide-react";
import { about, profile } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./ui";

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-20 py-20">
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full glow-amber" />
      <div className="container-x relative">
        <SectionHeading eyebrow="About Me" title="Learn It. Build It." highlight="Teach It." desc="Graduate, lab engineer, hackathon builder and co-author — the story behind the work." />

        <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-stretch lg:gap-14">
          <motion.figure
            initial={{ opacity: 0, x: -40, rotate: -2 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:h-full"
          >
            <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-zinc-200 shadow-[0_0_70px_-15px_rgba(245,158,11,.45)] dark:border-white/10 lg:aspect-auto lg:h-full lg:min-h-[520px]">
              <Image
                src={about.photo}
                alt={about.photoAlt}
                fill
                sizes="(max-width:1024px) 100vw, 50vw"
                className="object-cover object-[42%_center] transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5 pt-16">
                <p className="flex items-center gap-2 text-xs font-semibold text-white">
                  <Sparkles className="h-3.5 w-3.5 text-brand-300" /> {about.caption}
                </p>
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
              className="absolute -bottom-5 -right-2 rounded-2xl border border-brand-400/40 bg-white px-4 py-3 shadow-xl dark:bg-ink-2 sm:-right-5"
            >
              <p className="text-2xl font-extrabold text-gradient">3.61</p>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">CGPA / 4.00</p>
            </motion.div>
          </motion.figure>

          <div>
            <Reveal>
              <p className="text-xl font-bold leading-snug sm:text-2xl">{about.intro}</p>
            </Reveal>
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.1 + i * 0.1}>
                <p className="mt-4 text-[14px] leading-relaxed text-zinc-600 dark:text-zinc-400">{p}</p>
              </Reveal>
            ))}

            <div className="mt-7 grid grid-cols-2 gap-3">
              {about.facts.map((f, i) => (
                <motion.div
                  key={f.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.06 }}
                  whileHover={{ y: -3 }}
                  className="card p-3.5 transition-colors hover:border-brand-400/50"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-brand-500">{f.label}</p>
                  <p className="mt-1 text-[13px] font-semibold leading-snug">{f.value}</p>
                </motion.div>
              ))}
            </div>

            <Reveal delay={0.3}>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#contact" className="btn-primary">Let&apos;s Talk <ArrowRight className="h-4 w-4" /></a>
                <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-ghost"><Download className="h-4 w-4" /> Download CV</a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
