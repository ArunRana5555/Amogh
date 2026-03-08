import { useEffect, useRef, useState } from 'react';

/**
 * useScrollReveal
 * Returns [ref, isVisible].
 * Attach `ref` to any DOM element; `isVisible` becomes true once
 * the element has scrolled into the viewport.
 *
 * @param {number} threshold  - 0–1, fraction of element visible before triggering (default 0.15)
 * @param {string} rootMargin - IntersectionObserver rootMargin (default '0px')
 */
export function useScrollReveal(threshold = 0.15, rootMargin = '0px') {
  const ref     = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el); // fire once only
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return [ref, visible];
}
