import { InfoFrame } from "../components/InfoFrame";
import { PageBanner } from "../components/PageBanner";
import { MessageForm } from "./MessageForm";
import { Mail, Phone, MapPin } from "lucide-react";
import { clinic, locations } from "../content";
import { tel } from "../connections";
import { branchUrl } from "../navigation";
import styles from "./contact.module.css";
export const metadata = {
  title: "Contact Us | Sound Spectrum Hearing & Speech Clinic",
};
export default function ContactPage() {
  return (
    <InfoFrame>
      <PageBanner
        title={
          <>
            Book a Free Hearing
            <br />
            Consultation Today
          </>
        }
      >
        Call us, send a message or visit our clinics in Bhubaneswar and
        Nimapada. Our team can help you plan your first visit.
      </PageBanner>
      <div className={"wrap " + styles.layout}>
        <div>
          <h2>Expert guidance on your hearing journey!</h2>
          <h3>Phone</h3>
          <a href={tel}>
            <Phone />
            {clinic.phone}
          </a>
          <h3>Email</h3>
          <a href={"mailto:" + clinic.email}>
            <Mail />
            {clinic.email}
          </a>
          {Object.entries(locations).map(([city, address]) => (
            <div key={city}>
              <h3>{city} Clinic</h3>
              <a className={styles.address} href={branchUrl(city)}>
                <MapPin />
                {address}
              </a>
            </div>
          ))}
        </div>
        <MessageForm />
      </div>
    </InfoFrame>
  );
}
