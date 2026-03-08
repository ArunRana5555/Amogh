import React from 'react';
import { useParams } from 'react-router-dom';
import styles from './CollectionPage.module.css';
import FabricPattern from '../components/UI/FabricPattern';
import OrnamentDivider from '../components/UI/OrnamentDivider';
import { BESTSELLERS } from '../data/constants';

export default function CollectionPage() {
  const { slug } = useParams();
  const title = slug
    ? slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
    : 'Collection';

  return (
    <div className={styles.page}>
      {/* Hero banner */}
      <div className={styles.banner}>
        <FabricPattern color1="#8B4513" color2="#C4A96A" />
        <div className={styles.bannerOverlay}>
          <div className={styles.label}>TORANI</div>
          <h1 className={styles.bannerTitle}>{title}</h1>
          <OrnamentDivider light />
        </div>
      </div>

      {/* Product grid (uses sample data) */}
      <div className={styles.container}>
        <div className={styles.toolbar}>
          <span className={styles.count}>{BESTSELLERS.length} products</span>
          <select className={styles.sort}>
            <option>Sort: Featured</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Newest First</option>
          </select>
        </div>

        <div className={styles.grid}>
          {BESTSELLERS.map((item) => (
            <div key={item.id} className={styles.card}>
              <div className={styles.cardImg}>
                <FabricPattern color1={item.color1} color2={item.color2} />
                <span className={styles.badge}>{item.tag}</span>
              </div>
              <div className={styles.cardInfo}>
                <div className={styles.catLabel}>{item.category}</div>
                <div className={styles.name}>{item.name}</div>
                <div className={styles.price}>{item.price}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
