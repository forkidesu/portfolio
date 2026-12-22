"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";

const links = [
  { label: "Home", href: "#" },
  { label: "Projects", href: "#projects" },
  { label: "Tools", href: "#tools" },
  { label: "About", href: "#about" },
  { label: "Contact Me", href: "#contact" },
];

// Fade the page out, jump to the section, fade back in.
function goTo(href: string) {
  const section = document.getElementById(href.slice(1));
  const jump = () => {
    if (section) section.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
    // Keyboard users carry on from the section they jumped to.
    section?.focus({ preventScroll: true });
  };

  if (window.location.hash !== href) window.history.pushState(null, "", href);

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !document.startViewTransition) jump();
  // Clicking again mid-fade cancels the first fade, which is fine to ignore.
  else document.startViewTransition(jump).ready.catch(() => {});
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#");
  const nav = useRef<HTMLElement>(null);

  // The section crossing the middle of the screen is the one you're in.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        // The hero has no id, so it becomes "#", the same as the Home link.
        if (current) setActiveHref(`#${current.target.id}`);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    document.querySelectorAll("main > section").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // A section without a link uses its id as the label.
  const activeLabel =
    links.find((link) => link.href === activeHref)?.label ?? activeHref.slice(1);

  // Tapping outside or pressing Escape closes the bubble.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!nav.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const onLinkClick = (event: MouseEvent, href: string) => {
    // Let ctrl/cmd/shift + click open a new tab or window as usual.
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    setOpen(false);
    goTo(href);
  };

  // Opening bounces and closing doesn't: a bounce on the way down would cut off the label.
  // The label and the links take turns fading, so they never overlap.
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex h-14 items-start justify-center [view-transition-name:navbar]">
      <nav
        ref={nav}
        data-open={open}
        onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(true)}
        onPointerLeave={(event) => event.pointerType === "mouse" && setOpen(false)}
        className="group pointer-events-auto relative h-7 font-heading w-[calc(var(--label-width,2.75rem)+1.5rem)] overflow-hidden rounded-b-2xl border border-t-0 bg-card/90 backdrop-blur transition-[width,height,border-radius] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] data-[open=true]:h-14 data-[open=true]:duration-400 data-[open=true]:ease-[cubic-bezier(0.34,1.56,0.64,1)] data-[open=true]:rounded-b-[1.75rem] data-[open=true]:w-[min(max(32vw,29rem),calc(100vw-1.5rem))] motion-reduce:transition-none pointer-coarse:h-10"
      >
        <button
          type="button"
          aria-expanded={open}
          inert={open}
          onClick={() => setOpen(true)}
          className="absolute inset-0 grid cursor-pointer place-items-center whitespace-nowrap text-xs font-semibold outline-none transition-opacity delay-150 duration-150 focus-visible:text-primary group-data-[open=true]:opacity-0 group-data-[open=true]:delay-0 group-data-[open=true]:duration-75"
        >
          {/* A new key makes React replace the label, which replays the pop. */}
          <span
            key={activeLabel}
            // Tell the nav how wide the label is, so the closed bubble can hug it.
            ref={(label) => {
              const measure = () =>
                label?.closest("nav")?.style.setProperty("--label-width", `${label.offsetWidth}px`);
              measure();
              // Measure again once the real font has replaced the temporary one.
              document.fonts.ready.then(measure);
            }}
            className="animate-in capitalize duration-300 fade-in zoom-in-50 motion-reduce:animate-none"
          >
            {activeLabel}
          </span>
          <span className="sr-only">, open navigation</span>
        </button>
        <ul
          inert={!open}
          className="absolute inset-0 flex scale-75 items-center justify-center gap-3 whitespace-nowrap text-[clamp(0.625rem,3vw,0.75rem)] opacity-0 sm:gap-6 sm:text-sm transition duration-100 group-data-[open=true]:scale-100 group-data-[open=true]:opacity-100 group-data-[open=true]:delay-75 group-data-[open=true]:duration-300 motion-reduce:transition-none"
        >
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(event) => onLinkClick(event, link.href)}
                aria-current={link.href === activeHref ? "location" : undefined}
                className="py-3 text-center font-semibold outline-none transition-colors hover:text-muted-foreground focus-visible:text-muted-foreground aria-[current=location]:text-primary"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
