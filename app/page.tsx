"use client";
import { SiteFrame } from "./components/SiteFrame";
import { videos } from "./content";
import { Stories } from "./components/Stories";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Products } from "./components/Products";
import { Services } from "./components/Services";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { ModernAids } from "./components/ModernAids";
import { FAQ } from "./components/FAQ";
import { Branches } from "./components/Branches";
import { Patients } from "./components/Patients";
export default function Home() {
  return (
    <SiteFrame>
      {({
        menu,
        dialog,
        open,
        call,
        product,
        setProduct,
        select,
        city,
        setCity,
      }) => (
        <>
          <Hero {...{ menu, dialog, open, call }} />
          <About />
          <Products
            product={product}
            setProduct={setProduct}
            open={open}
            select={select}
          />
          <Services open={open} />
          <ModernAids />
          <WhyChooseUs call={call} />
          {videos.length > 0 && <Stories />}
          <Branches city={city} choose={setCity} />
          <Patients />
          <FAQ />
        </>
      )}
    </SiteFrame>
  );
}
