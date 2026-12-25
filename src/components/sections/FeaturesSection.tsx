import { features } from "@/data/features";
import styles from "./FeaturesSection.module.css";

export function FeaturesSection() {
  return (
    <section id="about" aria-labelledby="features-title" className="site-container">
      <h2 id="features-title" className="sr-only">Why choose PureSmile Dental?</h2>
      <ul className={`${styles.panel} rounded-control bg-light-blue text-text`}>
        {features.map(({ icon: Icon, title, description }) => (
          <li data-reveal="" key={title}>
            <span className="grid place-items-center rounded-full bg-background text-primary">
              <Icon aria-hidden strokeWidth={1.4} />
            </span>
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
