import { useEffect, useState } from "react";

/**
 * Apple-Inspired Optical Glass Refraction Theme Transition
 * Renders a flowing curved crystal-glass wavefront originating from the theme toggle,
 * complete with subtle optical distortion, backdrop blur, and delicate edge lighting.
 */
export default function GlassRefractionTransition({
  transition,
  onComplete,
}) {
  const [phase, setPhase] = useState("idle");

  useEffect(() => {
    if (!transition) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      onComplete?.();
      return;
    }

    const r1 = requestAnimationFrame(() => setPhase("sweeping"));
    const tDone = setTimeout(() => {
      setPhase("idle");
      onComplete?.();
    }, 920);

    return () => {
      cancelAnimationFrame(r1);
      clearTimeout(tDone);
    };
  }, [transition, onComplete]);

  if (!transition) return null;

  const isToDark = transition.targetTheme === "dark";
  const maxDim =
    typeof window !== "undefined"
      ? Math.hypot(
          Math.max(transition.x, window.innerWidth - transition.x),
          Math.max(transition.y, window.innerHeight - transition.y)
        )
      : 1600;
  const maxDiameter = Math.ceil(maxDim * 2.25);

  return (
    <div
      className={`glass-refract-stage is-${phase} ${
        isToDark ? "to-dark" : "to-light"
      }`}
      aria-hidden="true"
    >
      {/* Subtle low-frequency optical wave distortion filter */}
      <svg className="glass-refract-defs" width="0" height="0" aria-hidden="true">
        <defs>
          <filter id="opticalGlassWave" x="-15%" y="-15%" width="130%" height="130%">
            <feTurbulence
              type="sine"
              baseFrequency="0.004 0.008"
              numOctaves="2"
              seed="3"
              result="wave"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="wave"
              scale="22"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Curved Optical Glass Sheet Sweeping Across Viewport */}
      <div
        className="glass-refract-lens"
        style={{
          left: `${transition.x}px`,
          top: `${transition.y}px`,
          width: `${maxDiameter}px`,
          height: `${maxDiameter}px`,
        }}
      >
        <div className="glass-refract-rim" />
        <div className="glass-refract-sheen" />
      </div>
    </div>
  );
}
