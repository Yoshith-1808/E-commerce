import { useEffect, useRef, useState } from "react";
import { Mic, X } from "lucide-react";

/**
 * Liquid Glass Spotlight Search Pill
 * Clean single search input without duplicate category bars.
 */
export default function SpotlightCommandBar({
  searchTerm,
  onSearchChange,
}) {
  const inputRef = useRef(null);
  const [isFocused, setIsFocused] = useState(false);
  const [micActive, setMicActive] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <section
      className="spotlight-shell"
      aria-label="Product search"
    >
      <div
        className={`spotlight-pill ${isFocused ? "spotlight-pill--focused" : ""}`}
        onClick={() => inputRef.current?.focus()}
      >
        <span
          className={`spotlight-cursor ${searchTerm ? "spotlight-cursor--hidden" : ""}`}
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          type="text"
          className="spotlight-input"
          placeholder="Search or Ask"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          aria-label="Search products"
        />

        <div className="spotlight-pill-actions">
          {searchTerm && (
            <button
              type="button"
              className="spotlight-icon-btn"
              onClick={(e) => {
                e.stopPropagation();
                onSearchChange("");
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
              title="Clear search"
            >
              <X size={16} strokeWidth={1.8} />
            </button>
          )}
          <button
            type="button"
            className={`spotlight-icon-btn ${micActive ? "spotlight-icon-btn--active" : ""}`}
            onClick={(e) => {
              e.stopPropagation();
              setMicActive((prev) => !prev);
            }}
            aria-label="Voice search toggle"
            title="Voice search"
          >
            <Mic size={18} strokeWidth={1.7} />
          </button>
        </div>
      </div>
    </section>
  );
}
