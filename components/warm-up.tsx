"use client";

import { useEffect } from "react";

const WAIT = 600; // How long the page has to be left alone before we start, in ms.
const DRAW = 200; // The least time a round lasts, in ms.
// Browsers draw things differently at rest, on their way in and sliding sideways, so each gets a round.
// Counted in frames and not in time, so if drawing is slow it simply takes longer.
const rounds = [
  { name: "resting", frames: 24 },
  { name: "arriving", frames: 12 },
  { name: "sliding", frames: 24 },
];

// The first time a browser draws something it can freeze for a moment, right in the middle of a
// scroll. So once the page is still, this draws the hidden sections one time, too faint to see
// (data-warm-up in globals.css). If you scroll or click first, it steps aside and tries again
// when you pause. It runs once per visit.
export function WarmUp() {
  useEffect(() => {
    let timer: number | undefined;
    let frame = 0;
    let warming: HTMLElement[] = [];

    const undo = () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
      for (const content of warming) {
        delete content.dataset.warmUp;
        content.style.transform = "";
      }
      warming = [];
    };

    const play = (index: number) => {
      if (index === rounds.length) return finish();
      const { name, frames } = rounds[index];
      for (const content of warming) content.dataset.warmUp = name;
      // The parts that move are paused in globals.css. We push them on by one step per frame,
      // so even a slow frame can't skip anything.
      const moving = warming
        .flatMap((content) => content.getAnimations({ subtree: true }))
        .filter((animation) => animation.playState === "paused");
      const began = performance.now();
      let drawn = 0;
      const draw = () => {
        if (drawn > frames && performance.now() - began > DRAW) return play(index + 1);
        for (const animation of moving) animation.currentTime = Math.min(drawn / frames, 1) * 1000;
        drawn += 1;
        frame = requestAnimationFrame(draw);
      };
      draw();
    };

    // Is the section you're looking at still popping in?
    const arriving = () =>
      !document.querySelector("[data-visible=true]") ||
      document.getAnimations().some((animation) => animation instanceof CSSTransition);

    const start = () => {
      if (arriving()) {
        timer = window.setTimeout(start, 100);
        return;
      }
      // Only sections that are fully hidden right now, so nothing you can see is touched.
      warming = [...document.querySelectorAll<HTMLElement>("main > section .pin-inner")].filter(
        (content) => getComputedStyle(content).opacity === "0",
      );
      const tops = warming.map((content) => content.getBoundingClientRect().top);
      warming.forEach((content, index) => {
        // Moved with a transform, so the page's layout and height stay the same.
        content.style.transform = `translateY(${-tops[index]}px)`;
      });
      play(0);
    };

    const events = ["scroll", "wheel", "pointerdown", "keydown"];
    const wait = () => {
      undo();
      timer = window.setTimeout(start, WAIT);
    };
    const finish = () => {
      undo();
      window.removeEventListener("load", wait);
      events.forEach((name) => window.removeEventListener(name, wait));
    };

    // Fetch the pictures now, so they're there to be drawn.
    document.querySelectorAll<HTMLImageElement>("main img").forEach((image) => {
      image.loading = "eager";
    });
    events.forEach((name) => window.addEventListener(name, wait, { passive: true }));
    if (document.readyState === "complete") wait();
    else window.addEventListener("load", wait);
    return finish;
  }, []);

  return null;
}
