import { FaWhatsapp } from "react-icons/fa6";
import { social, appointmentUrl } from "../connections";
import type { FormEvent } from "react";
export function WhatsAppLink() {
  return (
    <a className="chat" href={social.whatsapp} aria-label="Open WhatsApp">
      <FaWhatsapp />
    </a>
  );
}
export function WhatsAppSubmit() {
  return (
    <button type="submit" className="cta">
      Send Message
    </button>
  );
}
export function requestAppointment(
  e: FormEvent<HTMLFormElement>,
  topic = "",
  branch = "",
) {
  e.preventDefault();
  window.location.assign(
    appointmentUrl(new FormData(e.currentTarget), topic, branch),
  );
}
