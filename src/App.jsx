import { useCallback, useEffect, useState } from "react";
import { Plus, Minus, Trash2, X } from "lucide-react";
import "./App.css";
import LandingHero from "./components/LandingHero";
import EditorialShowcase from "./components/EditorialShowcase";
import SkiperButton from "./components/SkiperButton";
import LiquidChromeNavbar from "./components/LiquidChromeNavbar";
import SettingsView from "./components/SettingsView";
import PaperCheckoutCard from "./components/PaperCheckoutCard";
import BurnableReceipt from "./components/BurnableReceipt";
import ProductDetailView from "./components/ProductDetailView";
import CartDynamicIsland from "./components/CartDynamicIsland";
import CurtainTransition from "./components/CurtainTransition";
import CustomCursorLabel from "./components/CustomCursorLabel";
import PixelDissolveTransition from "./components/PixelDissolveTransition";
import OdometerNumber from "./components/OdometerNumber";

const products = [
  {
    id: 1,
    name: "Apple iPhone 18 Pro Max (512GB, Black)",
    price: 134900,
    discountPercent: 12,
    rating: 4.9,
    category: "Electronics",
    image: "https://i.pinimg.com/736x/5d/94/dc/5d94dc4e49f970c50716b1f13ece928e.jpg",
    description:
      "Aerospace-grade titanium design, 6.9-inch ProMotion XDR display, A20 Pro chip, and triple 48MP cinema camera system.",
    colors: ["Obsidian Black", "Crimson Titanium", "Pure Silver"],
    sizes: ["256GB", "512GB", "1TB"],
    specs: [
      { label: "Display", value: "6.9\" OLED 120Hz" },
      { label: "Storage", value: "512GB NVMe" },
      { label: "Battery", value: "Up to 32 hrs" },
      { label: "Warranty", value: "1 Year Apple Care" },
    ],
    reviews: [
      { id: 1, author: "Aarav Sharma", initials: "AS", time: "2 days ago", text: "Camera clarity in low light is unreal. Battery easily lasts me a full day.", likes: 24 },
      { id: 2, author: "Neha Verma", initials: "NV", time: "5 days ago", text: "Fast delivery from crimsonMart and sealed genuine packaging.", likes: 11 },
    ],
  },
  {
    id: 2,
    name: "Nike Air Force Sneakers",
    price: 9499,
    discountPercent: 18,
    rating: 4.7,
    category: "Lifestyle",
    image: "https://i.pinimg.com/736x/de/e6/7e/dee67e610fed798d7de6521a19d329d4.jpg",
    description:
      "Iconic court silhouette crafted with crisp full-grain leather, encapsulated Air cushioning, and durable rubber outsole.",
    colors: ["Triple White", "Crimson Swoosh"],
    sizes: ["UK 7", "UK 8", "UK 9", "UK 10"],
    specs: [
      { label: "Upper", value: "Full-Grain Leather" },
      { label: "Sole", value: "Nike Air Cushion" },
      { label: "Fit", value: "True to Size" },
      { label: "Weight", value: "410g" },
    ],
    reviews: [
      { id: 1, author: "Rohan Mehta", initials: "RM", time: "1 day ago", text: "Super clean stitching and comfortable all-day cushioning.", likes: 18 },
    ],
  },
  {
    id: 3,
    name: "Signature Designer Edition",
    price: 6999,
    discountPercent: 20,
    rating: 4.8,
    category: "Lifestyle",
    image: "https://i.pinimg.com/736x/be/cf/27/becf27bb9f2241d023f6893e11e63dac.jpg",
    description:
      "Limited-run studio release featuring minimalist tailoring, precision finish, and everyday durability.",
    colors: ["Crisp White", "Crimson Accent"],
    sizes: ["Standard", "Collector Box"],
    specs: [
      { label: "Edition", value: "Limited 2026" },
      { label: "Material", value: "Premium Composite" },
      { label: "Finish", value: "Matte Satin" },
      { label: "Origin", value: "Studio Curated" },
    ],
    reviews: [
      { id: 1, author: "Kavya Nair", initials: "KN", time: "3 days ago", text: "Looks even better in person. Love the minimal aesthetic.", likes: 9 },
    ],
  },
  {
    id: 4,
    name: "Soonjet MacBook Pro 16\" Case (M4/M3/M2/M1)",
    price: 3299,
    discountPercent: 15,
    rating: 4.6,
    category: "Accessories",
    image: "https://i.pinimg.com/736x/65/80/dd/6580dd584b30dd4de0a4b4e9152f0c10.jpg",
    video: "/macbook-video.mp4",
    description:
      "Micro-etched matte polycarbonate shell engineered for zero-gap fit, heat dissipation vents, and scratch protection.",
    colors: ["Frosted Clear", "Matte Black"],
    sizes: ["14-inch", "16-inch"],
    specs: [
      { label: "Compatibility", value: "M1–M4 Pro/Max" },
      { label: "Thickness", value: "1.1mm Ultra-Slim" },
      { label: "Vents", value: "Precision Cut" },
      { label: "Extras", value: "Keyboard Cover" },
    ],
    reviews: [
      { id: 1, author: "Vikram Patel", initials: "VP", time: "4 days ago", text: "Snaps on tightly without blocking any Thunderbolt ports.", likes: 14 },
    ],
  },
  {
    id: 5,
    name: "Apple AirPods Max",
    price: 59900,
    discountPercent: 10,
    rating: 4.9,
    category: "Electronics",
    image: "https://i.pinimg.com/736x/1e/a1/bd/1ea1bd2d399469b6613cbcb0ece99394.jpg",
    description:
      "High-fidelity over-ear wireless headphones with Active Noise Cancellation, Spatial Audio, and anodized aluminum cups.",
    colors: ["Space Gray", "Silver", "Midnight"],
    sizes: ["USB-C Edition"],
    specs: [
      { label: "Audio", value: "40mm Dynamic Driver" },
      { label: "ANC", value: "Pro Active Cancelling" },
      { label: "Battery", value: "20 hrs Listening" },
      { label: "Connector", value: "USB-C" },
    ],
    reviews: [
      { id: 1, author: "Siddharth Rao", initials: "SR", time: "6 days ago", text: "Noise cancellation blocks out flights completely. Worth every rupee.", likes: 31 },
    ],
  },
  {
    id: 6,
    name: "Apple Watch Series",
    price: 41900,
    discountPercent: 12,
    rating: 4.8,
    category: "Electronics",
    image: "https://i.pinimg.com/736x/c3/71/65/c37165034b19c91377e972be7d299ec9.jpg",
    description:
      "Edge-to-edge Retina display with ECG, SpO2 monitoring, crash detection, and 50m water resistance.",
    colors: ["Midnight", "Starlight", "Crimson Sport"],
    sizes: ["41mm", "45mm"],
    specs: [
      { label: "Water Rating", value: "WR50 Swimproof" },
      { label: "Sensors", value: "ECG + Blood Oxygen" },
      { label: "Charging", value: "Fast Charge 0–80%" },
      { label: "Chip", value: "S10 SiP" },
    ],
    reviews: [
      { id: 1, author: "Ananya Iyer", initials: "AI", time: "1 week ago", text: "Tracks my runs accurately and looks sleek at the office.", likes: 16 },
    ],
  },
  {
    id: 11,
    name: "Studio Brand Collection Item",
    price: 4999,
    discountPercent: 15,
    rating: 4.7,
    category: "Lifestyle",
    image: "https://i.pinimg.com/736x/79/75/e3/7975e3160bc2abd7687ac18f71463fd6.jpg",
    description:
      "Curated studio design piece crafted for modern workspaces and minimalist setups.",
    colors: ["Pure White", "Charcoal"],
    sizes: ["Standard"],
    specs: [
      { label: "Design", value: "Minimalist Studio" },
      { label: "Packaging", value: "Gift Ready" },
      { label: "Quality", value: "QC Verified" },
      { label: "Shipping", value: "Free Express" },
    ],
    reviews: [
      { id: 1, author: "Devika Menon", initials: "DM", time: "3 days ago", text: "Clean packaging and great build quality.", likes: 7 },
    ],
  },
  {
    id: 12,
    name: "Classic Designer Sunglasses",
    price: 10499,
    discountPercent: 16,
    rating: 4.8,
    category: "Accessories",
    image: "https://i.pinimg.com/736x/fb/21/8a/fb218a63e1a9704e14753983dc368d10.jpg",
    description:
      "Polarized UV400 lenses set in lightweight acetate frames for glare-free outdoor clarity.",
    colors: ["Jet Black", "Tortoise"],
    sizes: ["Medium (52mm)", "Large (55mm)"],
    specs: [
      { label: "UV Filter", value: "100% UV400" },
      { label: "Lens", value: "Polarized Glass" },
      { label: "Frame", value: "Italian Acetate" },
      { label: "Case", value: "Hard Leatherette" },
    ],
    reviews: [
      { id: 1, author: "Karan Malhotra", initials: "KM", time: "2 days ago", text: "Zero glare while driving in afternoon sun. Super light frame.", likes: 13 },
    ],
  },
  {
    id: 13,
    name: "Men's Fresh Fragrance Cologne",
    price: 5499,
    discountPercent: 15,
    rating: 4.9,
    category: "Lifestyle",
    image: "https://i.pinimg.com/736x/b1/4b/17/b14b17afaa34f20f023c4727f1a3ceb7.jpg",
    description:
      "Crisp bergamot, cedarwood, and ambergris notes blended for an all-day signature trail.",
    colors: ["Eau de Parfum"],
    sizes: ["50ml", "100ml"],
    specs: [
      { label: "Top Note", value: "Calabrian Bergamot" },
      { label: "Base", value: "Cedar & Amber" },
      { label: "Longevity", value: "10–12 Hours" },
      { label: "Concentration", value: "20% EDP" },
    ],
    reviews: [
      { id: 1, author: "Arjun Kapoor", initials: "AK", time: "4 days ago", text: "Fresh, clean scent that lasts well past evening.", likes: 22 },
    ],
  },
  {
    id: 14,
    name: "Classic Leather Wallet",
    price: 3499,
    discountPercent: 20,
    rating: 4.7,
    category: "Accessories",
    image: "https://i.pinimg.com/736x/ad/4c/3e/ad4c3e3125dc244e7a362cd746a4fa3e.jpg",
    description:
      "Slim bifold wallet stitched from vegetable-tanned leather with RFID-blocking lining.",
    colors: ["Espresso Brown", "Obsidian"],
    sizes: ["6-Slot Slim"],
    specs: [
      { label: "Leather", value: "Full-Grain" },
      { label: "Protection", value: "RFID Shielded" },
      { label: "Slots", value: "6 Cards + Cash" },
      { label: "Profile", value: "9mm Slim" },
    ],
    reviews: [
      { id: 1, author: "Nikhil Joshi", initials: "NJ", time: "5 days ago", text: "Soft leather and fits front pockets effortlessly.", likes: 10 },
    ],
  },
  {
    id: 15,
    name: "Athletic Water Bottle",
    price: 1999,
    discountPercent: 12,
    rating: 4.8,
    category: "Lifestyle",
    image: "https://i.pinimg.com/736x/9b/b1/a9/9bb1a9624374cdeae8dbdcb85a1bcc2f.jpg",
    description:
      "Double-wall 18/8 stainless steel flask keeps water ice-cold for 24 hours during workouts.",
    colors: ["Matte Black", "Crimson Red"],
    sizes: ["750ml", "1 Litre"],
    specs: [
      { label: "Steel", value: "304 Food-Grade" },
      { label: "Cold", value: "24 Hours" },
      { label: "Cap", value: "Leakproof Chug" },
      { label: "BPA", value: "100% Free" },
    ],
    reviews: [
      { id: 1, author: "Priya Nair", initials: "PN", time: "2 days ago", text: "Zero condensation in my gym bag and keeps water cold all day.", likes: 15 },
    ],
  },
  {
    id: 16,
    name: "Batman Keychain",
    price: 899,
    discountPercent: 10,
    rating: 4.9,
    category: "Accessories",
    image: "https://i.pinimg.com/736x/10/75/99/1075995aa96f87289955a94cff2c712d.jpg",
    description:
      "Die-cast zinc alloy collector keychain with matte gunmetal finish and heavy-duty clasp.",
    colors: ["Gunmetal Black"],
    sizes: ["One Size"],
    specs: [
      { label: "Material", value: "Zinc Alloy" },
      { label: "Finish", value: "Matte Enamel" },
      { label: "Clasp", value: "Swivel Ring" },
      { label: "Weight", value: "42g" },
    ],
    reviews: [
      { id: 1, author: "Yash Desai", initials: "YD", time: "1 day ago", text: "Solid metal feel—way nicer than plastic keychains.", likes: 19 },
    ],
  },
];

