"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type PopProps = {
  children: ReactNode;
  /** Its turn in the section: 0 comes first, 1 comes last, 0.5 is halfway between. */
  order?: number;
  /** Wait this many ms after the section arrives. */
  delay?: number;
};

// Brings its children in when their section arrives, and resets them when it leaves.
// Scrolling slowly, "order" decides whose turn it is to brighten (see .pop-turn in globals.css).
// Arriving quickly, or from a nav link, "delay" does the same job.
export function Pop({ children, order = 0, delay = 0 }: PopProps) {
  const wrapper = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = wrapper.current?.closest("section");
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      // Shrink the screen to a line across its middle: the section on it is the current one.
      rootMargin: "-50% 0px -50% 0px",
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // The first one pops in at once, so the screen is never empty. The rest rise gently into place.
  const start =
    order === 0
      ? "origin-left translate-y-8 scale-50 opacity-0 supports-[animation-timeline:view()]:opacity-100"
      : "translate-y-5 opacity-0";

  return (
    <div
      ref={wrapper}
      className="pop-turn"
      style={{ "--order": order, "--first": order === 0 ? 0.3 : 0 } as CSSProperties}
    >
      <div
        data-visible={visible}
        style={{ transitionDelay: visible ? `${delay}ms` : undefined }}
        className={`${start} transition duration-0 ease-[cubic-bezier(0.22,1,0.36,1)] data-[visible=true]:translate-y-0 data-[visible=true]:scale-100 data-[visible=true]:opacity-100 data-[visible=true]:duration-700 motion-reduce:translate-y-0 motion-reduce:scale-100 motion-reduce:opacity-100 motion-reduce:transition-none noscript:translate-y-0 noscript:scale-100 noscript:opacity-100`}
      >
        {children}
      </div>
    </div>
  );
}
