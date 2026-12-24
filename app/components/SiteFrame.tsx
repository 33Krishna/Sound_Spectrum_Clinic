"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { clinic, locations, aids, brands } from "../content";
import { Header } from "./Header";
import { Contact } from "./Contact";
import { Footer } from "./Footer";
import { AppointmentDialog } from "./AppointmentDialog";
type PageControls = {
  menu: boolean;
  dialog: React.RefObject<HTMLDialogElement | null>;
  open: (title?: string, subject?: string) => void;
  call: React.ReactNode;
  product: number;
  setProduct: (index: number) => void;
  select: (value: string) => void;
  city: string;
  setCity: (city: string) => void;
};
const cities = Object.keys(locations);
const options = [...aids.map((a) => a[1]), ...brands];
export function SiteFrame({
  children,
}: {
  children: (controls: PageControls) => React.ReactNode;
}) {
  const path = usePathname();
  const [product, setProduct] = useState(0);
  const [menu, setMenu] = useState(false),
    [drop, setDrop] = useState(""),
    [query, setQuery] = useState("");
  const [city, setCity] = useState(cities[0]),
    [modal, setModal] = useState(""),
    [topic, setTopic] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  function open(type = "Book a Free Hearing Consultation", subject = "") {
    setModal(type);
    setTopic(subject);
    dialog.current?.showModal();
  }
  function closeMenu() {
    setMenu(false);
    setDrop("");
    setQuery("");
  }
  function select(value: string) {
    closeMenu();
    dialog.current?.close();
    const index = options.indexOf(value);
    if (index < 0) return;
    window.location.assign(
      index < aids.length
        ? "/hearing-aids/" + aids[index][2].split("-")[0]
        : "/brands/" + value.toLowerCase(),
    );
  }
  useEffect(() => {
    if (path === "/") {
      const id = Number(new URLSearchParams(window.location.search).get("aid"));
      if (Number.isInteger(id) && aids[id]) setProduct(id);
    }
    const observer = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          observer.unobserve(e.target);
        }
      }),
    );
    document
      .querySelectorAll("section:not(#home)")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [path]);
  const call = (
    <a className="call" href={"tel:" + clinic.phone.replaceAll(" ", "")}>
      <Phone />
      {clinic.phone}
    </a>
  );
  return (
    <>
      <Header
        path={path}
        {...{
          menu,
          drop,
          query,
          setMenu,
          setDrop,
          setQuery,
          closeMenu,
          options,
          select,
          call,
        }}
      />
      <main onClick={closeMenu}>
        {children({
          menu,
          dialog,
          open,
          call,
          product,
          setProduct,
          select,
          city,
          setCity,
        })}
        {path !== "/contact-us" && <Contact city={city} />}
      </main>
      <Footer path={path} />
      <AppointmentDialog
        dialog={dialog}
        modal={modal}
        topic={topic}
        city={city}
        setCity={setCity}
        select={select}
      />
    </>
  );
}
