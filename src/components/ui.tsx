"use client";

import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  desc,
  center,
  children,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  desc?: string;
  center?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div className={`mb-10 flex flex-col gap-6 ${center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"}`}>
      <Reveal className={center ? "max-w-2xl" : "max-w-xl"}>
        <p className="eyebrow mb-3">{eyebrow}</p>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {title} {highlight && <span className="text-gradient">{highlight}</span>}
        </h2>
        {desc && <p className="mt-3 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400 sm:text-[15px]">{desc}</p>}
      </Reveal>
      {children && <Reveal delay={0.1}>{children}</Reveal>}
    </div>
  );
}

export function Counter({ value, decimals = 0, suffix = "" }: { value: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { duration: 2000, bounce: 0 });
  const [text, setText] = useState((0).toFixed(decimals));
  useEffect(() => {
    if (inView) mv.set(value);
  }, [inView, mv, value]);
  useEffect(() => spring.on("change", (v) => setText(v.toFixed(decimals))), [spring, decimals]);
  return (
    <span ref={ref}>
      {text}
      {suffix}
    </span>
  );
}

/** Card that tilts toward the cursor and shows a soft spotlight. */
export function SpotlightCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={`group relative overflow-hidden ${className}`}
      style={{ ["--mx" as string]: "50%", ["--my" as string]: "50%" }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "radial-gradient(400px circle at var(--mx) var(--my), rgba(245,158,11,.12), transparent 40%)" }}
      />
      {children}
    </div>
  );
}
