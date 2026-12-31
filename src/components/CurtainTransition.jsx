import { useEffect, useRef } from "react";

/**
 * Ultra-Realistic Silk Curtain Reveal Transition
 * Renders two pleated satin/silk curtains on a GPU-accelerated <canvas> with
 * traveling fabric waves, dynamic pleat compression, and real-time satin
 * specular lighting as they part from the center to reveal the Shop page.
 */
export default function CurtainTransition({ active, onMidpoint, onComplete }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      onMidpoint?.();
      onComplete?.();
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) {
      onMidpoint?.();
      onComplete?.();
      return;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      onMidpoint?.();
      onComplete?.();
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = window.innerWidth;
    const H = window.innerHeight;
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isDark =
      typeof document !== "undefined" &&
      document.documentElement.getAttribute("data-theme") === "dark";

    // Plain luxury silk palette matched to active theme
    const palette = isDark
      ? {
          main: "#581624",        // Plain Deep Burgundy silk
          edge: "#47111c",        // Subtle darker hem edge
          sheen: "rgba(227, 212, 190, 0.16)",
          hem: "rgba(227, 212, 190, 0.28)",
        }
      : {
          main: "#ece3d6",        // Plain Warm Beige / Champagne silk
          edge: "#dfd2c0",        // Subtle softer hem edge
          sheen: "rgba(255, 255, 255, 0.34)",
          hem: "rgba(19, 35, 58, 0.18)",
        };

    const easeInOutQuart = (t) =>
      t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;

    const start = performance.now();
    const switchAt = 180;
    const openStart = 180;
    const openEnd = 1320;
    const totalEnd = 1540;
    let switched = false;
    let rafId = null;

    const drawCurtainSide = (side, openProgress, elapsedSec) => {
      const halfW = W * 0.5 + 16;
      const rows = 24;

      const getEdgeX = (v) => {
        const lagFactor =
          Math.sin(v * Math.PI * 0.85) * 0.13 * Math.sin(openProgress * Math.PI);
        const ripple =
          Math.sin(v * 6.4 - elapsedSec * 5.2) *
          14 *
          Math.sin(openProgress * Math.PI);
        const localOpen = Math.max(0, Math.min(1.06, openProgress - lagFactor));
        const currentSpan = halfW * (1 - localOpen * 0.96);

        return side === -1
          ? currentSpan + ripple
          : W - currentSpan - ripple;
      };

      // Smooth continuous plain silk curtain shape
      ctx.beginPath();
      if (side === -1) {
        ctx.moveTo(0, 0);
        for (let r = 0; r <= rows; r++) {
          const v = r / rows;
          ctx.lineTo(getEdgeX(v), v * H);
        }
        ctx.lineTo(0, H);
      } else {
        ctx.moveTo(W, 0);
        for (let r = 0; r <= rows; r++) {
          const v = r / rows;
          ctx.lineTo(getEdgeX(v), v * H);
        }
        ctx.lineTo(W, H);
      }
      ctx.closePath();

      // Subtle smooth silk gradient + soft traveling satin sheen
      const grad =
        side === -1
          ? ctx.createLinearGradient(0, 0, halfW, 0)
          : ctx.createLinearGradient(W - halfW, 0, W, 0);
      const sheenPos = Math.max(0.15, Math.min(0.85, 0.35 + openProgress * 0.45));
      if (side === -1) {
        grad.addColorStop(0, palette.main);
        grad.addColorStop(sheenPos, palette.main);
        grad.addColorStop(Math.min(0.96, sheenPos + 0.14), palette.edge);
        grad.addColorStop(1, palette.main);
      } else {
        grad.addColorStop(0, palette.main);
        grad.addColorStop(Math.max(0.04, 1 - sheenPos - 0.14), palette.edge);
        grad.addColorStop(1 - sheenPos, palette.main);
        grad.addColorStop(1, palette.main);
      }

      ctx.save();
      ctx.shadowColor = isDark ? "rgba(0,0,0,0.72)" : "rgba(19,35,58,0.24)";
      ctx.shadowBlur = 28;
      ctx.shadowOffsetX = side === -1 ? 12 : -12;
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();

      // Soft translucent satin reflection across the plain silk
      ctx.save();
      ctx.clip();
      const sheenGrad =
        side === -1
          ? ctx.createLinearGradient(0, 0, halfW * 0.9, H * 0.3)
          : ctx.createLinearGradient(W, 0, W - halfW * 0.9, H * 0.3);
      sheenGrad.addColorStop(0, "transparent");
      sheenGrad.addColorStop(0.45, palette.sheen);
      sheenGrad.addColorStop(0.75, "transparent");
      ctx.fillStyle = sheenGrad;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();

      // Delicate inner hem edge
      ctx.beginPath();
      for (let r = 0; r <= rows; r++) {
        const v = r / rows;
        const x = getEdgeX(v);
        if (r === 0) ctx.moveTo(x, v * H);
        else ctx.lineTo(x, v * H);
      }
      ctx.strokeStyle = palette.hem;
      ctx.lineWidth = 1.4;
      ctx.stroke();
    };

    const frame = (now) => {
      const elapsed = now - start;
      const elapsedSec = elapsed / 1000;
      ctx.clearRect(0, 0, W, H);

      if (elapsed >= switchAt && !switched) {
        switched = true;
        onMidpoint?.();
      }

      const rawOpen =
        elapsed <= openStart
          ? 0
          : Math.min(1, (elapsed - openStart) / (openEnd - openStart));
      const openProgress = easeInOutQuart(rawOpen);

      const fadeAlpha =
        elapsed <= openEnd
          ? 1
          : Math.max(0, 1 - (elapsed - openEnd) / (totalEnd - openEnd));

      ctx.save();
      ctx.globalAlpha = fadeAlpha;
      drawCurtainSide(-1, openProgress, elapsedSec);
      drawCurtainSide(1, openProgress, elapsedSec);
      ctx.restore();

      if (elapsed < totalEnd) {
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
  }, [active, onMidpoint, onComplete]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      className="silk-curtain-canvas"
      aria-hidden="true"
    />
  );
}
