"use client";
import { useState } from "react";
import { VehicleArt, PartArt, VEHICLE_VIEWS, PART_VIEWS } from "./Art";

const SLOTS = 7;

// Shows up to 7 images. Real photos (from the listing's "images" array) come first;
// remaining slots are filled with generated sample artwork.
export default function Gallery({ title, images = [], kind, color, body, icon }) {
  const [i, setI] = useState(0);
  const views = kind === "vehicle" ? VEHICLE_VIEWS : PART_VIEWS;
  const slides = Array.from({ length: SLOTS }, (_, n) =>
    images[n] ? { src: images[n], view: views[n] } : { src: null, view: views[n], n }
  );
  const cur = slides[i];
  const go = (d) => setI((i + d + SLOTS) % SLOTS);

  const render = (s, thumb = false) =>
    s.src ? (
      <img src={s.src} alt={`${title} - ${s.view}`} />
    ) : kind === "vehicle" ? (
      <VehicleArt view={s.view} color={color} body={body} label={title} />
    ) : (
      <PartArt view={s.view} index={s.n} icon={icon} label={title} />
    );

  return (
    <div className="gallery">
      <div className="g-stage">
        {render(cur)}
        <button className="g-nav prev" onClick={() => go(-1)} aria-label="Previous image">‹</button>
        <button className="g-nav next" onClick={() => go(1)} aria-label="Next image">›</button>
        <span className="g-count">{i + 1} / {SLOTS}</span>
        {!cur.src && <span className="g-sample">Sample image</span>}
      </div>
      <div className="g-thumbs">
        {slides.map((s, n) => (
          <button key={n} className={"g-thumb" + (n === i ? " on" : "")} onClick={() => setI(n)} aria-label={`Show ${s.view}`}>
            {render(s, true)}
          </button>
        ))}
      </div>
    </div>
  );
}
