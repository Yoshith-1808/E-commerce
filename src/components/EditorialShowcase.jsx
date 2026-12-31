import MotionShowcase from "./MotionShowcase";
import BrandMark from "./BrandMark";

const CURRENT_YEAR = new Date().getFullYear();

/**
 * Bottom Editorial Scroll Showcase & Footer
 * Preserves Marquee, Text Mask + Image Trail, Horizontal Sticky Stack, and Footer
 * without the individual product-category type blocks.
 */
export default function EditorialShowcase({
  products,
  onShopNow,
  onOpenProduct,
}) {
  return (
    <div className="ed-showcase">
      <MotionShowcase
        products={products}
        onOpenProduct={onOpenProduct}
        onShopNow={onShopNow}
      />

      <footer className="ed-footer">
        <div className="ed-footer-inner">
          <BrandMark
            size="sm"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          />
          <div className="ed-footer-links">
            <button type="button" onClick={() => onShopNow("All")}>
              All Drops
            </button>
            <button type="button" onClick={() => onShopNow("Electronics")}>
              Electronics
            </button>
            <button type="button" onClick={() => onShopNow("Accessories")}>
              Accessories
            </button>
            <button type="button" onClick={() => onShopNow("Lifestyle")}>
              Lifestyle
            </button>
          </div>
          <p className="ed-footer-copy">
            © {CURRENT_YEAR} CrimsonMART • Curated Luxury Storefront
          </p>
        </div>
      </footer>
    </div>
  );
}
