"use client";

import { useRef } from "react";
import { membership } from "@/config/membership";

export function MembershipDetails() {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        className="btn btn-primary cursor-pointer"
        aria-haspopup="dialog"
        aria-label="Learn more about the Smile Membership Plan"
        onClick={() => dialog.current?.showModal()}
      >
        Learn More
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="membership-details-title"
        className="m-auto max-h-[90dvh] w-[92%] max-w-md rounded-card bg-background p-6 text-base text-body shadow-card backdrop:bg-primary-dark/40"
      >
        <h3 id="membership-details-title" className="text-xl">Individual membership</h3>
        <p className="mt-3">
          Membership costs {membership.monthly} a month for one person, or {membership.yearly} over
          12 months. You can cancel anytime.
        </p>
        <p className="my-4">
          Your benefits start right away. The plan includes two regular cleanings each year,
          X-rays and exams. You also save 15% on treatments.
        </p>
        <form method="dialog">
          <button className="btn btn-primary w-full cursor-pointer">Close</button>
        </form>
      </dialog>
    </>
  );
}
