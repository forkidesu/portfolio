import { buttonVariants } from "@/components/ui/button";
import { GithubIcon } from "@/components/icons";
import { Glide } from "@/components/glide";
import { Pinned } from "@/components/pinned";
import { Pop } from "@/components/pop";
import { Section } from "@/components/section";
export default function Home() {
  return (
    <main className="flex flex-1 flex-col overflow-y-clip">
      <Glide />
<section className="section-swap max-w-3xl">
      <Pinned className="flex min-h-lvh flex-col justify-center gap-6 py-24">
      <Pop>
        <h1 className="font-heading text-[clamp(1.75rem,9vw,2.25rem)] font-semibold tracking-tight sm:text-6xl lg:text-7xl">Hi, I&apos;m Osama.</h1>
      </Pop>
      <Pop delay={120}>
      <p className="max-w-xl text-base text-primary sm:text-lg">
          A Full Stack Developer, Vanilla - MERN - Nextjs.
          <span className="block text-muted-foreground opacity-30">(The full site is on its way).</span>      </p>
      </Pop>
      </Pinned>
    </section>


      <Section id="projects" title="projects" />
      <Section id="tools" title="tools" />
      <Section id="about" title="about" />
      <Section id="contact" title="contact" />


    </main>
  );
}
