"use client";

import { useRef } from "react";

export function TechnologyDialog() {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        className="btn btn-primary cursor-pointer"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        Explore Our Technology
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="equipment-title"
        className="m-auto max-h-[90dvh] w-[90%] max-w-md rounded-card bg-background p-6 text-base text-body shadow-card backdrop:bg-primary-dark/40"
      >
        <h3 id="equipment-title" className="text-xl">Inside the treatment room</h3>
        <dl className="my-5">
          <dt className="font-semibold text-text">Digital X-rays</dt>
          <dd>Your dentist can bring up your X-rays on the chairside monitor and explain what they see.</dd>
          <dt className="mt-4 font-semibold text-text">Intraoral camera</dt>
          <dd>A small camera shows close-up images of your teeth so you can see the area under discussion.</dd>
          <dt className="mt-4 font-semibold text-text">Dental laser</dt>
          <dd>For some procedures, your dentist may use a focused beam of light to treat a specific area.</dd>
        </dl>
        <form method="dialog">
          <button className="btn btn-primary w-full cursor-pointer">Close</button>
        </form>
      </dialog>
    </>
  );
}
