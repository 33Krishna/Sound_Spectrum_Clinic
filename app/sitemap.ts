import type { MetadataRoute } from "next";
import { makers, styles } from "./catalog/data";
import { origin } from "./siteMetadata";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "", "/about-us", "/our-clinics", "/faq", "/contact-us",
    "/hearing-aids", "/brands",
    ...styles.map(({ slug }) => "/hearing-aids/" + slug),
    ...makers.map(({ slug }) => "/brands/" + slug),
  ].map(path => ({ url: origin + path }));
}
