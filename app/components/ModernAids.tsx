import { useState } from "react";
import { modern } from "../content";
const img = (key: string) => "/images/" + key + ".webp";
export function ModernAids() {
  const [feature, setFeature] = useState(0);
  return (
    <section className="wrap">
      <h2>Modern Hearing Aids</h2>
      <div className="pair modern">
        <img
          className="fade"
          key={feature}
          src={img("home-modern-" + modern[feature][0])}
          alt={modern[feature][1]}
        />
        <div>
          {modern.map(([p, t], i) => (
            <button
              key={p}
              aria-pressed={i === feature}
              onClick={() => setFeature(i)}
            >
              <img src={img("home-modern-" + p)} alt="" />
              <em>0{i + 1}</em>
              {t}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
