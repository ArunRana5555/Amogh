import React from 'react';
import { BLOG_POSTS } from '../../data/constants';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import OrnamentDivider from '../UI/OrnamentDivider';
import { IconArrowRight } from '../../assets/icons';
import styles from './BlogSection.module.css';

export default function BlogSection() {
  const [ref, visible] = useScrollReveal();

  return (
    <section ref={ref} className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <div className={styles.label}>STORIES</div>
          <h2 className={styles.heading}>TORANI MUSINGS</h2>
          <OrnamentDivider />
        </div>

        <div className={styles.grid}>
          {BLOG_POSTS.map((post, i) => (
            <article
              key={post.slug}
              className={`${styles.card} ${visible ? styles.cardVisible : ''}`}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              {/* Thumbnail */}
              <div
                className={styles.thumb}
                style={{ background: `linear-gradient(135deg, ${post.color1} 0%, ${post.color2} 100%)` }}
              >
                <svg width="100%" height="100%" style={{ opacity: 0.12 }}>
                  <defs>
                    <pattern id={`blog-${i}`} x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
                      <circle cx="15" cy="15" r="10" fill="none" stroke="white" strokeWidth="1" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill={`url(#blog-${i})`} />
                </svg>
              </div>

              <div className={styles.meta}>{post.date}</div>
              <h3 className={styles.title}>{post.title}</h3>
              <p className={styles.excerpt}>{post.excerpt}</p>

              <a href={`/blogs/${post.slug}`} className={styles.readMore}>
                READ MORE <IconArrowRight size={14} />
              </a>
            </article>
          ))}
        </div>

        <div className={styles.cta}>
          <button className="btn btn--outline">VIEW ALL BLOGS</button>
        </div>
      </div>
    </section>
  );
}
