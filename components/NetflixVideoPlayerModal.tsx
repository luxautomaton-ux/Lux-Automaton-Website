"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { type TvEpisode } from "@/lib/luxContent";
import { prefixPath } from "@/lib/prefix";

interface NetflixVideoPlayerModalProps {
  episode: TvEpisode | null;
  onClose: () => void;
}

export default function NetflixVideoPlayerModal({ episode, onClose }: NetflixVideoPlayerModalProps) {
  if (!episode) return null;
  return <EpisodePlayer key={episode.slug} episode={episode} onClose={onClose} />;
}

function EpisodePlayer({ episode, onClose }: { episode: TvEpisode; onClose: () => void }) {
  const [isPlayingFull, setIsPlayingFull] = useState(false);
  const [message, setMessage] = useState("");
  const videoRef = useRef<HTMLVideoElement>(null);
  const source = prefixPath(episode.video || "");
  const remote = source.startsWith("https://lux-emergence.luxautomaton.workers.dev/a/");
  const url = remote ? source + "?player=9" : source;
  const recovery = useRef({ busy:false, object:"", tried:false });
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const abort = useRef<AbortController | null>(null);
  const position = useRef(0);
  useEffect(() => {
    const state = recovery.current;
    return () => {
      clearTimeout(timer.current);
      abort.current?.abort();
      if (state.object) URL.revokeObjectURL(state.object);
    };
  }, []);
  function play(v: HTMLVideoElement) {
    v.play().catch(error => {
      if (error.name === "NotAllowedError") setMessage("Press play to continue.");
      else if (error.name !== "AbortError") void recover(v);
    });
  }
  async function recover(v: HTMLVideoElement) {
    const state = recovery.current;
    if (!v.isConnected || state.busy) return;
    clearTimeout(timer.current);
    if (state.tried) { setMessage("Playback interrupted."); return; }
    state.busy = state.tried = true;
    const at = v.currentTime || position.current;
    setMessage("Reconnecting…");
    v.pause();
    const controller = new AbortController();
    abort.current = controller;
    const timeout = setTimeout(() => controller.abort(), 45000);
    try {
      if (remote) {
        const response = await fetch(url, { credentials:"omit", cache:"no-store", signal:controller.signal });
        if (response.status !== 200 || !response.headers.get("content-type")?.startsWith("video/mp4")) throw Error();
        const data = await response.blob();
        if (!v.isConnected || controller.signal.aborted) return;
        state.object = URL.createObjectURL(data);
        v.src = state.object;
      } else {
        // Older local episodes can be 100 MB. Keep the retry streaming.
        v.src = source + "?retry=" + Date.now();
      }
      if (at) v.currentTime = at;
      play(v);
    } catch {
      if (v.isConnected) setMessage("Could not load this video.");
    } finally {
      state.busy = false;
      clearTimeout(timeout);
    }
  }
  function watch(v: HTMLVideoElement) {
    clearTimeout(timer.current);
    if (!v.paused) timer.current = setTimeout(() => {
      if (v.isConnected && !v.paused && v.readyState < 3) void recover(v);
    }, 11000);
  }
  function changeMode(full:boolean) {
    const v = videoRef.current;
    if (!v) return;
    setIsPlayingFull(full);
    if (recovery.current.busy) { v.muted = !full; v.loop = !full; return; }
    setMessage("");
    position.current = 0;
    v.muted = !full;
    v.loop = !full;
    if (v.error) { recovery.current.tried = false; void recover(v); return; }
    v.currentTime = 0;
    play(v);
    watch(v);
  }
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (isPlayingFull) {
          if (recovery.current.busy) onClose(); else changeMode(false);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  const handlePreviewTimeUpdate = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const video = e.currentTarget;
    if (isPlayingFull && video.currentTime > 0) position.current = video.currentTime;
    if (!isPlayingFull && video.currentTime >= 10) {
      video.currentTime = 0;
    }
  };

  return (
    <div className="netflix-modal-backdrop" style={{backdropFilter:"none",animation:"none"}} onClick={onClose} role="dialog" aria-modal="true">
      <div className="netflix-modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button type="button" className="netflix-modal-close" onClick={onClose} aria-label="Close preview">
          ✕
        </button>

        <div className={isPlayingFull ? "netflix-cinema-player" : "netflix-preview-container"}>
          {isPlayingFull && (
            <div className="cinema-top-bar" style={{padding:"14px 66px 14px 14px", minHeight:72, flexWrap:"wrap",gap:10}}>
              <button
                type="button"
                className="cinema-back-btn"
                onClick={() => changeMode(false)}
              >
                ← Back to Overview
              </button>
              <span className="cinema-title">{episode.title}</span>
              <Link
                href={episode.storyUrl || "/blog"}
                className="cinema-story-btn"
                onClick={onClose}
              >
                {episode.storyUrl?.includes('/products/') || episode.storyUrl?.includes('/solutions/') ? '🚀 Open Product Page' : '📖 Read Story'}
              </Link>
            </div>

          )}
          {/* Keep the same decoder and buffered data when switching modes. */}
          <div key="screen" className={isPlayingFull ? "cinema-screen" : "netflix-video-wrapper"}>
            {source ? <video
              ref={videoRef}
              src={url}
              autoPlay
              muted={!isPlayingFull}
              loop={!isPlayingFull}
              controls={isPlayingFull}
              playsInline
              poster={prefixPath(episode.image)}
              aria-label={episode.title}
              onTimeUpdate={handlePreviewTimeUpdate}
              onWaiting={e => watch(e.currentTarget)}
              onPlay={e => watch(e.currentTarget)}
              onPlaying={() => { clearTimeout(timer.current); setMessage(""); }}
              onError={e => void recover(e.currentTarget)}
              className={isPlayingFull ? "cinema-video" : "netflix-preview-video"}
              style={!isPlayingFull && episode.zoom ? { transform:"scale(1.10)" } : undefined}
            /> : <Image src={prefixPath(episode.image)} alt={episode.title} fill className="netflix-preview-fallback" />}
            {!isPlayingFull && <><div className="netflix-video-shade" /><div className="netflix-preview-badge">10S PREVIEW LOOP</div></>}
          </div>
          {message && <div role="status" style={{padding:14,display:"flex",gap:16,flexWrap:"wrap",alignItems:"center",color:"white"}}>
            {message}
            {message !== "Reconnecting…" && <button className="cinema-back-btn" onClick={() => {
              const v = videoRef.current;
              if (!v) return;
              if (v.error || v.readyState < 2) {
                if (recovery.current.object) URL.revokeObjectURL(recovery.current.object);
                recovery.current.object = "";
                recovery.current.tried = false;
                void recover(v);
              } else play(v);
            }}>Retry playback</button>}
            <a style={{color:"#43e6ff"}} href={url} target="_blank" rel="noopener">Open video ↗</a>
          </div>}
          {!isPlayingFull && (
            <div className="netflix-details-body">
              <div className="netflix-meta-row">
                <span className="netflix-series-badge">{episode.series}</span>
                <span className="netflix-duration-tag">⏱ {episode.duration}</span>
                <span className="netflix-rating-tag">RATING: {episode.rating}</span>
              </div>

              <h2 className="netflix-title">{episode.title}</h2>
              <p className="netflix-description">{episode.description}</p>

              <div className="netflix-tags-list">
                {episode.tags.map((tag) => (
                  <span key={tag} className="netflix-tag-chip">
                    #{tag}
                  </span>
                ))}
              </div>

              {/* ACTION BUTTONS */}
              <div className="netflix-actions-row">
                <button
                  type="button"
                  className="netflix-btn-play"
                  disabled={!source} onClick={() => changeMode(true)}
                >
                  <span className="play-icon">▶</span> Watch Full Episode
                </button>

                <Link
                  href={episode.storyUrl || "/blog"}
                  className="netflix-btn-story"
                  onClick={onClose}
                >
                  <span className="book-icon">{episode.storyUrl?.includes('/products/') || episode.storyUrl?.includes('/solutions/') ? '🚀' : '📖'}</span>{" "}
                  {episode.storyUrl?.includes('/products/') || episode.storyUrl?.includes('/solutions/') ? 'Open Product Page' : 'Read Real Story'}
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
