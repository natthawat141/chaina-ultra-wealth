import { useEffect, type RefObject } from "react";

/** Direction-aware header movement; page scrolling always stays native. */
export default function useHeaderMotion(
  headerRef: RefObject<HTMLElement | null>,
  pinned: boolean,
) {
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    let previousY = Math.max(0, window.scrollY);
    let direction = 0;
    let distance = 0;
    let frame = 0;

    function reveal() {
      header?.classList.remove("is-concealed");
      distance = 0;
    }

    function update() {
      frame = 0;
      if (!header) return;
      const y = Math.max(0, window.scrollY);
      const delta = y - previousY;
      previousY = y;

      // Separate enter/exit thresholds prevent flicker around the top edge.
      if (y > 96) header.classList.add("is-scrolled");
      else if (y < 32) header.classList.remove("is-scrolled");

      if (
        pinned ||
        (header.contains(document.activeElement) &&
          document.activeElement?.matches(":focus-visible")) ||
        y < header.offsetHeight + 80
      ) {
        reveal();
        return;
      }
      if (Math.abs(delta) < 1) return;
      const nextDirection = Math.sign(delta);
      if (nextDirection !== direction) distance = 0;
      direction = nextDirection;
      distance += Math.abs(delta);

      // Ignore tiny trackpad reversals, reveal sooner than we hide.
      if (direction > 0 && distance >= 44) header.classList.add("is-concealed");
      else if (direction < 0 && distance >= 16) reveal();
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    function reset() {
      previousY = Math.max(0, window.scrollY);
      direction = 0;
      reveal();
      scheduleUpdate();
    }

    reset();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", reset);
    header.addEventListener("focusin", reveal);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", reset);
      header.removeEventListener("focusin", reveal);
      window.cancelAnimationFrame(frame);
    };
  }, [headerRef, pinned]);
}
