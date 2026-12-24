"use client";
import { requestAppointment, WhatsAppSubmit } from "../components/WhatsApp";
export function MessageForm() {
  return (
    <form onSubmit={(e) => requestAppointment(e)}>
      <input
        name="name"
        autoComplete="name"
        required
        pattern=".*\S.*"
        placeholder="Enter your full name"
        aria-label="Full name"
      />
      <input
        type="tel"
        name="phone"
        autoComplete="tel"
        required
        pattern="(\+91[ ]?)?[0-9]( *[0-9]){9}"
        title="Enter 10 digits, optionally preceded by +91"
        placeholder="Personal phone number"
        aria-label="Phone number"
      />
      <input
        name="city"
        autoComplete="address-level2"
        required
        pattern=".*\S.*"
        placeholder="Enter your city name"
        aria-label="City"
      />
      <WhatsAppSubmit />
    </form>
  );
}
