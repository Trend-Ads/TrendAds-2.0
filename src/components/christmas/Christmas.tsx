"use client";

import { useEffect, useRef, useState } from "react";
import { musicBox } from "./musicBox";
import styles from "./Christmas.module.css";

function Ornament() {
  const audio = useRef<AudioContext | null>(null);
  const [playing, setPlaying] = useState(false);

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
    if (!audio.current) {
      const context = new AudioContext();
      audio.current = context;
      context.onstatechange = () => setPlaying(context.state === "running");
      musicBox(context);
    }
    const context = audio.current;
    if (playing) void context.suspend();
    else void context.resume().then(() => setPlaying(context.state === "running"));
  }

  const label = playing ? "Pause Christmas music" : "Play Christmas music";
  return (
    <button type="button" className={styles.ornament} onClick={toggle}
      title={label} aria-label={label} data-playing={playing}>
      <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true">
        {playing ? <path d="M5 4h5v16H5zm9 0h5v16h-5z"/> :
          <path d="M10 4 21 2v14a4 3 0 1 1-2-2.6V7L10 9v9a4 3 0 1 1-2-2.6V4.4Z"/>}
      </svg>
    </button>
  );
}

export default function Christmas() {
  return (
    <>
      <div aria-hidden="true" className={styles.snow}>
        {Array.from({ length: 76 }, (_, i) => (
          <i key={i} style={{
            left: (i * 61.8) % 100 + "%",
            width: 2 + i % 5,
            animationDuration: 9 + (i * 7) % 13 + "s",
            animationDelay: -(i * 3.71 % (9 + (i * 7) % 13)) + "s",
            opacity: 0.38 + i % 6 * 0.1,
          }}/>
        ))}
      </div>
      <div aria-hidden="true" className={styles.lights}>
        {Array.from({ length: 8 }, (_, i) => (
          <svg key={i} viewBox="0 0 200 36" preserveAspectRatio="none">
            <path fill="none" stroke="#22453e" strokeWidth="1.4" d="M0 -2Q100 34 200 -2"/>
            {[6,14,16,14,6].map((y, j) => (
              <g key={j} transform={'translate(' + (20 + 40*j) + ' ' + y + ')'}>
                <rect x="-2.6" y="-1" width="5.2" height="6" rx="1" fill="#254039"/>
                <ellipse cy="9" rx="3.6" ry="5.5"
                  style={{color: ["#ff4658","#ffe58e","#43ecad","#fff6c4","#ff8650"][(i+j)%5],
                    animationDelay: -(i+j)*.72+"s"}}/>
              </g>
            ))}
          </svg>
        ))}
      </div>
      <Ornament />
    </>
  );
}
