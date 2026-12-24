import { Navigation } from "lucide-react";
import { clinicMaps, mapEmbed } from "../clinicMaps";
import styles from "./ClinicMap.module.css";
export function ClinicMap({ city }: { city: string }) {
  return (
    <div className={styles.panel}>
      <iframe
        key={city}
        src={mapEmbed(city)}
        title={"Sound Spectrum clinic in " + city}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
      <div>
        <strong aria-live="polite">Sound Spectrum · {city}</strong>
        <a href={clinicMaps[city].link} target="_blank" rel="noreferrer">
          <Navigation />
          Open in Maps
        </a>
      </div>
    </div>
  );
}
