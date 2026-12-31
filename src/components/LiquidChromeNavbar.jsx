import { useEffect, useRef, useState } from "react";
import { Search, ShoppingBag, Settings, X } from "lucide-react";
import BrandMark from "./BrandMark";
import LiquidThemeToggle from "./LiquidThemeToggle";
import OdometerNumber from "./OdometerNumber";

/**
 * Single-row Liquid Chrome Navbar
 * Left:  [LOGO + BRAND NAME]
 * Right: [SEARCH (expandable)] [CART] [SETTINGS] [LIGHT/DARK TOGGLE]
 */
export default function LiquidChromeNavbar({
  searchTerm,
  onSearchChange,
  totalItems,
  onOpenCart,
  onOpenSettings,
  isSettingsActive,
  theme,
  onToggleTheme,
  onLogoClick,
}) {
  const [searchExpanded, setSearchExpanded] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (searchExpanded) {
      inputRef.current?.focus();
    }
  }, [searchExpanded]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchExpanded(true);
      }
      if (e.key === "Escape" && searchExpanded && !searchTerm) {
        setSearchExpanded(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [searchExpanded, searchTerm]);

  const isOpen = searchExpanded || Boolean(searchTerm);

  return (
    <header className="lc-navbar" aria-label="Main navigation">
      <div className="lc-navbar-inner">
        <div className="lc-nav-left">
          <BrandMark size="sm" onClick={onLogoClick} />
        </div>

        <div className="lc-nav-right">
          {/* Expandable Search */}
          <div className={`lc-search ${isOpen ? "is-open" : ""}`}>
            <button
              type="button"
              className="lc-icon-btn"
              onClick={() => {
                setSearchExpanded((prev) => !prev);
              }}
              aria-label="Search products"
              title="Search (⌘K)"
            >
              <Search size={17} strokeWidth={1.9} />
            </button>

            <input
              ref={inputRef}
              type="text"
              className="lc-search-input"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              onBlur={() => {
                if (!searchTerm) setSearchExpanded(false);
              }}
              aria-label="Search products"
            />

            {searchTerm && (
              <button
                type="button"
                className="lc-search-clear"
                onClick={() => {
                  onSearchChange("");
                  inputRef.current?.focus();
                }}
                aria-label="Clear search"
              >
                <X size={14} strokeWidth={2} />
              </button>
            )}
          </div>

          {/* Cart */}
          <button
            type="button"
            className="lc-icon-btn lc-cart-btn"
            onClick={onOpenCart}
            aria-label={`Open cart (${totalItems} items)`}
            title="Cart"
          >
            <ShoppingBag size={17} strokeWidth={1.9} />
            {totalItems > 0 && (
              <span className="lc-cart-badge">
                <OdometerNumber value={totalItems} locale={null} />
              </span>
            )}
          </button>

          {/* Settings */}
          <button
            type="button"
            className={`lc-icon-btn ${isSettingsActive ? "is-active" : ""}`}
            onClick={onOpenSettings}
            aria-label="Settings"
            aria-pressed={isSettingsActive}
            title="Settings"
          >
            <Settings size={17} strokeWidth={1.9} />
          </button>

          {/* Light / Dark Toggle */}
          <LiquidThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>
    </header>
  );
}
