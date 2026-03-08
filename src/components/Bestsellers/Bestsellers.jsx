import React, { useState } from 'react';
import { BESTSELLERS } from '../../data/constants';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import FabricPattern from '../UI/FabricPattern';
import OrnamentDivider from '../UI/OrnamentDivider';
import { IconHeart } from '../../assets/icons';
import styles from './Bestsellers.module.css';

/* ── Single product card ── */
function ProductCard({ item, index, visible }) {
  const [hovered,   setHovered]   = useState(false);
  const [wishlisted, setWishlisted] = useState(false);

  return (
    <article
      className={`${styles.card} ${visible ? styles.cardVisible : ''}`}
      style={{ transitionDelay: `${index * 0.1}s` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image / pattern area */}
      <div className={styles.imageWrap}>
        <FabricPattern color1={item.color1} color2={item.color2} />

        {/* Quick-view overlay */}
        <div className={`${styles.quickViewOverlay} ${hovered ? styles.quickViewVisible : ''}`}>
          <button className={styles.quickViewBtn}>QUICK VIEW</button>
        </div>

        {/* Badge */}
        <span className={styles.badge}>{item.tag}</span>

        {/* Wishlist */}
        <button
          className={`${styles.wishlistBtn} ${hovered ? styles.wishlistVisible : ''}`}
          onClick={() => setWishlisted(!wishlisted)}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <IconHeart size={16} filled={wishlisted} style={{ color: wishlisted ? '#C4A96A' : 'currentColor' }} />
        </button>
      </div>

      {/* Info */}
      <div className={styles.info}>
        <div className={styles.category}>{item.category}</div>
        <h3 className={styles.name}>{item.name}</h3>
        <div className={styles.price}>{item.price}</div>
        <button className={styles.addBtn}>ADD TO CART</button>
      </div>
    </article>
  );
}

/* ── Bestsellers section ── */
export default function Bestsellers() {
  const [ref, visible] = useScrollReveal();

  return (
    <section ref={ref} className={styles.section}>
      <div className="container">
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.label}>MOST LOVED</div>
          <h2 className={styles.heading}>BESTSELLERS</h2>
          <OrnamentDivider />
        </div>

        {/* Grid */}
        <div className={styles.grid}>
          {BESTSELLERS.map((item, i) => (
            <ProductCard
              key={item.id}
              item={item}
              index={i}
              visible={visible}
            />
          ))}
        </div>

        {/* CTA */}
        <div className={styles.cta}>
          <button className="btn btn--outline">VIEW ALL BESTSELLERS</button>
        </div>
      </div>
    </section>
  );
}
