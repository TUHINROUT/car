"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import Scene from "./Scene";
import { ArtDefs } from "./Art";

const INTERVAL = 8000; // ms per slide

const slides = [
  {
    pill: "Sunshine Coast · Noosa · Queensland",
    a: "Premium quality ", em: "used car parts", b: " & wrecked vehicles.",
    text: "Genuine second-hand parts for most makes and models. Search below, or call and we'll find your part.",
    cta: { label: "Browse parts", href: "/parts" },
    scene: { variant: 0, color: "silver", body: "Ute" },
  },
  {
    pill: "Vehicles for sale",
    a: "Utes, 4WDs & ", em: "daily drivers", b: " ready to go.",
    text: "Browse our current stock, then call or send an enquiry to inspect any vehicle.",
    cta: { label: "View vehicles", href: "/vehicles" },
    scene: { variant: 1, color: "white", body: "4WD" },
  },
  {
    pill: "Specialists",
    a: "Ford ", em: "F-Series", b: " parts & trucks.",
    text: "F100 to F350 — engines, panels, interior and more. Not listed? Call us, the yard has more.",
    cta: { label: "Ford F-Series", href: "/ford-f-series" },
    scene: { variant: 2, color: "blue", body: "Ute" },
  },
  {
    pill: "Fast quotes",
    a: "Can't see it? ", em: "Just call", b: " — we'll check the yard.",
    text: "Tell us the make, model, year and part. A real person will get back to you quickly.",
    cta: { label: "Send an enquiry", href: "/contact" },
    scene: { variant: 3, color: "red", body: "Sedan" },
  },
];

export default function HeroSlider({ phone, phoneHref, photos = [], children }) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = useCallback((n) => setIdx((n + slides.length) % slides.length), []);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % slides.length), INTERVAL);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <section className="hero hero-full" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <ArtDefs />
      <div className="hs-bgs" aria-hidden="true">
        {slides.map((s, i) => (
          <div key={i} className={"hs-bg" + (i === idx ? " on" : "")}>
            {photos[i] ? (
              <div className="hs-photo" style={{ backgroundImage: `url(${photos[i]})` }} />
            ) : (
              <Scene {...s.scene} />
            )}
          </div>
        ))}
        <div className="hs-shade" />
      </div>

      <div className="hero-wrap">
        <div className="hs-texts">
          {slides.map((s, i) => (
            <div key={i} className={"hs-text" + (i === idx ? " on" : "")} aria-hidden={i !== idx}>
              <span className="pill">{s.pill}</span>
              <h1>{s.a}<em>{s.em}</em>{s.b}</h1>
              <p className="lead">{s.text}</p>
              <div className="hero-cta">
                <a className="btn btn-red btn-lg" href={phoneHref}>📞 {phone}</a>
                <Link className="btn btn-glass btn-lg" href={s.cta.href}>{s.cta.label}</Link>
              </div>
            </div>
          ))}
        </div>

        {children}

        <div className="hs-ctrl">
          <button onClick={() => go(idx - 1)} aria-label="Previous slide">‹</button>
          <div className="hs-dots">
            {slides.map((_, i) => (
              <button key={i} className={i === idx ? "on" : ""} onClick={() => go(i)} aria-label={`Slide ${i + 1}`}>
                <span />
              </button>
            ))}
          </div>
          <button onClick={() => go(idx + 1)} aria-label="Next slide">›</button>
        </div>
      </div>
    </section>
  );
}
