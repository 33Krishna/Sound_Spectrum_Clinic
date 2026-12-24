import { clinic } from "../content";
const nums = [
  [clinic.customers, "Happy Customers"],
  [clinic.branches, "Clinics in Odisha"],
  ["100%", "Customer Satisfaction"],
];
export function Stats({ full = false, items = nums }) {
  return (
    <div className={full ? "stats full" : "stats"}>
      {items.slice(0, full ? 3 : 2).map(([n, label]) => (
        <div key={label}>
          <strong>{n}</strong>
          <small>{label}</small>
        </div>
      ))}
      <div className="rating">
        <b aria-label="Google">
          {"Google".split("").map((c, i) => (
            <span
              key={i}
              style={{
                color: [
                  "#4285f4",
                  "#ea4335",
                  "#fbbc05",
                  "#4285f4",
                  "#34a853",
                  "#ea4335",
                ][i],
              }}
            >
              {c}
            </span>
          ))}
        </b>
        <div>
          {clinic.rating} <span className="stars">★★★★★</span>
        </div>
        <small>Nimapada Google Rating</small>
      </div>
    </div>
  );
}
