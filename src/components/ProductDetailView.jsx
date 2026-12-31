/*
 * From Uiverse.io by zanina-yassine - https://uiverse.io/zanina-yassine/quiet-turkey-90
 * MIT License, Copyright (c) zanina-yassine (Yassine Zanina)
 */
import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  Zap,
} from "lucide-react";
import SkiperButton from "./SkiperButton";

export default function ProductDetailView({
  product,
  originRect,
  onClose,
  onAddToCart,
  onBuyNow,
  onSwitchProduct,
  allProducts,
}) {
  const [selectedColor, setSelectedColor] = useState(
    () => product.colors?.[0] || "Crimson Black"
  );
  const [selectedSize, setSelectedSize] = useState(
    () => product.sizes?.[0] || "Standard"
  );

  const discount = product.discountPercent || 15;
  const originalPrice = Math.round(product.price / (1 - discount / 100));
  const priceText = `₹${product.price.toLocaleString("en-IN")}`;
  const specsString = useMemo(
    () =>
      (product.specs || [])
        .map((sp) => `${sp.label}: ${sp.value}`)
        .join("  •  "),
    [product.specs]
  );

  // Sequential character count across: [name, price, description, specs]
  const totalChars =
    product.name.length +
    priceText.length +
    product.description.length +
    specsString.length;

  const [typedCount, setTypedCount] = useState(0);

  useEffect(() => {
    if (typedCount >= totalChars) return;
    const isNameOrPrice = typedCount < product.name.length + priceText.length;
    const step = isNameOrPrice ? 1 : 2;
    const baseDelay = isNameOrPrice ? 9 : 5;
    const jitter = Math.random() * 6;
    const timer = setTimeout(() => {
      setTypedCount((c) => Math.min(totalChars, c + step));
    }, baseDelay + jitter);
    return () => clearTimeout(timer);
  }, [typedCount, totalChars, product.name.length, priceText.length]);

  // Slice each section progressively
  const nameEnd = product.name.length;
  const priceEnd = nameEnd + priceText.length;
  const descEnd = priceEnd + product.description.length;

  const typedName = product.name.slice(0, Math.min(typedCount, nameEnd));
  const typedPrice =
    typedCount > nameEnd
      ? priceText.slice(0, Math.min(typedCount - nameEnd, priceText.length))
      : "";
  const typedDesc =
    typedCount > priceEnd
      ? product.description.slice(
          0,
          Math.min(typedCount - priceEnd, product.description.length)
        )
      : "";
  const typedSpecsCount = Math.max(0, typedCount - descEnd);

  const isTyping = typedCount < totalChars;
  const activeSection =
    typedCount < nameEnd
      ? "name"
      : typedCount < priceEnd
        ? "price"
        : typedCount < descEnd
          ? "desc"
          : isTyping
            ? "specs"
            : "done";

  const fromVars = useMemo(() => {
    if (!originRect) return {};
    const targetX = window.innerWidth * 0.26;
    const targetY = window.innerHeight * 0.48;
    const cardCenterX = originRect.left + originRect.width / 2;
    const cardCenterY = originRect.top + originRect.height / 2;
    return {
      "--pdp-from-x": `${(cardCenterX - targetX).toFixed(1)}px`,
      "--pdp-from-y": `${(cardCenterY - targetY).toFixed(1)}px`,
      "--pdp-from-scale": `${Math.max(0.35, originRect.width / 360).toFixed(2)}`,
    };
  }, [originRect]);

  const currentIdx = allProducts.findIndex((p) => p.id === product.id);
  const prevProduct =
    allProducts[(currentIdx - 1 + allProducts.length) % allProducts.length];
  const nextProduct = allProducts[(currentIdx + 1) % allProducts.length];

  const specSlices = useMemo(() => {
    let offset = 0;
    return (product.specs || []).map((sp) => {
      const fullLen = sp.label.length + 2 + sp.value.length + 5;
      const start = offset;
      offset += fullLen;
      const localTyped = Math.max(0, typedSpecsCount - start);
      const labelPart = sp.label.slice(0, Math.min(localTyped, sp.label.length));
      const valuePart =
        localTyped > sp.label.length + 2
          ? sp.value.slice(
              0,
              Math.min(localTyped - (sp.label.length + 2), sp.value.length)
            )
          : "";
      const isThisTyping =
        activeSection === "specs" &&
        typedSpecsCount >= start &&
        typedSpecsCount < start + fullLen;
      return { labelPart, valuePart, isThisTyping };
    });
  }, [product.specs, typedSpecsCount, activeSection]);

  return (
    <div
      className="pdp-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      onClick={onClose}
    >
      <div className="pdp-mac-window" onClick={(e) => e.stopPropagation()}>
        <div className="pdp-mac-titlebar">
          <div className="pc-dots">
            <button
              type="button"
              className="pc-dot pc-dot--red"
              style={{ border: "none", cursor: "pointer" }}
              onClick={onClose}
              aria-label="Close product view"
              title="Close"
            />
            <span className="pc-dot pc-dot--yellow" aria-hidden="true" />
            <span className="pc-dot pc-dot--green" aria-hidden="true" />
          </div>

          <span className="gm-url">
            www.crimsonmart.in/product/{product.id}
          </span>

          <div className="pdp-switch-btns">
            <SkiperButton
              variant="secondary"
              size="xs"
              onClick={onClose}
            >
              <ArrowLeft size={13} />
              <span>Back</span>
            </SkiperButton>
            <SkiperButton
              variant="secondary"
              size="xs"
              onClick={() => onSwitchProduct(prevProduct)}
            >
              <ChevronLeft size={13} />
              <span>Prev</span>
            </SkiperButton>
            <SkiperButton
              variant="secondary"
              size="xs"
              onClick={() => onSwitchProduct(nextProduct)}
            >
              <span>Next</span>
              <ChevronRight size={13} />
            </SkiperButton>
          </div>
        </div>

        <div className="pdp-grid pdp-mac-body">
        {/* Left: 3D Animated Product Image Stage */}
        <div className="pdp-media-col">
          <div className="pdp-3d-stage" style={fromVars}>
            <div className="pdp-3d-frame">
              {product.video ? (
                <video
                  src={product.video}
                  poster={product.image}
                  autoPlay
                  muted
                  playsInline
                  className="pdp-hero-img"
                  style={{ objectFit: "contain", background: "#ffffff" }}
                />
              ) : (
                <img
                  src={product.image}
                  alt={product.name}
                  className="pdp-hero-img"
                />
              )}
            </div>
            <div className="pdp-floor-shadow" />
          </div>
        </div>

        {/* Right: Typewriter Product Info */}
        <div className="pdp-info-col">
          <div className="pdp-info-card">
            <span className="pdp-cat-pill">{product.category}</span>

            <h1 className="pdp-title">
              {typedName}
              {activeSection === "name" && <span className="pdp-type-cursor" />}
            </h1>

            <div className="pdp-rating-line">
              <span className="pdp-stars">★ {product.rating || 4.8}</span>
            </div>

            <div className="pdp-price-line">
              <span className="pdp-price">
                {typedPrice}
                {activeSection === "price" && (
                  <span className="pdp-type-cursor" />
                )}
              </span>
              {typedCount >= priceEnd && (
                <>
                  <span className="pdp-old-price">
                    ₹{originalPrice.toLocaleString("en-IN")}
                  </span>
                  <span className="pdp-discount-pill">{discount}% OFF</span>
                </>
              )}
            </div>

            <p className="pdp-desc" style={{ minHeight: "3.2em" }}>
              {typedDesc}
              {activeSection === "desc" && <span className="pdp-type-cursor" />}
            </p>

            {/* Colors & Sizes (Always interactive immediately) */}
            <div className="pdp-options-grid">
              {product.colors && (
                <div>
                  <span className="pdp-opt-label">Color: {selectedColor}</span>
                  <div className="pdp-opt-pills">
                    {product.colors.map((c) => (
                      <SkiperButton
                        key={c}
                        variant={selectedColor === c ? "primary" : "secondary"}
                        size="xs"
                        onClick={() => setSelectedColor(c)}
                      >
                        {c}
                      </SkiperButton>
                    ))}
                  </div>
                </div>
              )}

              {product.sizes && (
                <div>
                  <span className="pdp-opt-label">Option: {selectedSize}</span>
                  <div className="pdp-opt-pills">
                    {product.sizes.map((s) => (
                      <SkiperButton
                        key={s}
                        variant={selectedSize === s ? "primary" : "secondary"}
                        size="xs"
                        onClick={() => setSelectedSize(s)}
                      >
                        {s}
                      </SkiperButton>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Specifications typed progressively */}
            {product.specs && (
              <div className="pdp-specs">
                {specSlices.map((sp, idx) => (
                  <div key={idx} className="pdp-spec-item">
                    <span>{sp.labelPart || "\u00A0"}</span>
                    <strong>
                      {sp.valuePart || "\u00A0"}
                      {sp.isThisTyping && <span className="pdp-type-cursor" />}
                    </strong>
                  </div>
                ))}
              </div>
            )}

            <div className="pdp-cta-row">
              <SkiperButton
                variant="secondary"
                size="lg"
                rounded="md"
                fullWidth
                onClick={() => onAddToCart(product)}
              >
                <ShoppingBag size={16} />
                <span>Add to Cart</span>
              </SkiperButton>
              <SkiperButton
                variant="primary"
                size="lg"
                rounded="md"
                fullWidth
                onClick={() => onBuyNow(product)}
              >
                <Zap size={16} />
                <span>Buy Now</span>
              </SkiperButton>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
