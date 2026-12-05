/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./styles.module.scss";
import { COMPANYNAME } from "../components/js/config";
import { useSearchParams, useRouter } from "next/navigation";

const TAGS = ["EVENT PLANNING", "GUEST EXPERIENCE", "VENUE MANAGEMENT"];

const HeroSection: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    setMounted(true);

    if (searchParams.get("ref") === "551") {
      router.replace("/venue");
    }
  }, [searchParams, router]);

  return (
    <section className={styles.hero}>
      {/* Background */}
      <div className={styles.background}>
        <div className={styles.backgroundGlow} />
        <div className={styles.backgroundGrid} />
        <div className={styles.backgroundRing} />
      </div>

      <div className={styles.heroInner}>
        {/* Main Content */}
        <div className={`${styles.content} ${mounted ? styles.visible : ""}`}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowDot} />
            EVENT EXPERIENCES, REIMAGINED
          </div>

          <h1 className={styles.heading}>
            Every detail.
            <br />
            Every moment.
            <br />
            <span className={styles.headingAccent}>Perfectly managed.</span>
          </h1>

          <p className={styles.description}>
            From guest lists to venue coordination, we bring every part of your
            event together, leaving you free to enjoy the moments that matter.
          </p>

          <div className={styles.actions}>
            <button className={styles.primaryButton}>
              Plan Your Event
              <span className={styles.arrow}>↗</span>
            </button>

            <button className={styles.secondaryButton}>
              Discover What We Do
              <span className={styles.secondaryArrow}>→</span>
            </button>
          </div>

          <div className={styles.tags}>
            {TAGS.map((tag) => (
              <span key={tag} className={styles.tag}>
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Image Section */}
        <div className={styles.visual}>
          <div className={styles.visualFrame}>
            <div className={styles.visualImage}>
              <Image
                src="/assets/event-hero.jpeg"
                alt="Elegant evening event with candlelit tables, chandeliers and beautifully arranged reception decor"
                fill
                priority
                sizes="(max-width: 700px) 100vw, 50vw"
                className={styles.photo}
              />

              <div className={styles.imageOverlay} />

              <div className={styles.imageLabel}>
                <span>01 / EXPERIENCE</span>
                <span>THE ART OF GATHERING</span>
              </div>
            </div>

            {/* Floating Information Card */}
            <div className={styles.floatingCard}>
              <span className={styles.cardIcon}>✳</span>

              <div>
                <strong>Made effortless.</strong>
                <span>Thoughtfully managed events.</span>
              </div>
            </div>
          </div>

          <div className={styles.visualCaption}>
            <span>CREATING MOMENTS THAT MATTER</span>
            <span>{COMPANYNAME.toUpperCase()}</span>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className={styles.bottomBar}>
        <span>THOUGHTFUL PLANNING. SEAMLESS EXECUTION.</span>

        <span className={styles.bottomIndicator}>EXPLORE ↓</span>
      </div>
    </section>
  );
};

export default HeroSection;
