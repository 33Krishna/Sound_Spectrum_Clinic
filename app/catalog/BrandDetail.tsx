"use client";
import { Check } from "lucide-react";
import { CatalogFrame, Numbers } from "./CatalogFrame";
import { Related } from "./Related";
import { ModelBrowser } from "./ModelBrowser";
import type { Maker } from "./data";
import s from "./catalog.module.css";
export function BrandDetail({ item: b }: { item: Maker }) {
  return (
    <CatalogFrame>
      {(open) => (
        <>
          <div className={s.hero}>
            <div className={"wrap " + s.split}>
              <article>
                <div className={s.partner}>
                  <img src={b.logo} alt={b.name} /> Authorised Partner
                </div>
                <h1>
                  Step into Hearing With
                  <br />
                  {b.name} Hearing Aids
                </h1>
                <p>
                  {b.description} Visit either Sound Spectrum clinic in Odisha
                  to compare options with an audiologist.
                </p>
                <div className={s.tags}>
                  <span>Free hearing aid trial</span>
                  <span>Personal fitting</span>
                  <span>Ongoing support</span>
                </div>
                <div className={s.buttons}>
                  <button
                    className="cta"
                    onClick={() =>
                      open("Book Free Trial", b.name + " hearing aid trial")
                    }
                  >
                    Book Free Trial
                  </button>
                  <button
                    className={s.outline}
                    onClick={() =>
                      open(
                        "Request Price",
                        "Price request: " + b.name + " hearing aids",
                      )
                    }
                  >
                    Request Price
                  </button>
                </div>
              </article>
              <img
                className={s.heroImage}
                src={b.image}
                alt={b.name + " hearing aids"}
              />
            </div>
          </div>
          <Numbers />
          <div className={"wrap " + s.split}>
            <img
              className={s.range}
              src={b.image}
              alt={b.name + " collection"}
            />
            <article>
              <h2>{b.name} Hearing Aids</h2>
              <small>Hearing care at Sound Spectrum</small>
              <p>
                Choosing a {b.name} hearing aid starts with the sounds you want
                to hear more clearly. Tell us about the places you spend time
                in, from family gatherings to busy workplaces. We’ll help you
                compare models in your budget.
              </p>
              <h3>What to expect at your visit</h3>
              <ul>
                {[
                  "A discussion of your hearing test results",
                  "A chance to compare how different devices fit",
                  "Guidance on controls, batteries and daily care",
                  "A price estimate for your selected model",
                  "Follow-up adjustments at your local clinic",
                ].map((t) => (
                  <li key={t}>
                    <Check />
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          </div>
          <ModelBrowser maker={b} open={open} />
          <Related brand={b.slug} />
        </>
      )}
    </CatalogFrame>
  );
}
