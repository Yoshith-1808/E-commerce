/*
 * From Uiverse.io by Smit-Prajapati - https://uiverse.io/Smit-Prajapati/smart-liger-5
 * MIT License, Copyright (c) Smit-Prajapati (Smit Prajapati)
 */
import StarRatingRadio from "./StarRatingRadio";

export default function ProductCard3D({
  product,
  rating,
  onRate,
  onAddToCart,
}) {
  return (
    <div className="uiverse-3d-parent">
      <article className="uiverse-3d-card">
        <div className="uiverse-3d-logo">
          <span className="uiverse-3d-circle uiverse-3d-circle1" />
          <span className="uiverse-3d-circle uiverse-3d-circle2" />
          <span className="uiverse-3d-circle uiverse-3d-circle3" />
          <span className="uiverse-3d-circle uiverse-3d-circle4" />
          <span className="uiverse-3d-circle uiverse-3d-circle5">
            <span className="uiverse-3d-price-tag">
              ${product.price.toFixed(0)}
            </span>
          </span>
        </div>

        <div className="uiverse-3d-glass" />

        <div className="uiverse-3d-content">
          <div className="uiverse-3d-thumb-wrap">
            <img
              src={product.image}
              alt={product.name}
              className="uiverse-3d-thumb"
            />
          </div>
          <span className="uiverse-3d-category">{product.category}</span>
          <h2 className="uiverse-3d-title">{product.name}</h2>
          <div className="uiverse-3d-rating-wrap">
            <StarRatingRadio
              productId={product.id}
              value={rating}
              onChange={onRate}
            />
          </div>
        </div>

        <div className="uiverse-3d-bottom">
          <span className="uiverse-3d-full-price">
            ${product.price.toFixed(2)}
          </span>
          <button
            type="button"
            className="uiverse-3d-add-btn"
            onClick={() => onAddToCart(product)}
          >
            Add to Cart
            <svg
              className="uiverse-3d-svg"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        </div>
      </article>
    </div>
  );
}
