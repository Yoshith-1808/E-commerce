import { useEffect, useRef, useState } from "react";

/**
 * Contextual Custom Cursor Label (Desktop fine pointers only).
 * Automatically displays labels for any hovered element with [data-cursor="LABEL"].
 */
export default function CustomCursorLabel() {
  const pillRef = useRef(null);
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isFinePointer =
      window.matchMedia && window.matchMedia("(pointer: fine)").matches;
    const reduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || reduced) return;

    let targetX = -200;
    let targetY = -200;
    let curX = -200;
    let curY = -200;
    let rafId = null;

    const tick = () => {
      curX += (targetX - curX) * 0.18;
      curY += (targetY - curY) * 0.18;
      if (pillRef.current) {
        pillRef.current.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY + 26;
      const el = e.target?.closest?.("[data-cursor]");
      if (el) {
        const nextLabel = el.getAttribute("data-cursor") || "";
        setLabel(nextLabel);
        setVisible(Boolean(nextLabel));
      } else {
        setVisible(false);
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      if (rafId != null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={pillRef}
      className={`cursor-label-pill ${visible ? "is-visible" : ""}`}
      aria-hidden="true"
    >
      {label}
    </div>
  );
}
