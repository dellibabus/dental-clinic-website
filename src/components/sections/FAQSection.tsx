import { ArrowRight, Plus } from "lucide-react";
import { faqs } from "@/data/faqs";
import { InsuranceSection } from "./InsuranceSection";
import styles from "./FAQSection.module.css";

function Question({ question, answer }: (typeof faqs)[number]) {
  return (
    <details className={styles.question} name="patient-questions">
      <summary>
        {question}
        <Plus size={15} aria-hidden />
      </summary>
      <p>{answer}</p>
    </details>
  );
}

export function FAQSection() {
  const questions = faqs.map((item) => <Question key={item.question} {...item} />);

  return (
    <section id="faq" aria-labelledby="faq-title" className="site-container">
      <div className={styles.row}>
        <div id="new-patients" data-reveal="" className={styles.faq}>
          <p className={styles.label}>Questions?</p>
          <h2 id="faq-title">We’ve Got Answers</h2>
          {questions.slice(0, 4)}
          <details className={styles.more}>
            <summary>
              <span>View All FAQs</span>
              <span>Show Fewer FAQs</span>
              <ArrowRight size={16} aria-hidden />
            </summary>
            {questions.slice(4)}
          </details>
        </div>
        <div data-reveal="image" className={styles.reception} role="img" aria-label="PureSmile Dental reception desk" />
        <InsuranceSection />
      </div>
    </section>
  );
}
