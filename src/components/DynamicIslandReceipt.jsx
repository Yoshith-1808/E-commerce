import { useEffect, useState } from "react";

/*
 * From Uiverse.io by dexter-st - https://uiverse.io/dexter-st/slippery-bird-76
 * MIT License, Copyright (c) dexter-st
 */
export default function DynamicIslandReceipt({ receipt, onDismiss }) {
  // Phases: "pill" -> "printing" -> "printed" -> "collapsed"
  const [phase, setPhase] = useState("pill");
  const [pinned, setPinned] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!receipt) return;
    const t1 = setTimeout(() => setPhase("printing"), 480);
    const t2 = setTimeout(() => setPhase("printed"), 1350);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [receipt]);

  // Smoothly collapse back into the Dynamic Island pill after a few seconds
  useEffect(() => {
    if (phase !== "printed" || pinned) return;
    const t3 = setTimeout(() => setPhase("collapsed"), 6000);
    return () => clearTimeout(t3);
  }, [phase, pinned]);

  if (!receipt) return null;

  function buildReceiptText() {
    const lines = [
      "crimsonMart — OFFICIAL RECEIPT",
      "--------------------------------",
      `Transaction ID : ${receipt.transactionId}`,
      `Date           : ${receipt.date}`,
      `Time           : ${receipt.time}`,
      `Payment Method : ${receipt.paymentMethod}`,
      `Status         : ${receipt.status}`,
      "--------------------------------",
      ...receipt.items.map(
        (item) =>
          `${item.quantity}x ${item.name} - $${(item.price * item.quantity).toFixed(2)}`
      ),
      "--------------------------------",
      `TOTAL PAID     : $${receipt.amountPaid.toFixed(2)}`,
      "Thank you for shopping with crimsonMart!",
    ];
    return lines.join("\n");
  }

  function handleDownload() {
    const blob = new Blob([buildReceiptText()], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `crimsonMart-${receipt.transactionId}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleShare() {
    const text = buildReceiptText();
    if (navigator.share) {
      try {
        await navigator.share({
          title: `crimsonMart Receipt ${receipt.transactionId}`,
          text,
        });
        return;
      } catch {
        // Fallback to clipboard if share is cancelled
      }
    }
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard errors in restricted contexts
    }
  }

  const isExpanded = phase === "printing" || phase === "printed";

  return (
    <div
      className={`di-wrapper phase-${phase}`}
      role="status"
      aria-live="polite"
      onMouseEnter={() => {
        if (phase === "printed") setPinned(true);
      }}
    >
      {/* Dynamic Island Pill / Printer Head */}
      <div
        className={`di-island ${isExpanded ? "is-expanded" : "is-compact"}`}
        onClick={() => {
          if (phase === "collapsed") {
            setPinned(true);
            setPhase("printed");
          }
        }}
      >
        {phase === "pill" && (
          <div className="di-pill-content">
            <span className="di-dot-spinner" />
            <span>Authorizing {receipt.paymentMethod}...</span>
          </div>
        )}

        {isExpanded && (
          <div className="di-header-content">
            <div className="di-success-badge">
              <svg
                className="di-check-svg"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <circle className="di-check-circle" cx="12" cy="12" r="10" />
                <path className="di-check-mark" d="M7.5 12.5l3 3 6-6.5" />
              </svg>
              <div>
                <strong>Payment Successful</strong>
                <span>
                  {phase === "printing"
                    ? "Printing holographic ticket..."
                    : "Receipt printed"}
                </span>
              </div>
            </div>
            <button
              type="button"
              className="di-close-x"
              onClick={(e) => {
                e.stopPropagation();
                onDismiss();
              }}
              aria-label="Close receipt"
            >
              ✕
            </button>
          </div>
        )}

        {phase === "collapsed" && (
          <div className="di-pill-content is-clickable">
            <span className="di-paid-dot" />
            <span>
              Paid ${receipt.amountPaid.toFixed(2)} • Tap to view ticket
            </span>
          </div>
        )}

        {isExpanded && <div className="di-printer-slot" />}
      </div>

      {/* Holographic Ticket Printing Out of Dynamic Island */}
      {isExpanded && (
        <div className={`di-receipt-mask ${phase}`}>
          <div className="uiverse-holo-stage">
            <div className="uiverse-holo-card">
              <div className="uiverse-holo-notes">♪♪♪♪♪</div>
              <div className="uiverse-holo-notes">♪♪♪♪</div>
              <div className="uiverse-holo-notes">♪♪♪♪♪</div>

              <div className="uiverse-holo-header">
                RECEIPT
                <div className="uiverse-holo-symbol">✁</div>
              </div>

              <div className="uiverse-holo-body">
                <div className="uiverse-holo-em">crimsonMart • {receipt.status}</div>
                <div className="uiverse-holo-line">
                  <strong>{receipt.transactionId}</strong>
                </div>
                <div className="uiverse-holo-line">
                  {receipt.date} • {receipt.time}
                </div>
                <div className="uiverse-holo-line">{receipt.paymentMethod}</div>
                <div className="uiverse-holo-items">
                  {receipt.items.slice(0, 3).map((item) => (
                    <div key={item.id} className="uiverse-holo-item-row">
                      <span>
                        {item.quantity}× {item.name}
                      </span>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                  {receipt.items.length > 3 && (
                    <div className="uiverse-holo-more">
                      +{receipt.items.length - 3} more item(s)
                    </div>
                  )}
                </div>
              </div>

              <div className="uiverse-holo-footer">
                <div className="uiverse-holo-number">
                  Paid{" "}
                  <span className="uiverse-holo-bold">
                    ${receipt.amountPaid.toFixed(2)}
                  </span>
                </div>
                <div className="uiverse-holo-barcode" />
              </div>

              <div className="uiverse-holo-bg uiverse-holo-holographic" />
              <svg className="uiverse-holo-filter" aria-hidden="true">
                <filter id="uiverse-holo-bump">
                  <feTurbulence
                    result="noise"
                    numOctaves="3"
                    baseFrequency="0.7"
                    type="fractalNoise"
                  />
                  <feSpecularLighting
                    in="noise"
                    result="specular"
                    lightingColor="#fffffc"
                    specularExponent="25"
                    specularConstant="0.8"
                    surfaceScale="0.15"
                  >
                    <fePointLight z="210" y="100" x="100" />
                  </feSpecularLighting>
                  <feComposite
                    result="noise2"
                    operator="in"
                    in="specular"
                    in2="SourceGraphic"
                  />
                  <feBlend
                    mode="screen"
                    in2="noise2"
                    in="SourceGraphic"
                  />
                </filter>
              </svg>
            </div>

            <div className="di-actions uiverse-holo-actions">
              <button
                type="button"
                className="di-act-btn"
                onClick={() => setPinned(true)}
              >
                {pinned ? "✓ Viewing" : "View"}
              </button>
              <button
                type="button"
                className="di-act-btn"
                onClick={handleDownload}
              >
                Download
              </button>
              <button type="button" className="di-act-btn" onClick={handleShare}>
                {copied ? "Copied!" : "Share"}
              </button>
              <button
                type="button"
                className="di-act-btn di-collapse-btn"
                onClick={() => {
                  setPinned(false);
                  setPhase("collapsed");
                }}
              >
                Minimize
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
