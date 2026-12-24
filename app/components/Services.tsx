import { HowWeWork } from "./HowWeWork";
import { clinic, services } from "../content";
const img = (key: string) => "/images/" + key + ".webp";
export function Services({
  open,
}: {
  open: (title?: string, subject?: string) => void;
}) {
  return (
    <>
      {" "}
      <HowWeWork open={open} />
      <section className="blue center">
        <div className="wrap">
          <h2>What You Get at {clinic.name}</h2>
          <p>
            From your first hearing test to lifelong aftercare, we have got you
            covered at every step.
          </p>
          <div className="grid services">
            {services.map(([t, image, d]) => (
              <button key={t} onClick={() => open(t, t)}>
                <img loading="lazy" src={img(image)} alt="" />
                <h3>{t}</h3>
                <p>{d}</p>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
