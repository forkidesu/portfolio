import { SquareArrowOutUpRight } from "lucide-react";
import { Section } from "@/components/section";
import { SectionLink } from "@/components/section-link";
import { pill } from "@/components/pill";

export function About() {
  return (
    <Section id="about" title="About Me">
      <p className="mx-auto max-w-3xl leading-loose">
        I build web apps from the database to the interface with React, Node.js, Express and
        MongoDB. I like turning ideas into things people can use, and I&apos;m always curious about
        what I can build next.
      </p>
      <div className="flex flex-col justify-center gap-4 sm:flex-row">
        <SectionLink href="#contact" className={pill.filled}>
          Contact Me
        </SectionLink>
        <SectionLink href="#projects" className={pill.outline}>
          <SquareArrowOutUpRight aria-hidden className="size-4" />
          See My Projects
        </SectionLink>
      </div>
    </Section>
  );
}
