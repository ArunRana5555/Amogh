import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FOOTER_LINKS, SOCIAL_LINKS } from '../../data/constants';
import OrnamentDivider from '../UI/OrnamentDivider';
import styles from './Footer.module.css';

export default function Footer() {
  const [email, setEmail]   = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = () => {
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className={styles.footer}>
      {/* ── Brand block ── */}
      <div className={styles.brand}>
        <Link to="/" className={styles.logo}>TORANI</Link>
        <div className={styles.tagline}>LUXURY DESIGNER COUTURE</div>
        <OrnamentDivider light />

        {/* Newsletter */}
        <div className={styles.newsletter}>
          <p className={styles.newsletterDesc}>
            Subscribe to Torani Musings for exclusive deals, news & events
          </p>

          {subscribed ? (
            <div className={styles.subscribed}>
              ✦ Thank you for subscribing!
            </div>
          ) : (
            <div className={styles.emailRow}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className={styles.emailInput}
                onKeyDown={(e) => e.key === 'Enter' && handleSubscribe()}
              />
              <button
                className={styles.subscribeBtn}
                onClick={handleSubscribe}
              >
                SUBSCRIBE
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ── Links grid ── */}
      <div className={styles.linksGrid}>
        {FOOTER_LINKS.map((col, i) => (
          <div key={i} className={styles.col}>
            <div className={styles.colTitle}>{col.title.toUpperCase()}</div>
            {col.links.map((link, j) => (
              <Link key={j} to={link.href} className={styles.colLink}>
                {link.label}
              </Link>
            ))}
          </div>
        ))}
      </div>

      {/* ── Bottom bar ── */}
      <div className={styles.bottom}>
        <div className={styles.copyright}>
          © {new Date().getFullYear()} Torani India. All rights reserved.
        </div>

        <div className={styles.socials}>
          {SOCIAL_LINKS.map((s, i) => (
            <a
              key={i}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.social}
              aria-label={s.name}
            >
              {s.name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
