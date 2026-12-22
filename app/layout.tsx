import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Navbar } from "@/components/navbar";

// next/font downloads the font at build time and self-hosts it (no request to Google at runtime).
// `variable` exposes it as a CSS variable that globals.css maps to Tailwind's font-sans / font-mono.
const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  title: "Osama — Backend Developer",
  description:
    "Portfolio of Osama, Software Engineering student at SUST building backend systems with Node.js and TypeScript.",
};

// LayoutProps<"/"> is a global type Next.js generates for each route — no import needed.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // The site is dark-only, so the `dark` class is always on.
      className={cn("dark h-full scroll-smooth antialiased font-sans", inter.variable, geistMono.variable)}
    >
      <body className="min-h-full flex flex-col">
        <Navbar/>
        <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-6">          {children}
        </div>
      </body>
    </html>
  );
}
