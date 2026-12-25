import Image from "next/image";
import { Cpu, HeartPulse, MapPinned, UserRoundCheck } from "lucide-react";
import { HeroActions } from "./HeroActions";
import styles from "./HeroSection.module.css";

const highlights = [
  { icon: HeartPulse, label: "Gentle Care" },
  { icon: Cpu, label: "Advanced Technology" },
  { icon: UserRoundCheck, label: "Experienced Dentists" },
  { icon: MapPinned, label: "Comfortable Environment" },
];

export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="overflow-clip">
      <div className={`site-container ${styles.hero}`}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>We care for your smile</p>
          <h1 id="hero-title">
            Confident Smile.
            <span className="block text-primary">Better You.</span>
          </h1>
          <p className={styles.description}>
            Personalized dental care in a comfortable, modern environment.
          </p>
          <HeroActions />
        </div>
        <div data-reveal="image" className={styles.portrait}>
          <Image
            src="/images/hero/clinic-reference.jpg"
            width={736}
            height={1472}
            alt="Smiling patient seated in a dental chair"
            preload
            unoptimized
          />
        </div>
        <ul className={styles.highlights}>
          {highlights.map(({ icon: Icon, label }) => (
            <li data-reveal="" key={label}>
              <Icon aria-hidden strokeWidth={1.45} />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
