"use client";

import type { ComponentProps, MouseEvent } from "react";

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

type SectionLinkProps = Omit<ComponentProps<"a">, "href" | "onClick"> & {
  /** The section's id with a # in front, or just "#" for the top. */
  href: string;
  /** Runs right before the jump. */
  onGo?: () => void;
};

// A link to a section of this page, with the same fade as the navbar.
export function SectionLink({ href, onGo, ...props }: SectionLinkProps) {
  const onClick = (event: MouseEvent) => {
    // Let ctrl/cmd/shift + click open a new tab or window as usual.
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    onGo?.();
    goTo(href);
  };
  return <a href={href} onClick={onClick} {...props} />;
}
