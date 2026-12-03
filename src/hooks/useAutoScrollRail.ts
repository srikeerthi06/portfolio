import { useEffect, type RefObject } from 'react';

export function useAutoScrollRail(
  rail: RefObject<HTMLDivElement | null>,
  speed = 24,
) {
  useEffect(() => {
    const element = rail.current;
    if (!element) return;

    let animationFrame = 0;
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
        const maxScroll = element.scrollWidth - element.clientWidth;

        if (maxScroll > 1) {
          const nextPosition =
            element.scrollLeft + (speed * elapsed) / 1000;

          element.scrollLeft =
            nextPosition >= maxScroll ? 0 : nextPosition;
        }
      }

      animationFrame = requestAnimationFrame(animate);
    };

    element.style.scrollBehavior = 'auto';
    element.style.scrollSnapType = 'none';

    element.addEventListener('mouseenter', pause);
    element.addEventListener('mouseleave', resume);
    element.addEventListener('touchstart', pause, { passive: true });
    element.addEventListener('touchend', resume);
    element.addEventListener('touchcancel', resume);

    animationFrame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);

      element.removeEventListener('mouseenter', pause);
      element.removeEventListener('mouseleave', resume);
      element.removeEventListener('touchstart', pause);
      element.removeEventListener('touchend', resume);
      element.removeEventListener('touchcancel', resume);
    };
  }, [rail, speed]);
}