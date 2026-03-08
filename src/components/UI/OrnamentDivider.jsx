import React from 'react';
import { IconOrnamentStar } from '../../assets/icons';
import styles from './OrnamentDivider.module.css';

/**
 * OrnamentDivider
 * Horizontal line with a decorative star in the centre,
 * used as a section-title underline throughout the site.
 */
export default function OrnamentDivider({ light = false }) {
  const lineColor = light
    ? 'rgba(255,255,255,0.3)'
    : 'rgba(196,169,106,0.5)';
  const starColor = light ? 'rgba(255,255,255,0.7)' : '#C4A96A';

  return (
    <div className={styles.divider}>
      <div
        className={styles.line}
        style={{ background: `linear-gradient(to right, transparent, ${lineColor})` }}
      />
      <IconOrnamentStar size={18} color={starColor} />
      <div
        className={styles.line}
        style={{ background: `linear-gradient(to left, transparent, ${lineColor})` }}
      />
    </div>
  );
}
