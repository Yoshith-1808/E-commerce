import React from "react";
import { LayoutGrid, Cpu, Watch, Sparkles } from "lucide-react";
import "./skiper-ui.css";

const CATEGORY_META = {
  All: { icon: LayoutGrid, hint: "View all drops" },
  Electronics: { icon: Cpu, hint: "Audio & tech" },
  Accessories: { icon: Watch, hint: "Carry & wearables" },
  Lifestyle: { icon: Sparkles, hint: "Everyday essentials" },
};

/**
 * Skiper43-inspired floating dock category selector with spring hover,
 * active pill elevation, and dynamic hover tooltips.
 */
export default function Skiper43CategoryDock({
  categories,
  selectedCategory,
  onSelectCategory,
  counts = {},
}) {
  return (
    <div
      className="skiper43-dock"
      role="tablist"
      aria-label="Product categories"
    >
      {categories.map((category) => {
        const meta = CATEGORY_META[category] || {
          icon: LayoutGrid,
          hint: category,
        };
        const Icon = meta.icon;
        const isActive = selectedCategory === category;
        const count = counts[category];

        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`skiper43-dock__item ${
              isActive ? "skiper43-dock__item--active" : ""
            }`}
            onClick={() => onSelectCategory(category)}
          >
            <span className="skiper43-dock__icon" aria-hidden="true">
              <Icon size={15} strokeWidth={2.2} />
            </span>
            <span>{category}</span>
            <span className="skiper43-dock__tooltip" role="tooltip">
              {typeof count === "number" ? `${count} items • ${meta.hint}` : meta.hint}
            </span>
          </button>
        );
      })}
    </div>
  );
}
