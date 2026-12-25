"use client";

import { CalendarDays, Pause, Play, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AppointmentButton } from "@/components/ui/AppointmentButton";
import styles from "./HeroSection.module.css";

// Photo windows in the original clinic design, in source pixels.
const scenes = [
  { title: "Welcome to PureSmile Dental", x: 285, y: 1149, width: 164 },
  { title: "Your treatment room", x: 137, y: 527, width: 222 },
  { title: "Care for the whole family", x: 484, y: 950, width: 160 },
];

export function HeroActions() {
  const tour = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const scene = scenes[index];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (index === scenes.length - 1) setPlaying(false);
      else setIndex(index + 1);
    }, 3200);
    return () => window.clearTimeout(timer);
  }, [playing, index]);

  function openTour() {
    setIndex(0);
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    tour.current?.showModal();
  }

  return (
    <>
      <div className={styles.actions}>
        <AppointmentButton className="btn btn-primary">
          <CalendarDays aria-hidden strokeWidth={1.6} />
          Book Your Visit
        </AppointmentButton>
        <button className="btn btn-outline" aria-haspopup="dialog" onClick={openTour}>
          <Play className="rounded-full bg-primary fill-white p-1 text-white" aria-hidden />
          Watch Our Video
        </button>
      </div>
      <dialog
        ref={tour}
        aria-label="PureSmile clinic photo tour"
        onClose={() => setPlaying(false)}
        className="m-auto max-h-[90dvh] w-[90%] max-w-md rounded-card bg-background text-text shadow-card backdrop:bg-primary-dark/50"
      >
        <div
          key={scene.title}
          className="aspect-[4/3] bg-no-repeat"
          style={{
            backgroundImage: "url(/images/hero/clinic-reference.jpg)",
            backgroundSize: `${736 / scene.width * 100}% auto`,
            backgroundPosition: `${scene.x / (736 - scene.width) * 100}% ${scene.y / (1472 - scene.width * 0.75) * 100}%`,
          }}
        />
        <button
          aria-label="Close tour"
          className="absolute top-3 right-3 grid size-11 cursor-pointer place-items-center rounded-full bg-background"
          onClick={() => tour.current?.close()}
        >
          <X aria-hidden />
        </button>
        <div className="p-4 text-center">
          <p className="font-semibold">{scene.title}</p>
          <div className="mt-2 flex justify-center">
            <button
              aria-label={playing ? "Pause tour" : "Play tour"}
              className="grid size-11 cursor-pointer place-items-center text-primary"
              onClick={() => {
                if (!playing && index === scenes.length - 1) setIndex(0);
                setPlaying(!playing);
              }}
            >
              {playing ? <Pause aria-hidden /> : <Play aria-hidden />}
            </button>
            {scenes.map(({ title }, i) => (
              <button
                key={title}
                aria-label={title}
                aria-pressed={index === i}
                className="grid size-11 cursor-pointer place-items-center text-muted aria-pressed:text-primary"
                onClick={() => { setIndex(i); setPlaying(false); }}
              >
                <span className="size-2.5 rounded-full bg-current" />
              </button>
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
}
