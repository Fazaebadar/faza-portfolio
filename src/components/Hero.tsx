"use client";

import { AnimatePresence, motion, type Variants } from "framer-motion";
import { ArrowRight, Award, Brain, Code2, Eye, FlaskConical, GraduationCap, Mail, Sparkles, Bot, Microscope } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaWhatsapp, FaKaggle, FaDiscord } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";
import Image from "next/image";
import { useEffect, useState } from "react";
import { profile, stats } from "@/data/portfolio";
import { Counter } from "./ui";

const tagIcons = [Brain, Sparkles, Bot, Eye, Microscope];
const statIcons = { graduation: GraduationCap, flask: FlaskConical, code: Code2, award: Award } as const;

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } } };
const item: Variants = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } } };

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setRoleIdx((i) => (i + 1) % profile.rotatingRoles.length), 2600);
    return () => clearInterval(t);
  }, []);

  const socials = [
    { href: profile.socials.github, icon: FaGithub, label: "GitHub" },
    { href: profile.socials.linkedin, icon: FaLinkedinIn, label: "LinkedIn" },
    { href: profile.socials.kaggle, icon: FaKaggle, label: "Kaggle" },
    { href: profile.socials.leetcode, icon: SiLeetcode, label: "LeetCode" },
    { href: profile.socials.discord, icon: FaDiscord, label: "Discord" },
    { href: `mailto:${profile.email}`, icon: Mail, label: "Email" },
    { href: `https://wa.me/${profile.whatsapp}`, icon: FaWhatsapp, label: "WhatsApp" },
  ];

  return (
    <section id="home" className="relative overflow-hidden pt-28 sm:pt-32">
      {/* ambient background */}
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div className="pointer-events-none absolute -left-40 top-40 h-[420px] w-[420px] rounded-full bg-brand-500/10 blur-[80px]" />
      <div className="pointer-events-none absolute -right-20 top-10 h-[380px] w-[380px] rounded-full bg-orange-600/10 blur-[80px]" />

      <div className="container-x relative grid items-center gap-14 pb-14 lg:grid-cols-[1.15fr_.85fr]">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item} className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-brand-400/10 px-3 py-1 text-[11px] font-medium text-brand-600 dark:text-brand-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
            </span>
            {profile.status}
          </motion.div>

          <motion.h1 variants={item} className="text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.6rem]">
            {profile.headline.lead}{" "}
            <span className="text-gradient">{profile.headline.highlight}</span>
            {profile.headline.tail}
          </motion.h1>

          <motion.div variants={item} className="mt-4 flex h-8 items-center gap-2 text-base font-medium text-zinc-500 dark:text-zinc-400 sm:text-lg">
            <span>Building</span>
            <span className="relative inline-flex overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIdx}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="font-semibold text-zinc-900 dark:text-white"
                >
                  {profile.rotatingRoles[roleIdx]}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="h-5 w-[2px] animate-pulse bg-brand-400" />
          </motion.div>

          <motion.p variants={item} className="mt-5 max-w-xl text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
            {profile.summary}
          </motion.p>

          <motion.div variants={item} className="mt-6 flex max-w-xl flex-wrap gap-2">
            {profile.tags.map((t, i) => {
              const Icon = tagIcons[i % tagIcons.length];
              return (
                <span key={t} className="chip">
                  <Icon className="h-3 w-3 text-brand-500" /> {t}
                </span>
              );
            })}
          </motion.div>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#contact" className="btn-primary group">
              Contact Me <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#projects" className="btn-ghost">
              Explore Portfolio
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-7 flex items-center gap-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="grid h-9 w-9 place-items-center rounded-lg border border-zinc-200 text-zinc-500 transition hover:-translate-y-0.5 hover:border-brand-400 hover:text-brand-500 dark:border-white/10 dark:text-zinc-400"
              >
                <s.icon className="h-4 w-4" />
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto aspect-square w-[280px] sm:w-[340px] lg:w-[380px]"
        >
          <div className="absolute -inset-10 rounded-full border border-dashed border-brand-400/20 animate-spin-slower" />
          <div className="absolute -inset-5 rounded-full border border-brand-400/15" />
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-brand-300 via-brand-500 to-orange-600 shadow-[0_0_120px_-20px_rgba(245,158,11,.8)]" />
          <div className="absolute inset-0 rounded-full border-2 border-brand-400 animate-pulse-ring" />
          <div className="absolute inset-[10px] rounded-full bg-ink" />
          <div className="absolute inset-[18px] overflow-hidden rounded-full bg-gradient-to-b from-brand-400 to-orange-600 animate-float">
            <Image src={profile.photo} alt={`${profile.name} portrait`} fill priority sizes="380px" className="object-cover" />
          </div>
          {/* orbiting badges */}
          <div className="absolute -inset-10 animate-spin-slow">
            {[Brain, FlaskConical, Bot].map((Icon, i) => (
              <span
                key={i}
                className="absolute grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-ink/90 text-brand-400 shadow-lg backdrop-blur"
                style={{
                  left: `${50 + 50 * Math.cos((i * 2 * Math.PI) / 3)}%`,
                  top: `${50 + 50 * Math.sin((i * 2 * Math.PI) / 3)}%`,
                  transform: "translate(-50%,-50%)",
                }}
              >
                <Icon className="h-4 w-4" />
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* stats bar */}
      <div className="container-x relative pb-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          className="card grid grid-cols-2 gap-6 p-5 sm:p-6 md:grid-cols-4"
        >
          {stats.map((s) => {
            const Icon = statIcons[s.icon];
            return (
              <div key={s.label} className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-brand-400/25 bg-brand-400/10 text-brand-500">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xl font-bold sm:text-2xl">
                    {s.decimals > 0 ? (
                      <span>{s.value.toFixed(s.decimals)}{s.suffix}</span>
                    ) : (
                      <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} />
                    )}
                  </div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">{s.label}</div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
