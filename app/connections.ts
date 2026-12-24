import { clinic } from "./content";
export const tel = "tel:" + clinic.phone.replaceAll(" ", "");
export const social = {
  whatsapp: "https://wa.me/" + clinic.phone.replace(/\D/g, ""),
  instagram: "https://www.instagram.com/soundspectrum_hearing_clinic",
  facebook:
    "https://www.facebook.com/people/Sound-Spectrum-Hearing-and-Speech-Clinic/61558158874266/",
  google: "https://share.google/rXsdTSbb3rGMCgcmO",
};
export function appointmentUrl(data: FormData, topic = "", branch = "") {
  const field = (key: string) => String(data.get(key) ?? "").trim();
  const price = topic.startsWith("Price request: ");
  const message = [
    price
      ? "Hello Sound Spectrum, please share the current price and availability."
      : "Hello Sound Spectrum, I would like to request an appointment.",
    "Name: " + field("name"),
    "Phone: " + field("phone"),
    branch ? "Clinic: " + branch : "City: " + field("city"),
    "Interested in: " +
      (topic || field("interest") || "Free hearing consultation"),
    price
      ? "Please include fitting and warranty details."
      : "Please confirm a suitable time.",
  ].join("\n");
  return social.whatsapp + "?text=" + encodeURIComponent(message);
}
