export const nav = [
  "Home",
  "About Us",
  "Hearing Aids",
  "Brands",
  "Our Clinics",
  "FAQ",
  "Contact Us",
];
export const links = [
  "home",
  "about",
  "aids",
  "brands",
  "clinics",
  "faq",
  "contact",
];

export const routes: Record<string, string> = {
  home: "/",
  aids: "/hearing-aids",
  brands: "/brands",
  about: "/about-us",
  clinics: "/our-clinics",
  faq: "/faq",
  contact: "/contact-us",
};
export function destination(section: string, path: string) {
  if (routes[section]) return routes[section];
  if (path === "/" || (path === "/about-us" && section === "brands"))
    return "#" + section;
  return "/#" + section;
}
export function branchUrl(city: string) {
  return "/our-clinics#" + city.toLowerCase();
}
