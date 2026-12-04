"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Film, Volume2, VolumeX } from "lucide-react";

export interface WalkthroughFilm {
  id: string;
  tag: string;
  title: string;
  caption: string;
  videoSrc: string;
  posterSrc: string;
}

export const WALKTHROUGH_FILMS: WalkthroughFilm[] = [
  {
    id: "pine-cottage",
    tag: "HILLSIDE HOMESTAY · 15s EXCERPT (FULL FILM ~40s)",
    title: "The Rainy Mist Pine Cottage",
    caption: "Everyday timber porch → warm rainy interior nook · Acoustic rain soundscape",
    videoSrc: "/videos/walkthrough-pine-cottage.mp4",
    posterSrc: "/images/poster-pine-cottage.webp"
  },
  {
    id: "city-flat",
    tag: "650 SQ.FT CITY FLAT · 15s EXCERPT (FULL FILM ~40s)",
    title: "The Dusk City Flat",
    caption: "Compact 1BR living room → twilight string-lit balcony · Soft Rhodes piano",
    videoSrc: "/videos/walkthrough-city-flat.mp4",
    posterSrc: "/images/poster-city-flat.webp"
  }
];

function FilmCard({ film }: { film: WalkthroughFilm }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [muted, setMuted] = useState(true);

  // Only play while visible on screen — keeps laptop & mobile scrolling at locked 120fps
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            v.play().catch(() => {});
          } else {
            v.pause();
          }
        }
      },
      { threshold: 0.25 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    const nextMuted = !muted;
    v.muted = nextMuted;
    setMuted(nextMuted);
    if (!nextMuted) {
      v.play().catch(() => {});
    }
  };

  return (
    <article className="film-card">
      <div className="film-stage">
        <video
          ref={videoRef}
          src={film.videoSrc}
          poster={film.posterSrc}
          muted={muted}
          loop
          playsInline
          preload="metadata"
          className="film-video"
        />

        <span className="film-top-tag">{film.tag}</span>

        <button
          type="button"
          className={`film-sound-pill ${!muted ? "is-live" : ""}`}
          onClick={toggleSound}
          aria-label={muted ? `Unmute ambient sound for ${film.title}` : `Mute ${film.title}`}
        >
          {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          <span>{muted ? "Tap for soothing sound" : "Ambient sound on"}</span>
        </button>
      </div>

      <div className="film-meta">
        <div>
          <div className="film-title">{film.title}</div>
          <div className="film-caption">{film.caption}</div>
        </div>
        <span className="film-badge">48h · Zero Crew</span>
      </div>
    </article>
  );
}

interface WalkthroughShowcaseProps {
  priceLabel: string;
  onCommissionFilm?: () => void;
  compact?: boolean;
}

export function WalkthroughShowcase({
  priceLabel,
  onCommissionFilm,
  compact = false
}: WalkthroughShowcaseProps) {
  return (
    <div className="walkthrough-block">
      <div className="walkthrough-head">
        <div>
          <span className="walkthrough-kicker">
            <Film size={14} />
            <span>~40-Second Signature Property Walkthroughs · {priceLabel}</span>
          </span>
          <h2 className="section-h2" style={{ marginTop: 10 }}>
            Feel the stay before <em>arriving.</em>
          </h2>
        </div>

        {!compact && onCommissionFilm && (
          <button
            type="button"
            className="btn-primary shimmer-btn"
            onClick={onCommissionFilm}
          >
            <span>Commission a film ({priceLabel})</span>
            <ArrowUpRight size={16} />
          </button>
        )}
      </div>

      <div className="film-grid">
        {WALKTHROUGH_FILMS.map((film) => (
          <FilmCard key={film.id} film={film} />
        ))}
      </div>
    </div>
  );
}
