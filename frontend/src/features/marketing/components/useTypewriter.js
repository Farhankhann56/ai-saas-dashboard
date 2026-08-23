import { useEffect, useRef, useState } from 'react';

/**
 * Reveals `text` one character at a time. Returns the full text immediately
 * (no animation) if the user has requested reduced motion — this is the
 * hero's signature element, so it's the one place in the app where that
 * check really matters.
 *
 * @param {string} text
 * @param {{ speedMs?: number, startDelayMs?: number }} [options]
 * @returns {{ displayed: string, isDone: boolean }}
 */
export function useTypewriter(text, { speedMs = 18, startDelayMs = 0 } = {}) {
  const prefersReducedMotion = useRef(
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );
  const [displayed, setDisplayed] = useState(prefersReducedMotion.current ? text : '');
  const [isDone, setIsDone] = useState(prefersReducedMotion.current);

  useEffect(() => {
    if (prefersReducedMotion.current) {
      setDisplayed(text);
      setIsDone(true);
      return undefined;
    }

    let charIndex = 0;
    let intervalId;
    setDisplayed('');
    setIsDone(false);

    const startTimeout = setTimeout(() => {
      intervalId = setInterval(() => {
        charIndex += 1;
        setDisplayed(text.slice(0, charIndex));
        if (charIndex >= text.length) {
          clearInterval(intervalId);
          setIsDone(true);
        }
      }, speedMs);
    }, startDelayMs);

    return () => {
      clearTimeout(startTimeout);
      clearInterval(intervalId);
    };
  }, [text, speedMs, startDelayMs]);

  return { displayed, isDone };
}
