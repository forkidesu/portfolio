import { buttonVariants } from "@/components/ui/button";
export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
<section className="flex min-h-[80vh] max-w-3xl flex-col justify-center gap-6 py-24">
      <p className="text-sm font-medium text-primary">Portfolio — under construction</p>
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Hi, I&apos;m Osama.</h1>
      <p className="max-w-xl text-lg text-muted-foreground">
        Backend developer (Node.js / TypeScript) and Software Engineering student at SUST. The
        full site is on its way.
      </p>
    </section>
        <div>
        <a href="https://github.com/forkidesu" aria-label="Github" className={buttonVariants({ size: "icon" })}>

        </a>
      </div>

      <section id="projects" className="scroll-mt-20 py-24">
        <h2 className="text-2xl font-semibold">projects</h2>
      </section>
      <section id="skills" className="scroll-mt-20 py-24">
        <h2 className="text-2xl font-semibold">skills</h2>
      </section>
      <section id="about" className="scroll-mt-20 py-24">
        <h2 className="text-2xl font-semibold">about</h2>
      </section>
      <section id="contact" className="scroll-mt-20 py-24">
        <h2 className="text-2xl font-semibold">contact</h2>
      </section>


    </main>
  );
}
