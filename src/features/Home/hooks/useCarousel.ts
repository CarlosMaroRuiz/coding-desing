import { useState, useCallback } from "react";

export function useCarousel<T>(items: T[]) {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = items.length;

  const current = items[activeIndex];
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  const goToPrev = useCallback(() => setActiveIndex(prevIndex), [prevIndex]);
  const goToNext = useCallback(() => setActiveIndex(nextIndex), [nextIndex]);
  const goTo = useCallback((index: number) => setActiveIndex(index), []);

  return {
    activeIndex,
    total,
    current,
    prevIndex,
    nextIndex,
    prevItem: items[prevIndex],
    nextItem: items[nextIndex],
    goToPrev,
    goToNext,
    goTo,
  };
}