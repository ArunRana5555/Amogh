import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import FabricPattern from '../components/UI/FabricPattern';
import OrnamentDivider from '../components/UI/OrnamentDivider';
import { BESTSELLERS } from '../data/constants';
import styles from './ProductPage.module.css';

export default function ProductPage() {
  const { slug } = useParams();
  const product = BESTSELLERS.find((p) => p.id === slug) || BESTSELLERS[0];

  const [selectedSize, setSelectedSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState('description');

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        {/* ── Product image ── */}
        <div className={styles.gallery}>
          <div className={styles.mainImg}>
            <FabricPattern color1={product.color1} color2={product.color2} />
            <span className={styles.badge}>{product.tag}</span>
          </div>
          <div className={styles.thumbs}>
            {[product.color2, product.color1, '#8B5A9E'].map((c, i) => (
              <div key={i} className={styles.thumb}>
                <FabricPattern color1={c} color2={product.color1} />
              </div>
            ))}
          </div>
        </div>

        {/* ── Product info ── */}
        <div className={styles.info}>
          <div className={styles.label}>TORANI · {product.category.toUpperCase()}</div>
          <h1 className={styles.name}>{product.name}</h1>
          <OrnamentDivider />

          <div className={styles.price}>{product.price}</div>
          <p className={styles.desc}>
            A masterpiece of Indian craftsmanship, this piece is meticulously handcrafted
            by skilled artisans using the finest fabrics and embellishments. Each stitch
            tells a story of heritage, artistry, and timeless elegance.
          </p>

          {/* Size selector */}
          <div className={styles.sizeLabel}>SELECT SIZE</div>
          <div className={styles.sizes}>
            {sizes.map((s) => (
              <button
                key={s}
                className={`${styles.sizeBtn} ${selectedSize === s ? styles.sizeBtnActive : ''}`}
                onClick={() => setSelectedSize(s)}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Qty + Add to cart */}
          <div className={styles.actions}>
            <div className={styles.qtyRow}>
              <button onClick={() => setQty(Math.max(1, qty - 1))} className={styles.qtyBtn}>−</button>
              <span className={styles.qty}>{qty}</span>
              <button onClick={() => setQty(qty + 1)} className={styles.qtyBtn}>+</button>
            </div>
            <button className={styles.addBtn}>ADD TO CART</button>
          </div>
          <button className={styles.wishlistBtn}>♡  ADD TO WISHLIST</button>

          {/* Tabs */}
          <div className={styles.tabs}>
            {['description', 'care', 'shipping'].map((t) => (
              <button
                key={t}
                className={`${styles.tab} ${tab === t ? styles.tabActive : ''}`}
                onClick={() => setTab(t)}
              >
                {t.toUpperCase()}
              </button>
            ))}
          </div>
          <div className={styles.tabContent}>
            {tab === 'description' && <p>Handcrafted in India using traditional weaving techniques and premium natural fabrics. Each piece is unique and made with extraordinary attention to detail.</p>}
            {tab === 'care' && <p>Dry clean only. Store in the garment bag provided. Keep away from direct sunlight and moisture. Handle with care to preserve embroidery and embellishments.</p>}
            {tab === 'shipping' && <p>Free worldwide shipping on all orders. Standard delivery: 5-7 business days. Express delivery: 2-3 business days. Customised pieces: 3-4 weeks.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
