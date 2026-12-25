"use client";

import Lenis from "lenis";
import { useEffect } from "react";

export function ScrollMotion() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let lenis: Lenis | undefined;
    let observer: IntersectionObserver | undefined;

    function stop() {
      lenis?.destroy();
      observer?.disconnect();
      lenis = undefined;
      observer = undefined;
    }

    function sync() {
      stop();
      if (!motion.matches) return;

      lenis = new Lenis({
        autoRaf: true,
        lerp: 0.095,
        syncTouch: false,
        prevent: (node) => node.matches("dialog, .nav-panel, select, textarea"),
      });

      // Leave already visible content in place, including restored scroll positions.
      const targets = document.querySelectorAll("[data-reveal]");
      observer = new IntersectionObserver((entries, watcher) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          watcher.unobserve(entry.target);
          if (!entry.target.matches(":focus-within")) {
            entry.target.classList.add("reveal-enter");
          }
        }
      });
      for (const target of targets) {
        if (target.getBoundingClientRect().top >= window.innerHeight) {
          observer.observe(target);
        }
      }
    }

    function finishReveal(event: Event) {
      if (event.target instanceof Element) {
        event.target.closest(".reveal-enter")?.classList.remove("reveal-enter");
      }
    }

    sync();
    document.addEventListener("focusin", finishReveal);
    motion.addEventListener("change", sync);
    return () => {
      motion.removeEventListener("change", sync);
      document.removeEventListener("focusin", finishReveal);
      stop();
    };
  }, []);

  return null;
}
