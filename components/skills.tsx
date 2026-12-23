import { Section } from "@/components/section";
import { skillIcons } from "@/components/skill-icons";

// The cards, in order. To add one, add its logo to skill-icons.ts.
const skills = Object.entries(skillIcons).map(([name, path]) => ({ name, path }));

function Cards({ copy = false }: { copy?: boolean }) {
  return skills.map(({ name, path }) => (
    <li
      key={name}
      // The second set only fills the loop, so screen readers skip it.
      aria-hidden={copy || undefined}
      className={`flex h-25 min-w-25 shrink-0 flex-col items-center justify-center gap-2.5 rounded-[10px] bg-card px-2 ${copy ? "motion-reduce:hidden" : ""}`}
    >
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="size-10 text-primary">
        <path d={path} />
      </svg>
      <span className="text-[0.9375rem]">{name}</span>
    </li>
  ));
}

const edge = "pointer-events-none absolute inset-y-0 w-1/5 fade-to-page motion-reduce:hidden";

// A strip of cards that slides past forever. Resting the mouse on it stops it.
export function Skills() {
  return (
    <Section id="tools" title="Tools">
      <p className="mx-auto max-w-2xl leading-loose">
        All the tools I use to build my apps, currently learning{" "}
        <span className="text-primary">Next.js</span>.
      </p>
      <div className="relative mx-auto max-w-[50rem] overflow-hidden text-foreground">
        <ul className="flex w-max animate-strip gap-5 hover:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center">
          <Cards />
          <Cards copy />
        </ul>
        {/* The cards fade out at both edges. */}
        <div aria-hidden className={`${edge} left-0 -scale-x-100`} />
        <div aria-hidden className={`${edge} right-0`} />
      </div>
    </Section>
  );
}
