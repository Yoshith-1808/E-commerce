/*
 * From Uiverse.io by chase2k25 - https://uiverse.io/chase2k25/slimy-chipmunk-97
 * MIT License, Copyright (c) chase2k25 (chandu.exe)
 */
export default function GlassCategoryRadio({
  categories,
  selectedCategory,
  onSelectCategory,
}) {
  const activeIndex = Math.max(0, categories.indexOf(selectedCategory));

  return (
    <div
      className="uiverse-glass-radio-group"
      role="radiogroup"
      aria-label="Product categories"
    >
      {categories.map((cat) => {
        const inputId = `uiverse-glass-${cat.toLowerCase()}`;
        return (
          <div key={cat} className="uiverse-glass-option">
            <input
              type="radio"
              name="crimsonmart-category"
              id={inputId}
              checked={selectedCategory === cat}
              onChange={() => onSelectCategory(cat)}
            />
            <label htmlFor={inputId}>{cat}</label>
          </div>
        );
      })}

      <div
        className={`uiverse-glass-glider glider-pos-${activeIndex}`}
        style={{
          width: `calc(100% / ${categories.length})`,
          transform: `translateX(${activeIndex * 100}%)`,
        }}
      />
    </div>
  );
}
