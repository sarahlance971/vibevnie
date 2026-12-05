"use client";
import React from "react";
import styles from "./Spiner.module.scss";
import Image from "next/image";

interface LoadingProps {
  text?: string;
}

const seededRandom = (seed: number) => {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
};

const particles = Array.from({ length: 60 }, (_, i) => ({
  x: `${(seededRandom(i * 3) * 100).toFixed(2)}%`,
  y: `${(seededRandom(i * 3 + 1) * 100).toFixed(2)}%`,
  d: `${(seededRandom(i * 3 + 2) * 4 + 1).toFixed(2)}s`,
  size: `${(seededRandom(i * 7) * 2 + 1).toFixed(2)}px`,
}));

const Loading: React.FC<LoadingProps> = ({ text = "Loading" }) => {
  return (
    <div className={styles.overlay}>
      <div className={styles.particleField}>
        {particles.map((p, i) => (
          <span
            key={i}
            className={styles.particle}
            style={
              {
                "--i": i,
                "--x": p.x,
                "--y": p.y,
                "--d": p.d,
                "--size": p.size,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div className={styles.scanLines} />

      <div className={styles.core}>
        <div className={styles.orbitOuter}>
          <div className={styles.orbitDot} />
        </div>

        <div className={styles.orbitMid}>
          <div className={styles.orbitDotMid} />
        </div>

        <div className={styles.hexGrid}>
          {Array.from({ length: 6 }, (_, i) => (
            <div
              key={i}
              className={styles.hexNode}
              style={{ "--idx": i } as React.CSSProperties}
            />
          ))}
        </div>

        <div className={styles.glowRing} />

        <div className={styles.logoWrap}>
          <Image
            src="/logo.png"
            alt="Logo"
            className={styles.logoImg}
            height={64}
            width={64}
            draggable={false}
          />
          <div className={styles.shimmer} />
        </div>

        <svg
          className={styles.arcSvg}
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            className={styles.arcTrack}
            cx="100"
            cy="100"
            r="86"
            strokeWidth="1"
          />
          <circle
            className={styles.arcFill}
            cx="100"
            cy="100"
            r="86"
            strokeWidth="2"
          />
          <circle
            className={styles.arcTrack2}
            cx="100"
            cy="100"
            r="72"
            strokeWidth="0.5"
          />
          <circle
            className={styles.arcFill2}
            cx="100"
            cy="100"
            r="72"
            strokeWidth="1.5"
          />
        </svg>

        <div className={`${styles.bracket} ${styles.bracketTL}`} />
        <div className={`${styles.bracket} ${styles.bracketTR}`} />
        <div className={`${styles.bracket} ${styles.bracketBL}`} />
        <div className={`${styles.bracket} ${styles.bracketBR}`} />

        <div className={styles.blipRow}>
          {Array.from({ length: 5 }, (_, i) => (
            <span
              key={i}
              className={styles.blip}
              style={{ "--bi": i } as React.CSSProperties}
            />
          ))}
        </div>

        <div className={styles.textBlock}>
          <span className={styles.loadText}>{text}</span>
          <span className={styles.dots}>
            <span
              className={styles.dot}
              style={{ "--di": 0 } as React.CSSProperties}
            >
              .
            </span>
            <span
              className={styles.dot}
              style={{ "--di": 1 } as React.CSSProperties}
            >
              .
            </span>
            <span
              className={styles.dot}
              style={{ "--di": 2 } as React.CSSProperties}
            >
              .
            </span>
          </span>
        </div>

        <div className={styles.progressTrack}>
          <div className={styles.progressBar} />
          <div className={styles.progressGlow} />
        </div>

        <div className={styles.readout}>
          <span className={styles.readLine}>GUEST_LIST &gt; SYNCING</span>
          <span className={styles.readLine}>INVITES_READY &gt; OK</span>
        </div>
      </div>
    </div>
  );
};

export default Loading;
