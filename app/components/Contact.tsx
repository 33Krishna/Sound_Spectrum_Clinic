import { branchUrl } from "../navigation";
import "./Contact.css";
import {
  Mail,
  Phone,
  MapPin,
  ChevronDown,
  UserRound,
  Headphones,
} from "lucide-react";
import { tel } from "../connections";
import { clinic, locations } from "../content";
import { requestAppointment, WhatsAppSubmit } from "./WhatsApp";
export function Contact({ city }: { city: string }) {
  return (
    <section id="contact">
      <div className="wrap pair">
        <form onSubmit={(e) => requestAppointment(e)}>
          <h3>Get in touch now!</h3>
          <div className="field">
            <UserRound />
            <input
              required
              name="name"
              pattern=".*\S.*"
              autoComplete="name"
              aria-label="Your full name"
              placeholder="Your full name"
            />
          </div>
          <div className="field">
            <Phone />
            <input
              required
              name="phone"
              type="tel"
              autoComplete="tel"
              pattern="(\+91[ ]?)?[0-9]( *[0-9]){9}"
              aria-label="Your phone number"
              placeholder="Your phone number"
              title="Enter 10 digits, optionally preceded by +91"
            />
          </div>
          <div className="field">
            <Headphones />
            <select
              name="interest"
              required
              aria-label="What are you interested in?"
              defaultValue=""
            >
              <option disabled value="">
                What are you interested in?
              </option>
              {[
                "a hearing test",
                "hearing aids",
                "a free trial",
                "speech therapy",
                "a home visit",
                "other services",
              ].map((label) => (
                <option key={label} value={label}>
                  {label[0].toUpperCase() + label.slice(1)}
                </option>
              ))}
            </select>
            <ChevronDown className="caret" />
          </div>
          <div className="field">
            <MapPin />
            <input
              name="city"
              placeholder="Your city"
              aria-label="Your city"
              required
              pattern=".*\S.*"
            />
          </div>
          <WhatsAppSubmit />
        </form>
        <article>
          <label>Contact Us</label>
          <h2>Your better hearing journey starts here.</h2>
          <a href={tel}>
            <Phone />
            <div>
              <small>Feel free to get in touch</small>
              {clinic.phone}
            </div>
          </a>
          <a href={"mailto:" + clinic.email}>
            <Mail />
            <div>
              <small>How can we help you?</small>
              {clinic.email}
            </div>
          </a>
          <a href={branchUrl(city)}>
            <MapPin />
            <div>
              <small>{city} clinic</small>
              {locations[city]}
            </div>
          </a>
        </article>
      </div>
    </section>
  );
}
