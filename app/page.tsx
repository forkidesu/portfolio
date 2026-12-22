import { buttonVariants } from "@/components/ui/button";
import { GithubIcon } from "@/components/icons";
export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
<section className="flex min-h-[80vh] max-w-3xl flex-col justify-center gap-6 py-24">
      <p className="text-sm font-medium text-primary">A Developer&apos;s Portfolio  </p>
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Hi, I&apos;m Osama.</h1>
      <p className="max-w-xl text-lg font-['Times_New_Roman',_Times,_serif] text-muted-foreground">
          A Full Stack Developer, Vanilla - MERN - Nextjs.
          <span className="block opacity-30">(The full site is on its way).</span>      </p>
    </section>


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
