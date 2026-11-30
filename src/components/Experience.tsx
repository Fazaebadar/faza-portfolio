"use client";

import { motion, useScroll } from "framer-motion";
import { ArrowUpRight, Briefcase, GraduationCap } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa6";
import { useRef } from "react";
import { education, experience, profile } from "@/data/portfolio";
import { Reveal, SectionHeading, SpotlightCard } from "./ui";

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });

  return (
    <section id="experience" className="relative scroll-mt-20 py-20">
      <div className="container-x">
        <SectionHeading
          eyebrow="Teaching · Leadership · Education"
          title="Experience &"
          highlight="Education"
          desc="From leading AI and Computer Vision labs to mentoring the next generation of engineers."
        >
          <a href={profile.linkedinExperience} target="_blank" rel="noreferrer" className="btn-ghost">
            <FaLinkedinIn className="h-4 w-4 text-[#0A66C2]" /> Full experience on LinkedIn <ArrowUpRight className="h-4 w-4" />
          </a>
        </SectionHeading>

        <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
          <div ref={ref} className="relative pl-8">
            <div className="absolute left-[11px] top-2 h-[calc(100%-1rem)] w-px bg-zinc-200 dark:bg-white/10" />
            <motion.div
              style={{ scaleY: scrollYProgress }}
              className="absolute left-[11px] top-2 h-[calc(100%-1rem)] w-px origin-top bg-gradient-to-b from-brand-300 to-orange-500"
            />
            <div className="space-y-6">
              {experience.map((e, i) => (
                <Reveal key={e.role + e.org} delay={i * 0.05}>
                  <div className="relative">
                    <span className="absolute -left-8 top-6 grid h-6 w-6 place-items-center rounded-full border border-brand-400/50 bg-white dark:bg-ink">
                      <span className="h-2 w-2 rounded-full bg-brand-400" />
                    </span>
                    <SpotlightCard className="card p-6 transition-colors hover:border-brand-400/40">
                      <div className="relative flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h3 className="flex items-center gap-2 text-base font-bold">
                            <Briefcase className="h-4 w-4 text-brand-500" /> {e.role}
                          </h3>
                          <p className="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">{e.org}</p>
                        </div>
                        <div className="text-right">
                          <span className="rounded-full border border-brand-400/30 bg-brand-400/10 px-2.5 py-0.5 text-[10px] font-semibold text-brand-600 dark:text-brand-300">
                            {e.period}
                          </span>
                          <p className="mt-1 text-[11px] text-zinc-500">{e.place}</p>
                        </div>
                      </div>
                      <ul className="relative mt-4 space-y-2">
                        {e.points.map((p) => (
                          <li key={p} className="flex gap-2.5 text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-400" />
                            {p}
                          </li>
                        ))}
                      </ul>
                      {"link" in e && e.link && (
                        <a href={e.link} target="_blank" rel="noreferrer" className="relative mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-500 hover:underline">
                          {"linkLabel" in e && e.linkLabel ? e.linkLabel : "See highlight"} <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </SpotlightCard>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.15}>
            <div className="card overflow-hidden lg:sticky lg:top-20">
              <div className="relative bg-gradient-to-br from-brand-400 to-orange-600 p-6 text-zinc-950">
                <GraduationCap className="mb-3 h-8 w-8" />
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] opacity-70">Education</p>
                <h3 className="mt-1 text-lg font-bold leading-snug">{education.degree}</h3>
              </div>
              <div className="space-y-4 p-6">
                <p className="text-sm font-semibold">{education.school}</p>
                <div className="flex items-center justify-between text-xs text-zinc-500">
                  <span>{education.period}</span>
                </div>
                <div className="rounded-xl border border-brand-400/25 bg-brand-400/5 p-4 text-center">
                  <p className="text-3xl font-extrabold text-gradient">{education.cgpa.split(" ")[0]}</p>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">CGPA out of 4.00</p>
                </div>
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-brand-500">Semester GPA</p>
                    <p className="text-[10px] text-zinc-500">{education.creditHours} credit hours</p>
                  </div>
                  <div className="flex h-28 items-end gap-1.5">
                    {education.semesters.map((t, i) => {
                      const h = ((t.sgpa - 3) / 1) * 100;
                      return (
                        <div key={t.term} className="group/bar relative flex h-full flex-1 flex-col justify-end">
                          <span className="pointer-events-none absolute -top-1 left-1/2 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded bg-zinc-900 px-1.5 py-0.5 text-[9px] font-bold text-white opacity-0 transition group-hover/bar:opacity-100">
                            {t.term}: {t.sgpa.toFixed(2)}
                          </span>
                          <motion.div
                            initial={{ height: 0 }}
                            whileInView={{ height: `${h}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.9, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                            className={`w-full rounded-t-md ${t.sgpa >= 3.85 ? "bg-gradient-to-t from-orange-500 to-brand-300" : "bg-brand-400/40 group-hover/bar:bg-brand-400/70"}`}
                          />
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-1 flex gap-1.5">
                    {education.semesters.map((t) => (
                      <span key={t.term} className="flex-1 text-center text-[8px] text-zinc-500">{t.term.split(" ")[1]}</span>
                    ))}
                  </div>
                  <p className="mt-2 text-[11px] text-zinc-500">
                    Best semesters: <span className="font-semibold text-brand-500">3.90</span> & <span className="font-semibold text-brand-500">3.86</span> in final year.
                  </p>
                </div>
                <div>
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-brand-500">Key Coursework</p>
                  <div className="flex flex-wrap gap-1.5">
                    {education.coursework.map((c) => (
                      <span key={c.name} className="inline-flex items-center gap-1 rounded-md border border-zinc-200 px-2 py-0.5 text-[10px] text-zinc-600 dark:border-white/10 dark:text-zinc-300">
                        {c.name} <b className="text-green-500">{c.grade}</b>
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-brand-500">Final Year Project</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-400">{education.fyp}</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
