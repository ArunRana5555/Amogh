import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { NAV_ITEMS } from '../../data/constants';
import { IconMenu, IconClose, IconSearch, IconCart, IconChevronDown, IconChevronRight } from '../../assets/icons';
import styles from './Navbar.module.css';

/* ─── Desktop Mega-Dropdown ─────────────────────────────────── */
function MegaDropdown({ item }) {
  return (
    <div className={styles.megaDropdown}>
      <div className={styles.megaInner}>
        <div className={styles.megaCol}>
          <div className={styles.megaHeading}>CATEGORIES</div>
          {item.sub.map((s, i) => (
            <Link key={i} to="#" className={styles.megaLink}>{s}</Link>
          ))}
        </div>
        {item.occasions && (
          <div className={styles.megaCol}>
            <div className={styles.megaHeading}>BY OCCASION</div>
            {item.occasions.map((o, i) => (
              <Link key={i} to="#" className={styles.megaLink}>{o}</Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Mobile Drawer ──────────────────────────────────────────── */
function MobileDrawer({ open, onClose }) {
  const [expanded, setExpanded] = useState(null);

  // Lock body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  if (!open) return null;

  return (
    <>
      <div className={styles.backdrop} onClick={onClose} aria-hidden="true" />
      <aside className={styles.drawer} aria-label="Navigation menu">
        {/* Header */}
        <div className={styles.drawerHeader}>
          <Link to="/" className={styles.drawerLogo} onClick={onClose}>AMOGH</Link>
          <button onClick={onClose} className={styles.iconBtn} aria-label="Close menu">
            <IconClose size={22} />
          </button>
        </div>

        {/* Search */}
        <div className={styles.drawerSearch}>
          <IconSearch size={16} className={styles.drawerSearchIcon} />
          <input
            placeholder="Search styles, collections…"
            className={styles.drawerSearchInput}
            aria-label="Search"
          />
        </div>

        {/* Mobile Category Pill Buttons */}
        <div className={styles.mobilePills}>
          {['Women', 'Men', 'Kids', 'Accessories', 'Bridal'].map((cat) => (
            <button key={cat} className={styles.pill}>{cat}</button>
          ))}
        </div>

        {/* Nav Items */}
        <nav className={styles.drawerNav}>
          {NAV_ITEMS.map((item, i) => (
            <div key={i}>
              <button
                className={styles.drawerItem}
                onClick={() => setExpanded(expanded === i ? null : i)}
              >
                <span>{item.label.toUpperCase()}</span>
                {item.sub && (
                  <IconChevronRight
                    size={13}
                    style={{
                      transform: expanded === i ? 'rotate(90deg)' : 'none',
                      transition: 'transform 0.3s ease',
                      color: 'var(--gold)',
                    }}
                  />
                )}
              </button>

              {item.sub && expanded === i && (
                <div className={styles.drawerSubMenu}>
                  {item.sub.map((s, j) => (
                    <Link key={j} to="#" className={styles.drawerSubLink} onClick={onClose}>
                      {s}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Footer strip */}
        <div className={styles.drawerFooter}>
          <span className={styles.followLabel}>FOLLOW US</span>
          <div className={styles.drawerSocials}>
            {['Instagram', 'Facebook', 'Pinterest'].map((s) => (
              <a key={s} href="#" className={styles.drawerSocial}>{s}</a>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}

/* ─── Main Navbar ────────────────────────────────────────────── */
export default function Navbar() {
  const [scrolled,     setScrolled]     = useState(false);
  const [activeItem,   setActiveItem]   = useState(null);
  const [mobileOpen,   setMobileOpen]   = useState(false);
  const [searchOpen,   setSearchOpen]   = useState(false);
  const [cartCount]                     = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const leftItems  = NAV_ITEMS.slice(0, 4);
  const rightItems = NAV_ITEMS.slice(4);

  return (
    <>
      <header
        className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}
        role="banner"
      >
        <div className={styles.inner}>
          {/* ── Mobile Hamburger ── */}
          <button
            className={`${styles.iconBtn} ${styles.hamburger}`}
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation"
          >
            <IconMenu size={24} />
          </button>

          {/* ── Desktop Left Nav ── */}
          <nav className={styles.desktopNav} aria-label="Left navigation">
            {leftItems.map((item, i) => (
              <div
                key={i}
                className={styles.navItem}
                onMouseEnter={() => setActiveItem(i)}
                onMouseLeave={() => setActiveItem(null)}
              >
                <Link to={item.href} className={styles.navLink}>
                  {item.label.toUpperCase()}
                  {item.sub && <IconChevronDown size={12} style={{ marginLeft: 4 }} />}
                </Link>
                {item.sub && activeItem === i && <MegaDropdown item={item} />}
              </div>
            ))}
          </nav>

          {/* ── Logo (centred) ── */}
          <Link to="/" className={styles.logo}>AMOGH</Link>

          {/* ── Desktop Right Nav ── */}
          <nav className={styles.desktopNav} aria-label="Right navigation">
            {rightItems.map((item, i) => (
              <div
                key={i}
                className={styles.navItem}
                onMouseEnter={() => setActiveItem(i + 10)}
                onMouseLeave={() => setActiveItem(null)}
              >
                <Link to={item.href} className={styles.navLink}>
                  {item.label.toUpperCase()}
                  {item.sub && <IconChevronDown size={12} style={{ marginLeft: 4 }} />}
                </Link>
                {item.sub && activeItem === i + 10 && (
                  <div className={`${styles.megaDropdown} ${styles.megaRight}`}>
                    <div className={styles.megaInner}>
                      <div className={styles.megaCol}>
                        {item.sub.map((s, j) => (
                          <Link key={j} to="#" className={styles.megaLink}>{s}</Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* ── Action Icons ── */}
          <div className={styles.actions}>
            <button
              className={styles.iconBtn}
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Search"
            >
              <IconSearch size={20} />
            </button>
            <button className={styles.iconBtn} aria-label="Shopping cart">
              <IconCart size={20} />
              {cartCount > 0 && (
                <span className={styles.cartBadge}>{cartCount}</span>
              )}
            </button>
          </div>
        </div>

        {/* ── Search bar ── */}
        {searchOpen && (
          <div className={styles.searchBar}>
            <div className={styles.searchInner}>
              <IconSearch size={16} style={{ color: 'var(--muted)' }} />
              <input
                autoFocus
                placeholder="Search for designs, collections, celebrities…"
                className={styles.searchInput}
                aria-label="Search"
              />
              <button
                className={styles.iconBtn}
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
              >
                <IconClose size={16} />
              </button>
            </div>
          </div>
        )}
      </header>

      <MobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
