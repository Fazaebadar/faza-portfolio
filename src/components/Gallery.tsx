"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, GraduationCap, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { gallery } from "@/data/portfolio";
import { SectionHeading } from "./ui";

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const n = gallery.photos.length;

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % n));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + n) % n));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, n]);

  return (
    <section id="gallery" className="relative scroll-mt-20 py-20">
      <div className="container-x">
        <SectionHeading eyebrow="Milestone" title={gallery.title} highlight="🎓" desc={gallery.subtitle} center />

        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {gallery.photos.map((p, i) => (
            <motion.button
              key={p.src}
              onClick={() => setOpen(i)}
              initial={{ opacity: 0, y: 60, rotate: i % 2 ? 3 : -3 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`group relative aspect-[3/4] overflow-hidden rounded-2xl border border-zinc-200 dark:border-white/10 ${i % 2 ? "md:mt-10" : ""}`}
              aria-label={p.alt}
            >
              <Image src={p.src} alt={p.alt} fill sizes="(max-width:768px) 50vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="absolute bottom-3 left-3 flex translate-y-3 items-center gap-1.5 rounded-full bg-brand-400 px-2.5 py-1 text-[10px] font-bold text-zinc-950 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <GraduationCap className="h-3 w-3" /> Class of 2026
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-[80] grid place-items-center bg-black/90 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <button onClick={() => setOpen(null)} aria-label="Close" className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white">
              <X className="h-5 w-5" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + n) % n); }}
              aria-label="Previous"
              className="absolute left-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-brand-500 hover:text-zinc-950"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % n); }}
              aria-label="Next"
              className="absolute right-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-brand-500 hover:text-zinc-950"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <AnimatePresence mode="wait">
              <motion.div
                key={open}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                onClick={(e) => e.stopPropagation()}
                className="relative h-[85vh] w-full max-w-2xl"
              >
                <Image src={gallery.photos[open].src} alt={gallery.photos[open].alt} fill sizes="700px" className="rounded-2xl object-contain" />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
