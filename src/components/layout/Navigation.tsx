"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { navigation } from "@/data/navigation";

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [notice, setNotice] = useState("");
  const toggle = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);
  const booking = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    function syncLocation() {
      const item = navigation.find(({ id }) => id === location.hash.slice(1));
      setActive(item?.id ?? "home");
      setNotice(item && !document.getElementById(item.id)
        ? `Coming soon — ${item.label}`
        : "");
      setOpen(false);
    }
    syncLocation();
    window.addEventListener("hashchange", syncLocation);
    return () => window.removeEventListener("hashchange", syncLocation);
  }, []);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    function close() {
      setOpen(false);
    }
    function onPointerDown(event: PointerEvent) {
      if (!nav.current?.contains(event.target as Node)) close();
    }
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <>
      <nav
        aria-label="Main"
        ref={nav}
        className="lg:w-[75%]"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}
        onKeyDown={(event) => {
          if (open && event.key === "Escape") {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
      >
        <button
          ref={toggle}
          type="button"
          aria-controls="primary-links"
          aria-expanded={open}
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen(!open)}
          className="grid size-12 place-items-center rounded-control text-primary hover:bg-light-blue lg:hidden"
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
        <div
          id="primary-links"
          data-open={open}
          className="nav-panel flex flex-col bg-background lg:flex-row lg:items-center lg:justify-between"
        >
          <ul className="flex flex-col lg:w-[77%] lg:flex-row lg:justify-between">
            {navigation.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "location" : undefined}
                  onClick={() => setOpen(false)}
                  className="nav-link flex min-h-12 items-center font-medium hover:text-primary motion-safe:transition-colors lg:text-[clamp(0.875rem,1.15vw,1rem)]"
                >
                  <span>{label}</span>
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="btn btn-primary mt-4 cursor-pointer whitespace-nowrap text-sm lg:mt-0 lg:w-[20%] lg:px-2 lg:text-[clamp(0.8125rem,1.1vw,0.9375rem)]"
            onClick={() => {
              if (open) toggle.current?.focus();
              setOpen(false);
              booking.current?.showModal();
            }}
          >
            Book Appointment
          </button>
        </div>
      </nav>
      <p role="status" className="absolute inset-x-0 top-full bg-light-blue p-3 text-center text-sm empty:hidden">
        {open ? null : notice}
      </p>
      <dialog
        id="booking-dialog"
        ref={booking}
        aria-labelledby="booking-title"
        className="m-auto w-[90%] max-w-sm rounded-card bg-background p-6 text-body shadow-card backdrop:bg-primary-dark/40"
      >
        <h2 id="booking-title" className="text-xl">Book Appointment</h2>
        <p className="my-4">Online booking is coming soon. This preview cannot schedule a visit.</p>
        <form method="dialog">
          <button className="btn btn-primary w-full cursor-pointer">Close</button>
        </form>
      </dialog>
    </>
  );
}
