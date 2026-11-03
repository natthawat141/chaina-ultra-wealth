import type { PointerEvent, RefObject } from "react";
import { useEffect } from "react";

export default function usePageMotion({
  pageRef,
  heroRef,
  paused,
}: {
  pageRef: RefObject<HTMLDivElement | null>;
  heroRef: RefObject<HTMLElement | null>;
  paused: boolean;
}) {
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const page = pageRef.current;
    const hero = heroRef.current;
    if (!page || !hero) return;
    const images = [
      ...page.querySelectorAll<HTMLElement>("[data-scroll-image]"),
    ];
    const passages = [
      ...page.querySelectorAll<HTMLElement>("[data-scroll-emphasis]"),
    ];
    let frame = 0;
    let active = true;

    function update() {
      frame = 0;
      if (!hero) return;
      const y = Math.max(0, window.scrollY);
      const heroHeight = hero.offsetHeight;
      const moving = !paused && !query.matches;
      const imageOffsets = images.map((image) => {
        const bounds = image.parentElement?.getBoundingClientRect();
        if (!bounds) return 0;
        const limit = Number(image.dataset.parallaxLimit ?? 38);
        const speed = Number(image.dataset.parallaxSpeed ?? 0.12);
        return Math.max(
          -limit,
          Math.min(
            limit,
            (window.innerHeight / 2 - bounds.top - bounds.height / 2) * speed,
          ),
        );
      });
      const readingProgress = passages.map((passage) => {
        if (!moving) return 1;
        const bounds = passage.getBoundingClientRect();
        return Math.max(
          0,
          Math.min(
            1,
            (window.innerHeight * 0.82 - bounds.top) /
              (bounds.height + window.innerHeight * 0.32),
          ),
        );
      });

      hero.style.setProperty(
        "--scroll-shift",
        moving ? `${Math.min(y, heroHeight) * 0.2}px` : "0px",
      );
      images.forEach((image, index) =>
        image.style.setProperty(
          "--section-shift",
          moving ? `${imageOffsets[index]}px` : "0px",
        ),
      );
      passages.forEach((passage, index) =>
        passage.style.setProperty(
          "--reading-progress",
          String(readingProgress[index]),
        ),
      );
    }

    function scheduleUpdate() {
      if (active && !frame) frame = window.requestAnimationFrame(update);
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    document.fonts.ready.then(scheduleUpdate);
    scheduleUpdate();
    return () => {
      active = false;
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.cancelAnimationFrame(frame);
    };
  }, [paused, heroRef, pageRef]);

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (
      paused ||
      event.pointerType !== "mouse" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const hero = heroRef.current;
    if (!hero) return;
    const bounds = hero.getBoundingClientRect();
    hero.style.setProperty(
      "--pointer-x",
      `${((event.clientX - bounds.left) / bounds.width - 0.5) * -10}px`,
    );
    hero.style.setProperty(
      "--pointer-y",
      `${((event.clientY - bounds.top) / bounds.height - 0.5) * -6}px`,
    );
  }

  function resetPointer() {
    heroRef.current?.style.setProperty("--pointer-x", "0px");
    heroRef.current?.style.setProperty("--pointer-y", "0px");
  }

  return { handlePointerMove, resetPointer };
}
