import { Play } from "lucide-react";
import { useState } from "react";
import { clinic, videos } from "../content";
export function Stories() {
  const [active, setActive] = useState("");
  return (
    <section className="wrap center">
      <h2>
        See What Our Customers Think About
        <br />
        <em>{clinic.name}</em>
      </h2>
      <div className="grid reviews">
        {(videos.length ? videos : ["", "", "", ""]).map((id, i) =>
          id && active === id ? (
            <iframe
              key={i}
              title={"Patient story " + (i + 1)}
              src={
                "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1"
              }
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button
              key={i}
              disabled={!id}
              aria-label={
                id
                  ? "Play YouTube story " + (i + 1)
                  : "YouTube story coming soon"
              }
              onClick={() => setActive(id)}
            >
              <img
                loading="lazy"
                alt=""
                src={
                  id
                    ? "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg"
                    : "/images/" +
                      [
                        "5-home-visit",
                        "2-consultation",
                        "3-free-trial-v2",
                        "1-hearing-test",
                      ][i % 4] +
                      ".webp"
                }
              />
              <Play />
              <span>{id ? "Watch on YouTube" : "YouTube · Coming soon"}</span>
            </button>
          ),
        )}
      </div>
    </section>
  );
}
