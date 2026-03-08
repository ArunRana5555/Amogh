import React from 'react';
import { WEDDING_EDITS } from '../../data/constants';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import OrnamentDivider from '../UI/OrnamentDivider';
import styles from './WeddingEdit.module.css';

export default function WeddingEdit() {
  const [ref, visible] = useScrollReveal();

  return (
    <section ref={ref} className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <div className={styles.label}>FOR THE BIG DAY</div>
          <h2 className={styles.heading}>INTRODUCING THE WEDDING EDIT</h2>
          <OrnamentDivider />
        </div>

        <div className={styles.grid}>
          {WEDDING_EDITS.map((edit, i) => (
            <a
              key={i}
              href={edit.href}
              className={`${styles.card} ${visible ? styles.cardVisible : ''}`}
              style={{
                background: edit.bg,
                transitionDelay: `${i * 0.12}s`,
              }}
            >
              {/* Decorative motif overlay */}
              <svg width="100%" height="100%" className={styles.motif} aria-hidden="true">
                <defs>
                  <pattern id={`wed-${i}`} x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
                    <path
                      d="M25 8 L28 18 L38 18 L30 24 L33 34 L25 28 L17 34 L20 24 L12 18 L22 18 Z"
                      fill={edit.textColor}
                    />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill={`url(#wed-${i})`} />
              </svg>

              <div className={styles.content}>
                <h3
                  className={styles.name}
                  style={{ color: edit.textColor }}
                >
                  {edit.name}
                </h3>
                <button
                  className={styles.btn}
                  style={{ color: edit.textColor, borderColor: edit.textColor }}
                >
                  SHOP NOW
                </button>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
