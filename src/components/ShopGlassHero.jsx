import React from "react";
import { ShoppingBag, Search, Sparkles, LayoutGrid } from "lucide-react";

/**
 * macOS Glass Morphism Window Hero for Shop View
 * Matches uploaded reference (macOS traffic lights, frosted glass over glowing 3D orbs,
 * minimal top-right nav, stacked headline, bottom badges & utility icons).
 */
export default function ShopGlassHero({
  selectedCategory,
  onSelectCategory,
  totalItems,
  onOpenCart,
  onBackToLanding,
  onFocusSearch,
}) {
  const navCategories = ["All", "Electronics", "Accessories", "Lifestyle"];

  return (
    <section className="gm-stage" aria-label="crimsonMart Storefront">
      {/* Glowing 3D refractive orbs behind the frosted glass window */}
      <div className="gm-orb gm-orb--top" aria-hidden="true" />
      <div className="gm-orb gm-orb--left" aria-hidden="true" />
      <div className="gm-orb gm-orb--bottom" aria-hidden="true" />
      <div className="gm-orb gm-orb--right" aria-hidden="true" />

      <div className="gm-window">
        {/* macOS Window Titlebar */}
        <div className="gm-titlebar">
          <div className="gm-dots">
            <button
              type="button"
              className="gm-dot gm-dot--red"
              onClick={onBackToLanding}
              title="Back to Landing"
              aria-label="Back to Landing"
            />
            <span className="gm-dot gm-dot--yellow" aria-hidden="true" />
            <span className="gm-dot gm-dot--green" aria-hidden="true" />
          </div>
          <span className="gm-url">www.crimsonmart.in</span>
          <span className="gm-spacer" aria-hidden="true" />
        </div>

        {/* Frosted Window Body */}
        <div className="gm-body">
          <div className="gm-top-row">
            <div className="gm-brand-block">
              <h2 className="gm-heading">
                <span>crimson</span>
                <span>Mart</span>
              </h2>
              <p className="gm-sub">curated.</p>
            </div>

            <nav className="gm-nav" aria-label="Store categories">
              {navCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`gm-nav-link ${selectedCategory === cat ? "is-active" : ""}`}
                  onClick={() => onSelectCategory(cat)}
                >
                  {cat.toUpperCase()}
                </button>
              ))}
              <button
                type="button"
                className="gm-nav-link gm-nav-cart"
                onClick={onOpenCart}
              >
                CART ({totalItems})
              </button>
            </nav>
          </div>

          <div className="gm-bottom-row">
            <div className="gm-meta-left">
              <div className="gm-badges">
                <span className="gm-tag">INR ₹</span>
                <span className="gm-tag">3D UI</span>
              </div>
              <p className="gm-caption">
                Curated Drops &amp;
                <br />
                Liquid Glass Theme
              </p>
            </div>

            <div className="gm-icons-right">
              <button
                type="button"
                className="gm-icon-btn"
                onClick={onFocusSearch}
                title="Focus Search"
                aria-label="Focus Search"
              >
                <Search size={15} strokeWidth={1.8} />
              </button>
              <button
                type="button"
                className="gm-icon-btn"
                onClick={() => onSelectCategory("All")}
                title="View All Drops"
                aria-label="View All Drops"
              >
                <LayoutGrid size={15} strokeWidth={1.8} />
              </button>
              <button
                type="button"
                className="gm-icon-btn"
                onClick={() => onSelectCategory("Lifestyle")}
                title="Lifestyle Drops"
                aria-label="Lifestyle Drops"
              >
                <Sparkles size={15} strokeWidth={1.8} />
              </button>
              <button
                type="button"
                className="gm-icon-btn"
                onClick={onOpenCart}
                title={`Open Cart (${totalItems})`}
                aria-label="Open Cart"
              >
                <ShoppingBag size={15} strokeWidth={1.8} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
