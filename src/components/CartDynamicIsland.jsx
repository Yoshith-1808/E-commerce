/*
 * Inspired by Uiverse.io by uiverse-astronaut
 */
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import SkiperButton from "./SkiperButton";

export default function CartDynamicIsland({
  notification,
  totalItems,
  onOpenCart,
  onDismiss,
}) {
  // Phases: "pill" -> "expanded" -> "collapsing"
  const [phase, setPhase] = useState("pill");

  useEffect(() => {
    if (!notification) return;
    const tExpand = setTimeout(() => setPhase("expanded"), 240);
    const tCollapse = setTimeout(() => setPhase("collapsing"), 3400);
    const tDone = setTimeout(() => onDismiss(), 3850);

    return () => {
      clearTimeout(tExpand);
      clearTimeout(tCollapse);
      clearTimeout(tDone);
    };
  }, [notification, onDismiss]);

  if (!notification) return null;

  const { product } = notification;
  const isExpanded = phase === "expanded";

  return (
    <div
      className={`di-cart-wrap phase-${phase}`}
      role="status"
      aria-live="polite"
    >
      <div
        className={`di-cart-island ${isExpanded ? "is-expanded" : "is-pill"}`}
      >
        {!isExpanded ? (
          <div className="di-cart-pill-inner">
            <span className="di-cart-chartreuse-dot" />
            <span>
              {phase === "collapsing"
                ? `In Bag (${totalItems})`
                : "Adding to Bag..."}
            </span>
          </div>
        ) : (
          <div className="di-cart-expanded-inner">
            {/* Uiverse-astronaut inspired chartreuse rounded checkmark */}
            <div className="uiverse-astro-check" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="uiverse-astro-svg">
                <path
                  className="uiverse-astro-tick"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>

            <img
              src={product.image}
              alt={product.name}
              className="di-cart-thumb"
            />

            <div className="di-cart-text">
              <div className="di-cart-top-row">
                <span className="di-cart-title">ADDED TO CART</span>
                <span className="di-cart-count-pill">
                  Bag: {totalItems} {totalItems === 1 ? "item" : "items"}
                </span>
              </div>
              <strong className="di-cart-name">{product.name}</strong>
              <div className="di-cart-sub-row">
                <span className="di-cart-price">
                  ₹{product.price.toLocaleString("en-IN")}
                </span>
                <span className="di-cart-msg">• Your item is in the bag.</span>
              </div>
            </div>

            <div className="di-cart-actions">
              <SkiperButton
                variant="primary"
                size="xs"
                onClick={() => {
                  onDismiss();
                  onOpenCart();
                }}
              >
                Bag
              </SkiperButton>
              <SkiperButton
                variant="ghost"
                size="icon-sm"
                onClick={onDismiss}
                aria-label="Dismiss notification"
              >
                <X size={14} />
              </SkiperButton>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
