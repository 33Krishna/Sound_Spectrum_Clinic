import {
  ArrowRight,
  Target,
  Building,
  Microscope,
  Headphones,
} from "lucide-react";
import { clinic } from "../content";
import { Stats } from "./Stats";
const gallery = [
  ["home-about-couple", "Couple smiling together"],
  ["Clinic_Pictures/3_bhubaneswar_clinic", "Sound Spectrum waiting area in Bhubaneswar"],
  ["Clinic_Pictures/1_clinic_picture", "Sound Spectrum hearing aid consultation room"],
];
export function About() {
  return (
    <>
      {" "}
      <section id="about">
        <div className="wrap pair">
          <div className="gallery">
            {gallery.map(([photo, alt]) => (
              <img
                loading="lazy"
                key={photo}
                src={`/images/${photo}.webp`}
                alt={alt}
              />
            ))}
          </div>
          <article>
            <label>About {clinic.name}</label>
            <h2>
              Rediscover Sound,
              <br />
              <em>Rediscover Life</em>
            </h2>
            <p>
              {clinic.name} is dedicated to helping people hear clearly, speak
              confidently and live better through expert hearing and speech
              care. Our experienced audiologists and speech therapists provide
              comprehensive hearing tests, advanced digital hearing aids, speech
              therapy services and personalized solutions tailored to each
              individual’s needs.
            </p>
            <p>
              Using modern diagnostic technology and the latest hearing aid
              innovations, we deliver precise evaluation, expert fitting, speech
              rehabilitation and long-term care.
            </p>
            <p>
              With {clinic.branches} clinics across Odisha, {clinic.name}{" "}
              continues to reconnect people with conversations, confident
              communication, family moments and the sounds of everyday life.
            </p>
            <div className="perks">
              {[Target, Building, Microscope, Headphones].map((Icon, i) => (
                <div key={i}>
                  <Icon />
                  {
                    [
                      "Personalized Care",
                      "2 Clinics",
                      "Advanced Technology",
                      "Free Trial",
                    ][i]
                  }
                  <small>
                    {
                      [
                        "One-on-one attention",
                        "Across Odisha",
                        "Modern equipment",
                        "Before you buy",
                      ][i]
                    }
                  </small>
                </div>
              ))}
            </div>
            <a href="/about-us" className="cta">
              Learn More About Us <ArrowRight />
            </a>
          </article>
        </div>
      </section>
      <section className="wrap">
        <Stats full />
      </section>
    </>
  );
}
