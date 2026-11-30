"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Loader2, Mail, MapPin, Phone, Send, AlertCircle } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaWhatsapp, FaDiscord } from "react-icons/fa6";
import { useState } from "react";
import { profile } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./ui";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  const direct = [
    { icon: MapPin, label: "Location", value: profile.location },
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: "Phone / WhatsApp", value: profile.phone, href: `https://wa.me/${profile.whatsapp}` },
    { icon: FaLinkedinIn, label: "LinkedIn", value: "faza-e-badar", href: profile.socials.linkedin },
    { icon: FaGithub, label: "GitHub", value: "fazaebadar", href: profile.socials.github },
    { icon: FaDiscord, label: "Discord", value: "Message on Discord", href: profile.socials.discord },
  ];

  const input =
    "w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-zinc-400 focus:border-brand-400 focus:ring-4 focus:ring-brand-400/15 dark:border-white/10 dark:bg-white/[0.03]";

  return (
    <section id="contact" className="relative scroll-mt-20 py-20">
      <div className="container-x">
        <SectionHeading
          eyebrow="Collaboration"
          title="Let's"
          highlight="Connect"
          desc="Have a research idea, a role, or a project in mind? Send a message — it lands straight in my inbox."
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <div className="space-y-6">
              <div>
                <h3 className="font-bold">Direct Contact</h3>
                <p className="text-xs text-zinc-500">Choose your preferred method of communication.</p>
              </div>
              <div className="space-y-2.5">
                {direct.map((d) => {
                  const Inner = (
                    <>
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-zinc-100 text-brand-500 dark:bg-white/[0.05]">
                        <d.icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">{d.label}</p>
                        <p className="truncate text-sm font-medium">{d.value}</p>
                      </div>
                      {d.href && <ArrowUpRight className="h-4 w-4 text-zinc-400 transition group-hover:text-brand-500" />}
                    </>
                  );
                  return d.href ? (
                    <a key={d.label} href={d.href} target="_blank" rel="noreferrer" className="card group flex items-center gap-3 p-3 transition hover:border-brand-400/50">
                      {Inner}
                    </a>
                  ) : (
                    <div key={d.label} className="card flex items-center gap-3 p-3">
                      {Inner}
                    </div>
                  );
                })}
              </div>
              <div className="card overflow-hidden p-1.5">
                <iframe
                  title="Lahore map"
                  src={profile.mapEmbed}
                  className="h-52 w-full rounded-xl grayscale dark:opacity-80 dark:invert-[.9] dark:hue-rotate-180"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} className="card relative space-y-4 overflow-hidden p-6 sm:p-8">
              <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-brand-500/10 blur-3xl" />
              <div className="relative">
                <h3 className="text-lg font-bold">Send a Message</h3>
                <p className="text-xs text-zinc-500">I usually reply within 24 hours.</p>
              </div>
              <div className="relative grid gap-4 sm:grid-cols-2">
                <input name="name" required minLength={2} maxLength={100} placeholder="Your name" className={input} autoComplete="name" />
                <input name="email" type="email" required maxLength={200} placeholder="Your email" className={input} autoComplete="email" />
              </div>
              <select name="topic" defaultValue="Research collaboration" className={`${input} relative`}>
                <option>Research collaboration</option>
                <option>Job / internship opportunity</option>
                <option>Project / freelance work</option>
                <option>Workshop / speaking invite</option>
                <option>Just saying hello</option>
              </select>
              <textarea name="message" required minLength={10} maxLength={5000} rows={6} placeholder="Tell me about your idea…" className={`${input} relative resize-none`} />
              {/* honeypot — bots fill this, humans never see it */}
              <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

              <button type="submit" disabled={status === "sending"} className="btn-primary relative w-full justify-center disabled:opacity-70">
                {status === "sending" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" /> Send Message
                  </>
                )}
              </button>

              <AnimatePresence>
                {status === "sent" && (
                  <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="relative flex items-center gap-2 text-sm text-green-500">
                    <CheckCircle2 className="h-4 w-4" /> Thanks! Your message has been sent — I&apos;ll get back to you soon.
                  </motion.p>
                )}
                {status === "error" && (
                  <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="relative flex items-center gap-2 text-sm text-red-500">
                    <AlertCircle className="h-4 w-4" /> {error} You can also email {profile.email}.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>

        <Reveal>
          <div className="card mt-8 flex flex-col items-start justify-between gap-5 p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h3 className="text-lg font-bold">Start a Conversation</h3>
              <p className="text-sm text-zinc-500">Prefer chat? Reach me instantly on WhatsApp or by email.</p>
            </div>
            <div className="flex gap-3">
              <a href={`https://wa.me/${profile.whatsapp}?text=${encodeURIComponent("Hi Faza, I came across your portfolio and would like to connect.")}`} target="_blank" rel="noreferrer" className="btn-primary">
                <FaWhatsapp className="h-4 w-4" /> WhatsApp
              </a>
              <a href={`mailto:${profile.email}`} className="btn-ghost">
                Email Me <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
