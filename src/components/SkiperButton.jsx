import React from "react";
import "./skiper-ui.css";

/**
 * Reusable Skiper UI / Shadcn-inspired Button component.
 * Unifies hover lift, active press, focus rings, gradients, and sizing across the app.
 */
export default function SkiperButton({
  children,
  variant = "primary",
  size = "md",
  rounded = "pill",
  fullWidth = false,
  className = "",
  type = "button",
  ...props
}) {
  const classes = [
    "skiper-btn",
    `skiper-btn--${variant}`,
    `skiper-btn--${size}`,
    rounded === "md" ? "skiper-btn--rounded-md" : "",
    rounded === "lg" ? "skiper-btn--rounded-lg" : "",
    fullWidth ? "skiper-btn--full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
