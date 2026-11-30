"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaWhatsapp, FaKaggle, FaDiscord } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";
import { useEffect, useState } from "react";
import { navLinks, profile } from "@/data/portfolio";

export function FloatingButtons() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <AnimatePresence>
        {show && (
          <motion.button
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="grid h-11 w-11 place-items-center rounded-full border border-zinc-200 bg-white/90 text-zinc-700 shadow-lg backdrop-blur transition hover:text-brand-500 dark:border-white/10 dark:bg-ink-3/90 dark:text-zinc-200"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>
      <a
        href={`https://wa.me/${profile.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="relative grid h-11 w-11 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-green-500/30 transition hover:scale-110"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30" />
        <FaWhatsapp className="relative h-5 w-5" />
      </a>
    </div>
  );
}

export default function Footer() {
  const socials = [
    { href: profile.socials.github, icon: FaGithub, label: "GitHub" },
    { href: profile.socials.linkedin, icon: FaLinkedinIn, label: "LinkedIn" },
    { href: profile.socials.kaggle, icon: FaKaggle, label: "Kaggle" },
    { href: profile.socials.leetcode, icon: SiLeetcode, label: "LeetCode" },
    { href: profile.socials.discord, icon: FaDiscord, label: "Discord" },
    { href: `https://wa.me/${profile.whatsapp}`, icon: FaWhatsapp, label: "WhatsApp" },
    { href: `mailto:${profile.email}`, icon: Mail, label: "Email" },
  ];
  return (
    <footer className="relative mt-10 border-t border-zinc-200 dark:border-white/[0.06]">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_.7fr_1fr_.8fr]">
        <div>
          <p className="text-lg font-bold">{profile.name}</p>
          <p className="text-xs font-semibold text-brand-500">{profile.role}</p>
          <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-zinc-500">
            Building intelligent, trustworthy AI systems — and teaching the next generation to build them too.
          </p>
          <div className="mt-4 flex gap-2">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="grid h-8 w-8 place-items-center rounded-lg border border-zinc-200 text-zinc-500 transition hover:border-brand-400 hover:text-brand-500 dark:border-white/10">
                <s.icon className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-3 text-[11px] font-bold uppercase tracking-wider">Directory</p>
          <ul className="space-y-2">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className="text-[13px] text-zinc-500 transition hover:text-brand-500">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-3 text-[11px] font-bold uppercase tracking-wider">Contact</p>
          <ul className="space-y-2.5 text-[13px] text-zinc-500">
            <li className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 text-brand-500" /> {profile.email}</li>
            <li className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-brand-500" /> {profile.phone}</li>
            <li className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-brand-500" /> Lahore, Pakistan</li>
          </ul>
        </div>
        <div>
          <p className="mb-3 text-[11px] font-bold uppercase tracking-wider">Next Steps</p>
          <a href="#contact" className="btn-primary !px-4 !py-2 !text-xs">Start a Conversation <ArrowRight className="h-3.5 w-3.5" /></a>
          <a href={profile.resume} target="_blank" rel="noreferrer" className="mt-3 block text-[13px] text-zinc-500 hover:text-brand-500">↓ Download CV</a>
          <a href={profile.facultyProfile} target="_blank" rel="noreferrer" className="mt-2 block text-[13px] text-zinc-500 hover:text-brand-500">↗ UMT faculty profile</a>
        </div>
      </div>
      <div className="border-t border-zinc-200 dark:border-white/[0.06]">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-[11px] text-zinc-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.name} · All rights reserved</p>
          <p>Built with Next.js, TypeScript & Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
