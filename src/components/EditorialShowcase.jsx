import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import SkiperButton from "./SkiperButton";
import BrandMark from "./BrandMark";
import MotionShowcase from "./MotionShowcase";

const CURRENT_YEAR = new Date().getFullYear();

/**
 * Interactive 3D Product Frame responding to cursor movement on desktop
 * with directional studio rim lighting and realistic contact shadow.
 */
function TiltProduct3D({ product, onClick, className = "" }) {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 14;
    const ry = (px - 0.5) * 16;
    el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
    el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
    el.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--gx", "50%");
    el.style.setProperty("--gy", "30%");
  };

  if (!product) return null;

  return (
    <div
      ref={ref}
      className={`ed-tilt-stage ${className}`}
      data-cursor="VIEW PRODUCT"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={(e) => {
        const img = e.currentTarget.querySelector("img");
        const rect = img ? img.getBoundingClientRect() : null;
        onClick?.(product, rect);
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter") onClick?.(product, null);
      }}
    >
      <div className="ed-tilt-card pc-glass-window">
        <span className="pc-orb" aria-hidden="true" />
        <div className="pc-titlebar">
          <div className="pc-dots" aria-hidden="true">
            <span className="pc-dot pc-dot--red" />
            <span className="pc-dot pc-dot--yellow" />
            <span className="pc-dot pc-dot--green" />
          </div>
          <span className="pc-cat">{product.category}</span>
        </div>
        <div className="ed-tilt-media">
          <img src={product.image} alt={product.name} draggable="false" />
          <span className="ed-tilt-sheen" aria-hidden="true" />
          <div className="ed-tilt-caption">
            <span>{product.name}</span>
            <strong>₹{product.price.toLocaleString("en-IN")}</strong>
          </div>
        </div>
      </div>
      <span className="ed-tilt-shadow" aria-hidden="true" />
    </div>
  );
}

/**
 * Editorial Color-Blocked Showcase Homepage Sections
 * Incorporates Color Blocking, Oversized Typography, Depth Layering,
 * 3D Product Rendering, Scroll Parallax, and Cinematic Lighting.
 */
export default function EditorialShowcase({
  products,
  onShopNow,
  onOpenProduct,
}) {
  const rootRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const root = rootRef.current;
    if (!root) return;
    const sections = Array.from(root.querySelectorAll(".ed-parallax-section"));
    let rafId = null;

    const update = () => {
      const vh = window.innerHeight || 1;
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        // normalized progress from -1 (below) to +1 (above)
        const progress = Math.max(
          -1.2,
          Math.min(1.2, (vh * 0.5 - (rect.top + rect.height * 0.5)) / vh)
        );
        sec.style.setProperty("--ed-p", progress.toFixed(4));
        if (rect.top < vh * 0.88 && rect.bottom > vh * 0.12) {
          sec.classList.add("is-inview");
        }
      }
      rafId = null;
    };

    const onScroll = () => {
      if (rafId == null) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId != null) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const electronicsHero =
    products.find((p) => p.category === "Electronics") || products[0];
  const accessoriesHero =
    products.find((p) => p.category === "Accessories") || products[1];
  const lifestyleItems = products
    .filter((p) => p.category === "Lifestyle")
    .slice(0, 3);

  return (
    <div ref={rootRef} className="ed-showcase">
      {/* Section 1: Color Block — Electronics (Bordeaux / Graphite Grey) */}
      <section className="ed-block ed-block--primary ed-parallax-section">
        <span className="ed-spotlight ed-spotlight--left" aria-hidden="true" />
        <div className="ed-slab ed-slab--accent-right" aria-hidden="true" />

        <div className="ed-inner ed-layout-asym-left">
          <div className="ed-copy-layer">
            <span className="ed-eyebrow">01 / Electronics</span>
            <h2 className="ed-giant-title">
              <span>DISCOVER</span>
              <span>THE</span>
              <em>UNEXPECTED</em>
            </h2>
            <p className="ed-lead">
              Precision-engineered devices framed in architectural studio light.
              Interact with the showcase or step directly into the collection.
            </p>
            <div className="ed-actions">
              <SkiperButton
                variant="secondary"
                size="lg"
                onClick={() => onShopNow("Electronics")}
              >
                <span>Explore Electronics</span>
                <ArrowRight size={16} />
              </SkiperButton>
            </div>
          </div>

          <div className="ed-product-layer">
            <TiltProduct3D
              product={electronicsHero}
              onClick={onOpenProduct}
              className="ed-float-slow"
            />
          </div>
        </div>
      </section>

      {/* Section 2: Color Block — Accessories (Deep Forest Green / Deep Black) */}
      <section className="ed-block ed-block--secondary ed-parallax-section">
        <span className="ed-spotlight ed-spotlight--right" aria-hidden="true" />
        <div className="ed-slab ed-slab--accent-left" aria-hidden="true" />

        <div className="ed-inner ed-layout-asym-right">
          <div className="ed-product-layer">
            <TiltProduct3D
              product={accessoriesHero}
              onClick={onOpenProduct}
              className="ed-float-alt"
            />
          </div>

          <div className="ed-copy-layer">
            <span className="ed-eyebrow">02 / Accessories</span>
            <h2 className="ed-giant-title">
              <span>DESIGNED</span>
              <span>TO STAND</span>
              <em>OUT</em>
            </h2>
            <p className="ed-lead">
              Tactile silhouettes and refined finishes sculpted for everyday
              presence. Every detail balanced between form and utility.
            </p>
            <div className="ed-actions">
              <SkiperButton
                variant="secondary"
                size="lg"
                onClick={() => onShopNow("Accessories")}
              >
                <span>Explore Accessories</span>
                <ArrowRight size={16} />
              </SkiperButton>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Color Block — Lifestyle (Warm Cream / Graphite Spotlight) */}
      <section className="ed-block ed-block--surface ed-parallax-section">
        <span className="ed-spotlight ed-spotlight--center" aria-hidden="true" />

        <div className="ed-inner ed-layout-center">
          <span className="ed-eyebrow">03 / Lifestyle</span>
          <h2 className="ed-giant-title ed-giant-title--center">
            <span>BEYOND</span> <em>ORDINARY</em>
          </h2>

          <div className="ed-trio-stage">
            {lifestyleItems.map((item, idx) => (
              <TiltProduct3D
                key={item.id}
                product={item}
                onClick={onOpenProduct}
                className={`ed-trio-item ed-trio-item--${idx}`}
              />
            ))}
          </div>

          <div className="ed-actions ed-actions--center">
            <SkiperButton
              variant="primary"
              size="lg"
              data-cursor="EXPLORE"
              onClick={() => onShopNow("All")}
            >
              <span>Enter the Showroom</span>
              <ArrowRight size={16} />
            </SkiperButton>
          </div>
        </div>
      </section>

      {/* Motion-Design Showcase: Marquee, Text Mask, Image Trail, Horizontal Sticky Stack */}
      <MotionShowcase
        products={products}
        onOpenProduct={onOpenProduct}
        onShopNow={onShopNow}
      />

      {/* Refined Editorial Footer */}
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
