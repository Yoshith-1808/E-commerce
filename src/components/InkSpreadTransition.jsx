import { useEffect, useRef } from "react";

/**
 * Fluid Liquid Wave Theme Transition
 * An undulating, multi-layered liquid wave expands organically from the
 * clicked theme toggle button across the entire viewport, switches the
 * active theme underneath without flashing, and dissolves smoothly.
 */
export default function InkSpreadTransition({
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

    const tx = transition.x;
    const ty = transition.y;
    const maxRadius =
      Math.hypot(Math.max(tx, W - tx), Math.max(ty, H - ty)) * 1.18;

    const isToDark = transition.targetTheme === "dark";

    const drawWavePath = (baseR, timeSec, ampScale) => {
      const steps = 96;
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const theta = (i / steps) * Math.PI * 2;
        const wave1 = Math.sin(theta * 4 - timeSec * 5.2) * 20 * ampScale;
        const wave2 = Math.sin(theta * 7 + timeSec * 3.8) * 10 * ampScale;
        const wave3 = Math.cos(theta * 2 - timeSec * 2.4) * 16 * ampScale;
        const r = Math.max(0, baseR + wave1 + wave2 + wave3);
        const px = tx + Math.cos(theta) * r;
        const py = ty + Math.sin(theta) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    };

    const start = performance.now();
    const coverAt = 760;
    const endAt = 1160;
    let flipped = false;
    let rafId = null;

    const frame = (now) => {
      const elapsed = now - start;
      const timeSec = elapsed / 1000;
      ctx.clearRect(0, 0, W, H);

      if (elapsed >= coverAt && !flipped) {
        flipped = true;
        onFlipTheme?.(transition.targetTheme);
      }

      const fadeAlpha =
        elapsed < coverAt
          ? 1
          : Math.max(0, 1 - (elapsed - coverAt) / (endAt - coverAt));

      ctx.save();
      ctx.globalAlpha = fadeAlpha;

      if (flipped) {
        ctx.fillStyle = isToDark ? "#0a0a0c" : "#f4f7fb";
        ctx.fillRect(0, 0, W, H);
      } else {
        const p = Math.min(1, elapsed / coverAt);
        // Smooth fluid cubic-out expansion
        const eased = 1 - Math.pow(1 - p, 2.5);
        const currentR = maxRadius * eased;
        // Wave amplitude peaks mid-flight and settles smoothly
        const ampScale = Math.sin(p * Math.PI) * 1.15 + 0.15;

        // 1. Leading translucent liquid crest
        drawWavePath(currentR + 22, timeSec + 0.18, ampScale * 1.1);
        ctx.fillStyle = isToDark
          ? "rgba(107, 28, 43, 0.36)"
          : "rgba(216, 199, 178, 0.45)";
        ctx.fill();

        // 2. Main liquid wave body with soft radial gradient
        drawWavePath(currentR, timeSec, ampScale);
        const grad = ctx.createRadialGradient(
          tx,
          ty,
          Math.max(10, currentR * 0.15),
          tx,
          ty,
          Math.max(40, currentR)
        );
        if (isToDark) {
          grad.addColorStop(0, "#0a0a0c");
          grad.addColorStop(0.75, "#110c0e");
          grad.addColorStop(1, "#2a1017");
        } else {
          grad.addColorStop(0, "#f9fbfe");
          grad.addColorStop(0.78, "#f4f7fb");
          grad.addColorStop(1, "#e9dfd1");
        }
        ctx.fillStyle = grad;
        ctx.fill();

        // 3. Soft specular rim light along the crest
        ctx.lineWidth = 2;
        ctx.strokeStyle = isToDark
          ? "rgba(227, 212, 190, 0.32)"
          : "rgba(255, 255, 255, 0.78)";
        ctx.stroke();
      }

      ctx.restore();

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
