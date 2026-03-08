import React from 'react';
import { CELEBRITY_ICONS } from '../../data/constants';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import FabricPattern from '../UI/FabricPattern';
import OrnamentDivider from '../UI/OrnamentDivider';
import { IconPlay } from '../../assets/icons';
import styles from './IconsSection.module.css';

export default function IconsSection() {
  const [ref, visible] = useScrollReveal();

  const [main, ...side] = CELEBRITY_ICONS;

  return (
    <section ref={ref} className={styles.section}>
      <div className="container">
        {/* Heading */}
        <div className={styles.header}>
          <div className={styles.label}>AS SEEN ON</div>
          <h2 className={styles.heading}>TORANI ICONS</h2>
          <OrnamentDivider light />
        </div>

        <div className={styles.grid}>
          {/* ── Main feature (large card) ── */}
          <div
            className={`${styles.mainCard} ${visible ? styles.mainCardVisible : ''}`}
          >
            <FabricPattern color1={main.color1} color2={main.color2} />
            <div className={styles.cardGradient} />

            <div className={styles.mainContent}>
              {main.hasVideo && (
                <a
                  href={main.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.playBtn}
                  aria-label="Play video"
                >
                  <IconPlay size={22} />
                </a>
              )}
              <div className={styles.cardLabel}>{main.name}</div>
              <h3 className={styles.cardTitle}>{main.item}</h3>
              <p className={styles.cardDesc}>{main.desc}</p>
            </div>
          </div>

          {/* ── Side cards ── */}
          <div className={styles.sideCol}>
            {side.map((icon, i) => (
              <div
                key={i}
                className={`${styles.sideCard} ${visible ? styles.sideCardVisible : ''}`}
                style={{ transitionDelay: `${(i + 1) * 0.15}s` }}
              >
                <FabricPattern color1={icon.color1} color2={icon.color2} />
                <div className={styles.cardGradient} />
                <div className={styles.sideContent}>
                  <div className={styles.cardLabel}>{icon.name}</div>
                  <div className={styles.sideTitle}>{icon.item}</div>
                  <button className={styles.shopBtn}>SHOP THE LOOK</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
