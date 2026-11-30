"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, BadgeCheck, ChevronLeft, ChevronRight, Images, X, ZoomIn } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { achievements } from "@/data/portfolio";
import { SectionHeading } from "./ui";

type A = (typeof achievements)[number];

function CertCard({ a, onOpen }: { a: A; onOpen: (a: A) => void }) {
  return (
    <div className="card group w-[280px] shrink-0 overflow-hidden p-3 transition-colors duration-300 hover:border-brand-400/60 sm:w-[330px]">
      <button
        onClick={() => onOpen(a)}
        className="relative block aspect-[7/5] w-full overflow-hidden rounded-xl bg-zinc-100 dark:bg-ink-3"
        aria-label={`View ${a.title}`}
      >
        <Image src={a.images[0]} alt={a.title} fill sizes="330px" className="object-cover object-top transition-transform duration-500 group-hover:scale-105" />
        <span className="absolute inset-0 grid place-items-center bg-black/0 opacity-0 transition duration-300 group-hover:bg-black/40 group-hover:opacity-100">
          <ZoomIn className="h-6 w-6 text-white" />
        </span>
        {a.images.length > 1 && (
          <span className="absolute right-2 top-2 flex items-center gap-1 rounded-md bg-black/70 px-1.5 py-0.5 text-[10px] font-semibold text-white">
            <Images className="h-3 w-3" /> {a.images.length}
          </span>
        )}
      </button>
      <div className="p-3">
        <div className="mb-1.5 flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-brand-500">{a.kind}</span>
          {a.link && (
            <span className="flex items-center gap-1 text-[10px] font-semibold text-green-500">
              <BadgeCheck className="h-3.5 w-3.5" /> Linked credential
            </span>
          )}
        </div>
        <h3 className="line-clamp-1 text-sm font-bold leading-snug">{a.title}</h3>
        <p className="mt-1 line-clamp-1 text-[11px] text-zinc-500">{a.issuer}</p>
      </div>
    </div>
  );
}

export default function Achievements() {
  const [open, setOpen] = useState<A | null>(null);
  const [idx, setIdx] = useState(0);
  const half = Math.ceil(achievements.length / 2);
  const rows = [achievements.slice(0, half), achievements.slice(half)];

  const show = (a: A) => {
    setIdx(0);
    setOpen(a);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setIdx((i) => (i + 1) % open.images.length);
      if (e.key === "ArrowLeft") setIdx((i) => (i - 1 + open.images.length) % open.images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <section id="achievements" className="relative scroll-mt-20 py-20">
      <div className="container-x">
        <SectionHeading
          eyebrow="Recognition"
          title="Awards &"
          highlight="Certifications"
          desc="Competition wins, scholarships and verified credentials. Tap any card to view the original."
          center
        />
      </div>

      <div className="space-y-5">
        {rows.map((row, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: i % 2 ? 60 : -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="mask-x pause-hover overflow-hidden"
          >
            <div className={`flex w-max gap-5 ${i % 2 ? "animate-marquee-rev" : "animate-marquee"}`} style={{ animationDuration: "50s" }}>
              {[...row, ...row].map((a, j) => (
                <CertCard key={`${a.title}-${j}`} a={a} onOpen={show} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[80] grid place-items-center bg-black/85 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-ink-2"
            >
              <button onClick={() => setOpen(null)} aria-label="Close" className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-black/60 text-white">
                <X className="h-4 w-4" />
              </button>
              <div className="relative h-[62vh] w-full bg-black">
                <AnimatePresence mode="wait">
                  <motion.div key={idx} className="absolute inset-0" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.25 }}>
                    <Image src={open.images[idx]} alt={open.title} fill sizes="900px" className="object-contain" />
                  </motion.div>
                </AnimatePresence>
                {open.images.length > 1 && (
                  <>
                    <button onClick={() => setIdx((i) => (i - 1 + open.images.length) % open.images.length)} aria-label="Previous" className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/60 text-white hover:bg-brand-500 hover:text-zinc-950">
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button onClick={() => setIdx((i) => (i + 1) % open.images.length)} aria-label="Next" className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/60 text-white hover:bg-brand-500 hover:text-zinc-950">
                      <ChevronRight className="h-5 w-5" />
                    </button>
                    <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
                      {open.images.map((_, i) => (
                        <button key={i} onClick={() => setIdx(i)} aria-label={`Image ${i + 1}`} className={`h-1.5 rounded-full transition-all ${i === idx ? "w-6 bg-brand-400" : "w-1.5 bg-white/50"}`} />
                      ))}
                    </div>
                  </>
                )}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 p-5 text-white">
                <div>
                  <h3 className="font-bold">{open.title}</h3>
                  <p className="text-xs text-zinc-400">{open.issuer}</p>
                </div>
                {open.link && (
                  <a href={open.link} target="_blank" rel="noreferrer" className="btn-primary !py-2 !text-xs">
                    View credential <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
