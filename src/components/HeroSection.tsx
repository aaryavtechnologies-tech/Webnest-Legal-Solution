"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Scale, ShieldCheck } from "lucide-react";
import styles from "./HeroSection.module.css";

const HERO_BG_SLIDES = [
  {
    src: "/images/hero-bg-v2-01.jpg",
    alt: "Scales of justice in courtroom setting",
  },
  {
    src: "/images/hero-bg-v2-02.jpg",
    alt: "Legal consultation handshake over contract documents with gavel and scales",
  },
  {
    src: "/images/hero-bg-03.jpg",
    alt: "Golden scales of justice, gavel, and law volumes in front of courthouse columns",
  },
];

const HEADLINE_LINE_1 = "Clarity in Compliance.";
const HEADLINE_LINE_2 = "Confidence in Business.";
const TOTAL_HEADLINE_CHARS = HEADLINE_LINE_1.length + HEADLINE_LINE_2.length;

function subscribeReducedMotion(callback: () => void) {
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

const CORE_EXPERTISE_LINKS = [
  { label: "Entity Incorporation", href: "/private-limited-company/" },
  { label: "Regulatory Licenses", href: "/fssai-registration/" },
  { label: "GST, ITR & Drafting", href: "/gst-registration/" },
  { label: "Trademark & IP", href: "/trademark-registration/" },
  { label: "Website Creation", href: "/create-your-website/" },
];

export default function HeroSection() {
  const [typedCount, setTypedCount] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const visibleCount = reducedMotion ? TOTAL_HEADLINE_CHARS : typedCount;
  const isActivelyTyping = !reducedMotion && typedCount < TOTAL_HEADLINE_CHARS;

  // Auto-scrolling background carousel
  useEffect(() => {
    if (reducedMotion) return;

    const intervalId = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_BG_SLIDES.length);
    }, 4500);

    return () => clearInterval(intervalId);
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;

    const timeoutId =
      typedCount < TOTAL_HEADLINE_CHARS
        ? setTimeout(
            () => setTypedCount((prev) => prev + 1),
            typedCount === 0 ? 350 : 55
          )
        : setTimeout(() => setTypedCount(0), 2500);

    return () => clearTimeout(timeoutId);
  }, [typedCount, reducedMotion]);

  return (
    <section className={styles.hero} id="hero">
      {/* Auto-Scrolling Hero Background Carousel */}
      <div className={styles.heroBgWrap} aria-hidden="true">
        <div
          className={styles.heroBgTrack}
          style={{ transform: `translate3d(-${activeSlide * 100}%, 0, 0)` }}
        >
          {HERO_BG_SLIDES.map((slide, idx) => (
            <div key={slide.src} className={styles.heroBgSlide}>
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority
                sizes="100vw"
                className={`${styles.heroBgImg} ${
                  idx === activeSlide && !reducedMotion ? styles.heroBgZoom : ""
                }`}
              />
            </div>
          ))}
        </div>
      </div>

      <div className={styles.heroOverlay} aria-hidden="true" />

      <div className={styles.heroInner}>
        {/* LEFT SIDE */}
        <div className={`${styles.reveal} ${styles.d1}`}>
          <span className={styles.eyebrow}>
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#D4AF37]" strokeWidth={2} />
            <span>WebNest Legal Solutions &bull; Kolkata &amp; Pan-India Consultancy</span>
          </span>

          <h1
            className={styles.heroTitle}
            aria-label={`${HEADLINE_LINE_1} ${HEADLINE_LINE_2}`}
          >
            <span className="sr-only">
              {HEADLINE_LINE_1} {HEADLINE_LINE_2}
            </span>
            <span className={styles.heroTitleGhost} aria-hidden="true">
              {HEADLINE_LINE_1}
              <em className={styles.heroTitleEm}>{HEADLINE_LINE_2}</em>
            </span>
            <span className={styles.heroTitleLive} aria-hidden="true">
              {HEADLINE_LINE_1.slice(0, Math.min(visibleCount, HEADLINE_LINE_1.length))}
              {visibleCount <= HEADLINE_LINE_1.length && !reducedMotion && (
                <span
                  className={`${styles.cursor} ${isActivelyTyping ? styles.cursorTyping : ""}`}
                />
              )}
              {visibleCount > HEADLINE_LINE_1.length && (
                <>
                  <em className={styles.heroTitleEm}>
                    {HEADLINE_LINE_2.slice(0, visibleCount - HEADLINE_LINE_1.length)}
                    {!reducedMotion && (
                      <span
                        className={`${styles.cursor} ${isActivelyTyping ? styles.cursorTyping : ""}`}
                      />
                    )}
                  </em>
                </>
              )}
            </span>
          </h1>

          <p className={styles.lead}>
            Structured legal and compliance consultancy for company incorporation,
            regulatory licensing, taxation, commercial drafting, and trademark
            protection&mdash;simplifying formalities so your business operates with
            certainty.
          </p>

          <div className={styles.ctaGroup}>
            <a href="#our-services" className={`${styles.btn} ${styles.btnPrimary}`}>
              <span>Explore Our Services</span>
              <ArrowRight className="h-4.5 w-4.5" strokeWidth={2.2} />
            </a>
            <a href="#contact-enquiry" className={`${styles.btn} ${styles.btnSecondary}`}>
              Talk to Our Team
            </a>
          </div>

          <div className={styles.trustBar}>
            <div>
              <h4 className={styles.trustItemTitle}>22</h4>
              <p className={styles.trustItemLabel}>Practice Areas</p>
            </div>
            <div>
              <h4 className={styles.trustItemTitle}>5</h4>
              <p className={styles.trustItemLabel}>Core Pillars</p>
            </div>
            <div>
              <h4 className={styles.trustItemTitle}>Pan-India</h4>
              <p className={styles.trustItemLabel}>Online Coordination</p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: Floating Glass Window + Overlapping Cards */}
        <div className={`${styles.heroVisual} ${styles.reveal} ${styles.d2}`}>
          <div className={styles.glassStage}>
            <div className={styles.glassPanel}>
              <h3 className={styles.glassPanelTitle}>
                Private Legal &amp; Compliance Advisory
              </h3>
              <ul className={styles.checkList}>
                {CORE_EXPERTISE_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={styles.checkLink}>
                      <span className={styles.checkIcon} aria-hidden="true">
                        &#10003;
                      </span>
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.floatingImageCard} aria-hidden="true" />

            <div className={styles.floatingStat}>
              <div className={styles.floatingStatIcon} aria-hidden="true">
                <Scale className="h-5 w-5" strokeWidth={2} />
              </div>
              <div>
                <h4 className={styles.floatingStatTitle}>Upfront Clarity</h4>
                <p className={styles.floatingStatLabel}>Statutory &amp; Fee Breakdown</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div
        className={styles.heroDots}
        role="tablist"
        aria-label="Hero background slides"
      >
        {HERO_BG_SLIDES.map((slide, idx) => {
          const isActive = idx === activeSlide;
          return (
            <button
              key={slide.src}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Show hero background ${idx + 1} of ${HERO_BG_SLIDES.length}`}
              onClick={() => setActiveSlide(idx)}
              className={`${styles.heroDot} ${isActive ? styles.heroDotActive : ""}`}
            />
          );
        })}
      </div>

      {/* Original Curved Gold & White Bottom Transition */}
      <div className={styles.heroBottomDivider} aria-hidden="true">
        <svg
          className={styles.heroBottomSvg}
          viewBox="0 0 1440 130"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="heroGoldRibbon" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.25" />
              <stop offset="42%" stopColor="#D4AF37" stopOpacity="0.92" />
              <stop offset="78%" stopColor="#F0D98C" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.85" />
            </linearGradient>
          </defs>

          {/* Subtle floating gold architectural hairline */}
          <path
            d="M0,104 C280,116 540,74 860,34 C1090,6 1280,26 1440,56"
            fill="none"
            stroke="#E5C76B"
            strokeOpacity="0.48"
            strokeWidth="2"
          />

          {/* Sculpted gold accent ribbon */}
          <path
            d="M0,118 C320,124 610,72 910,32 C1130,3 1310,28 1440,60 L1440,130 L0,130 Z"
            fill="url(#heroGoldRibbon)"
          />

          {/* Crisp white transition into PracticeAreasSection */}
          <path
            d="M0,122 C350,128 650,92 940,52 C1155,22 1320,44 1440,74 L1440,130 L0,130 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    </section>
  );
}
