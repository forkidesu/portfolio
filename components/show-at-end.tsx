"use client";

import { useEffect, useState, type ReactNode } from "react";

// Slides its content up from the bottom edge on the last section, and back down when you leave it.
export function ShowAtEnd({ className, children }: { className?: string; children: ReactNode }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const last = document.querySelector("main > section:last-of-type");
    if (!last) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      // The section crossing the middle of the screen is the one you're in.
      rootMargin: "-50% 0px -50% 0px",
    });
    observer.observe(last);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      data-visible={visible}
      // While it's away, clicks and the Tab key skip it.
      inert={!visible}
      className={`translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] data-[visible=true]:pointer-events-auto data-[visible=true]:translate-y-0 motion-reduce:transition-none ${className ?? ""}`}
    >
      {children}
    </div>
  );
}
