import type { Metadata, Viewport } from "next";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource/poppins/800.css";
import "./globals.css";
import { profile } from "@/data/portfolio";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  ),
  title: `${profile.name} — ${profile.role}`,
  description: profile.summary,
  keywords: [
    "Faza E Badar", "AI Engineer", "Machine Learning", "Generative AI", "Agentic AI",
    "Computer Vision", "Research", "UMT Lahore", "Software Engineer", "Portfolio",
  ],
  authors: [{ name: profile.name }],
  openGraph: {
    title: `${profile.name} — ${profile.role}`,
    description: profile.summary,
    type: "website",
    images: ["/projects/proofpatch.webp"],
  },
  twitter: { card: "summary_large_image", title: profile.name, description: profile.summary },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#09090b" };

// Applies the saved theme before paint so there's no flash.
const themeScript = `(function(){try{if(localStorage.getItem('theme')==='light'){document.documentElement.classList.remove('dark')}}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
