import React, { useState } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import FabricPattern from '../UI/FabricPattern';
import OrnamentDivider from '../UI/OrnamentDivider';
import styles from './CategoryStrip.module.css';

/**
 * CategoryStrip
 * Horizontally scrollable category tiles for Women / Men.
 * On mobile: shows pill-filter buttons above the scroll strip.
 */
export default function CategoryStrip({ categories, label, title }) {
  const [ref, visible]   = useScrollReveal();
  const [hovered, setHovered] = useState(null);
  const [activePill, setActivePill] = useState(null);

  return (
    <section ref={ref} className={styles.section}>
      {/* ── Heading ── */}
      <div className={styles.header}>
        <div className={styles.label}>{label}</div>
        <h2
          className={`${styles.title} ${visible ? styles.titleVisible : ''}`}
        >
          {title}
        </h2>
        <OrnamentDivider />
      </div>

      {/* ── Mobile pill filters ── */}
      <div className={styles.pills}>
        {categories.map((cat, i) => (
          <button
            key={i}
            className={`${styles.pill} ${activePill === i ? styles.pillActive : ''}`}
            style={{ '--cat-color': cat.color }}
            onClick={() => setActivePill(activePill === i ? null : i)}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* ── Horizontal scroll strip ── */}
      <div className={styles.strip}>
        {categories.map((cat, i) => (
          <a
            key={i}
            href={cat.href}
            className={`${styles.tile} ${visible ? styles.tileVisible : ''}`}
            style={{ transitionDelay: `${i * 0.07}s` }}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            aria-label={cat.name}
          >
            {/* Fabric background */}
            <FabricPattern color1={cat.color} color2="#1A1A1A" />

            {/* Hover / focus darkening overlay */}
            <div
              className={`${styles.tileOverlay} ${hovered === i ? styles.tileOverlayHover : ''}`}
            />

            {/* Label */}
            <div className={styles.tileContent}>
              <div
                className={`${styles.tileLine} ${hovered === i ? styles.tileLineVisible : ''}`}
              />
              <span className={styles.tileName}>{cat.name}</span>
              <span
                className={`${styles.tileShop} ${hovered === i ? styles.tileShopVisible : ''}`}
              >
                SHOP NOW →
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
