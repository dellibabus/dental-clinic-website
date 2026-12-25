"use client";

import { useRef, useState } from "react";
import styles from "./FAQSection.module.css";

const insurers = ["Delta Dental", "Aetna", "Cigna", "MetLife", "Guardian"];

export function InsuranceSection() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [provider, setProvider] = useState("");

  return (
    <section id="insurance" aria-labelledby="insurance-title" data-reveal="" className={styles.insurance}>
      <h2 id="insurance-title" className={styles.label}>We accept most insurance plans</h2>
      <div className={styles.logos} role="img" aria-label={insurers.join(", ")} />
      <p className={styles.note}>Don’t see your plan? Ask us about your options.</p>
      <button
        className="btn btn-outline cursor-pointer"
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        Check Your Insurance
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="provider-title"
        className="m-auto max-h-[90dvh] w-[92%] max-w-md rounded-card bg-background p-6 text-base text-body shadow-card backdrop:bg-primary-dark/40"
      >
        <h3 id="provider-title" className="text-xl">Check Your Insurance</h3>
        <label className="mt-4 block" htmlFor="provider">Insurance provider</label>
        <select
          id="provider"
          value={provider}
          onChange={(event) => setProvider(event.target.value)}
          className="mt-1 w-full rounded-control border border-muted bg-background p-3 text-text"
        >
          <option value="">Select a provider</option>
          {insurers.map((name) => <option key={name}>{name}</option>)}
          <option value="other">My provider isn’t listed</option>
        </select>
        <p role="status" className="my-4">
          {!provider
            ? "This preview checks the clinic’s sample list only. It cannot verify coverage."
            : provider === "other"
              ? "Contact your insurer to ask if PureSmile Dental is in your plan’s network."
              : `${provider} appears on our sample list. Confirm your specific plan and treatment coverage with your insurer before booking.`}
        </p>
        <form method="dialog">
          <button className="btn btn-primary w-full cursor-pointer">Close</button>
        </form>
      </dialog>
    </section>
  );
}