function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof document !== "undefined") {
      return document.documentElement.getAttribute("data-theme") || "light";
    }
    return "light";
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("UPI Instant");
  const [page, setPage] = useState("landing");
  const [receipt, setReceipt] = useState(null);
  const [detailState, setDetailState] = useState(null);
  const [cartNotice, setCartNotice] = useState(null);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [curtainActive, setCurtainActive] = useState(false);
  const [pendingCategory, setPendingCategory] = useState(null);
  const [pixelTransition, setPixelTransition] = useState(null);

  const handlePixelFlip = useCallback((targetTheme) => {
    document.documentElement.setAttribute("data-theme", targetTheme);
    setTheme(targetTheme);
  }, []);

  const handlePixelComplete = useCallback(() => {
    setPixelTransition(null);
  }, []);

  const handleCurtainMidpoint = useCallback(() => {
    if (typeof pendingCategory === "string") {
      setSelectedCategory(pendingCategory);
    }
    setPage("shop");
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pendingCategory]);

  const handleCurtainComplete = useCallback(() => {
    setCurtainActive(false);
    setPendingCategory(null);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("crimsonmart-theme", theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = useCallback(
    (e) => {
      const targetTheme = theme === "dark" ? "light" : "dark";
      if (pixelTransition) return;

      let x = typeof window !== "undefined" ? window.innerWidth - 72 : 800;
      let y = 32;
      if (e?.currentTarget?.getBoundingClientRect) {
        const r = e.currentTarget.getBoundingClientRect();
        x = r.left + r.width / 2;
        y = r.top + r.height / 2;
      }

      setPixelTransition({ x, y, targetTheme });
    },
    [theme, pixelTransition]
  );

  function addToCart(product) {
    setOrderPlaced(false);
    if (notificationsEnabled) {
      setCartNotice({ product, eventId: Date.now() });
    }
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  }

  function updateQty(id, delta) {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeItem(id) {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  }

  function handleCheckout(summary) {
    const now = new Date();
    setReceipt({
      transactionId: `TXN-${Math.floor(10000000 + Math.random() * 90000000)}`,
      date: now.toLocaleDateString("en-IN"),
      time: now.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      paymentMethod,
      status: "PAID",
      items: cart,
      subtotal: summary?.subtotal ?? totalPrice,
      shipping: summary?.shipping ?? 0,
      tax: summary?.tax ?? 0,
      discount: summary?.discount ?? 0,
      total: summary?.total ?? totalPrice,
    });
    setCart([]);
    setIsCartOpen(false);
    setOrderPlaced(true);
  }

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="app">
      <div className="film-grain-overlay" aria-hidden="true" />
      <CustomCursorLabel />

      <PixelDissolveTransition
        transition={pixelTransition}
        onFlipTheme={handlePixelFlip}
        onComplete={handlePixelComplete}
      />

      <CurtainTransition
        active={curtainActive}
        onMidpoint={handleCurtainMidpoint}
        onComplete={handleCurtainComplete}
      />

      <CartDynamicIsland
        notification={cartNotice}
        totalItems={totalItems}
        onOpenCart={() => setIsCartOpen(true)}
        onDismiss={() => setCartNotice(null)}
      />

      <BurnableReceipt
        key={receipt?.transactionId || "none"}
        receipt={receipt}
        onDismiss={() => setReceipt(null)}
      />

      {page === "landing" ? (
        <>
          <LandingHero
            products={products}
            theme={theme}
            onToggleTheme={toggleTheme}
            onShopNow={(cat) => {
              if (curtainActive) return;
              setPendingCategory(typeof cat === "string" ? cat : null);
              setCurtainActive(true);
            }}
          />
          <EditorialShowcase
            products={products}
            onShopNow={(cat) => {
              if (curtainActive) return;
              setPendingCategory(typeof cat === "string" ? cat : null);
              setCurtainActive(true);
            }}
            onOpenProduct={(prod, rect) =>
              setDetailState({ product: prod, originRect: rect })
            }
          />
        </>
      ) : (
        <div className="shop-shell">
          <div className="shop-backdrop" aria-hidden="true" />

          <LiquidChromeNavbar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            totalItems={totalItems}
            onOpenCart={() => setIsCartOpen(true)}
            onOpenSettings={() =>
              setPage((prev) => (prev === "settings" ? "shop" : "settings"))
            }
            isSettingsActive={page === "settings"}
            theme={theme}
            onToggleTheme={toggleTheme}
            onLogoClick={() => setPage("landing")}
          />

          {/* Main Content */}
          <main id="catalog" className="container">
            {page === "settings" ? (
              <SettingsView
                theme={theme}
                onToggleTheme={toggleTheme}
                notificationsEnabled={notificationsEnabled}
                onToggleNotifications={() =>
                  setNotificationsEnabled((prev) => !prev)
                }
                onBackToShop={() => setPage("shop")}
              />
            ) : (
              <>
                {orderPlaced && (
                  <div className="order-msg">
                    Order placed successfully! Thank you for shopping with crimsonMart.
                  </div>
                )}

                <div className="catalog-bar">
                  <h1 className="section-title">
                    {selectedCategory === "All" ? "Curated Collection" : selectedCategory}
                  </h1>
                  <span className="catalog-sub">
                    <OdometerNumber value={filteredProducts.length} locale={null} />{" "}
                    {filteredProducts.length === 1 ? "product" : "products"} available
                  </span>
                </div>

                {filteredProducts.length === 0 ? (
                  <div className="spotlight-empty">
                    <p>No products match "{searchTerm}".</p>
                    <SkiperButton
                      variant="secondary"
                      size="sm"
                      onClick={() => {
                        setSearchTerm("");
                        setSelectedCategory("All");
                      }}
                    >
                      Reset filters
                    </SkiperButton>
                  </div>
                ) : (
                  <section className="product-grid">
                    {filteredProducts.map((product) => (
                      <article
                        key={product.id}
                        className="product-card pc-glass-window pc-tilt-card"
                        onMouseMove={(e) => {
                          const el = e.currentTarget;
                          const rect = el.getBoundingClientRect();
                          const px = (e.clientX - rect.left) / rect.width;
                          const py = (e.clientY - rect.top) / rect.height;
                          el.style.setProperty("--pc-rx", `${((0.5 - py) * 9).toFixed(2)}deg`);
                          el.style.setProperty("--pc-ry", `${((px - 0.5) * 10).toFixed(2)}deg`);
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.setProperty("--pc-rx", "0deg");
                          e.currentTarget.style.setProperty("--pc-ry", "0deg");
                        }}
                      >
                        <span className="pc-orb" aria-hidden="true" />
                        <div className="pc-titlebar">
                          <div className="pc-dots" aria-hidden="true">
                            <span className="pc-dot pc-dot--red" />
                            <span className="pc-dot pc-dot--yellow" />
                            <span className="pc-dot pc-dot--green" />
                          </div>
                          <span className="pc-cat">{product.category}</span>
                        </div>

                        <div className="pc-body">
                          <div
                            className="product-card__media"
                            data-cursor="VIEW PRODUCT"
                            onClick={(e) => {
                              const media = e.currentTarget.querySelector("img, video");
                              const rect = media ? media.getBoundingClientRect() : e.currentTarget.getBoundingClientRect();
                              setDetailState({ product, originRect: rect });
                            }}
                          >
                            {product.video ? (
                              <video
                                src={product.video}
                                poster={product.image}
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="product-card__video"
                              />
                            ) : (
                              <img src={product.image} alt={product.name} />
                            )}
                            {product.discountPercent > 0 && (
                              <span className="product-card__badge">-{product.discountPercent}%</span>
                            )}
                          </div>

                          <div className="product-card__meta">
                            <span className="pc-tag">INR ₹</span>
                            <span className="product-card__rating">★ {product.rating}</span>
                          </div>

                          <h2
                            className="product-name"
                            style={{ cursor: "pointer" }}
                            onClick={(e) => {
                              const img = e.currentTarget.closest(".product-card").querySelector("img");
                              const rect = img ? img.getBoundingClientRect() : null;
                              setDetailState({ product, originRect: rect });
                            }}
                          >
                            {product.name}
                          </h2>

                          <div className="product-card__footer">
                            <p className="price">₹{product.price.toLocaleString("en-IN")}</p>
                            <SkiperButton
                              variant="primary"
                              size="md"
                              rounded="md"
                              fullWidth
                              onClick={() => addToCart(product)}
                            >
                              <Plus size={15} />
                              <span>Add to Cart</span>
                            </SkiperButton>
                          </div>
                        </div>
                      </article>
                    ))}
                  </section>
                )}
              </>
            )}
          </main>
        </div>
      )}

      {/* Product Detail Showcase */}
      {detailState && (
        <ProductDetailView
          key={detailState.product.id}
          product={detailState.product}
          originRect={detailState.originRect}
          allProducts={products}
          onClose={() => setDetailState(null)}
          onSwitchProduct={(nextProd) =>
            setDetailState({ product: nextProd, originRect: null })
          }
          onAddToCart={(prod) => addToCart(prod)}
          onBuyNow={(prod) => {
            addToCart(prod);
            setDetailState(null);
            setIsCartOpen(true);
          }}
        />
      )}

      {/* Centered macOS Browser Window Cart */}
      {isCartOpen && (
        <div className="cart-overlay" onClick={() => setIsCartOpen(false)}>
          <aside
            className={`cart-drawer cart-mac-window ${cart.length === 0 ? "is-empty" : ""}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cart-mac-titlebar">
              <div className="pc-dots">
                <button
                  type="button"
                  className="pc-dot pc-dot--red"
                  style={{ border: "none", cursor: "pointer" }}
                  onClick={() => setIsCartOpen(false)}
                  aria-label="Close cart"
                  title="Close"
                />
                <span className="pc-dot pc-dot--yellow" aria-hidden="true" />
                <span className="pc-dot pc-dot--green" aria-hidden="true" />
              </div>
              <span className="gm-url">www.crimsonmart.in/cart</span>
              <SkiperButton
                variant="ghost"
                size="icon-sm"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close cart"
              >
                <X size={16} />
              </SkiperButton>
            </div>

            <div className="cart-mac-body">
              <div className="cart-mac-left">
                <div className="cart-header">
                  <h2>
                    Your Cart (<OdometerNumber value={totalItems} locale={null} />)
                  </h2>
                </div>

                <div className="cart-items">
                  {cart.length === 0 ? (
                    <div className="cart-empty-state">
                      <p>Your cart is empty.</p>
                      <SkiperButton
                        variant="secondary"
                        size="sm"
                        onClick={() => setIsCartOpen(false)}
                      >
                        Continue Shopping
                      </SkiperButton>
                    </div>
                  ) : (
                    cart.map((item) => (
                      <div key={item.id} className="cart-item">
                        <div>
                          <h4>{item.name}</h4>
                          <p>
                            <OdometerNumber value={item.price * item.quantity} prefix="₹" />
                          </p>
                        </div>

                        <div className="qty-box">
                          <SkiperButton
                            variant="secondary"
                            size="icon-sm"
                            rounded="md"
                            onClick={() => updateQty(item.id, -1)}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={13} />
                          </SkiperButton>
                          <span>
                            <OdometerNumber value={item.quantity} locale={null} />
                          </span>
                          <SkiperButton
                            variant="secondary"
                            size="icon-sm"
                            rounded="md"
                            onClick={() => updateQty(item.id, 1)}
                            aria-label="Increase quantity"
                          >
                            <Plus size={13} />
                          </SkiperButton>
                          <SkiperButton
                            variant="outline"
                            size="xs"
                            rounded="md"
                            onClick={() => removeItem(item.id)}
                          >
                            <Trash2 size={12} />
                            <span>Remove</span>
                          </SkiperButton>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {cart.length > 0 && (
                <div className="cart-paper-wrap">
                  <PaperCheckoutCard
                    subtotal={totalPrice}
                    paymentMethod={paymentMethod}
                    onPaymentMethodChange={setPaymentMethod}
                    onCheckout={handleCheckout}
                  />
                </div>
              )}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

export default App;
