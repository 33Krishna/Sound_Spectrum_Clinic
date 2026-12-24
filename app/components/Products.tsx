import { ArrowRight, ArrowLeft } from "lucide-react";
import { Partners } from "./Partners";
import { aids } from "../content";
const img = (key: string) => "/images/" + key + ".webp";
export function Products({
  product,
  setProduct,
  open,
  select,
}: {
  product: number;
  setProduct: (i: number) => void;
  open: (title: string, subject?: string) => void;
  select: (v: string) => void;
}) {
  const [code, name, pic, description, ...benefits] = aids[product];
  return (
    <>
      {" "}
      <section id="aids" className="blue">
        <div className="wrap">
          <div className="pair fade" key={code}>
            <article>
              <label>
                0{product + 1} / 06　 —　 {code}
              </label>
              <h2>{name}</h2>
              <p>{description}</p>
              <div className="chips">
                {benefits.map((b) => (
                  <small key={b}>{b}</small>
                ))}
              </div>
              <button className="cta" onClick={() => select(name)}>
                Explore {code}
                <ArrowRight />
              </button>{" "}
              <button onClick={() => window.location.assign("/hearing-aids")}>
                View All Types
              </button>
            </article>
            <figure>
              <img src={img("products-" + pic)} alt={name} />
              <b>{code}</b>
            </figure>
          </div>
          <div className="controls">
            <button
              aria-label="Previous hearing aid"
              onClick={() => setProduct((product + 5) % 6)}
            >
              <ArrowLeft />
            </button>
            <button
              aria-label="Next hearing aid"
              onClick={() => setProduct((product + 1) % 6)}
            >
              <ArrowRight />
            </button>
            <div className="track">
              <div
                style={{ transform: "translateX(" + product * 100 + "%)" }}
              />
            </div>
            {aids.map(([c], i) => (
              <button
                key={c}
                aria-pressed={product === i}
                onClick={() => setProduct(i)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>
      <Partners select={select} />
    </>
  );
}
