import { BrandLogo } from "./BrandLogo";
import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/config/site";
import { navigation } from "@/data/navigation";
import { SocialShare } from "./SocialShare";
import styles from "./Footer.module.css";

const services = [
  "Preventive Care",
  "Cosmetic Dentistry",
  "Restorative Care",
  "Orthodontics",
  "Dental Implants",
];

export function Footer() {
  const { street, city, phone, email } = site.contact;

  return (
    <footer id="contact" className={styles.footer}>
      <div className="site-container">
        <div className={styles.inner}>
          <div data-reveal="" className={styles.columns}>
            <div className={styles.brand}>
              <BrandLogo className={styles.logo} />
              <p>We’re dedicated to providing gentle, high-quality dental care in a warm and welcoming environment.</p>
              <SocialShare />
            </div>
            <nav aria-labelledby="quick-links-title">
              <h2 id="quick-links-title">Quick Links</h2>
              <ul>
                {navigation.filter(({ id }) => id !== "blog").map(({ id, label }) => (
                  <li key={id}><a href={`#${id}`}>{label}</a></li>
                ))}
              </ul>
            </nav>
            <section id="services" aria-labelledby="services-title">
              <h2 id="services-title">Our Services</h2>
              <ul>
                {services.map((service) => <li key={service}>{service}</li>)}
              </ul>
            </section>
            <section aria-labelledby="contact-title" className={styles.contact}>
              <h2 id="contact-title">Contact Us</h2>
              <address>
                <p><MapPin aria-hidden /><span>{street}<br />{city}</span></p>
                <a href={`tel:+1${phone.replace(/\D/g, "")}`}><Phone aria-hidden />{phone}</a>
                <a href={`mailto:${email}`}><Mail aria-hidden />{email}</a>
              </address>
            </section>
          </div>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
