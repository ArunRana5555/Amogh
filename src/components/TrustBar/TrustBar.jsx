import React from 'react';
import { TRUST_ITEMS } from '../../data/constants';
import styles from './TrustBar.module.css';

export default function TrustBar() {
  return (
    <div className={styles.bar} role="list" aria-label="Why shop with us">
      {TRUST_ITEMS.map((item, i) => (
        <div key={i} className={styles.item} role="listitem">
          <span className={styles.icon} aria-hidden="true">{item.icon}</span>
          <span className={styles.text}>{item.text}</span>
        </div>
      ))}
    </div>
  );
}
