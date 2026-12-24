import { Check } from "lucide-react";
import { clinic } from "../content";
import { Stats } from "./Stats";
const img = (key: string) => "/images/" + key + ".webp";
export function WhyChooseUs({ call }: { call: React.ReactNode }) {
  return (
    <section className="why">
      <div className="wrap pair">
        <article>
          <label>Why Choose Us</label>
          <h2>
            The Smart Choice for <em>Hearing Care</em>
          </h2>
          <p>
            At {clinic.name}, we combine expertise with compassion to deliver
            personalized hearing solutions that truly make a difference.
          </p>
          {[
            "Home Visit Available",
            "Free Hearing Aid Trial",
            "Exchange & Upgrade Available",
            "0% Easy EMI Option",
            "Expert Audiologists",
          ].map((t) => (
            <div key={t}>
              <Check />　{t}
            </div>
          ))}
          {call}
        </article>
        <img
          className="care"
          loading="lazy"
          src={img("2-consultation")}
          alt="Audiologist discussing a hearing assessment with a patient"
        />
        <Stats />
      </div>
    </section>
  );
}
