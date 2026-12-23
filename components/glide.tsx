"use client";

import { useEffect } from "react";

// If you stop between two sections, carry on to the one you were heading for.
// It only ever moves the way you were scrolling, so the page never pulls back.
export function Glide() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let lastY = window.scrollY;
    let goingDown = true;
    let timer: number | undefined;

    const readDirection = () => {
      const y = window.scrollY;
      if (y !== lastY) goingDown = y > lastY;
      lastY = y;
    };
    // Asking where the page is makes the browser stop and work it out, so a few times a second is plenty.
    let lastRead = 0;
    const onScroll = (event: Event) => {
      if (event.timeStamp - lastRead < 100) return;
      lastRead = event.timeStamp;
      readDirection();
    };
    const cancel = () => window.clearTimeout(timer);
    const onScrollEnd = () => {
      readDirection();
      cancel();
      timer = window.setTimeout(() => {
        const screen = window.innerHeight;
        for (const section of document.querySelectorAll("main > section")) {
          // How far below the top of the screen this section starts, in screens.
          const distance = section.getBoundingClientRect().top / screen;
          // Outside this range the text is fully bright, so stopping there is fine.
          if (distance <= 0.15 || distance >= 0.85) continue;
          const top = window.scrollY + (goingDown ? distance : distance - 1) * screen;
          window.scrollTo({ top, behavior: "smooth" });
          return;
        }
      }, 200);
    };

    const passive = { passive: true };
    window.addEventListener("scroll", onScroll, passive);
    document.addEventListener("scrollend", onScrollEnd);
    window.addEventListener("wheel", cancel, passive);
    window.addEventListener("pointerdown", cancel);
    window.addEventListener("keydown", cancel);
    return () => {
      cancel();
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("scrollend", onScrollEnd);
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("pointerdown", cancel);
      window.removeEventListener("keydown", cancel);
    };
  }, []);

  return null;
}
