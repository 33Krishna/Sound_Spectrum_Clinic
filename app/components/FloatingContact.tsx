import { FaPhone, FaWhatsapp } from "react-icons/fa6";
import { tel, social } from "../connections";
import styles from "./FloatingContact.module.css";
export function FloatingContact() {
  return (
    <div className={styles.buttons}>
      <a
        href={tel}
        aria-label="Call Sound Spectrum"
        title="Call Sound Spectrum"
      >
        <FaPhone />
      </a>
      <a
        href={social.whatsapp}
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        <FaWhatsapp />
      </a>
    </div>
  );
}
