"use client";

import { useEffect, useRef } from "react";

const SIZE = 600; // How far the glow reaches, in pixels.
const COLOR = "rgba(40, 212, 178, 0.15)"; // The site's green, then its strength from 0 to 1.

const glowAt = (x: number, y: number) =>
  `radial-gradient(${SIZE}px at ${x}px ${y}px, ${COLOR}, transparent 80%)`;

// A soft green light that follows the mouse. Rests in the top left corner until the mouse moves.
export function Glow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Written straight to the element, so moving the mouse doesn't make React render anything.
    const onMove = (event: MouseEvent) => {
      if (ref.current) ref.current.style.background = glowAt(event.clientX, event.clientY);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-30"
      style={{ background: glowAt(0, 0) }}
    />
  );
}
