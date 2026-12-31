import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import SkiperButton from "./SkiperButton";
import BrandMark from "./BrandMark";
import LiquidThemeToggle from "./LiquidThemeToggle";

export default function LandingHero({
  products,
  theme = "light",
  onToggleTheme,
  onShopNow,
}) {
  const wrapRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const cards = cardsRef.current.filter(Boolean);
    const N = cards.length;
    if (N === 0) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 820px)");
    const SPEED = 50;

    let offset = 0;
    let vel = 0;
    let drag = null;
    let lastT = null;
    let rafId = null;
    const startTime = performance.now();

    function rq(p, r) {
      let d = "";
      const n = p.length;
      for (let i = 0; i <= n; i++) {
        const c = p[i % n];
        const a = p[(i + n - 1) % n];
        const b = p[(i + 1) % n];
        const la = Math.hypot(a[0] - c[0], a[1] - c[1]);
        const lb = Math.hypot(b[0] - c[0], b[1] - c[1]);
        const k = Math.min(r, la / 2, lb / 2);
        const p1 = [c[0] + ((a[0] - c[0]) / la) * k, c[1] + ((a[1] - c[1]) / la) * k];
        const p2 = [c[0] + ((b[0] - c[0]) / lb) * k, c[1] + ((b[1] - c[1]) / lb) * k];
        d +=
          (i ? "L" : "M") +
          p1[0].toFixed(1) +
          " " +
          p1[1].toFixed(1) +
          "Q" +
          c[0].toFixed(1) +
          " " +
          c[1].toFixed(1) +
          " " +
          p2[0].toFixed(1) +
          " " +
          p2[1].toFixed(1);
      }
      return `path("${d}Z")`;
    }

    function frame(now) {
      const dt = lastT == null ? 0 : Math.max(0, Math.min(0.1, (now - lastT) / 1000));
      lastT = now;

      const R = wrap.getBoundingClientRect();
      const m = mobile.matches;
      const u = m ? R.width / 640 : R.width / 1440;
      const cx = R.width / 2;
      const span = 706 * u;

      if (!drag) {
        if (Math.abs(vel) > 1) {
          offset += vel * dt;
          vel *= Math.pow(0.05, dt);
        } else {
          vel = 0;
        }
      }

      const auto = reduce ? 0 : SPEED * u * ((now - startTime) / 1000);
      const s = offset + auto;
      const pitch = 196 * u;
      const L = pitch * N;
      const cy = m ? R.height / 2 : 687 * u;

      const H = (x) => {
        const q = Math.min(1.25, Math.abs(x - cx) / span);
        return (280 + 92 * Math.pow(q, 2.6)) * u;
      };

      for (let i = 0; i < N; i++) {
        const xl0 = (((i * pitch - s) % L) + L) % L - pitch * 2.5;
        const tt = xl0 - cx;
        const x = cx + tt * (1 + 0.083 * (tt / span) * (tt / span));
        const d = Math.min(1.2, Math.abs(x - cx) / span);

        const W = (170 + 48 * d * d) * u;
        const xl = x - W / 2;
        const xr = x + W / 2;
        const hl = H(xl);
        const hr = H(xr);
        const hm = Math.max(hl, hr);
        const yc = cy - 12 * d * d * u;

        const el = cards[i];
        el.style.width = `${W}px`;
        el.style.height = `${hm}px`;
        el.style.transform = `translate(${xl.toFixed(2)}px, ${(yc - hm / 2).toFixed(2)}px)`;
        el.style.clipPath = rq(
          [
            [0, (hm - hl) / 2],
            [W, (hm - hr) / 2],
            [W, (hm + hr) / 2],
            [0, (hm + hl) / 2],
          ],
          15 * u
        );
        el.style.setProperty("--pl", `${14 * u}px`);
        el.style.setProperty("--pb", `${(hm - Math.min(hl, hr)) / 2 + 14 * u}px`);
      }

      rafId = requestAnimationFrame(frame);
    }

    rafId = requestAnimationFrame(frame);

    function onPointerDown(e) {
      drag = { x: e.clientX, t: performance.now(), moved: 0 };
      vel = 0;
      wrap.setPointerCapture(e.pointerId);
      wrap.classList.add("dragging");
    }

    function onPointerMove(e) {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      const tt = performance.now();
      const dtt = Math.max(1, tt - drag.t);
      offset -= dx;
      vel = (-dx / dtt) * 1000;
      drag.x = e.clientX;
      drag.t = tt;
      drag.moved += Math.abs(dx);
    }

    function onPointerEnd() {
      if (!drag) return;
      wrap.classList.remove("dragging");
      drag = null;
    }

    wrap.addEventListener("pointerdown", onPointerDown);
    wrap.addEventListener("pointermove", onPointerMove);
    wrap.addEventListener("pointerup", onPointerEnd);
    wrap.addEventListener("pointercancel", onPointerEnd);

    // Entrance animations matching the reference
    if (!reduce && Element.prototype.animate) {
      const E = "cubic-bezier(.2,.8,.2,1)";
      const q = (sel) => document.querySelectorAll(sel);
      const go = (els, kf, o) => {
        [].forEach.call(els, (el, i) => {
          el.animate(kf, {
            duration: o.d,
            delay: o.at + i * (o.st || 0),
            easing: o.e || E,
            fill: "backwards",
          });
        });
      };
      go(q(".rm-logo,.rm-nav,.rm-login,.rm-signup"), [{ opacity: 0, transform: "translateY(-10px)" }, { opacity: 1, transform: "none" }], { d: 600, at: 80, st: 60 });
      go(q(".rm-badge"), [{ opacity: 0, transform: "translateY(10px) scale(.96)" }, { opacity: 1, transform: "none" }], { d: 600, at: 250 });
      go(q(".rm-title span"), [{ opacity: 0, transform: "translateY(28px)", filter: "blur(8px)" }, { opacity: 1, transform: "none", filter: "blur(0)" }], { d: 900, at: 380, st: 140 });
      go(q(".rm-sub"), [{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], { d: 700, at: 760 });
      go(q(".rm-cards"), [{ opacity: 0, translate: "0 50px" }, { opacity: 1, translate: "0 0" }], { d: 1000, at: 900, e: "cubic-bezier(.16,1,.3,1)" });
      go(q(".rm-cta"), [{ opacity: 0, transform: "translateY(14px) scale(.94)" }, { opacity: 1, transform: "none" }], { d: 700, at: 1450 });
      go(q(".rm-doodle path"), [{ strokeDasharray: "260", strokeDashoffset: "260" }, { strokeDasharray: "260", strokeDashoffset: "0" }], { d: 900, at: 1550, st: 60, e: "cubic-bezier(.6,0,.3,1)" });
      go(q(".rm-note"), [{ opacity: 0 }, { opacity: 1 }], { d: 600, at: 1650, st: 120 });
    }

    return () => {
      cancelAnimationFrame(rafId);
      wrap.removeEventListener("pointerdown", onPointerDown);
      wrap.removeEventListener("pointermove", onPointerMove);
      wrap.removeEventListener("pointerup", onPointerEnd);
      wrap.removeEventListener("pointercancel", onPointerEnd);
    };
  }, [products.length]);

  return (
    <section className="rm-stage">
      <div className="rm-frame">
        <BrandMark
          className="rm-logo"
          size="sm"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        />

        <LiquidThemeToggle
          theme={theme}
          onToggle={onToggleTheme}
          className="rm-theme-pill"
        />

        <p className="rm-badge">Trusted by 120,000+ shoppers</p>

        <h1 className="rm-title">
          <span>Elevate Everyday</span>
          <span>with Curated Drops</span>
        </h1>

        <p className="rm-sub">
          <span>Shop handpicked tech, streetwear &amp; essentials in our</span>{" "}
          <span>signature Crimson Red &amp; Crisp White store. Drag the</span>{" "}
          <span>carousel below or scroll to browse all items.</span>
        </p>

        <svg className="rm-doodle rm-d-tick" viewBox="0 0 40 26" aria-hidden="true">
          <path d="M2 30C7 21 13 12 21 1M14 32C19 23 25 13 34 2" />
        </svg>

        <p className="rm-note rm-elevate" aria-hidden="true">
          <span>Drag to</span>
          <span>browse</span>
        </p>
        <svg className="rm-doodle rm-d-elev" viewBox="0 0 130 70" aria-hidden="true">
          <path d="M4 6C52 2 112 8 118 30C123 47 106 60 88 66" />
          <path d="M95 54 87 67 102 70" />
        </svg>

        {/* Curved product carousel */}
        <div
          ref={wrapRef}
          className="rm-cards"
          aria-label="Featured products — drag to browse"
        >
          {products.slice(0, 10).map((product, i) => (
            <div
              key={product.id}
              ref={(el) => (cardsRef.current[i] = el)}
              className="rm-card rm-card--mac"
              data-cursor="VIEW DROP"
              onClick={onShopNow}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter") onShopNow();
              }}
            >
              <div className="pc-titlebar rm-card-titlebar">
                <div className="pc-dots" aria-hidden="true">
                  <span className="pc-dot pc-dot--red" />
                  <span className="pc-dot pc-dot--yellow" />
                  <span className="pc-dot pc-dot--green" />
                </div>
                <span className="pc-cat">{product.category}</span>
              </div>
              <div className="rm-card-media">
                {product.video ? (
                  <video
                    src={product.video}
                    poster={product.image}
                    autoPlay
                    loop
                    muted
                    playsInline
                    style={{ width: "100%", height: "100%", objectFit: "contain", background: "#ffffff", display: "block", filter: "contrast(1.06)" }}
                  />
                ) : (
                  <img src={product.image} alt={product.name} draggable="false" />
                )}
                <span className="rm-play">
                  <span>₹{product.price.toLocaleString("en-IN")}</span>
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="rm-cta">
          <SkiperButton
            variant="primary"
            size="lg"
            onClick={() => onShopNow()}
          >
            <span>Shop Now</span>
            <ArrowRight size={16} />
          </SkiperButton>
        </div>
        <svg className="rm-doodle rm-d-free" viewBox="0 0 56 34" aria-hidden="true">
          <path d="M3 4C10 18 26 28 50 22" />
          <path d="M40 13 51 22 40 30" />
        </svg>
        <p className="rm-note rm-free" aria-hidden="true">
          Free shipping
        </p>
      </div>
    </section>
  );
}
