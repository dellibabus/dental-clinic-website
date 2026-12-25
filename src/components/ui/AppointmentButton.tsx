"use client";

import type { ReactNode } from "react";

export function AppointmentButton({ className, children }: { className: string; children: ReactNode }) {
  return (
    <button
      type="button"
      className={className}
      aria-haspopup="dialog"
      aria-controls="booking-dialog"
      onClick={() => document.querySelector<HTMLDialogElement>("#booking-dialog")?.showModal()}
    >
      {children}
    </button>
  );
}
