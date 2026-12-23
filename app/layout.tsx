import type { Metadata } from "next";
import { Onest, Unbounded } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Glow } from "@/components/glow";



// Onest is for reading. Unbounded, wide and round like the nav bubble, is for your name and the headers.
const onest = Onest({ subsets: ["latin"], variable: "--font-sans" });
const unbounded = Unbounded({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  title: "Osama — Software Developer",
  description:
    "Portfolio of Osama, a Software Engineer building systems with Node.js and TypeScript.",
};

// LayoutProps<"/"> is a global type Next.js generates for each route — no import needed.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // The site is dark-only, so the `dark` class is always on.
      className={cn("dark h-full scroll-smooth antialiased font-sans", onest.variable, unbounded.variable)}
    >
      <body className="min-h-full flex flex-col">
        <Glow />
        <Navbar/>
        <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-6">          {children}
        </div>

        <Footer/>
      </body>
    </html>
  );
}
