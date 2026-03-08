import React from 'react';
import { BUDGET_OPTIONS } from '../../data/constants';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import OrnamentDivider from '../UI/OrnamentDivider';
import styles from './BudgetSection.module.css';

export default function BudgetSection() {
  const [ref, visible] = useScrollReveal();

  return (
    <section ref={ref} className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <div className={styles.label}>SHOP SMART</div>
          <h2 className={styles.heading}>BEST ON BUDGET</h2>
          <OrnamentDivider />
        </div>

        <div className={styles.grid}>
          {BUDGET_OPTIONS.map((opt, i) => (
            <div
              key={i}
              className={`${styles.card} ${visible ? styles.cardVisible : ''}`}
              style={{
                background: opt.bg,
                transitionDelay: `${i * 0.15}s`,
              }}
            >
              {/* Radial glow */}
              <div
                className={styles.glow}
                style={{ background: `radial-gradient(ellipse at 50% 0%, ${opt.accent}33, transparent 70%)` }}
              />

              <div
                className={styles.circle}
                style={{ borderColor: opt.accent }}
              >
                <span style={{ color: opt.accent, fontSize: 22 }}>₹</span>
              </div>

              <h3
                className={styles.name}
                style={{ color: opt.textColor }}
              >
                {opt.label}
              </h3>

              <a href={opt.href}>
                <button
                  className={styles.btn}
                  style={{ background: opt.accent, color: opt.bg }}
                >
                  SHOP NOW
                </button>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
