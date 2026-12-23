import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Glide } from "@/components/glide";
import { Pinned } from "@/components/pinned";
import { Pop } from "@/components/pop";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";
import { WarmUp } from "@/components/warm-up";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col overflow-clip -mx-6 px-6">
      <Glide />
      <WarmUp />
<section className="section-swap max-w-4xl">
      <Pinned className="flex min-h-lvh flex-col justify-center gap-6 py-24">
      <Pop>
        <h1 className="font-heading text-[clamp(1.25rem,7.4vw,2.25rem)] font-semibold tracking-tight sm:text-[3.1rem] md:text-6xl lg:text-7xl">
          I&apos;m{" "}
          <span className="text-primary">
            Osama Ahmed
            {/* The typing cursor. Screen readers skip it. */}
            <span aria-hidden className="animate-blink motion-reduce:animate-none">_</span>
          </span>
        </h1>
      </Pop>
      <Pop order={1} delay={150}>
      <p className="text-xl font-semibold sm:text-2xl lg:text-3xl">
          Fullstack Web Developer
      </p>
      </Pop>
      </Pinned>
    </section>

      <About />
      <Projects />
      <Skills />
      <Contact />

    </main>
  );
}
