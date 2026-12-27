"use client";

import { useEffect, useState } from "react";
import { prefixPath } from "@/lib/prefix";
import "./emergence-banner.css";

const motionQuery = "(prefers-reduced-motion: reduce)";
const still = prefixPath("/images/lux-emergence-still.png");
const animation = prefixPath("/images/lux-emergence-home.gif");

export default function EmergenceBanner() {
  const [playing, setPlaying] = useState<boolean | null>(null);

  useEffect(() => {
    const preference = window.matchMedia(motionQuery);
    const sync = () => setPlaying(!preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  return (
    <div className="luxEmergenceBanner" id="lux-emergence">
      {/* The custom domain frames the homepage. The lab requires a top-level visit. */}
      <a href="https://lux-emergence.luxautomaton.workers.dev/" target="_top"
        aria-label="Open Lux Emergence, the 10-level AI trust lab">
        <picture>
          {playing === null && <source media={motionQuery} srcSet={still} />}
          <img
            width={960}
            height={220}
            loading="lazy"
            decoding="async"
            src={playing === false ? still : animation}
            alt="Our 10-level AI trust lab tests when AI teammates should ask a human for help."
          />
        </picture>
        <small>See when AI teammates should ask a human for help.</small>
        <span>Open Lux Emergence <b aria-hidden="true">→</b></span>
      </a>
      {playing !== null && (
        <button type="button" onClick={() => setPlaying(!playing)}
          aria-label={playing ? "Stop banner animation" : "Play banner animation"}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
            <path d={playing ? "M1 1h10v10H1z" : "M2 0l10 6-10 6z"} />
          </svg>
          {playing ? "Stop" : "Play"}
        </button>
      )}
    </div>
  );
}
