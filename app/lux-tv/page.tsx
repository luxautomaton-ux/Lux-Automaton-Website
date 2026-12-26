"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LUX_TV_EPISODES, getPublishedTvEpisodes, type TvEpisode } from "@/lib/luxContent";
import { prefixPath } from "@/lib/prefix";
import NetflixVideoPlayerModal from "@/components/NetflixVideoPlayerModal";

const news = "https://lux-emergence.luxautomaton.workers.dev/a/";
const premieres: TvEpisode[] = [
  {
    "slug": "hood-nurse-ep1",
    "audience": "Lux Automaton",
    "title": "Midnight Chart Chaos",
    "series": "The Hood Nurse",
    "duration": "3:21",
    "rating": "Unrated",
    "video": "https://lux-emergence.luxautomaton.workers.dev/a/hood-nurse-ep1.mp4",
    "storyUrl": "https://lux-emergence.luxautomaton.workers.dev/a/hood-nurse-ep1",
    "image": "https://lux-emergence.luxautomaton.workers.dev/a/hood-nurse-ep1.jpg",
    "description": "Review AI chart drafts before using them. Keep patient data private.",
    "tags": [
      "The Hood Nurse",
      "Episode 1"
    ]
  },
  {
    "slug": "ai-court-ep1",
    "audience": "Lux Automaton",
    "title": "The Case of the Hallucinated Alibi",
    "series": "AI Court",
    "duration": "3:31",
    "rating": "Unrated",
    "video": "https://lux-emergence.luxautomaton.workers.dev/a/ai-court-ep1.mp4",
    "storyUrl": "https://lux-emergence.luxautomaton.workers.dev/a/ai-court-ep1",
    "image": "https://lux-emergence.luxautomaton.workers.dev/a/ai-court-ep1.jpg",
    "description": "Source. Quote. Verify.",
    "tags": [
      "AI Court",
      "Episode 1"
    ]
  },
  {
    "slug": "shark-bytes-ep1",
    "audience": "Lux Automaton",
    "title": "Snooze Tax",
    "series": "Shark Bytes",
    "duration": "3:50",
    "rating": "Unrated",
    "video": "https://lux-emergence.luxautomaton.workers.dev/a/shark-bytes-ep1.mp4",
    "storyUrl": "https://lux-emergence.luxautomaton.workers.dev/a/shark-bytes-ep1",
    "image": "https://lux-emergence.luxautomaton.workers.dev/a/shark-bytes-ep1.jpg",
    "description": "If success kills repeat sales, rethink what you charge for.",
    "tags": [
      "Shark Bytes",
      "Episode 1"
    ]
  },
  {
    "slug": "shark-bytes-ep2",
    "audience": "Lux Automaton",
    "title": "Chair Time",
    "series": "Shark Bytes",
    "duration": "3:50",
    "rating": "Unrated",
    "video": "https://lux-emergence.luxautomaton.workers.dev/a/shark-bytes-ep2.mp4",
    "storyUrl": "https://lux-emergence.luxautomaton.workers.dev/a/shark-bytes-ep2",
    "image": "https://lux-emergence.luxautomaton.workers.dev/a/shark-bytes-ep2.jpg",
    "description": "A free trial is interest. A paid renewal is evidence.",
    "tags": [
      "Shark Bytes",
      "Episode 2"
    ]
  },
  {
    "slug": "shark-bytes-ep3",
    "audience": "Lux Automaton",
    "title": "Plate Patrol",
    "series": "Shark Bytes",
    "duration": "3:50",
    "rating": "Unrated",
    "video": "https://lux-emergence.luxautomaton.workers.dev/a/shark-bytes-ep3.mp4",
    "storyUrl": "https://lux-emergence.luxautomaton.workers.dev/a/shark-bytes-ep3",
    "image": "https://lux-emergence.luxautomaton.workers.dev/a/shark-bytes-ep3.jpg",
    "description": "Count plates, protect privacy, and price for profit.",
    "tags": [
      "Shark Bytes",
      "Episode 3"
    ]
  }
];
const members = [
  {
    "title": "Out to Lunch",
    "series": "The Hood Nurse",
    "number": 2,
    "url": "https://lux-emergence.luxautomaton.workers.dev/series/hood-nurse#ep-2"
  },
  {
    "title": "The Fryer Phone",
    "series": "Auto Mates",
    "number": 1,
    "url": "https://lux-emergence.luxautomaton.workers.dev/series/auto-mates#ep-1"
  },
  {
    "title": "The Empty Chair",
    "series": "Auto Mates",
    "number": 2,
    "url": "https://lux-emergence.luxautomaton.workers.dev/series/auto-mates#ep-2"
  },
  {
    "title": "The Lightbulb Poodle",
    "series": "Auto Mates",
    "number": 3,
    "url": "https://lux-emergence.luxautomaton.workers.dev/series/auto-mates#ep-3"
  },
  {
    "title": "The Late Night Croissant",
    "series": "Auto Mates",
    "number": 4,
    "url": "https://lux-emergence.luxautomaton.workers.dev/series/auto-mates#ep-4"
  },
  {
    "title": "The Locksmith",
    "series": "Lux Heat",
    "number": 1,
    "url": "https://lux-emergence.luxautomaton.workers.dev/series/lux-heat#ep-1"
  },
  {
    "title": "Mister Phish",
    "series": "Lux Heat",
    "number": 2,
    "url": "https://lux-emergence.luxautomaton.workers.dev/series/lux-heat#ep-2"
  },
  {
    "title": "All Caps",
    "series": "Brother in AI",
    "number": 1,
    "url": "https://lux-emergence.luxautomaton.workers.dev/series/brother-in-ai#ep-1"
  },
  {
    "title": "The Napkin",
    "series": "Brother in AI",
    "number": 2,
    "url": "https://lux-emergence.luxautomaton.workers.dev/series/brother-in-ai#ep-2"
  },
  {
    "title": "The Menu",
    "series": "Brother in AI",
    "number": 3,
    "url": "https://lux-emergence.luxautomaton.workers.dev/series/brother-in-ai#ep-3"
  }
];

