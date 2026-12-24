"use client";
import { Check, ArrowRight } from "lucide-react";
import { PageBanner } from "../components/PageBanner";
import { CatalogFrame } from "./CatalogFrame";
import { Related } from "./Related";
import { ModelBrowser } from "./ModelBrowser";
import type { Aid } from "./data";
import s from "./catalog.module.css";
export function AidDetail({ item: a }: { item: Aid }) {
  return (
    <CatalogFrame>
      {(open) => (
        <>
          <PageBanner
            title={
              <>
                {a.name}
                <br />({a.code}) Hearing Aids in Odisha
              </>
            }
          >
            {a.description} Book a free trial at Sound Spectrum in Bhubaneswar
            or Nimapada.
          </PageBanner>
          <div className={"wrap " + s.split}>
            <img
              className={s.cover}
              src={a.image}
              alt={a.name + " hearing aid"}
            />
            <article>
              <h2>About {a.code} Hearing Aids</h2>
              <p>{a.guide}</p>
              <p>
                At Sound Spectrum, we’ll review your hearing test and discuss
                where listening is most difficult for you. Bring your phone,
                glasses or other devices you use every day so you can try them
                together.
              </p>
              <h3>Key Features</h3>
              <ul>
                {a.features.map((f) => (
                  <li key={f}>
                    <Check />
                    {f}
                  </li>
                ))}
              </ul>
              <h3>What to check during your trial</h3>
              <ul>
                {[
                  "Comfort and fit in each ear",
                  "Speech clarity in everyday conversations",
                  "Charging or battery replacement",
                  "Controls and compatibility with your phone",
                ].map((t) => (
                  <li key={t}>
                    <Check />
                    {t}
                  </li>
                ))}
              </ul>
              <button
                className="cta"
                onClick={() =>
                  open("Book Free Trial", a.code + " hearing aid trial")
                }
              >
                Book Free Trial <ArrowRight />
              </button>
            </article>
          </div>
          <ModelBrowser aid={a} open={open} />
          <Related aid={a.slug} />
        </>
      )}
    </CatalogFrame>
  );
}
