"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type PopProps = {
  children: ReactNode;
  /** Wait this many ms before popping, so several items can pop one after another. */
  delay?: number;
};

// Pops its children in when their section arrives, and resets them when it leaves.
export function Pop({ children, delay = 0 }: PopProps) {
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

  return (
    <div ref={wrapper}>
      {/* Where scrolling already fades the section (see .section-swap), only move and grow here. */}
      <div
        data-visible={visible}
        style={{ transitionDelay: visible ? `${delay}ms` : undefined }}
        className="origin-left translate-y-8 scale-50 opacity-0 transition duration-500 supports-[animation-timeline:view()]:opacity-100 ease-[cubic-bezier(0.22,1,0.36,1)] data-[visible=true]:translate-y-0 data-[visible=true]:scale-100 data-[visible=true]:opacity-100 motion-reduce:translate-y-0 motion-reduce:scale-100 motion-reduce:opacity-100 motion-reduce:transition-none noscript:translate-y-0 noscript:scale-100 noscript:opacity-100"
      >
        {children}
      </div>
    </div>
  );
}
