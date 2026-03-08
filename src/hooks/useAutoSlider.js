import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * useAutoSlider
 * Manages hero / carousel slide state with auto-advance.
 *
 * @param {number} total      - total number of slides
 * @param {number} interval   - ms between auto-advances (default 5000)
 * @returns {{ current, prev, transitioning, goTo, goNext, goPrev }}
 */
export function useAutoSlider(total, interval = 5000) {
  const [current,      setCurrent]      = useState(0);
  const [prev,         setPrev]         = useState(null);
  const [transitioning, setTransitioning] = useState(false);
  const intervalRef = useRef(null);

  const goTo = useCallback((idx) => {
    if (transitioning) return;
    setPrev(current);
    setTransitioning(true);
    setCurrent(idx);
    setTimeout(() => {
      setPrev(null);
      setTransitioning(false);
    }, 800);
  }, [current, transitioning]);

  const goNext = useCallback(() => goTo((current + 1) % total), [current, total, goTo]);
  const goPrev = useCallback(() => goTo((current - 1 + total) % total), [current, total, goTo]);

  // Auto-advance
  useEffect(() => {
    intervalRef.current = setInterval(goNext, interval);
    return () => clearInterval(intervalRef.current);
  }, [goNext, interval]);

  // Pause on tab hidden
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) {
        clearInterval(intervalRef.current);
      } else {
        intervalRef.current = setInterval(goNext, interval);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [goNext, interval]);

  return { current, prev, transitioning, goTo, goNext, goPrev };
}
