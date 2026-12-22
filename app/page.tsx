import { buttonVariants } from "@/components/ui/button";
import { GithubIcon } from "@/components/icons";
import { Glide } from "@/components/glide";
import { Pinned } from "@/components/pinned";
import { Pop } from "@/components/pop";
import { Section } from "@/components/section";

// Placeholder text: swap these for the real thing.
const projects = [
  { name: "Project one", text: "What it does, who it's for and what you built it with, in a sentence or two." },
  { name: "Project two", text: "The problem it solves and the part you're most proud of." },
  { name: "Project three", text: "What you learned building it, with links to the code and the live site." },
];
const tools = [
  { name: "Frontend", text: "The languages and frameworks you build pages with." },
  { name: "Backend", text: "What you use for servers, APIs and databases." },
  { name: "Everyday", text: "Your editor, version control, hosting and design tools." },
];

function Entries({ items }: { items: { name: string; text: string }[] }) {
  return (
    <ul className="space-y-8">
      {items.map((item) => (
        <li key={item.name}>
          <h3 className="font-semibold text-foreground">{item.name}</h3>
          <p>{item.text}</p>
        </li>
      ))}
    </ul>
  );
}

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


      <Section id="projects" title="Projects">
        <Entries items={projects} />
      </Section>
      <Section id="tools" title="Tools">
        <Entries items={tools} />
      </Section>
      <Section id="about" title="About">
        <div className="space-y-6">
          <p>A short intro goes here: who you are, what you study and what kind of work you enjoy most.</p>
          <p>Then how you got into building software, and what you&apos;re looking for next.</p>
          <p>End with something personal, like what you do away from the keyboard.</p>
        </div>
      </Section>
      <Section id="contact" title="Contact Me">
        <div className="space-y-6">
          <p>A friendly line inviting people to get in touch about a job, a project or just to say hi.</p>
          <p>Your email address and the best way to reach you go here.</p>
        </div>
      </Section>


    </main>
  );
}
