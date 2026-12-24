import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { social } from "../connections";
import { clinic } from "../content";
import { reviews } from "../reviews";
import styles from "./Patients.module.css";
function Google() {
  return (
    <span className={styles.google} aria-label="Google">
      {"Google".split("").map((letter, i) => (
        <span
          key={i}
          style={{
            color: [
              "#4285f4",
              "#ea4335",
              "#fbbc05",
              "#4285f4",
              "#34a853",
              "#ea4335",
            ][i],
          }}
        >
          {letter}
        </span>
      ))}
    </span>
  );
}
function Stars() {
  return (
    <span className={styles.stars} aria-label="5 stars">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} fill="currentColor" />
      ))}
    </span>
  );
}
export function Patients() {
  const [size, setSize] = useState(6);
  const [first, setFirst] = useState(0);
  useEffect(() => {
    const resize = () => setSize(window.innerWidth <= 760 ? 3 : 6);
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);
  const page = Math.floor(first / size),
    pages = Math.ceil(reviews.length / size);
  function go(n: number) {
    setFirst(((n + pages) % pages) * size);
  }
  return (
    <section id="patients" className={styles.section}>
      <div className="wrap">
        <h2>What Our Patients Say</h2>
        <p>Feedback from our Nimapada clinic</p>
        <a
          className={styles.rating}
          href={social.google}
          target="_blank"
          rel="noreferrer"
        >
          <Google />
          <Stars />
          {clinic.rating}/5 based on 29 reviews
        </a>
        <div className={styles.grid} aria-live="polite">
          {reviews.slice(page * size, (page + 1) * size).map((r) => (
            <article className="fade" key={r.name}>
              <div className={styles.head}>
                <span className={styles.initial}>{r.name[0]}</span>
                <div>
                  <b>{r.name}</b>
                  <Stars />
                  <small>Nimapada · Odisha</small>
                </div>
                <Google />
              </div>
              <p>{r.text}</p>
            </article>
          ))}
        </div>
        <div className={styles.pager}>
          <button aria-label="Previous reviews" onClick={() => go(page - 1)}>
            <ChevronLeft />
          </button>
          {Array.from({ length: pages }, (_, i) => (
            <button
              className={styles.dot}
              key={i}
              aria-label={"Review page " + (i + 1)}
              aria-current={page === i ? "page" : undefined}
              onClick={() => go(i)}
            />
          ))}
          <button aria-label="Next reviews" onClick={() => go(page + 1)}>
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}
