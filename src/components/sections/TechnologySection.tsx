import Image from "next/image";
import { Check } from "lucide-react";
import { TechnologyDialog } from "./TechnologyDialog";
import styles from "./TechnologySection.module.css";

const benefits = [
  "Digital X-rays for accurate diagnosis",
  "Intraoral cameras for better understanding",
  "Laser dentistry for comfortable treatment",
  "Sterilization that exceeds industry standards",
];

export function TechnologySection() {
  return (
    <section id="technology" aria-labelledby="technology-title" className="site-container">
      <div className={styles.layout}>
        <div data-reveal="image" className={styles.artwork}>
          <div className={styles.photo}>
            <Image
              src="/images/hero/clinic-reference.jpg"
              alt="Bright dental treatment room with a blue chair and digital X-ray display"
              width={736}
              height={1472}
              unoptimized
            />
          </div>
          <div className={styles.badge}>
            <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.65"
              strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M24 7C12 0 5 6 7 17c1 5 4 8 5 16 1 7 2 11 5 11 4 0 2-16 7-16s3 16 7 16c3 0 4-4 5-11 1-8 4-11 5-16C43 6 36 0 24 7Zm0 0 6 3" />
              <path d="M35 17v8m-4-4h8M9 20v6m-3-3h6" />
            </svg>
            State-of-the-Art<br />Technology
          </div>
        </div>
        <div data-reveal="" className={styles.content}>
          <p className={styles.label}>Advanced Care</p>
          <h2 id="technology-title">State-of-the-Art<br />Dental Care</h2>
          <p className={styles.summary}>
            We combine advanced technology with a gentle touch to deliver exceptional
            results. From routine cleanings to complex treatments, we’ve got you covered.
          </p>
          <ul>
            {benefits.map((benefit) => (
              <li key={benefit}>
                <Check aria-hidden strokeWidth={3.5} className="rounded-full bg-primary text-white" />
                {benefit}
              </li>
            ))}
          </ul>
          <TechnologyDialog />
        </div>
      </div>
    </section>
  );
}
