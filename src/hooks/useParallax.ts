import { useEffect, useRef } from "react";

export function useParallax<
  TContainer extends HTMLElement,
  TLayer extends HTMLElement,
>(speed = 0.3) {
  const containerRef = useRef<TContainer>(null);
  const layerRef = useRef<TLayer>(null);

  useEffect(() => {
    const container = containerRef.current;
    const layer = layerRef.current;
    if (!container || !layer) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    let ticking = false;

    function update() {
      const rect = container!.getBoundingClientRect();
      const offset = rect.top * speed;
      layer!.style.transform = `translate3d(0, ${offset}px, 0)`;
      ticking = false;
    }

    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [speed]);

  return { containerRef, layerRef };
}
