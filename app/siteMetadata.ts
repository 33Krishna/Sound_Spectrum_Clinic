import type { Metadata } from "next";
import { clinic } from "./content";

export const origin = "https://www.soundspectrumhearingclinic.com";

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: clinic.name + " Hearing & Speech Clinic",
  description:
    "Explore hearing aids, find a clinic and request a free hearing consultation.",
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: clinic.name,
    locale: "en_IN",
    url: "./",
    images: [{
      url: "/clinic-share.jpg",
      width: 1200,
      height: 630,
      alt: "Sound Spectrum Hearing & Speech Clinic reception and consultation room",
    }],
  },
  twitter: { card: "summary_large_image" },
};
