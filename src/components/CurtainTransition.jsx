import { useEffect, useState } from "react";

/**
 * Cinematic 3D Wind-Blown Curtain Reveal Transition
 * Two pleated silk/velvet curtains part from the center under a gust of air,
 * billowing with 3D perspective and organic rippled edges to reveal the Shop page.
 */
export default function CurtainTransition({ active, onMidpoint, onComplete }) {
  const [phase, setPhase] = useState("idle");

  useEffect(() => {
    if (!active) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      onMidpoint?.();
      onComplete?.();
      return;
    }

    // Brief frame to close/prepare curtains over viewport
    const tClose = requestAnimationFrame(() => setPhase("closed"));

    // Switch page underneath while covered by curtains
    const tMid = setTimeout(() => {
      onMidpoint?.();
      setPhase("opening");
    }, 180);

    // Unmount once curtains have swept past viewport edges
    const tEnd = setTimeout(() => {
      setPhase("idle");
      onComplete?.();
    }, 1220);

    return () => {
      cancelAnimationFrame(tClose);
      clearTimeout(tMid);
      clearTimeout(tEnd);
    };
  }, [active, onMidpoint, onComplete]);

  if (!active) return null;

  return (
    <div
      className={`curtain-stage is-${phase}`}
      aria-hidden="true"
    >
      {/* Subtle central gust of air shimmer */}
      <div className="curtain-gust" />

      {/* Left billowing curtain */}
      <div className="curtain-panel curtain-panel--left">
        <svg
          className="curtain-svg"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <path
            className="curtain-fabric"
            d="M0,0 L94,0 C98,18 90,34 97,50 C102,65 89,82 95,100 L0,100 Z"
          />
          <path
            className="curtain-fold curtain-fold-a"
            d="M14,0 C18,28 10,60 15,100 L28,100 C24,62 31,30 27,0 Z"
          />
          <path
            className="curtain-fold curtain-fold-b"
            d="M42,0 C47,30 38,65 44,100 L58,100 C53,64 61,32 56,0 Z"
          />
          <path
            className="curtain-fold curtain-fold-c"
            d="M70,0 C75,26 67,58 74,100 L86,100 C82,60 88,28 84,0 Z"
          />
          <path
            className="curtain-hem-edge"
            d="M94,0 C98,18 90,34 97,50 C102,65 89,82 95,100"
            fill="none"
            strokeWidth="0.6"
          />
        </svg>
        <div className="curtain-ripple" />
      </div>

      {/* Right billowing curtain */}
      <div className="curtain-panel curtain-panel--right">
        <svg
          className="curtain-svg"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <path
            className="curtain-fabric"
            d="M100,0 L6,0 C2,18 10,34 3,50 C-2,65 11,82 5,100 L100,100 Z"
          />
          <path
            className="curtain-fold curtain-fold-a"
            d="M86,0 C82,28 90,60 85,100 L72,100 C76,62 69,30 73,0 Z"
          />
          <path
            className="curtain-fold curtain-fold-b"
            d="M58,0 C53,30 62,65 56,100 L42,100 C47,64 39,32 44,0 Z"
          />
          <path
            className="curtain-fold curtain-fold-c"
            d="M30,0 C25,26 33,58 26,100 L14,100 C18,60 12,28 16,0 Z"
          />
          <path
            className="curtain-hem-edge"
            d="M6,0 C2,18 10,34 3,50 C-2,65 11,82 5,100"
            fill="none"
            strokeWidth="0.6"
          />
        </svg>
        <div className="curtain-ripple" />
      </div>
    </div>
  );
}
