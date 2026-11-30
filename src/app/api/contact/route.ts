import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

// Very small in-memory rate limit (per server instance).
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 5;
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = String(body.name ?? "").trim().slice(0, 100);
  const email = String(body.email ?? "").trim().slice(0, 200);
  const topic = String(body.topic ?? "General").trim().slice(0, 100);
  const message = String(body.message ?? "").trim().slice(0, 5000);
  const honeypot = String(body.company ?? "");

  if (honeypot) return NextResponse.json({ ok: true }); // silently drop bots
  if (name.length < 2 || message.length < 10 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please fill in your name, a valid email and a message." }, { status: 400 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ error: "Too many messages — please try again later." }, { status: 429 });

  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  const to = process.env.CONTACT_TO || user;
  if (!user || !pass || !to) {
    console.error("Contact form: GMAIL_USER / GMAIL_APP_PASSWORD env vars are missing.");
    return NextResponse.json({ error: "Email service is not configured yet." }, { status: 500 });
  }

  const transporter = nodemailer.createTransport({ service: "gmail", auth: { user, pass } });

  const html = `
  <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;border:1px solid #eee;border-radius:12px;overflow:hidden">
    <div style="background:linear-gradient(135deg,#fbbf24,#f97316);padding:20px 24px;color:#09090b">
      <h2 style="margin:0">New portfolio message</h2>
      <p style="margin:4px 0 0;font-size:13px">${esc(topic)}</p>
    </div>
    <div style="padding:24px;color:#18181b">
      <p><b>Name:</b> ${esc(name)}</p>
      <p><b>Email:</b> <a href="mailto:${esc(email)}">${esc(email)}</a></p>
      <p><b>Message:</b></p>
      <div style="white-space:pre-wrap;background:#fafafa;border-radius:8px;padding:14px;border:1px solid #eee">${esc(message)}</div>
      <p style="font-size:12px;color:#71717a;margin-top:20px">Hit “Reply” to answer ${esc(name)} directly.</p>
    </div>
  </div>`;

  try {
    // 1) Notification to Faza's inbox
    await transporter.sendMail({
      from: `"Portfolio Contact" <${user}>`,
      to,
      replyTo: `"${name.replace(/"/g, "")}" <${email}>`,
      subject: `📩 ${topic} — ${name}`,
      text: `From: ${name} <${email}>\nTopic: ${topic}\n\n${message}`,
      html,
    });

    // 2) Friendly auto-reply to the sender (failure here doesn't fail the request)
    await transporter
      .sendMail({
        from: `"Faza E Badar" <${user}>`,
        to: email,
        subject: "Thanks for reaching out — Faza E Badar",
        text: `Hi ${name},\n\nThank you for your message! I've received it and will get back to you within 24–48 hours.\n\nBest regards,\nFaza E Badar\nAI Engineer & Researcher`,
      })
      .catch((e) => console.error("Auto-reply failed:", e));

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("Contact form send failed:", e);
    return NextResponse.json({ error: "Couldn't send right now." }, { status: 500 });
  }
}
