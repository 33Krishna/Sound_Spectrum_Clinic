import { Stethoscope, MapPin, Check } from "lucide-react";
import styles from "./about.module.css";
export function Story() {
  return (
    <section className={styles.split}>
      <img
        fetchPriority="high"
        src="/images/Clinic_Pictures/1_bhubaneswar_clinic.webp"
        alt="Sound Spectrum reception and waiting area in Bhubaneswar"
      />
      <article>
        <label>Our Story</label>
        <h2>Helping families hear and communicate with confidence</h2>
        <p>
          At Sound Spectrum Hearing &amp; Speech Clinic, a visit starts with a
          conversation. You might be missing words at family gatherings, or
          wondering how to help your child express what they need. We want to
          understand those everyday moments first.
        </p>
        <p>
          Our teams in Bhubaneswar and Nimapada offer hearing assessments,
          hearing aid consultations and therapy for speech and communication. We
          explain what we find and discuss your options with you and your
          family.
        </p>
        <p>
          Care continues after that first visit. We help you practise new skills
          at home, adjust your hearing aids and review how things are going when
          you come back.
        </p>
      </article>
    </section>
  );
}
export function Purpose() {
  return (
    <section className={styles.purpose}>
      <div>
        <article>
          <Stethoscope />
          <h3>Our Mission</h3>
          <p>
            To make hearing and speech care easier for families to access in
            Odisha. We take time to explain each assessment and help people
            choose a device or therapy plan that fits their daily life.
          </p>
        </article>
        <article>
          <MapPin />
          <h3>Our Vision</h3>
          <p>
            We want children and adults across Odisha to find the support they
            need close to home, so they can take part in conversations at
            school, at work and with family.
          </p>
        </article>
      </div>
    </section>
  );
}
const reasons = [
  "Two clinics in Odisha, in Bhubaneswar and Nimapada",
  "Hearing assessments and one-to-one consultations",
  "Hearing aids from Signia, Phonak, Widex and other brands",
  "Free hearing aid trials, fitting and follow-up adjustments",
  "Speech and occupational therapy with guidance for families",
  "Home visits available by appointment",
];
export function WhyChoose() {
  return (
    <section className={styles.split}>
      <article>
        <label>Why Choose Us</label>
        <h2>Why choose Sound Spectrum?</h2>
        <ul>
          {reasons.map((t) => (
            <li key={t}>
              <Check />
              {t}
            </li>
          ))}
        </ul>
      </article>
      <img
        loading="lazy"
        src="/images/Clinic_Pictures/2_bhubaneswar_clinic.webp"
        alt="Consultation desk and hearing care displays at the Bhubaneswar clinic"
      />
    </section>
  );
}
