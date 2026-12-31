import { useEffect, useRef, useState } from "react";
import { Flame } from "lucide-react";
import SkiperButton from "./SkiperButton";

export default function BurnableReceipt({ receipt, onDismiss }) {
  const [isBurning, setIsBurning] = useState(false);
  const [burnProgress, setBurnProgress] = useState(0);
  const canvasRef = useRef(null);
  const paperRef = useRef(null);

  useEffect(() => {
    if (!isBurning) return;

    const canvas = canvasRef.current;
    const paper = paperRef.current;
    if (!canvas || !paper) return;

    const ctx = canvas.getContext("2d");
    const rect = paper.getBoundingClientRect();
    canvas.width = rect.width + 120;
    canvas.height = rect.height + 160;

    const particles = [];
    const duration = 2700;
    const start = performance.now();
    let rafId = null;

    function spawnParticles(progress) {
      const originX = 60 + rect.width * (1 - progress * 0.95);
      const originY = 20 + rect.height * (1 - progress * 0.85);

      for (let i = 0; i < 6; i++) {
        const angle = Math.random() * Math.PI * 2;
        const spread = Math.random() * 55;
        const px = Math.max(60, Math.min(60 + rect.width, originX + Math.cos(angle) * spread));
        const py = Math.max(20, Math.min(20 + rect.height, originY + Math.sin(angle) * spread));

        const roll = Math.random();
        if (roll < 0.42) {
          // Glowing ember
          particles.push({
            x: px,
            y: py,
            vx: (Math.random() - 0.5) * 1.8,
            vy: -0.8 - Math.random() * 1.8,
            size: 1.5 + Math.random() * 2.5,
            alpha: 1,
            decay: 0.022 + Math.random() * 0.02,
            type: "ember",
          });
        } else if (roll < 0.82) {
          // Falling ash flake
          particles.push({
            x: px,
            y: py,
            vx: (Math.random() - 0.5) * 1.6,
            vy: 0.9 + Math.random() * 2.0,
            size: 2 + Math.random() * 4,
            alpha: 0.9,
            decay: 0.012 + Math.random() * 0.012,
            rot: Math.random() * Math.PI,
            vrot: (Math.random() - 0.5) * 0.12,
            type: "ash",
          });
        } else {
          // Soft smoke wisp
          particles.push({
            x: px,
            y: py,
            vx: (Math.random() - 0.5) * 0.9,
            vy: -1.1 - Math.random() * 1.2,
            size: 8 + Math.random() * 12,
            alpha: 0.22,
            decay: 0.008 + Math.random() * 0.008,
            type: "smoke",
          });
        }
      }
    }

    function tick(now) {
      const elapsed = now - start;
      const p = Math.min(1, elapsed / duration);
      setBurnProgress(p);

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (p < 0.88) {
        spawnParticles(p);
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.alpha -= pt.decay;

        if (pt.type === "ash") {
          pt.vx += (Math.random() - 0.5) * 0.15;
          pt.rot += pt.vrot;
        }

        if (pt.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, pt.alpha);
        if (pt.type === "ember") {
          ctx.fillStyle = Math.random() > 0.35 ? "#ff7b00" : "#ffd166";
          ctx.shadowColor = "#ff5500";
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (pt.type === "ash") {
          ctx.translate(pt.x, pt.y);
          ctx.rotate(pt.rot);
          ctx.fillStyle = "#27272a";
          ctx.fillRect(-pt.size / 2, -pt.size / 3, pt.size, pt.size * 0.65);
        } else {
          ctx.fillStyle = "rgba(120, 120, 130, 0.35)";
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (p < 1 || particles.length > 0) {
        rafId = requestAnimationFrame(tick);
      } else {
        onDismiss();
      }
    }

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isBurning, onDismiss]);

  if (!receipt) return null;

  const maskRadius = burnProgress * 155;
  const paperBurnStyle = isBurning
    ? {
        WebkitMaskImage: `radial-gradient(circle at 92% 92%, transparent ${Math.max(
          0,
          maskRadius - 6
        )}%, rgba(0,0,0,0.4) ${maskRadius}%, #000 ${maskRadius + 10}%)`,
        maskImage: `radial-gradient(circle at 92% 92%, transparent ${Math.max(
          0,
          maskRadius - 6
        )}%, rgba(0,0,0,0.4) ${maskRadius}%, #000 ${maskRadius + 10}%)`,
        filter: `sepia(${Math.min(1, burnProgress * 1.4)}) contrast(${
          1 + burnProgress * 0.45
        }) brightness(${Math.max(0.25, 1 - burnProgress * 0.7)})`,
        transform: `rotate(${burnProgress * -1.8}deg) scale(${
          1 - burnProgress * 0.04
        })`,
      }
    : undefined;

  return (
    <div className="burn-receipt-wrapper" role="dialog" aria-label="Purchase Receipt">
      {/* Dynamic Island-style Top Printer Slot */}
      <div className="burn-island-slot">
        <span className="burn-island-dot" />
        <span>crimsonMart • Receipt Printed</span>
      </div>

      <div className="burn-receipt-stage">
        <canvas ref={canvasRef} className="burn-particle-canvas" />

        <div
          ref={paperRef}
          className={`burn-receipt-paper ${isBurning ? "is-burning" : ""}`}
          style={paperBurnStyle}
        >
          {/* Subtle physical paper fold lines */}
          <div className="burn-fold burn-fold-1" />
          <div className="burn-fold burn-fold-2" />

          <div className="burn-paper-header">
            <h3>crimsonMart</h3>
            <span className="burn-paid-pill">{receipt.status}</span>
          </div>

          <div className="burn-meta">
            <div>
              <span>Transaction ID</span>
              <strong>{receipt.transactionId}</strong>
            </div>
            <div>
              <span>Date &amp; Time</span>
              <strong>
                {receipt.date} • {receipt.time}
              </strong>
            </div>
            <div>
              <span>Payment Method</span>
              <strong>{receipt.paymentMethod}</strong>
            </div>
          </div>

          <div className="burn-dashed-line" />

          <div className="burn-items">
            {receipt.items.map((item) => (
              <div key={item.id} className="burn-item-row">
                <span>
                  {item.quantity}× {item.name}
                </span>
                <span>
                  ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                </span>
              </div>
            ))}
          </div>

          <div className="burn-dashed-line" />

          <div className="burn-totals">
            <div className="burn-total-row">
              <span>Subtotal</span>
              <span>₹{receipt.subtotal.toLocaleString("en-IN")}</span>
            </div>
            <div className="burn-total-row">
              <span>Shipping</span>
              <span>
                {receipt.shipping === 0 ? "FREE" : `₹${receipt.shipping}`}
              </span>
            </div>
            <div className="burn-total-row">
              <span>Tax (8%)</span>
              <span>₹{receipt.tax.toLocaleString("en-IN")}</span>
            </div>
            {receipt.discount > 0 && (
              <div className="burn-total-row">
                <span>Promo Discount</span>
                <span>-₹{receipt.discount.toLocaleString("en-IN")}</span>
              </div>
            )}
            <div className="burn-total-grand">
              <span>Total Paid</span>
              <span>₹{receipt.total.toLocaleString("en-IN")}</span>
            </div>
          </div>

          <div className="burn-footer-row">
            <span className="burn-thank-you">Thank you for shopping!</span>
            <SkiperButton
              variant="dark"
              size="sm"
              rounded="md"
              disabled={isBurning}
              onClick={() => setIsBurning(true)}
            >
              <Flame size={14} />
              <span>{isBurning ? "Burning..." : "Dismiss"}</span>
            </SkiperButton>
          </div>

          {/* Corner Flame Ignition */}
          {isBurning && burnProgress < 0.9 && (
            <div
              className="burn-flame-origin"
              style={{
                transform: `scale(${0.7 + burnProgress * 1.9})`,
                opacity: Math.max(0, 1 - Math.max(0, burnProgress - 0.65) * 3),
              }}
            >
              <span className="flame-outer" />
              <span className="flame-mid" />
              <span className="flame-blue" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
