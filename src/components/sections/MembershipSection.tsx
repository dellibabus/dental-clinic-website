import { Check } from "lucide-react";
import { membership } from "@/config/membership";
import { MembershipDetails } from "./MembershipDetails";
import styles from "./MembershipSection.module.css";

const included = [
  "2 Regular Cleanings Per Year",
  "X-rays & Exams",
  "15% Off All Treatments",
  "No Insurance? No Problem!",
];

const terms = [
  "No annual maximums",
  "No waiting periods",
  "Cancel anytime",
  "Immediate benefits",
];

function Checklist({ items }: { items: string[] }) {
  return (
    <ul className={styles.list}>
      {items.map((item) => (
        <li key={item}>
          <Check aria-hidden strokeWidth={3.5} />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function MembershipSection() {
  return (
    <section id="membership" aria-labelledby="membership-title" className="site-container">
      <div className={styles.layout}>
        <div data-reveal="" className={styles.intro}>
          <p className={styles.label}>Join &amp; Save</p>
          <h2 id="membership-title">Smile Membership<br />Plan</h2>
          <p className={styles.summary}>
            Affordable dental care made easy. Get exclusive benefits with our in-house membership plan.
          </p>
          <Checklist items={included} />
          <MembershipDetails />
        </div>
        <div data-reveal="image" className={styles.card}>
          <div className={styles.pricing}>
            <p className={styles.label}>Only</p>
            <p className={styles.price}>
              <strong>{membership.monthly}</strong><span>/month</span>
            </p>
            <h3>Individual Plan</h3>
            <Checklist items={terms} />
          </div>
          <div className={styles.photo} role="img" aria-label="Smiling parents with their daughter" />
        </div>
      </div>
    </section>
  );
}
