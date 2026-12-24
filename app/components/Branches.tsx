import { ClinicMap } from "./ClinicMap";
import { directions } from "../clinicMaps";
import { branchUrl } from "../navigation";
import "./Branches.css";
import { Building, MapPin, Phone, ArrowRight } from "lucide-react";
import { tel } from "../connections";
import { locations } from "../content";
export function Branches({
  city,
  choose,
}: {
  city: string;
  choose: (c: string) => void;
}) {
  const parts = locations[city].split(", ");
  const lines = [
    parts.slice(0, city === "Bhubaneswar" ? 3 : 2),
    parts.slice(city === "Bhubaneswar" ? 3 : 2),
  ];
  return (
    <section id="clinics">
      <div className="wrap">
        <h2>Our Clinics Across Odisha</h2>
        <p>Book a visit in Bhubaneswar or Nimapada.</p>
        <div className="branchPanel">
          <div className="cities">
            {Object.keys(locations).map((c) => (
              <button
                key={c}
                aria-pressed={city === c}
                onClick={() => {
                  choose(c);
                }}
              >
                <MapPin />
                {c}
              </button>
            ))}
          </div>
          <div className="blue branch" aria-live="polite">
            <div key={city} className="fade">
              <h3>
                <Building />
                <span>
                  {city}
                  <small>Odisha</small>
                </span>
              </h3>
              <address>
                <span className="branchNumber">
                  {Object.keys(locations).indexOf(city) + 1}
                </span>
                <div>
                  <strong>
                    {city} ({city === "Bhubaneswar" ? "Unit 4" : "College Road"}
                    )
                  </strong>
                  {lines.map((line) => (
                    <span key={line[0]}>{line.join(", ")}</span>
                  ))}
                </div>
                <MapPin />
              </address>
              <div className="actions">
                <a className="cta" href={branchUrl(city)}>
                  <ArrowRight />
                  View Details
                </a>
                <a
                  className="call"
                  href={directions(city)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MapPin /> Directions
                </a>
                <a className="call" href={tel}>
                  <Phone />
                  Call Now
                </a>
              </div>
            </div>
          </div>
          <ClinicMap city={city} />
        </div>
      </div>
    </section>
  );
}
