"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { journey } from "@/data/portfolio";
import { TechIcon } from "./icons";

const orbit = ["Python", "PyTorch", "TensorFlow", "OpenAI GPT", "LangChain", "OpenCV", "Hugging Face", "Scikit-learn", "Jupyter", "Kaggle", "Docker", "YOLO"];

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.28em] inline-block">
      {word}
    </motion.span>
  );
}

export default function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = journey.split(" ");

  return (
    <section className="relative py-16">
      <div className="container-x">
        <div className="mb-8 flex items-center gap-4">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-brand-400/40" />
          <span className="rounded-full border border-brand-400/30 px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-brand-500">The Journey</span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-brand-400/40" />
        </div>

        <div ref={ref} className="card relative grid items-center gap-10 overflow-hidden p-8 sm:p-12 md:grid-cols-[220px_1fr]">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-500/10 blur-3xl" />
          <div className="relative mx-auto h-52 w-52">
            <div className="absolute inset-0 animate-spin-slow">
              {orbit.map((t, i) => {
                const a = (i / orbit.length) * Math.PI * 2;
                const r = i % 2 ? 42 : 30;
                return (
                  <span
                    key={t}
                    className="absolute grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-zinc-100 shadow dark:bg-ink-3"
                    style={{ left: `${50 + r * Math.cos(a)}%`, top: `${50 + r * Math.sin(a)}%`, transform: "translate(-50%,-50%)" }}
                  >
                    <TechIcon name={t} className="h-4 w-4" />
                  </span>
                );
              })}
            </div>
            <div className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gradient-to-br from-brand-300 to-orange-600 text-sm font-extrabold text-zinc-950 shadow-[0_0_40px_rgba(245,158,11,.6)]">
              AI
            </div>
          </div>

          <p className="relative text-xl font-semibold leading-relaxed sm:text-2xl">
            {words.map((w, i) => (
              <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
