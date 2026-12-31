import React from "react";

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/**
 * Mechanical Odometer Number Counter
 * Rolls individual digits vertically with staggered timing and zero layout shift.
 */
export default function OdometerNumber({
  value,
  prefix = "",
  suffix = "",
  locale = "en-IN",
  className = "",
}) {
  const num = Number.isFinite(Number(value)) ? Number(value) : 0;
  const formatted =
    locale != null ? num.toLocaleString(locale) : String(num);
  const chars = formatted.split("");

  return (
    <span
      className={`odo-root ${className}`}
      aria-label={`${prefix}${formatted}${suffix}`}
    >
      {prefix && <span className="odo-static">{prefix}</span>}
      {chars.map((ch, idx) => {
        if (!/[0-9]/.test(ch)) {
          return (
            <span key={`sep-${idx}`} className="odo-static" aria-hidden="true">
              {ch}
            </span>
          );
        }
        const digit = Number(ch);
        // Right-to-left stagger feels crisp and mechanical
        const staggerMs = (chars.length - 1 - idx) * 42;
        return (
          <span
            key={`col-${chars.length - idx}`}
            className="odo-col"
            aria-hidden="true"
          >
            <span
              className="odo-reel"
              style={{
                transform: `translate3d(0, -${digit * 10}%, 0)`,
                transitionDelay: `${staggerMs}ms`,
              }}
            >
              {DIGITS.map((d) => (
                <span key={d} className="odo-digit">
                  {d}
                </span>
              ))}
            </span>
          </span>
        );
      })}
      {suffix && <span className="odo-static">{suffix}</span>}
    </span>
  );
}
