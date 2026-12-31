import React from "react";
import { ShoppingBag } from "lucide-react";

/**
 * Floating Iconly-inspired Cart Orb
 */
export default function IconlyNavbar({ totalItems, onOpenCart }) {
  return (
    <header className="iconly-nav-wrap" aria-label="Cart navigation">
      <div className="iconly-nav-cluster">
        <button
          type="button"
          className="iconly-cart-orb"
          onClick={onOpenCart}
          aria-label={`Open cart (${totalItems} items)`}
          title="Cart"
        >
          <ShoppingBag size={20} strokeWidth={2} />
          <span className="iconly-cart-label">Cart</span>
          {totalItems > 0 && (
            <span className="iconly-cart-badge">{totalItems}</span>
          )}
        </button>
      </div>
    </header>
  );
}
