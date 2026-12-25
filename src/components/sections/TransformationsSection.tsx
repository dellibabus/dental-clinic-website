import { SmileGallery } from "./SmileGallery";
import styles from "./TransformationsSection.module.css";

export function TransformationsSection() {
  return (
    <section id="transformations" aria-labelledby="smiles-title" className="bg-surface">
      <div className={`site-container ${styles.container}`}>
        <SmileGallery>
          <p className={styles.label}>Real Results</p>
          <h2 id="smiles-title">Smile<br />Transformations</h2>
          <p className={styles.summary}>
            See how we help our patients achieve healthier, brighter smiles.
          </p>
        </SmileGallery>
      </div>
    </section>
  );
}
