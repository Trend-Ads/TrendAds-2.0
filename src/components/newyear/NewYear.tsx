"use client";

import React, { useEffect, useRef, useState } from "react";
import { newYearMusicBox } from "./newYearMusicBox";
import styles from "./NewYear.module.css";

const CONFETTI_COLORS = [
  "#FFD700", // Champagne gold
  "#FFF3B0", // Warm ivory gold
  "#14FFEC", // Trend Ads cyan
  "#60A5FA", // Sky blue
  "#F59E0B", // Amber gold
];

const BURST_RAYS = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * Math.PI * 2;
  const dist = 34 + (i % 3) * 18;
  return {
    id: i,
    tx: `${Math.round(Math.cos(angle) * dist)}px`,
    ty: `${Math.round(Math.sin(angle) * dist)}px`,
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
  };
});

function NewYearMedallion() {
  const audio = useRef<AudioContext | null>(null);
  const [playing, setPlaying] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  useEffect(() => {
    function pause() {
      if (document.hidden) void audio.current?.suspend();
    }
    document.addEventListener("visibilitychange", pause);
    return () => {
      document.removeEventListener("visibilitychange", pause);
      void audio.current?.close();
    };
  }, []);

  function toggle() {
    setBurstKey((k) => k + 1);
    if (!audio.current) {
      const context = new AudioContext();
      audio.current = context;
      context.onstatechange = () => setPlaying(context.state === "running");
      newYearMusicBox(context);
    }
    const context = audio.current;
    if (playing) {
      void context.suspend();
    } else {
      void context.resume().then(() => setPlaying(context.state === "running"));
    }
  }

  const label = playing
    ? "Pause Happy New Year 2027 music"
    : "Celebrate Happy New Year 2027";

  return (
    <>
      <button
        type="button"
        className={styles.medallion}
        onClick={toggle}
        title={label}
        aria-label={label}
        data-playing={playing}
      >
        <svg
          viewBox="0 0 24 24"
          width="15"
          height="15"
          fill="currentColor"
          aria-hidden="true"
        >
          {playing ? (
            <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
          ) : (
            <path d="M12 2l2.1 6.2L20 10l-5.9 1.8L12 18l-2.1-6.2L4 10l5.9-1.8L12 2zm7 13l1 2.8L23 19l-3 1.2L19 23l-1-2.8L15 19l3-1.2L19 15z" />
          )}
        </svg>
        <span className={styles.yearBadge}>2027</span>
        <span className="hidden sm:inline">HAPPY NEW YEAR</span>
      </button>

      {burstKey > 0 && (
        <div key={burstKey} aria-hidden="true" className={styles.burst}>
          {BURST_RAYS.map((ray) => (
            <span
              key={ray.id}
              className={styles.burstParticle}
              style={
                {
                  backgroundColor: ray.color,
                  "--tx": ray.tx,
                  "--ty": ray.ty,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      )}
    </>
  );
}

export default function NewYear() {
  return (
    <>
      {/* Gentle Champagne & Gold Confetti */}
      <div aria-hidden="true" className={styles.confetti}>
        {Array.from({ length: 48 }, (_, i) => {
          const duration = 10 + ((i * 7) % 12);
          return (
            <i
              key={i}
              style={{
                left: `${(i * 61.8) % 100}%`,
                width: `${4 + (i % 4)}px`,
                height: `${4 + (i % 4)}px`,
                backgroundColor: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
                animationDuration: `${duration}s`,
                animationDelay: `${-((i * 3.71) % duration)}s`,
                opacity: 0.35 + (i % 5) * 0.1,
              }}
            />
          );
        })}
      </div>

      {/* Top Golden & Cyan Shimmer Garland */}
      <div aria-hidden="true" className={styles.garland}>
        {Array.from({ length: 8 }, (_, i) => (
          <svg key={i} viewBox="0 0 200 36" preserveAspectRatio="none">
            <path
              fill="none"
              stroke="rgba(212, 175, 55, 0.45)"
              strokeWidth="1.2"
              d="M0 -2Q100 30 200 -2"
            />
            {[6, 13, 15, 13, 6].map((y, j) => (
              <g key={j} transform={`translate(${20 + 40 * j} ${y})`}>
                <circle
                  cy="7"
                  r={j === 2 ? "3.2" : "2.4"}
                  className={styles.spark}
                  style={{
                    color: [
                      "#FFD700",
                      "#FFF3B0",
                      "#14FFEC",
                      "#FBBF24",
                      "#93C5FD",
                    ][(i + j) % 5],
                    animationDelay: `${-((i + j) * 0.65)}s`,
                  }}
                />
              </g>
            ))}
          </svg>
        ))}
      </div>

      <NewYearMedallion />
    </>
  );
}
