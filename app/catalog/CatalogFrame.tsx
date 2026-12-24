"use client";
import { SiteFrame } from "../components/SiteFrame";
import { HowWeWork } from "../components/HowWeWork";
import { Patients } from "../components/Patients";
import { Stats } from "../components/Stats";
import { clinic, brands } from "../content";
import type { Open } from "./data";
import s from "./catalog.module.css";
export function Numbers() {
  return (
    <div className={"wrap " + s.stats}>
      <Stats
        full
        items={[
          [clinic.customers, "Happy Customers"],
          [clinic.branches, "Clinics in Odisha"],
          [String(brands.length), "Hearing Aid Brands"],
        ]}
      />
    </div>
  );
}
export function CatalogFrame({
  children,
  reviews = true,
}: {
  children: (open: Open) => React.ReactNode;
  reviews?: boolean;
}) {
  return (
    <SiteFrame>
      {({ open }) => (
        <>
          {children(open)}
          <HowWeWork open={open} />
          {reviews && <Patients />}
        </>
      )}
    </SiteFrame>
  );
}
