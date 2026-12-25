"use client";

import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import { transformations } from "@/data/transformations";
import styles from "./TransformationsSection.module.css";

type Treatment = (typeof transformations)[number];

const symbols = {
  tooth: "M12 4C7 -1 1 3 4 11c2 4 1 11 4 11 2 0 1-8 4-8s2 8 4 8c3 0 2-7 4-11 3-8-3-12-8-7l3 2",
  implant: "M6 10V5Q6 2 9 2h6q3 0 3 3v5zM8 10l3 12h2l3-12M8 14l8-1M9 17l6-1",
  braces: "M2 12V7h20v10H2zM0 12h7m10 0h7M8 9h8v6H8z",
};

function Comparison({ item }: { item: Treatment }) {
  return (
    <span
      className={styles.photo}
      style={{ backgroundPositionX: `${(item.left / (736 - 138)) * 100}%` }}
      role="img"
      aria-label={`${item.title} illustration, before on the left and after on the right`}
    >
      <span>Before</span>
      <span>After</span>
    </span>
  );
}

const count = transformations.length;

export function SmileGallery({ children }: { children: ReactNode }) {
  const [first, setFirst] = useState(0);
  const [selected, setSelected] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<Pick<Touch, "clientX" | "clientY"> | null>(null);

  function open(index: number) {
    setSelected(index);
    dialog.current?.showModal();
  }

  return (
    <div className={styles.layout}>
      <div data-reveal="" className={styles.intro}>
        {children}
        <button className="btn btn-outline" aria-haspopup="dialog" onClick={() => open(first)}>
          View More Transformations
        </button>
      </div>
      <ul
        className={styles.cards}
        onTouchStart={(event) => { start.current = event.touches[0]; }}
        onTouchEnd={(event) => {
          if (!start.current) return;
          const end = event.changedTouches[0];
          const dx = end.clientX - start.current.clientX;
          const dy = end.clientY - start.current.clientY;
          start.current = null;
          if (Math.abs(dx) > Math.max(45, Math.abs(dy))) {
            setFirst((first + (dx < 0 ? 1 : -1) + count) % count);
          }
        }}
      >
        {transformations.map((_, offset) => {
          const index = (first + offset) % count;
          const item = transformations[index];
          return (
            <li data-reveal="" key={item.icon}>
              <button
                className={styles.card}
                aria-label={`Enlarge ${item.title} comparison`}
                aria-haspopup="dialog"
                onClick={() => open(index)}
              >
                <Comparison item={item} />
                <ZoomIn className={styles.zoom} aria-hidden />
                <span className={styles.caption}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45"
                    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={symbols[item.icon]} />
                  </svg>
                  {item.title}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className={styles.dots} role="group" aria-label="Choose first comparison">
        {transformations.map((item, index) => (
          <button
            key={item.icon}
            aria-label={`Show ${item.title} first`}
            aria-pressed={first === index}
            onClick={() => setFirst(index)}
          />
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="comparison-title"
        className="m-auto max-h-[90dvh] w-[92%] max-w-lg rounded-card bg-background text-text shadow-card backdrop:bg-primary-dark/50"
      >
        <div className="flex items-center justify-between p-3 pl-5">
          <h3 id="comparison-title" className="text-lg" aria-live="polite">
            {transformations[selected].title}
          </h3>
          <button aria-label="Close gallery" onClick={() => dialog.current?.close()}>
            <X aria-hidden />
          </button>
        </div>
        <Comparison item={transformations[selected]} />
        <div className="flex items-center justify-between p-3 text-sm">
          <button aria-label="Previous comparison" onClick={() => setSelected((selected + count - 1) % count)}>
            <ChevronLeft aria-hidden />
          </button>
          <span className="text-center text-xs">
            Illustrative examples <span className="whitespace-nowrap">· {selected + 1} of {count}</span>
          </span>
          <button aria-label="Next comparison" onClick={() => setSelected((selected + 1) % count)}>
            <ChevronRight aria-hidden />
          </button>
        </div>
      </dialog>
    </div>
  );
}
