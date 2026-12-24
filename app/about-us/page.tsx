import { AboutFrame } from "./AboutFrame";
import { Story, Purpose, WhyChoose } from "./Story";
import { Values, Centres } from "./Centres";
import styles from "./about.module.css";
export const metadata = {
  title: "About Us | Sound Spectrum Hearing & Speech Clinic",
  description:
    "Meet Sound Spectrum and explore our hearing care, speech therapy and occupational therapy services in Bhubaneswar and Nimapada, Odisha.",
};
export default function AboutPage() {
  return (
    <AboutFrame>
      <div id="about-top">
        <section className={styles.banner}>
          <h1>
            Hearing &amp; Speech Care
            <br />
            in Odisha
          </h1>
          <p>
            At Sound Spectrum, we help children and adults with hearing and
            communication at our clinics in Bhubaneswar and Nimapada.
          </p>
        </section>
        <Story />
        <Purpose />
        <WhyChoose />
        <Values />
        <Centres />
      </div>
    </AboutFrame>
  );
}
