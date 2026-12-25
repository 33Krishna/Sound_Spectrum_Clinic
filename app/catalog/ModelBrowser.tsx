import { useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { branchUrl } from "../navigation";
import { locations } from "../content";
import { makers, styles, type Maker, type Aid, type Open } from "./data";
import { models, type Model } from "./models";
import s from "./catalog.module.css";
const pageSize = 12;
const nameOf = (m: Model) =>
  m.name.startsWith(m.brand + " ") ? m.name : m.brand + " " + m.name;
function ProductCard({
  model: m,
  code,
  open,
}: {
  model: Model;
  code: string;
  open: Open;
}) {
  const style = styles.find((a) => a.type === code);
  const title = nameOf(m);
  return (
    <article className={s.product}>
      <div>
        <img loading="lazy" src={m.image} alt={title} />
        <span>{code}</span>
        <small>{m.brand}</small>
      </div>
      <div className={s.info}>
        <a href={"/brands/" + m.brand.toLowerCase()}>{m.brand}</a>
        <h3>{m.name}</h3>
        <ul>
          {style ? (
            <>
              <li>{style.name}</li>
              <li>{style.features[0]}</li>
              <li>Fitting and follow-up</li>
            </>
          ) : (
            <>
              <li>Check compatibility with your hearing aid</li>
              <li>Ask about individual accessories</li>
              <li>Get help with setup</li>
            </>
          )}
        </ul>
        <button
          className="cta"
          aria-label={"Get a price for " + title}
          onClick={() =>
            open("Get a Price", "Price request: " + title + " (" + code + ")")
          }
        >
          Get a Price <ArrowRight />
        </button>
      </div>
    </article>
  );
}
export function ModelBrowser({
  aid,
  maker,
  open,
}: {
  aid?: Aid;
  maker?: Maker;
  open: Open;
}) {
  const [brand, setBrand] = useState(""),
    [type, setType] = useState(""),
    [model, setModel] = useState(""),
    [query, setQuery] = useState(""),
    [limit, setLimit] = useState(pageSize);
  const items = models.filter((m) =>
    aid ? m.types.includes(aid.type) : m.brand === maker?.name,
  );
  if (aid) {
    const order = makers.map((b) => b.name);
    const priority = (m: Model) => (m.name.startsWith("Styletto") ? 0 : 1);
    items.sort(
      (a, b) =>
        order.indexOf(a.brand) - order.indexOf(b.brand) ||
        priority(a) - priority(b),
    );
  } else {
    items.sort(
      (a, b) =>
        Number(b.name.startsWith("Motion")) -
        Number(a.name.startsWith("Motion")),
    );
  }
  const normalize = (v: string) =>
    v
      .normalize("NFD")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
  const matches = items.filter(
    (m) =>
      (!brand || m.brand === brand) &&
      (!type || m.types.includes(type)) &&
      (!model || model === m.key) &&
      normalize(nameOf(m) + " " + m.types.join(" ")).includes(normalize(query)),
  );
  const shown = matches.slice(0, limit);
  function clear() {
    setQuery("");
    setBrand("");
    setModel("");
    setType("");
    setLimit(pageSize);
  }
  function filterGroup(
    label: string,
    value: string,
    choices: string[],
    change: (v: string) => void,
  ) {
    return (
      <fieldset>
        <legend>By {label}</legend>
        {["", ...choices].map((v) => (
          <label key={v}>
            <input
              type="radio"
              name={label}
              value={v}
              checked={value === v}
              onChange={() => {
                change(v);
                setLimit(pageSize);
              }}
            />
            {v
              ? label === "Model"
                ? items.find((m) => m.key === v)?.name
                : v
              : "All " + label + "s"}
          </label>
        ))}
      </fieldset>
    );
  }
  return (
    <>
      <div className={s.browser} id="models">
        <div className="wrap">
          <h2>
            {maker
              ? maker.name + " Hearing Aids"
              : aid?.code + " Hearing Aids from All Brands"}
          </h2>
          <small aria-live="polite">
            Showing {shown.length} of {matches.length} products
          </small>
          {aid ? (
            <div className={s.pills}>
              <button aria-pressed={!brand} onClick={clear}>
                All Brands
              </button>
              {makers
                .filter((b) => items.some((m) => m.brand === b.name))
                .map((b) => (
                  <button
                    key={b.slug}
                    aria-pressed={brand === b.name}
                    onClick={() => {
                      setBrand(b.name);
                      setLimit(pageSize);
                    }}
                  >
                    <img src={b.logo} alt="" />
                    {b.name}
                  </button>
                ))}
            </div>
          ) : (
            <div className={s.search}>
              <Search />
              <input
                type="search"
                value={query}
                aria-label="Search by product name or model"
                placeholder="Search by product name or model..."
                onChange={(e) => {
                  setQuery(e.target.value);
                  setLimit(pageSize);
                }}
              />
            </div>
          )}
          <div className={maker ? s.layout : ""}>
            {maker && (
              <div className={s.filters}>
                <b>Filters</b>
                {filterGroup(
                  "Model",
                  model,
                  items.map((m) => m.key),
                  setModel,
                )}
                {filterGroup(
                  "Type",
                  type,
                  Array.from(new Set(items.flatMap((m) => m.types))),
                  setType,
                )}
                <button onClick={clear}>Clear filters</button>
              </div>
            )}
            <div>
              <div className={s.products}>
                {shown.map((m) => (
                  <ProductCard
                    key={m.key}
                    model={m}
                    code={aid?.type || type || m.types[0]}
                    open={open}
                  />
                ))}
              </div>
              {!shown.length && (
                <p>
                  No models match your selection.{" "}
                  <button onClick={clear}>Show all models</button>
                </p>
              )}
              {matches.length > limit && (
                <button
                  className={s.more}
                  onClick={() => setLimit(limit + pageSize)}
                >
                  View More Products ({matches.length - limit} more)
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
      {maker && (
        <div className={"wrap " + s.index}>
          <h3>{maker.name} Hearing Aids by City</h3>
          {Object.keys(locations).map((c) => (
            <a key={c} href={branchUrl(c)}>
              {maker.name} in {c}
            </a>
          ))}
          <h3>All {maker.name} Models</h3>
          <div>
            {items.map((m) => (
              <a
                href="#models"
                key={m.key}
                onClick={() => {
                  clear();
                  setModel(m.key);
                }}
              >
                {nameOf(m)}
              </a>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
