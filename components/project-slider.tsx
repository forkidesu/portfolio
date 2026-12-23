"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ImageIcon, SquareArrowOutUpRight } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { skillIcons } from "@/components/skill-icons";

export type Project = {
  name: string;
  text: string;
  tools: string[];
  image?: string;
  live?: string;
  code?: string;
};

const WAIT = 3000; // How long each project stays in the middle, in ms.
const ARRIVE = 1000; // How long the cards take to pop in when you scroll here, in ms.
const SWIPE = 40; // How far a finger has to move to count as a swipe, in pixels.

// How each card looks by its distance from the middle: how far to the side, how big and how bright.
const looks = [
  { shift: 0, scale: 1, opacity: 1 },
  { shift: 50, scale: 0.8, opacity: 0.67 },
  { shift: 70, scale: 0.6, opacity: 0.34 },
  { shift: 70, scale: 0.6, opacity: 0 },
];

const action =
  "inline-flex items-center gap-1.5 rounded-full border-2 px-3.5 py-1 text-sm font-medium outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50";

// One project in the middle with its neighbours behind it. It moves on by itself until you take over.
export function ProjectSlider({ projects }: { projects: Project[] }) {
  const slider = useRef<HTMLDivElement>(null);
  const swipeStart = useRef<number | null>(null);
  const [active, setActive] = useState(0);
  const [onScreen, setOnScreen] = useState(false);
  const [arrived, setArrived] = useState(false);
  const [resting, setResting] = useState(false);
  const [takenOver, setTakenOver] = useState(false);
  const count = projects.length;

  useEffect(() => {
    const section = slider.current?.closest("section");
    if (!section) return;
    let timer: number | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        window.clearTimeout(timer);
        setOnScreen(entry.isIntersecting);
        if (entry.isIntersecting) timer = window.setTimeout(() => setArrived(true), ARRIVE);
        else setArrived(false);
      },
      // The section crossing the middle of the screen is the one you're in.
      { rootMargin: "-50% 0px -50% 0px" },
    );
    observer.observe(section);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!onScreen || resting || takenOver || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setActive((active + 1) % count), WAIT);
    return () => window.clearTimeout(timer);
  }, [active, onScreen, resting, takenOver, count]);

  const show = (index: number) => {
    setTakenOver(true);
    setActive((index + count) % count);
  };

  const arrow =
    "absolute top-1/2 z-10 hidden size-12 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-foreground outline-none transition-colors hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50 lg:grid";

  return (
    <div
      ref={slider}
      role="group"
      aria-roledescription="carousel"
      aria-label="Projects"
      onPointerEnter={(event) => event.pointerType === "mouse" && setResting(true)}
      onPointerLeave={(event) => event.pointerType === "mouse" && setResting(false)}
      onFocus={() => setResting(true)}
      onBlur={() => setResting(false)}
    >
      <div
        className="relative isolate h-[clamp(13rem,calc(100svh-23rem),21.875rem)] touch-pan-y sm:h-[clamp(13rem,calc(100svh-23rem),23.75rem)]"
        onPointerDown={(event) => {
          swipeStart.current = event.pointerType === "mouse" ? null : event.clientX;
        }}
        onPointerUp={(event) => {
          if (swipeStart.current === null) return;
          const moved = event.clientX - swipeStart.current;
          swipeStart.current = null;
          if (Math.abs(moved) > SWIPE) show(active + (moved < 0 ? 1 : -1));
        }}
        onPointerCancel={() => {
          swipeStart.current = null;
        }}
      >
        {projects.map((project, index) => {
          // Count the short way round, so the last card sits right before the first.
          const half = Math.floor(count / 2);
          const offset = ((index - active + half + count) % count) - half;
          const distance = Math.min(Math.abs(offset), looks.length - 1);
          const { shift, scale, opacity } = looks[distance];
          const isActive = offset === 0;
          return (
            <article
              key={project.name}
              aria-label={project.name}
              className="group absolute top-0 left-1/2 h-full w-[min(18.75rem,calc(100vw-6rem))] overflow-clip rounded-[10px] bg-card shadow-[0_10px_30px_rgb(0_0_0/0.4)] transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:aspect-[26/19] sm:w-auto"
              style={{
                transform: `translateX(${-50 + Math.sign(offset) * shift}%) scale(${scale})`,
                zIndex: looks.length - distance,
                opacity: opacity === 0 ? 0 : 1,
                pointerEvents: opacity === 0 ? "none" : undefined,
              }}
            >
              {/* Only the content fades. The card stays solid, so the ones behind don't show through. */}
              <div
                inert={!isActive}
                className="relative size-full transition-opacity duration-500 motion-reduce:transition-none"
                style={{ opacity }}
              >
                {project.image ? (
                  <Image
                    src={project.image}
                    alt=""
                    fill
                    quality={90}
                    // How wide the picture is drawn. On phones the card is narrower than that and trims its sides.
                    sizes="(min-width: 40rem) 32.5rem, 30rem"
                    draggable={false}
                    className="object-cover"
                  />
                ) : (
                  <div className="grid size-full place-content-center justify-items-center gap-3">
                    <ImageIcon aria-hidden className="size-12" strokeWidth={1} />
                    <p className="font-heading text-sm font-semibold text-foreground">{project.name}</p>
                  </div>
                )}
                {/* Slides up when the mouse is on the card. Touch screens have no mouse, so there it always shows.
                    It waits for the card to arrive, so you see the picture first and scrolling stays light.
                    With the Tab key it opens at once, or the browser would scroll away to where the button was hiding.
                    It moves with "bottom" because moving it with a transform makes the picture behind it blurry. */}
                <div
                  className={`absolute inset-x-0 -bottom-full fade-up-dark px-5 pt-16 pb-5 sm:pt-20 text-left transition-[bottom] duration-500 ease-in-out motion-reduce:transition-none ${isActive ? "pointer-coarse:bottom-0 group-focus-within:bottom-0 group-focus-within:transition-none" : ""} ${isActive && arrived ? "group-hover:bottom-0" : ""}`}
                >
                  <h3 className="text-2xl font-bold text-foreground">{project.name}</h3>
                  <p className="mt-1 line-clamp-3 text-sm text-white/75">{project.text}</p>
                  <ul className="mt-2.5 flex flex-wrap gap-2 text-xs text-white">
                    {project.tools.map((tool) => (
                      <li key={tool} className="flex items-center gap-1.5 rounded-[5px] bg-white/20 px-2 py-1">
                        {tool in skillIcons && (
                          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="size-3">
                            <path d={skillIcons[tool as keyof typeof skillIcons]} />
                          </svg>
                        )}
                        {tool}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className={`${action} border-primary bg-primary text-primary-foreground hover:bg-transparent hover:text-primary`}
                      >
                        View Project
                        <SquareArrowOutUpRight aria-hidden className="size-3.5" />
                      </a>
                    )}
                    {project.code && (
                      <a
                        href={project.code}
                        target="_blank"
                        rel="noreferrer"
                        className={`${action} border-white text-white hover:bg-white hover:text-black`}
                      >
                        Code
                        <GithubIcon className="size-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
              {/* Clicking a card at the side brings it to the middle. The dots do the same for the keyboard. */}
              {!isActive && (
                <button
                  type="button"
                  tabIndex={-1}
                  aria-hidden
                  onClick={() => show(index)}
                  className="absolute inset-0 cursor-pointer"
                />
              )}
            </article>
          );
        })}
        {count > 1 && (
          <>
            <button type="button" aria-label="Previous project" onClick={() => show(active - 1)} className={`${arrow} -left-6`}>
              <ChevronLeft aria-hidden className="size-10" strokeWidth={1.5} />
            </button>
            <button type="button" aria-label="Next project" onClick={() => show(active + 1)} className={`${arrow} -right-6`}>
              <ChevronRight aria-hidden className="size-10" strokeWidth={1.5} />
            </button>
          </>
        )}
      </div>
      {count > 1 && (
        <div className="mt-4 flex justify-center">
          {projects.map((project, index) => (
            <button
              key={project.name}
              type="button"
              aria-label={`Show ${project.name}`}
              aria-current={index === active || undefined}
              onClick={() => show(index)}
              className="group grid size-6 cursor-pointer place-items-center rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <span className="size-2 rounded-full bg-foreground/25 transition-colors group-aria-[current=true]:bg-primary" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
