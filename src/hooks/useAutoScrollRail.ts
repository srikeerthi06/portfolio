
import { useEffect, type RefObject } from 'react';

export function useAutoScrollRail(
  rail: RefObject<HTMLDivElement | null>,
  speed = 24,
) {
  useEffect(() => {
    const element = rail.current;
    if (!element) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    if (reducedMotion.matches) return;

    let frame = 0;
    let previousTime = 0;
    let paused = false;

    const pause = () => {
      paused = true;
    };

    const resume = () => {
      paused = false;
      previousTime = 0;
    };

    const animate = (time: number) => {
      if (!previousTime) previousTime = time;

      const elapsed = Math.min(time - previousTime, 40);
      previousTime = time;

      if (!paused) {
        const loopWidth = element.scrollWidth / 2;

        if (loopWidth > element.clientWidth) {
          element.scrollLeft += (speed * elapsed) / 1000;

          if (element.scrollLeft >= loopWidth) {
            element.scrollLeft -= loopWidth;
          }
        }
      }

      frame = window.requestAnimationFrame(animate);
    };

    element.addEventListener('mouseenter', pause);
    element.addEventListener('mouseleave', resume);
    element.addEventListener('focusin', pause);
    element.addEventListener('focusout', resume);
    element.addEventListener('touchstart', pause, { passive: true });
    element.addEventListener('touchend', resume, { passive: true });
    element.addEventListener('touchcancel', resume, { passive: true });

    frame = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frame);
      element.removeEventListener('mouseenter', pause);
      element.removeEventListener('mouseleave', resume);
      element.removeEventListener('focusin', pause);
      element.removeEventListener('focusout', resume);
      element.removeEventListener('touchstart', pause);
      element.removeEventListener('touchend', resume);
      element.removeEventListener('touchcancel', resume);
    };
  }, [rail, speed]);
}
