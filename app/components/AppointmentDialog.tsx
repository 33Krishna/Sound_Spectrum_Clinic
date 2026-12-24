import { X } from "lucide-react";
import { aids, brands, services, locations } from "../content";
import { requestAppointment, WhatsAppSubmit } from "./WhatsApp";
import type { RefObject } from "react";
const cities = Object.keys(locations);
const img = (key: string) => "/images/" + key + ".webp";
type Props = {
  dialog: RefObject<HTMLDialogElement | null>;
  modal: string;
  topic: string;
  city: string;
  setCity: (city: string) => void;
  select: (v: string) => void;
};
export function AppointmentDialog({
  dialog,
  modal,
  topic,
  city,
  setCity,
  select,
}: Props) {
  return (
    <dialog
      ref={dialog}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current.close();
      }}
    >
      <div key={modal}>
        <button
          className="close"
          aria-label="Close"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <h3>{modal}</h3>
        {modal === "All hearing aid types" ? (
          aids.map((a) => (
            <button className="type" key={a[0]} onClick={() => select(a[1])}>
              {a[0]} · {a[1]}
            </button>
          ))
        ) : (
          <>
            {brands.includes(topic) && (
              <img
                src={img(
                  "Brand_Logo/brands-" + topic.toLowerCase() + "-products",
                )}
                alt={topic}
              />
            )}
            <p>
              {services.find((s) => s[0] === topic)?.[2] ||
                aids.find((a) => a[0] === topic)?.[3] ||
                topic}
            </p>
            <form onSubmit={(e) => requestAppointment(e, topic, city)}>
              <input
                required
                name="name"
                placeholder="Full name"
                aria-label="Full name"
                pattern=".*\S.*"
              />
              <input
                required
                name="phone"
                type="tel"
                aria-label="Phone number"
                placeholder="10-digit phone number"
                pattern="[0-9]{10}"
              />
              <select
                aria-label="Clinic city"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
              >
                <option value="">Select clinic city</option>
                {cities.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
              <WhatsAppSubmit />
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}
