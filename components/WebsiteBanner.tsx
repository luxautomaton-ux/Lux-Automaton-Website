"use client";

import { useState, useSyncExternalStore } from "react";
import { prefixPath } from "@/lib/prefix";
import "./website-banner.css";

type Placement = "site-home" | "site-blog" | "site-article" | "site-end";
type Campaign = { art: string; alt: string; href: string };
const news = "https://lux-emergence.luxautomaton.workers.dev";
const inquire = (product: string) =>
  "mailto:sales@luxautomaton.com?subject=" + encodeURIComponent(product + " product inquiry");

const campaigns: Campaign[] = [
  {art:"lux-commander", alt:"Lux Commander — One AI. Two computers. Explore", href:"https://lux-commander.luxautomaton.workers.dev/"},
  {art:"lux-amplify", alt:"Lux Amplify — Book the gig. Get paid. Get details", href:inquire("Lux Amplify")},
  {art:"lana-live", alt:"LANA Live — Give your Mac a voice. Meet LANA", href:"https://lana-live.pages.dev/"},
  {art:"lux-clips", alt:"Lux Clips — Big moments. Short clips. Inquire", href:inquire("Lux Clips")},
  {art:"lux-business-shield", alt:"Lux Business Shield — Is your website secure? See guide", href:news+"/a/lux-business-shield"},
  {art:"lux-mail", alt:"Lux Mail — Find that one email. Get details", href:inquire("Lux Mail")},
  {art:"lux-tv", alt:"Lux TV — Tonight, go farther. See shows", href:prefixPath("/lux-tv#originals")},
  {art:"lux-holoconnect", alt:"Lux HoloConnect — A business card that talks. Inquire", href:inquire("Lux HoloConnect")},
  {art:"lux-emergence", alt:"Lux Emergence — Would you trust this AI? See the lab", href:news+"/"},
  {art:"lux-workstations", alt:"Lux Workstations — Give your AI a desk. Read more", href:news+"/a/lux-workstations"},
  {art:"lux-news", alt:"Lux News — Your brand belongs here. Request advertising rates", href:""},
];

// Reviewed direct placements replace the house rotation at publish time.
// Supply local artwork for each applicable size and a verified HTTPS destination.
const sponsors: Partial<Record<Placement, Campaign & {brand: string}>> = {};
const subscribe = (notify: () => void) => {
  window.addEventListener("resize", notify);
  return () => window.removeEventListener("resize", notify);
};
const width = () => window.innerWidth;
const initialWidth = () => 1280;

export default function WebsiteBanner({placement, slug = ""}: {placement: Placement; slug?: string}) {
  const wide = placement === "site-home" || placement === "site-blog";
  const [offset, setOffset] = useState(0);
  // Stable per story for static export, with a different creative at the end.
  const seed = [...slug].reduce((hash, c) => (hash * 31 + c.charCodeAt(0)) >>> 0, 0);
  const first = {"site-home":0, "site-blog":3, "site-article":seed, "site-end":seed+5}[placement];
  const sponsor = sponsors[placement];
  const ad = sponsor ?? campaigns[(first + offset) % campaigns.length];
  const viewport = useSyncExternalStore(subscribe, width, initialWidth);
  const size = wide && viewport >= 1050 ? "970x250" : viewport >= 680 ? "728x90" :
    viewport >= 360 ? "320x100" : "320x50";
  const source = prefixPath(placement === "site-home" ? "/" : slug ? "/blog/" + slug : "/blog");
  const rates = news + "/a/advertise?" + new URLSearchParams({placement, size, source}) + "#rates";
  const image = (format: string) => prefixPath("/images/lux-display-v4/" + ad.art + "-" + format + ".webp");

  return (
    <aside id={placement} data-placement={placement} className="luxDisplay" aria-label="Advertisement">
      <div className="luxDisplayLabel">
        <span>{sponsor ? "Sponsored · " + sponsor.brand : "Advertisement"}</span>
        <a href={rates}>Advertise here →</a>
      </div>
      <a className="luxDisplayArt" href={ad.href || rates} rel={sponsor ? "sponsored noopener" : undefined}>
        <picture>
          {wide && <source media="(min-width:1050px)" srcSet={image("970x250")} width="970" height="250" />}
          <source media="(min-width:680px)" srcSet={image("728x90")} width="728" height="90" />
          <source media="(min-width:360px)" srcSet={image("320x100")} width="320" height="100" />
          <img src={image("320x50")} alt={ad.alt} loading="lazy" decoding="async" width="320" height="50" />
        </picture>
      </a>
      {wide && !sponsor && (
        <div className="luxDisplayNav">
          <button type="button" aria-label="Previous Lux ad" onClick={()=>setOffset(n=>(n+campaigns.length-1)%campaigns.length)}>←</button>
          <span aria-live="polite">{offset+1} / {campaigns.length}</span>
          <button type="button" aria-label="Next Lux ad" onClick={()=>setOffset(n=>(n+1)%campaigns.length)}>→</button>
        </div>
      )}
    </aside>
  );
}
