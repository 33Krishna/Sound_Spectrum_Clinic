import { Stats } from "../components/Stats";
import { clinic, brands } from "../content";
import styles from "./about.module.css";
const values = [
  [
    "2-consultation",
    "Patient-First Care",
    "We ask what you want to hear or say more easily and start there.",
  ],
  [
    "1-hearing-test",
    "Clinical Care",
    "We explain what the hearing test measures and what your results mean.",
  ],
  [
    "3-free-trial-v2",
    "Trust & Transparency",
    "You can try hearing aids and compare features and costs before deciding.",
  ],
  [
    "Clinic_Pictures/4_clinic",
    "Family Support",
    "We involve families in therapy and share activities they can practise at home.",
  ],
];
const rooms = [
  ["3_bhubaneswar_clinic", "Bhubaneswar reception"],
  ["1_clinic_picture", "Sound Spectrum consultation room"],
  ["2_clinic_pic", "Clinic reception and testing room entrance"],
];
export function Values() {
  return (
    <section className={styles.values}>
      <div className="wrap">
        <label>What Drives Us</label>
        <h2>Our Core Values</h2>
        <div className={styles.cards}>
          {values.map(([photo, title, copy]) => (
            <article key={title}>
              <img loading="lazy" src={"/images/" + photo + ".webp"} alt="" />
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Centres() {
  return (
    <>
      <section className={styles.centres}>
        <div className="wrap">
          <label>Our Clinics</label>
          <h2>Inside Our Hearing &amp; Speech Centres</h2>
          <p>
            Take a look inside Sound Spectrum’s waiting areas, consultation
            rooms and therapy spaces in Odisha.
          </p>
          <div className={styles.photos}>
            {rooms.map(([photo, alt]) => (
              <img
                key={photo}
                loading="lazy"
                src={"/images/Clinic_Pictures/" + photo + ".webp"}
                alt={alt}
              />
            ))}
          </div>
        </div>
      </section>
      <section className={styles.numbers}>
        <div className="wrap">
          <Stats
            full
            items={[
              [clinic.customers, "Happy Customers"],
              [clinic.branches, "Clinics in Odisha"],
              [String(brands.length), "Hearing Aid Brands"],
            ]}
          />
        </div>
      </section>
    </>
  );
}
