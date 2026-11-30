"use client";

import { ArrowRight, CheckCircle2, FlaskConical, GraduationCap, Rocket } from "lucide-react";
import { Reveal, SectionHeading, SpotlightCard } from "./ui";

const offers = [
  {
    icon: FlaskConical,
    kicker: "Research · Collaboration",
    title: "Research Collaboration",
    desc: "Co-authoring work on trustworthy AI, agentic systems and AI-assisted software engineering.",
    points: ["Reproducible experiments & evaluation", "Benchmarking & ablation studies", "Manuscript writing & review", "Open-source research tooling"],
    cta: "Propose a collaboration",
  },
  {
    icon: Rocket,
    kicker: "Available · AI Engineering",
    title: "AI / ML Engineering Roles",
    desc: "Building production-minded AI products — from multi-agent workflows to RAG assistants and CV pipelines.",
    points: ["Multi-agent & LLM applications", "RAG with vector databases", "Computer vision & deep learning", "Streamlit / Next.js AI front-ends"],
    cta: "Discuss a role",
    featured: true,
  },
  {
    icon: GraduationCap,
    kicker: "Teaching · Mentoring",
    title: "Workshops & Mentoring",
    desc: "Hands-on sessions in AI, ML, CV and DSA — the same labs I run at UMT and with IEEE WIE.",
    points: ["AI / ML / CV lab sessions", "DSA & interview prep", "Women in Engineering outreach", "Technical talks & workshops"],
    cta: "Invite me to speak",
  },
];

export default function Collaborate() {
  return (
    <section className="relative py-20">
      <div className="container-x">
        <SectionHeading eyebrow="Open to Opportunities" title="Want to build the" highlight="next breakthrough?" desc="Research collaborations, AI engineering roles, PhD/MS opportunities and speaking invitations are all welcome." center />
        <div className="grid gap-5 md:grid-cols-3">
          {offers.map((o, i) => (
            <Reveal key={o.title} delay={i * 0.1}>
              <SpotlightCard
                className={`card flex h-full flex-col p-6 ${o.featured ? "border-brand-400/60 shadow-[0_0_60px_-20px_rgba(245,158,11,.5)] dark:border-brand-400/50" : ""}`}
              >
                <div className="relative mb-5 flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-400 text-zinc-950">
                    <o.icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-green-500/30 bg-green-500/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-green-500">● Available</span>
                </div>
                <p className="relative text-[10px] font-bold uppercase tracking-wider text-brand-500">{o.kicker}</p>
                <h3 className="relative mt-1 text-lg font-bold">{o.title}</h3>
                <p className="relative mt-2 text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-400">{o.desc}</p>
                <ul className="relative mt-4 space-y-2">
                  {o.points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-[13px] text-zinc-700 dark:text-zinc-300">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-green-500" /> {p}
                    </li>
                  ))}
                </ul>
                <a href="#contact" className="btn-primary relative mt-6 justify-between">
                  {o.cta} <ArrowRight className="h-4 w-4" />
                </a>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
