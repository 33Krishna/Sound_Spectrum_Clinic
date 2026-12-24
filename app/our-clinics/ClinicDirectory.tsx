"use client";
import { ClinicMap } from "../components/ClinicMap";
import { clinicMaps, directions } from "../clinicMaps";

import { useState, useEffect } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { Phone, MapPin, Search, Star } from "lucide-react";
import { SiteFrame } from "../components/SiteFrame";
import { PageBanner } from "../components/PageBanner";
import { Stats } from "../components/Stats";
import { Patients } from "../components/Patients";
import { HowWeWork } from "../components/HowWeWork";
import { clinic, locations, brands } from "../content";
import { tel, social } from "../connections";
import styles from "./directory.module.css";
const cities = Object.keys(locations);
function Card({ city, book }: { city: string; book: () => void }) {
  const address = locations[city];
  const map = clinicMaps[city].link;
  return (
    <article className={styles.card} id={city.toLowerCase()}>
      <h3>
        {city} ({city === "Bhubaneswar" ? "Unit 4" : "College Road"})
      </h3>
      <p>{address}</p>
      {city === "Nimapada" && (
        <a className={styles.rating} href={social.google}>
          <Star fill="currentColor" /> <b>{clinic.rating}</b> rating · 29 Google
          reviews
        </a>
      )}
      <a className={styles.map} href={map} target="_blank" rel="noreferrer">
        Hearing aid clinic in {city} →
      </a>
      <div className={styles.actions}>
        <a href={tel} aria-label={"Call " + city}>
          <Phone />
        </a>
        <a
          href={
            social.whatsapp +
            "?text=" +
            encodeURIComponent(
              "Hello Sound Spectrum, I would like to visit your " +
                city +
                " clinic.",
            )
          }
          aria-label={"WhatsApp " + city}
        >
          <FaWhatsapp />
        </a>
        <a
          href={directions(city)}
          aria-label={"Directions to " + city}
          target="_blank"
          rel="noreferrer"
        >
          <MapPin />
        </a>
        <button onClick={book}>Book Appointment</button>
      </div>
    </article>
  );
}
function Directory({
  city,
  choose,
  book,
  bookFromStep,
}: {
  city: string;
  bookFromStep: (title?: string, subject?: string) => void;
  choose: (city: string) => void;
  book: (city: string) => void;
}) {
  const [query, search] = useState("");
  const matches = cities.filter((city) =>
    locations[city].toLowerCase().includes(query.trim().toLowerCase()),
  );
  const visibleCity = matches.includes(city) ? city : matches[0];
  useEffect(() => {
    function sync() {
      const active = cities.find(
        (c) => "#" + c.toLowerCase() === location.hash,
      );
      if (active) {
        choose(active);
        search("");
      }
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [choose]);
  return (
    <>
      <div className={"wrap " + styles.locations}>
        <h2>Our Locations</h2>
        <div className={styles.directory}>
          <div className={styles.filter}>
            <h3>Our Locations</h3>
            <div>
              <Search />
              <input
                type="search"
                aria-label="Search clinics by city, area or PIN code"
                placeholder="Search..."
                value={query}
                onChange={(e) => search(e.target.value)}
              />
            </div>
            <b>Odisha</b>
            {matches.map((c) => (
              <a
                aria-current={visibleCity === c ? "location" : undefined}
                href={"#" + c.toLowerCase()}
                key={c}
                onClick={() => choose(c)}
              >
                {c}
              </a>
            ))}
          </div>
          <div className={styles.results}>
            <h3>Odisha</h3>
            <p aria-live="polite">
              {matches.length === 2
                ? "Bhubaneswar and Nimapada"
                : matches.length
                  ? "1 clinic found"
                  : "No clinics found. Try Bhubaneswar or Nimapada."}
            </p>
            <div className={styles.cards}>
              {matches.map((c) => (
                <Card key={c} city={c} book={() => book(c)} />
              ))}
            </div>
            {matches.length > 0 && (
              <>
                <div
                  className={styles.mapTabs}
                  aria-label="Select clinic map"
                  role="group"
                >
                  {cities.map((c) => (
                    <button
                      key={c}
                      aria-pressed={visibleCity === c}
                      onClick={() => {
                        search("");
                        choose(c);
                        window.history.replaceState(
                          null,
                          "",
                          "#" + c.toLowerCase(),
                        );
                      }}
                    >
                      <MapPin />
                      {c}
                    </button>
                  ))}
                </div>
                <ClinicMap city={visibleCity} />
              </>
            )}
          </div>
        </div>
      </div>
      <HowWeWork open={bookFromStep} />
      <Patients />
      <div className={"wrap " + styles.links}>
        <h3>Hearing Aid Clinics by City</h3>
        {cities.map((c) => (
          <a href={clinicMaps[c].link} key={c} target="_blank" rel="noreferrer">
            Hearing Aid Clinic in {c}
          </a>
        ))}
      </div>
    </>
  );
}
export function ClinicDirectory() {
  return (
    <SiteFrame>
      {({ city, setCity, open }) => (
        <>
          <PageBanner
            photo
            title={
              <>
                Hearing Aid Clinics Across
                <br />
                Odisha
              </>
            }
          >
            Visit Sound Spectrum in Bhubaneswar or Nimapada for a hearing test,
            a personal consultation or a free hearing aid trial.
          </PageBanner>
          <div className={"wrap " + styles.numbers}>
            <Stats
              full
              items={[
                [clinic.customers, "Happy Customers"],
                [clinic.branches, "Clinics in Odisha"],
                [String(brands.length), "Hearing Aid Brands"],
              ]}
            />
          </div>
          <Directory
            city={city}
            choose={setCity}
            book={(c) => {
              setCity(c);
              open();
            }}
            bookFromStep={open}
          />
        </>
      )}
    </SiteFrame>
  );
}
