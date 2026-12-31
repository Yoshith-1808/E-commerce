import React from "react";

/**
 * Segmented Liquid Glass Light / Dark Toggle
 * Matches the two-option frosted glass capsule with an inner sliding pill.
 */
export default function LiquidThemeToggle({
  theme = "light",
  onToggle,
  className = "",
}) {
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className={`liquid-seg-toggle ${isDark ? "is-dark" : "is-light"} ${className}`}
      onClick={(e) => onToggle?.(e)}
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
    >
      <span className="liquid-seg-glider" aria-hidden="true" />
      <span className={`liquid-seg-option ${!isDark ? "is-active" : ""}`}>
        Light
      </span>
      <span className={`liquid-seg-option ${isDark ? "is-active" : ""}`}>
        Dark
      </span>
    </button>
  );
}
