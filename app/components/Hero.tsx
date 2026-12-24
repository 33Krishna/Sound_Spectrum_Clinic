import { useState, useEffect, type RefObject } from "react";
import { Pause, Play, ArrowRight } from "lucide-react";
import { slides } from "../content";
import { Stats } from "./Stats";
const img = (key: string) => "/images/" + key + ".webp";
export function Hero({
  menu,
  dialog,
  call,
  open,
}: {
  menu: boolean;
  dialog: RefObject<HTMLDialogElement | null>;
  call: React.ReactNode;
  open: () => void;
}) {
  const [hero, setHero] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || menu) return;
    const timer = setInterval(() => {
      if (!document.hidden && !dialog.current?.open)
        setHero((h) => (h + 1) % slides.length);
    }, 2500);
    return () => clearInterval(timer);
  }, [paused, menu]);
  const [title, accent, desc, photo] = slides[hero];
  return (
    <section id="home">
      <div className="stage">
        <div className="intro">
          <div key={title} className="fade">
            <label>Decade of Excellence</label>
            <h1>
              {title}
              <br />
              <em>{accent}</em>
            </h1>
            <p>{desc}</p>
          </div>
          <button className="cta" onClick={() => open()}>
            Book a Free Hearing Consultation <ArrowRight />
          </button>
          {call}
          <Stats />
        </div>
        <img
          key={photo}
          className="person fade"
          src={img("home-hero-" + photo)}
          alt="Man presenting hearing aids"
          fetchPriority="high"
        />
        <div className="dots">
          <button
            className="pause"
            aria-label={paused ? "Resume slides" : "Pause slides"}
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play /> : <Pause />}
          </button>
          {slides.map((s, i) => (
            <button
              key={i}
              aria-label={s[0]}
              aria-pressed={i === hero}
              onClick={() => {
                setHero(i);
                setPaused(true);
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
