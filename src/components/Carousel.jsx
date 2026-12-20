import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Carousel({ slides }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = slides.length;
  const reduce =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (paused || reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), 5000);
    return () => clearInterval(t);
  }, [paused, reduce, n]);

  return (
    <section
      className="carousel"
      aria-roledescription="carousel"
      aria-label="Featured drinks"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {slides.map((s, k) => (
        <figure key={s.title} className={`carousel__slide ${k === i ? "is-on" : ""}`} aria-hidden={k !== i}>
          <img src={s.image} alt="" loading={k === 0 ? "eager" : "lazy"} />
          <figcaption>
            <h2>{s.title}</h2>
            <p>{s.text}</p>
          </figcaption>
        </figure>
      ))}
      <button className="carousel__btn carousel__btn--prev" aria-label="Previous slide" onClick={() => setI((i - 1 + n) % n)}>
        <ChevronLeft />
      </button>
      <button className="carousel__btn carousel__btn--next" aria-label="Next slide" onClick={() => setI((i + 1) % n)}>
        <ChevronRight />
      </button>
      <div className="carousel__dots">
        {slides.map((s, k) => (
          <button key={s.title} aria-label={`Go to slide ${k + 1}`} aria-current={k === i} onClick={() => setI(k)} />
        ))}
      </div>
    </section>
  );
}
