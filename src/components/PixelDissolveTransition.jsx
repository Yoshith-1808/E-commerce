import { useEffect, useRef } from "react";

/**
 * Pixel Dissolve Theme Transition
 * Renders thousands of crisp square pixel blocks on a single GPU-friendly <canvas>
 * that cascade outward from the theme toggle button, dissolve the old theme,
 * flip data-theme underneath, and reassemble into the new theme.
 */
export default function PixelDissolveTransition({
  transition,
  onFlipTheme,
  onComplete,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!transition) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      onFlipTheme?.(transition.targetTheme);
      onComplete?.();
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      onFlipTheme?.(transition.targetTheme);
      onComplete?.();
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = window.innerWidth;
    const H = window.innerHeight;
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isToDark = transition.targetTheme === "dark";
    const cell = W < 640 ? 24 : 20;
    const cols = Math.ceil(W / cell);
    const rows = Math.ceil(H / cell);

    const ox = transition.x;
    const oy = transition.y;
    const maxDist = Math.max(
      1,
      Math.hypot(Math.max(ox, W - ox), Math.max(oy, H - oy))
    );

    // Palette shades for crisp digital pixel variation
    const darkShades = ["#0a0a0c", "#111014", "#181316", "#0e0e11"];
    const lightShades = ["#f4f7fb", "#edf2f8", "#f9fbfe", "#e9eef5"];
    const edgeGlowColor = isToDark
      ? "rgba(107, 28, 43, 0.9)"
      : "rgba(216, 199, 178, 0.95)";
    const sparkColor = isToDark
      ? "rgba(227, 212, 190, 0.45)"
      : "rgba(19, 35, 58, 0.35)";

    const pixels = [];
    for (let r = 0; r < rows; r++) {
      const cy = r * cell + cell * 0.5;
      for (let c = 0; c < cols; c++) {
        const cx = c * cell + cell * 0.5;
        const distNorm = Math.hypot(cx - ox, cy - oy) / maxDist;
        const jitter = (Math.random() - 0.5) * 0.24;
        const order = Math.max(0, Math.min(1, distNorm * 0.82 + 0.09 + jitter));
        const shades = isToDark ? darkShades : lightShades;
        pixels.push({
          x: c * cell,
          y: r * cell,
          cx,
          cy,
          delayIn: order * 430,
          delayOut: 610 + order * 430,
          color: shades[(Math.random() * shades.length) | 0],
          hasGlow: Math.random() < 0.14,
        });
      }
    }

    const inDuration = 190;
    const outDuration = 210;
    const flipAt = 600;
    const endAt = 1260;

    const start = performance.now();
    let flipped = false;
    let rafId = null;

    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
    const easeInCubic = (t) => t * t * t;

    const frame = (now) => {
      const elapsed = now - start;
      ctx.clearRect(0, 0, W, H);

      if (elapsed >= flipAt && !flipped) {
        flipped = true;
        onFlipTheme?.(transition.targetTheme);
      }

      for (let i = 0; i < pixels.length; i++) {
        const p = pixels[i];

        if (elapsed < flipAt) {
          // Phase 1: Pixels cascade in from toggle to dissolve the old theme
          const dt = elapsed - p.delayIn;
          if (dt <= 0) continue;
          const t = Math.min(1, dt / inDuration);
          const e = easeOutCubic(t);
          const size = cell * (0.35 + 0.65 * e) + 0.6;
          const half = size * 0.5;

          ctx.globalAlpha = Math.min(1, t * 1.4);
          if (t < 0.45 && p.hasGlow) {
            ctx.fillStyle = edgeGlowColor;
          } else if (t < 0.28) {
            ctx.fillStyle = sparkColor;
          } else {
            ctx.fillStyle = p.color;
          }
          ctx.fillRect(p.cx - half, p.cy - half, size, size);
        } else {
          // Phase 2: Pixels shrink & dissolve away in a wave, revealing new theme
          const dt = elapsed - p.delayOut;
          if (dt <= 0) {
            ctx.globalAlpha = 1;
            ctx.fillStyle = p.color;
            ctx.fillRect(p.x, p.y, cell + 0.6, cell + 0.6);
            continue;
          }
          const t = Math.min(1, dt / outDuration);
          if (t >= 1) continue;
          const e = easeInCubic(t);
          const size = cell * (1 - 0.85 * e) + 0.5;
          const half = size * 0.5;

          ctx.globalAlpha = 1 - e;
          ctx.fillStyle = t > 0.55 && p.hasGlow ? edgeGlowColor : p.color;
          ctx.fillRect(p.cx - half, p.cy - half, size, size);
        }
      }

      ctx.globalAlpha = 1;

      if (elapsed < endAt) {
        rafId = requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, W, H);
        onComplete?.();
      }
    };

    rafId = requestAnimationFrame(frame);
    return () => {
      if (rafId != null) cancelAnimationFrame(rafId);
    };
  }, [transition, onFlipTheme, onComplete]);

  if (!transition) return null;

  return (
    <canvas
      ref={canvasRef}
      className="ink-paper-canvas"
      aria-hidden="true"
    />
  );
}
