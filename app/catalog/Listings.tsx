"use client";
import { ArrowRight } from "lucide-react";
import { CatalogFrame, Numbers } from "./CatalogFrame";
import { PageBanner } from "../components/PageBanner";
import { makers, styles } from "./data";
import { Related } from "./Related";
import s from "./catalog.module.css";
export function AidListing() {
  return (
    <CatalogFrame reviews={false}>
      {() => (
        <>
          <PageBanner
            title={
              <>
                Find the Perfect Hearing Aid
                <br />
                for Your Lifestyle
              </>
            }
          >
            From nearly invisible in-ear devices to behind-the-ear styles,
            explore six hearing aid designs and book a free trial with Sound
            Spectrum in Odisha.
          </PageBanner>
          <div className={"wrap " + s.listing}>
            <h2>Types of Hearing Aids</h2>
            <div className={s.cards}>
              {styles.map((a) => (
                <a key={a.slug} href={a.href}>
                  <img src={a.image} alt={a.name} />
                  <div>
                    <h3>
                      {a.name} ({a.code})
                    </h3>
                    <p>{a.description}</p>
                    <strong>
                      View details <ArrowRight />
                    </strong>
                  </div>
                </a>
              ))}
            </div>
          </div>
          <Numbers />
          <Related />
        </>
      )}
    </CatalogFrame>
  );
}
export function BrandListing() {
  return (
    <CatalogFrame>
      {() => (
        <>
          <PageBanner
            title={
              <>
                World’s Leading Hearing Aid
                <br />
                Brands, One Destination
              </>
            }
          >
            Compare hearing aids from {makers.length} brands with free trials,
            professional fitting and follow-up support at Sound Spectrum in
            Bhubaneswar and Nimapada.
          </PageBanner>
          <Numbers />
          <div className={"wrap " + s.listing}>
            <h2>Hearing Aid Brands</h2>
            <p>Explore each collection and find a style that fits your day.</p>
            <div className={s.makers}>
              {makers.map((b) => (
                <a href={b.href} key={b.slug}>
                  <div>
                    <img src={b.image} alt={b.name + " range"} />
                    <img src={b.logo} alt={b.name} />
                  </div>
                  <h3>{b.name} Hearing Aids</h3>
                  <p>{b.description}</p>
                  <span>Explore More</span>
                </a>
              ))}
            </div>
          </div>
        </>
      )}
    </CatalogFrame>
  );
}
