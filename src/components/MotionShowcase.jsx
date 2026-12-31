import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import SkiperButton from "./SkiperButton";

const MARQUEE_PHRASES = [
  "DISCOVER MORE",
  "BEYOND ORDINARY",
  "DESIGNED TO STAND OUT",
  "THE ART OF EVERYDAY LIVING",
];

/**
 * Cohesive Motion-Design Showcase:
 * - Seamless Oversized Marquee
 * - Scroll-Revealed Text Mask with Live Product Image Fill
 * - Cursor-Following Image Trail Stage (Desktop only)
 * - Horizontal Scroll + Sticky Stack + Scroll Scrub Collection Track
 */
export default function MotionShowcase({ products, onOpenProduct, onShopNow }) {
  const maskSectionRef = useRef(null);
  const hScrollRef = useRef(null);
  const trailStageRef = useRef(null);
  const lastTrailRef = useRef({ x: 0, y: 0, idx: 0, t: 0 });
  const [trailItems, setTrailItems] = useState([]);

  // Scroll-scrubbed progress for Text Mask & Horizontal Sticky Stack
  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let rafId = null;

    const update = () => {
      const vh = window.innerHeight || 1;

      if (maskSectionRef.current) {
        const r = maskSectionRef.current.getBoundingClientRect();
        const p = Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height * 0.6)));
        maskSectionRef.current.style.setProperty("--tm-p", p.toFixed(4));
      }

      if (hScrollRef.current) {
        const r = hScrollRef.current.getBoundingClientRect();
        const scrollable = Math.max(1, r.height - vh);
        const p = Math.max(0, Math.min(1, -r.top / scrollable));
        hScrollRef.current.style.setProperty("--hs-p", p.toFixed(4));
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

  // Image Trail Handler (Desktop fine pointer only)
  const handleTrailMove = (e) => {
    if (e.pointerType && e.pointerType !== "mouse") return;
    const stage = trailStageRef.current;
    if (!stage || products.length === 0) return;

    const now = performance.now();
    const dx = e.clientX - lastTrailRef.current.x;
    const dy = e.clientY - lastTrailRef.current.y;
    const dist = Math.hypot(dx, dy);

    if (dist < 68 && now - lastTrailRef.current.t < 90) return;

    const rect = stage.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const idx = lastTrailRef.current.idx % products.length;
    const prod = products[idx];
    const id = `${now}-${idx}`;
    const rot = ((idx % 5) - 2) * 6;

    lastTrailRef.current = { x: e.clientX, y: e.clientY, idx: idx + 1, t: now };

    setTrailItems((prev) => [
      ...prev.slice(-7),
      { id, x, y, rot, image: prod.image, name: prod.name },
    ]);

    setTimeout(() => {
      setTrailItems((prev) => prev.filter((item) => item.id !== id));
    }, 900);
  };

  const featuredStrip = products.slice(0, 6);
  const maskBg = products[0]?.image || "";

  return (
    <div className="ms-root">
      {/* 1. Continuous Editorial Marquee */}
      <section className="ms-marquee" aria-label="Brand manifesto">
        <div className="ms-marquee-track">
          {[...MARQUEE_PHRASES, ...MARQUEE_PHRASES].map((phrase, i) => (
            <span key={i} className="ms-marquee-item">
              <span className="ms-marquee-text">{phrase}</span>
              <span className="ms-marquee-sep" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </div>
      </section>

      {/* 2. Text Mask Animation + Interactive Image Trail Stage */}
      <section
        ref={maskSectionRef}
        className="ms-mask-section"
        data-cursor="DISCOVER MORE"
      >
        <div
          ref={trailStageRef}
          className="ms-trail-stage"
          onPointerMove={handleTrailMove}
        >
          {/* Floating Cursor Image Trail Layer */}
          <div className="ms-trail-layer" aria-hidden="true">
            {trailItems.map((item) => (
              <div
                key={item.id}
                className="ms-trail-card"
                style={{
                  left: `${item.x}px`,
                  top: `${item.y}px`,
                  "--tr-rot": `${item.rot}deg`,
                }}
              >
                <img src={item.image} alt="" />
              </div>
            ))}
          </div>

          <span className="ms-eyebrow">Interactive Editorial • Move Cursor</span>
          <h2
            className="ms-mask-headline"
            style={{
              backgroundImage: maskBg
                ? `linear-gradient(125deg, rgba(19, 35, 58, 0.62), rgba(191, 168, 139, 0.52)), url(${maskBg})`
                : undefined,
            }}
          >
            CURATED
            <br />
            LUXURY
          </h2>
          <p className="ms-mask-sub">
            Glide your cursor across the canvas to reveal artifacts from our
            collection, framed in studio depth.
          </p>
        </div>
      </section>

      {/* 3. Horizontal Scroll + Sticky Stack + Scroll Scrub Track */}
      <section ref={hScrollRef} className="ms-hscroll-wrap">
        <div className="ms-hscroll-sticky">
          <div className="ms-hscroll-header">
            <div>
              <span className="ms-eyebrow">Scroll Gallery</span>
              <h2 className="ms-hscroll-title">
                Signature <em>Editions</em>
              </h2>
            </div>
            <SkiperButton
              variant="secondary"
              size="sm"
              onClick={() => onShopNow("All")}
            >
              <span>View All</span>
              <ArrowRight size={14} />
            </SkiperButton>
          </div>

          <div className="ms-hscroll-track">
            {featuredStrip.map((prod, idx) => (
              <article
                key={prod.id}
                className="ms-hcard pc-glass-window"
                data-cursor="VIEW PRODUCT"
                style={{ "--card-i": idx }}
                onClick={(e) => {
                  const img = e.currentTarget.querySelector("img");
                  const rect = img ? img.getBoundingClientRect() : null;
                  onOpenProduct(prod, rect);
                }}
              >
                <span className="pc-orb" aria-hidden="true" />
                <div className="pc-titlebar">
                  <div className="pc-dots" aria-hidden="true">
                    <span className="pc-dot pc-dot--red" />
                    <span className="pc-dot pc-dot--yellow" />
                    <span className="pc-dot pc-dot--green" />
                  </div>
                  <span className="pc-cat">{prod.category}</span>
                </div>
                <div className="ms-hcard-media">
                  {prod.video ? (
                    <video
                      src={prod.video}
                      poster={prod.image}
                      autoPlay
                      loop
                      muted
                      playsInline
                      style={{ width: "100%", height: "clamp(240px, 34vh, 330px)", objectFit: "contain", background: "#ffffff", display: "block", filter: "contrast(1.06)" }}
                    />
                  ) : (
                    <img src={prod.image} alt={prod.name} draggable="false" />
                  )}
                  <span className="ms-hcard-index">
                    0{idx + 1}
                  </span>
                </div>
                <div className="ms-hcard-info">
                  <h3>{prod.name}</h3>
                  <strong>₹{prod.price.toLocaleString("en-IN")}</strong>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
