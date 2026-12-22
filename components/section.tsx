import type { ReactNode } from "react";
import { Pinned } from "@/components/pinned";
import { Pop } from "@/components/pop";

type SectionProps = {
  id: string;
  title: string;
  children?: ReactNode;
};

export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} tabIndex={-1} className="section-swap outline-none">
      <Pinned className="min-h-lvh py-24">
        <Pop>
          <h2 className="font-heading text-2xl font-semibold tracking-tight sm:text-5xl">{title}</h2>
        </Pop>
        {children}
      </Pinned>
    </section>
  );
}
