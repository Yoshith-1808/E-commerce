import { useState } from "react";
import { CreditCard } from "lucide-react";
import SkiperButton from "./SkiperButton";
import OdometerNumber from "./OdometerNumber";

/*
 * From Uiverse.io by SSpisso - https://uiverse.io/SSpisso/kind-cobra-45
 * MIT License, Copyright (c) mi-series, mi-series (Md Mainul Islam Satabddo), SSpisso
 */
export default function PaperCheckoutCard({
  subtotal,
  paymentMethod,
  onPaymentMethodChange,
  onCheckout,
}) {
  const [promoCode, setPromoCode] = useState("");
  const [discountRate, setDiscountRate] = useState(0);
  const [promoMsg, setPromoMsg] = useState("");

  const shipping = subtotal === 0 || subtotal >= 2000 ? 0 : 99;
  const discount = Math.round(subtotal * discountRate);
  const tax = Math.round((subtotal - discount) * 0.08);
  const grandTotal = Math.max(0, subtotal - discount + shipping + tax);

  function handleApplyPromo(e) {
    e.preventDefault();
    const code = promoCode.trim().toUpperCase();
    if (!code) return;
    if (code === "CRIMSON10" || code === "SAVE10") {
      setDiscountRate(0.1);
      setPromoMsg("10% discount applied!");
    } else {
      setDiscountRate(0);
      setPromoMsg("Try CRIMSON10 for 10% off");
    }
  }

  return (
    <div className="uiverse-paper-container">
      <div className="uiverse-paper-card uiverse-paper-cart">
        <label className="uiverse-paper-title">CHECKOUT</label>
        <div className="uiverse-paper-steps">
          <div className="uiverse-paper-step">
            <div>
              <span>SHIPPING</span>
              <p>MG Road, Indiranagar 560038</p>
              <p>Bengaluru, India</p>
            </div>
            <hr />
            <div>
              <span>PAYMENT METHOD</span>
              <select
                className="uiverse-paper-select"
                value={paymentMethod}
                onChange={(e) => onPaymentMethodChange(e.target.value)}
                aria-label="Payment method"
              >
                <option value="UPI Instant">UPI Instant (GPay / PhonePe)</option>
                <option value="Crimson Card •••• 4243">
                  Visa / RuPay •••• 4243
                </option>
                <option value="Cash on Delivery">Cash on Delivery</option>
              </select>
            </div>
            <hr />
            <div className="uiverse-paper-promo">
              <span>HAVE A PROMO CODE?</span>
              <form className="uiverse-paper-form" onSubmit={handleApplyPromo}>
                <input
                  type="text"
                  placeholder="Enter Promo (CRIMSON10)"
                  className="uiverse-paper-input"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                />
                <SkiperButton type="submit" variant="dark" size="sm" rounded="md">
                  Apply
                </SkiperButton>
              </form>
              {promoMsg && <p className="uiverse-paper-promo-msg">{promoMsg}</p>}
            </div>
            <hr />
            <div className="uiverse-paper-payments">
              <span>PAYMENT</span>
              <div className="uiverse-paper-details">
                <span>Subtotal:</span>
                <span>₹{subtotal.toLocaleString("en-IN")}</span>
                <span>Shipping:</span>
                <span>{shipping === 0 ? "FREE" : `₹${shipping}`}</span>
                <span>Tax (8%):</span>
                <span>₹{tax.toLocaleString("en-IN")}</span>
                {discount > 0 && (
                  <>
                    <span>Promo (10%):</span>
                    <span>-₹{discount.toLocaleString("en-IN")}</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="uiverse-paper-card uiverse-paper-checkout">
        <div className="uiverse-paper-footer">
          <label className="uiverse-paper-price">
            <OdometerNumber value={grandTotal} prefix="₹" />
          </label>
          <SkiperButton
            variant="primary"
            size="md"
            rounded="md"
            onClick={() =>
              onCheckout({
                subtotal,
                shipping,
                tax,
                discount,
                total: grandTotal,
              })
            }
          >
            <CreditCard size={15} />
            <span>Checkout</span>
          </SkiperButton>
        </div>
      </div>
    </div>
  );
}
