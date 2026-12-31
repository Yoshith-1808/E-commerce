import React from "react";
import crystalFlowerLogo from "../assets/crystal-flower-logo.png";

/**
 * Signature Brand Lockup: Crystal Glass Flower Logo +
 * Flowing Script "Crimson" interlocking with bold uppercase "MART"
 * via a graceful swooshing monoline flourish.
 */
export default function BrandMark({ onClick, className = "", size = "md" }) {
  return (
    <button
      type="button"
      className={`brand-mark brand-mark--${size} ${className}`}
      onClick={onClick}
      aria-label="CrimsonMart home"
    >
      <span className="brand-mark__emblem">
        <img src={crystalFlowerLogo} alt="CrimsonMart crystal flower logo" />
      </span>
      <span className="brand-mark__wordmark">
        <span className="brand-mark__primary">Crimson</span>
        <span className="brand-mark__bold-wrap">
          <span className="brand-mark__secondary">MART</span>
          <svg
            className="brand-mark__swoosh"
            viewBox="0 0 120 18"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              className="brand-mark__swoosh-bg"
              d="M-6 9 C 24 14, 78 14, 108 5"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            <path
              className="brand-mark__swoosh-line"
              d="M-6 9 C 24 14, 78 14, 108 5"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle className="brand-mark__swoosh-dot" cx="108.5" cy="5" r="2" />
          </svg>
        </span>
      </span>
    </button>
  );
}
