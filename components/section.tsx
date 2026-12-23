import { Children, type ReactNode } from "react";
import { Pinned } from "@/components/pinned";
import { Pop } from "@/components/pop";

type SectionProps = {
  id: string;
  title: string;
  children?: ReactNode;
};

// The title comes in first, then each child takes its turn from top to bottom.
export function Section({ id, title, children }: SectionProps) {
  const items = Children.toArray(children);
  return (
    <section id={id} tabIndex={-1} className="section-swap outline-none">
      <Pinned className="min-h-lvh py-24">
        <Pop>
          <h2 className="font-heading text-2xl font-semibold tracking-tight sm:text-5xl">{title}</h2>
        </Pop>
        <div className="mt-10 max-w-xl space-y-8 text-base text-muted-foreground sm:text-lg">
          {items.map((item, index) => (
            <Pop key={index} order={(index + 1) / items.length} delay={(index + 1) * 150}>
              {item}
            </Pop>
          ))}
        </div>
      </Pinned>
    </section>
  );
}
