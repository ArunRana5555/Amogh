import React from 'react';
import { HERO_SLIDES } from '../../data/constants';
import { useAutoSlider } from '../../hooks/useAutoSlider';
import styles from './HeroSlider.module.css';

/* ── Per-slide decorative SVG overlay ── */
function SlidePattern({ index }) {
  return (
    <svg width="100%" height="100%" className={styles.pattern} aria-hidden="true">
      <defs>
        <pattern
          id={`hero-pat-${index}`}
          x="0" y="0" width="80" height="80"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="40" cy="40" r="28" fill="none" stroke="white" strokeWidth="1" />
          <circle cx="40" cy="40" r="14" fill="none" stroke="white" strokeWidth="0.5" />
          <line x1="0" y1="40" x2="80" y2="40" stroke="white" strokeWidth="0.3" />
          <line x1="40" y1="0" x2="40" y2="80" stroke="white" strokeWidth="0.3" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#hero-pat-${index})`} />
    </svg>
  );
}

/* ── Slide text content ── */
function SlideContent({ slide, active, transitioning }) {
  return (
    <div className={`${styles.content} ${active && !transitioning ? styles.contentVisible : ''}`}>
      <div className={styles.subtitle} style={{ color: slide.accent }}>
        {slide.subtitle.toUpperCase()}
      </div>
      <h1 className={styles.title}>{slide.title}</h1>
      <p className={styles.desc}>{slide.desc}</p>
      <div className={styles.ctaRow}>
        <button
          className={styles.btnPrimary}
          style={{ '--accent': slide.accent }}
        >
          {slide.cta.toUpperCase()}
        </button>
        <button className={styles.btnOutline}>EXPLORE</button>
      </div>
    </div>
  );
}

/* ── Main HeroSlider ── */
export default function HeroSlider() {
  const { current, transitioning, goTo, goNext, goPrev } = useAutoSlider(HERO_SLIDES.length, 5000);

  return (
    <section className={styles.hero} aria-label="Hero carousel">
      {/* ── Slide backgrounds ── */}
      {HERO_SLIDES.map((slide, i) => (
        <div
          key={i}
          className={`${styles.slide} ${i === current ? styles.slideActive : ''}`}
          style={{ background: slide.bg }}
          aria-hidden={i !== current}
        >
          <SlidePattern index={i} />
        </div>
      ))}

      {/* ── Gradient overlay + copy ── */}
      <div className={styles.overlay}>
        <SlideContent
          slide={HERO_SLIDES[current]}
          active={true}
          transitioning={transitioning}
        />
      </div>

      {/* ── Arrow controls ── */}
      <button
        className={`${styles.arrow} ${styles.arrowLeft}`}
        onClick={goPrev}
        aria-label="Previous slide"
      >
        &#8592;
      </button>
      <button
        className={`${styles.arrow} ${styles.arrowRight}`}
        onClick={goNext}
        aria-label="Next slide"
      >
        &#8594;
      </button>

      {/* ── Dot indicators ── */}
      <div className={styles.dots} role="tablist" aria-label="Slide indicators">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            role="tab"
            aria-selected={i === current}
            aria-label={`Slide ${i + 1}`}
            className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
            onClick={() => goTo(i)}
          />
        ))}
      </div>

      {/* ── Scroll indicator ── */}
      <div className={styles.scrollIndicator} aria-hidden="true">
        <div className={styles.scrollLine} />
        <span className={styles.scrollText}>SCROLL</span>
      </div>
    </section>
  );
}
