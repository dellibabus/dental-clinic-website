import { CalendarDays } from "lucide-react";
import { AppointmentButton } from "@/components/ui/AppointmentButton";
import styles from "./CTASection.module.css";

export function CTASection() {
  return (
    <section id="appointment" aria-labelledby="appointment-title" className="site-container">
      <div className={styles.wrapper}>
        <div data-reveal="" className={styles.banner}>
          <div className={styles.icon}>
            <CalendarDays aria-hidden strokeWidth={1.8} />
          </div>
          <div>
            <h2 id="appointment-title">Ready to Love Your Smile?</h2>
            <p>
              Schedule your appointment today and take the first step toward a healthier,
              more confident you.
            </p>
          </div>
          <AppointmentButton className="btn cursor-pointer bg-background text-text hover:bg-light-blue">
            Book Your Appointment
          </AppointmentButton>
        </div>
      </div>
    </section>
  );
}
