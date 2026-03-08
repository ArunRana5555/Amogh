import React from 'react';
import { TICKER_ITEMS } from '../../data/constants';
import styles from './Ticker.module.css';

/**
 * Ticker
 * Auto-scrolling marquee strip at the very top of the page.
 */
export default function Ticker() {
  // Triple the array so the seamless loop looks natural
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className={styles.ticker} role="marquee" aria-label="Site announcements">
      <div className={styles.track}>
        {items.map((item, i) => (
          <span key={i} className={styles.item}>{item}</span>
        ))}
      </div>
    </div>
  );
}