const rows = [
  { title: "Featured Original Series", match: "ASA + LANA" },
  { title: "Lux App Reviews & GitHub Intelligence", match: "App Review" },
  { title: "Lux Product Demos & Technical Labs", match: "Lux" },
  { title: "Private AI & Care Operations", match: "Private AI" },
  { title: "Founder Notes & Vision", match: "Founder" },
];

export default function LuxTvPage() {
  const [selectedEpisode, setSelectedEpisode] = useState<TvEpisode | null>(null);
  const [originals, setOriginals] = useState<TvEpisode[]>(premieres);
  useEffect(() => {
    const controller = new AbortController();
    fetch(news + "search-index.json", { credentials: "omit", signal: controller.signal })
      .then(r => { if (!r.ok) throw Error(); return r.json(); })
      .then((index: {slug:string; title:string; sub:string; episode:boolean; has_video:boolean; video_src:string}[]) => {
        if (!Array.isArray(index) || !index.length) return;
        const next = new Map<string, TvEpisode>();
        for (const ep of index) {
          if (!ep.episode || !ep.has_video || !/^[a-z0-9-]+-ep[0-9]+$/.test(ep.slug) || ep.video_src !== news + ep.slug + ".mp4") continue;
          const known = premieres.find(x => x.slug === ep.slug);
          const parts = ep.title.split(": ");
          const series = parts.length > 1 ? parts.shift()! : "Lux Originals";
          next.set(ep.slug, known ?? {
            slug: ep.slug, audience: "Lux Automaton", series, title: parts.join(": "), description: ep.sub,
            duration: "Episode " + ep.slug.split("-ep").pop(), video: ep.video_src, rating: "Unrated",
            storyUrl: news + ep.slug, image: news + ep.slug + ".jpg", tags: [series]
          });
        }
        if (!controller.signal.aborted && index.some(ep => "episode" in ep)) setOriginals([...next.values()]);
      }).catch(() => {});
    return () => controller.abort();
  }, []);
  const publishedEpisodes = getPublishedTvEpisodes();
  const featured = publishedEpisodes[0] || LUX_TV_EPISODES[0];

  return (
    <main className="tv-world">
      {/* HERO SECTION */}
      <section className="tv-hero">
        <video
          className="world-hero-video"
          src={prefixPath(featured?.video || "/videos/lux-automaton-intro.mp4")}
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="world-hero-shade" />
        <div className="tv-copy">
          <p>LUX TV ORIGINAL SERIES</p>
          <h1>{featured.title}</h1>
          <span>{featured.description}</span>
          <div className="tv-meta">
            <b>{featured.series}</b>
            <b>{featured.duration}</b>
            <b>RATING: {featured.rating}</b>
          </div>
          <div className="tv-actions">
            <button
              type="button"
              className="tv-hero-play-btn"
              onClick={() => setSelectedEpisode(featured)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "14px 28px",
                background: "#ffffff",
                color: "#000000",
                fontWeight: 800,
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
                fontSize: "1rem"
              }}
            >
              ▶ Watch Preview
            </button>
            <Link
              href={featured.storyUrl || "/blog"}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "14px 28px",
                background: "rgba(67, 230, 255, 0.15)",
                border: "1px solid #43e6ff",
                color: "#ffffff",
                fontWeight: 800,
                borderRadius: "8px",
                textDecoration: "none",
                fontSize: "1rem"
              }}
            >
              📖 Read Story
            </Link>
          </div>
        </div>
      </section>

      {/* EPISODE ROWS */}
      <section className="tv-rows" aria-label="Lux TV episode shelves">
        {originals.length > 0 && <div className="tv-row" id="originals">
          <h2>New on Lux TV</h2>
          <div className="tv-shelf">
            {originals.map(ep => (
              <article className="tv-card" key={ep.slug} style={{ position: "relative" }}>
                <div>
                  <Image src={ep.image} alt="" unoptimized fill sizes="320px" />
                  <span>{ep.duration}</span>
                </div>
                <small>{ep.tags.join(" / ")}</small>
                <h3>{ep.title}</h3>
                <p>{ep.description}</p>
                <button type="button" aria-label={"Watch " + ep.title} onClick={() => setSelectedEpisode(ep)}
                  style={{ position: "absolute", inset: 0, width: "100%", cursor: "pointer", zIndex: 1, background: "transparent", borderRadius: "inherit" }} />
                <a href={ep.storyUrl} style={{ position: "relative", zIndex: 2, color: "#75ebff", fontWeight: 700 }}>Read story →</a>
              </article>
            ))}
          </div>
        </div>}
        {rows.map((row) => {
          const episodes = row.match
            ? publishedEpisodes.filter(
                (episode) =>
                  episode.series.toLowerCase().includes(row.match.toLowerCase()) ||
                  episode.tags.some((tag) => tag.toLowerCase().includes(row.match.toLowerCase()))
              )
            : publishedEpisodes;
          
          const displayEpisodes = episodes.length > 0 ? episodes : publishedEpisodes;

          return (
            <div className="tv-row" key={row.title}>
              <h2>{row.title}</h2>
              <div className="tv-shelf">
                {displayEpisodes.map((episode) => (
                  <article
                    className="tv-card"
                    key={episode.slug}
                    onClick={() => setSelectedEpisode(episode)}
                    style={{ cursor: "pointer" }}
                  >
                    <div>
                      <Image src={prefixPath(episode.image)} alt={episode.title} fill sizes="320px" />
                      <span>{episode.duration}</span>
                    </div>
                    <h3>{episode.title}</h3>
                    <p>{episode.description}</p>
                    <small>{episode.tags.join(" / ")}</small>
                  </article>
                ))}
              </div>
            </div>
          );
        })}
        <div className="tv-row">
          <h2>More episodes on Lux Emergence</h2>
          <p>Member sign-in required</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(245px,100%),1fr))", gap: 12 }}>
            {members.filter(ep => !originals.some(o => o.slug === ep.url.split("/").pop()?.replace("#ep-", "-ep"))).map(ep => (
              <a key={ep.url} href={ep.url} style={{ padding: 18, background: "#131729", color: "white", borderRadius: 14 }}>
                <small style={{ color: "#75ebff" }}>{ep.series} · Episode {ep.number}</small>
                <strong style={{ display: "block", marginTop: 6 }}>{ep.title} ↗</strong>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* NETFLIX PREVIEW / VIDEO PLAYER MODAL */}
      <NetflixVideoPlayerModal
        episode={selectedEpisode}
        onClose={() => setSelectedEpisode(null)}
      />
    </main>
  );
}
