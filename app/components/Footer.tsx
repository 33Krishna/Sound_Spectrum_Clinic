import { FaFacebook, FaInstagram } from "react-icons/fa6";
import { clinic } from "../content";
import { social } from "../connections";
import { nav, links, destination } from "../navigation";
export function Footer({ path }: { path: string }) {
  return (
    <footer>
      <div className="wrap">
        <a href="/#home">
          <img className="logo" src="/logo.png" alt={clinic.name} />
        </a>
        <div className="actions">
          <a
            className="facebook"
            aria-label="Facebook"
            href={social.facebook}
            target="_blank"
            rel="noreferrer"
          >
            <FaFacebook />
          </a>
          <a
            className="instagram"
            aria-label="Instagram"
            href={social.instagram}
            target="_blank"
            rel="noreferrer"
          >
            <FaInstagram />
          </a>
        </div>
        <div className="footLinks">
          {links.map((l, i) => (
            <a key={l} href={destination(l, path)}>
              {nav[i]}
            </a>
          ))}
        </div>
      </div>
      <div className="wrap legal">
        © {new Date().getFullYear()} Sound Spectrum Hearing & Speech Clinic. All
        rights reserved.
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
