import { brands } from "../content";
const img = (key: string) => "/images/" + key + ".webp";
export function Partners({ select }: { select: (brand: string) => void }) {
  return (
    <section id="brands" className="wrap center">
      <h2>Authorised Partners</h2>
      <p>We partner with the world's leading hearing aid brands</p>
      <div className="grid brands">
        {brands.map((b) => (
          <button key={b} onClick={() => select(b)}>
            {["", "-products"].map((s) => (
              <img
                loading="lazy"
                key={s}
                src={img("Brand_Logo/brands-" + b.toLowerCase() + s)}
                alt={b + s}
              />
            ))}
            <span>Explore Now</span>
          </button>
        ))}
      </div>
    </section>
  );
}
