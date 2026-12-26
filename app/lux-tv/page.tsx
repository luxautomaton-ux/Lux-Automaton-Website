"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LUX_TV_EPISODES, LUX_TV_KIDS_EPISODES, isTvEpisodePublished, getPublishedTvEpisodes, type TvEpisode } from "@/lib/luxContent";
import { prefixPath } from "@/lib/prefix";
import NetflixVideoPlayerModal from "@/components/NetflixVideoPlayerModal";

import styles from "./series.module.css";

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
    "image": "/images/lux-tv/shark-bytes-ep2.jpg",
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
    "image": "/images/lux-tv/shark-bytes-ep3.jpg",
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

type Member = (typeof members)[number];
type Series = {
  name: string;
  genre: string;
  poster: string;
  episodes: TvEpisode[];
  locked: Member[];
  href?: string;
};

function catalog(published: TvEpisode[], originals: TvEpisode[]): Series[] {
  const series: Series[] = [];
  function add(name: string, genre: string, episodes: TvEpisode[], poster = episodes[0]?.image, locked: Member[] = [], href?: string) {
    if (poster && (episodes.length || locked.length || href)) series.push({ name, genre, episodes, poster, locked, href });
  }
  function episodesOf(name: string) {
    return published.filter(ep => ep.series === name);
  }
  add("Asa + LANA", "Behind the scenes", episodesOf("ASA + LANA"));
  add("AI With LANA", "Lux News", [], "/images/lana-executive-office.jpg", [], news + "section-video");
  add("Lux AI Kids", "Kids & family", [], "/images/lux-kids-poster.jpg", [], "/lux-tv-kids");
  add("Dr. Dooley’s Smart Health", "Science & health", LUX_TV_KIDS_EPISODES
    .filter(ep => ep.series === "Lux Kids TV" && isTvEpisodePublished(ep))
    .map(ep => ({ ...ep, storyUrl: "/blog/" + ep.slug })));

  const shows: Record<string, [string, string]> = {
    "The Hood Nurse": ["ER comedy", "hood-nurse"],
    "Shark Bytes": ["Pitch comedy", "shark-bytes"],
    "AI Court": ["Courtroom comedy", "ai-court"],
    "Auto Mates": ["Office sitcom", "auto-mates"],
    "Brother in AI": ["Founder comedy", "bros"],
    "Lux Heat": ["Action", "heat"]
  };
  const live = new Set(originals.map(ep => ep.slug));
  const names = new Set([...Object.keys(shows), ...originals.map(ep => ep.series)]);
  for (const name of names) {
    const episodes = originals.filter(ep => ep.series === name)
      .sort((a, b) => a.slug.localeCompare(b.slug, "en", { numeric: true }));
    const locked = members.filter(ep => ep.series === name &&
      !live.has(ep.url.substring(ep.url.lastIndexOf("/") + 1).replace("#ep-", "-ep")));
    const style = Object.prototype.hasOwnProperty.call(shows, name) ? shows[name] : undefined;
    add(name, style?.[0] ?? "Lux Originals", episodes, style ? "/images/lux-tv/show-" + style[1] + ".jpg" : episodes[0]?.image, locked);
  }
  add("Lux App Review", "Apps & open source", episodesOf("Lux App Review"));
  add("Founder Notes", "Business & vision", episodesOf("Founder Notes"));
  return series;
}

function SeriesCard({ show, play }: { show: Series; play: (episode: TvEpisode) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const count = show.episodes.length + show.locked.length;
  const label = show.href ? "Watch →" : count + (count === 1 ? " episode" : " episodes");
  const content = <>
    <div>
      <Image style={show.name === "AI With LANA" ? { objectPosition: "50% 9%" } : undefined} src={prefixPath(show.poster)} alt="" fill unoptimized sizes="(max-width: 700px) 50vw, 360px" />
    </div>
    <h3>{show.name}</h3>
    <footer><small>{show.genre}</small><span>{show.locked.length && !show.episodes.length ? "Members" : label}</span></footer>
  </>;
  if (show.href) return <a className={"tv-card " + styles.tile} href={prefixPath(show.href)}>{content}</a>;
  return (
    <article className={"tv-card " + styles.tile}>
      {content}
      <button type="button" className={styles.hit} aria-label={"Browse " + show.name}
        aria-haspopup="dialog" onClick={() => dialog.current?.showModal()} />
      <dialog ref={dialog} className={styles.picker} aria-label={show.name}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <section>
          <header>
            <h2>{show.name}</h2>
            <button type="button" aria-label="Close episodes" onClick={() => dialog.current?.close()}>×</button>
          </header>
          {show.episodes.map(ep => (
            <div key={ep.slug} className={styles.item}>
              <button type="button" onClick={() => { dialog.current?.close(); play(ep); }}>
                <span aria-hidden="true">▶</span>{ep.title}
              </button>
              {ep.storyUrl && <a href={prefixPath(ep.storyUrl)}>Read story →</a>}
            </div>
          ))}
          {show.locked.length > 0 && <p>Member sign-in required</p>}
          {show.locked.map(ep => (
            <a key={ep.url} className={styles.item} href={ep.url}>
              <span>Episode {ep.number} · {ep.title}</span><span aria-hidden="true">↗</span>
            </a>
          ))}
        </section>
      </dialog>
    </article>
  );
}

function EpisodeShelf({ episodes, play, stories = false }: {
  episodes: TvEpisode[];
  play: (ep: TvEpisode) => void;
  stories?: boolean;
}) {
  return <div className={"tv-shelf " + styles.shelf}>
    {episodes.map(ep => (
      <article className={"tv-card " + styles.episode} key={ep.slug}>
        <div>
          <Image src={prefixPath(ep.image)} alt="" unoptimized fill sizes="310px" />
          <span>{ep.duration}</span>
        </div>
        <h3>{ep.title}</h3>
        <p>{ep.description}</p>
        <small>{ep.tags.join(" / ")}</small>
        <button type="button" aria-label={"Watch " + ep.title} className={styles.hit} onClick={() => play(ep)} />
        {stories && ep.storyUrl && <a href={ep.storyUrl} className={styles.story}>Read story →</a>}
      </article>
    ))}
  </div>;
}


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
  const shows = catalog(publishedEpisodes, originals);
  const extras = publishedEpisodes.filter(ep => !shows.some(show => show.episodes.some(item => item.slug === ep.slug)));
  const featured = publishedEpisodes[0] || LUX_TV_EPISODES[0];

  return (
    <main className={"tv-world " + styles.world}>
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

      <section className="tv-rows" aria-label="Lux TV">
        {originals.length > 0 && <div className="tv-row" id="originals" style={{ scrollMarginTop: 96 }}>
          <h2>New on Lux TV</h2>
          <EpisodeShelf episodes={originals} play={setSelectedEpisode} stories />
        </div>}
        <div className="tv-row" id="series" style={{ scrollMarginTop: 96 }}>
          <h2>Featured Original Series</h2>
          <div className={styles.grid}>
            {shows.map(show => <SeriesCard key={show.name} show={show} play={setSelectedEpisode} />)}
          </div>
        </div>
        {extras.length > 0 && <div className="tv-row">
          <h2>Workshops &amp; Product Demos</h2>
          <EpisodeShelf episodes={extras} play={setSelectedEpisode} />
        </div>}
      </section>

      {/* NETFLIX PREVIEW / VIDEO PLAYER MODAL */}
      <NetflixVideoPlayerModal
        episode={selectedEpisode}
        onClose={() => setSelectedEpisode(null)}
      />
    </main>
  );
}
