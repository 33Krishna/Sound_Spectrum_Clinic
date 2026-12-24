import { makers, styles } from "./data";
import s from "./catalog.module.css";
export function Related({ brand, aid }: { brand?: string; aid?: string }) {
  const list = aid
    ? styles.filter((a) => a.slug !== aid)
    : makers.filter((b) => b.slug !== brand);
  return (
    <div className={aid ? s.band : ""}>
      <div className={"wrap " + s.related}>
        {!brand && !aid ? (
          <>
            <h2>Hearing Aid Brands</h2>
            <p>Explore our range of hearing aids by brand</p>
          </>
        ) : (
          <h3>{aid ? "Other Hearing Aid Types" : "Explore Other Brands"}</h3>
        )}
        <div className={aid || brand ? s.five : s.six}>
          {list.map((item) => (
            <a key={item.slug} href={item.href}>
              <img
                loading="lazy"
                src={"logo" in item ? item.logo : item.image}
                alt={item.name}
              />
              {"type" in item && item.type}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
