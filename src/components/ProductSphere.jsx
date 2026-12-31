import { useEffect, useRef, useState } from "react";

export default function ProductSphere({ products, onAddToCart, onBrowseStore }) {
  const stageRef = useRef(null);
  const rotRef = useRef({ x: -10, y: 0 });
  const velRef = useRef({ x: 0, y: 0.18 });
  const dragRef = useRef(null);
  const [rot, setRot] = useState({ x: -10, y: 0 });

  useEffect(() => {
    let rafId;
    function tick() {
      if (!dragRef.current) {
        rotRef.current.x += velRef.current.x;
        rotRef.current.y += velRef.current.y;
        // Dampen spin back toward gentle auto-rotation
        velRef.current.x *= 0.94;
        velRef.current.y = velRef.current.y * 0.95 + 0.18 * 0.05;
        setRot({ x: rotRef.current.x, y: rotRef.current.y });
      }
      rafId = requestAnimationFrame(tick);
    }
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  function onPointerDown(e) {
    dragRef.current = { x: e.clientX, y: e.clientY, moved: 0 };
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e) {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    dragRef.current.moved += Math.abs(dx) + Math.abs(dy);
    rotRef.current.y += dx * 0.35;
    rotRef.current.x = Math.max(-65, Math.min(65, rotRef.current.x - dy * 0.35));
    velRef.current = { x: -dy * 0.12, y: dx * 0.12 };
    dragRef.current.x = e.clientX;
    dragRef.current.y = e.clientY;
    setRot({ x: rotRef.current.x, y: rotRef.current.y });
  }

  function onPointerUp() {
    dragRef.current = null;
  }

  // Distribute products evenly on a 3D Fibonacci sphere
  const N = products.length;
  const radius = 250;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  return (
    <section className="sphere-hero">
      <div className="sphere-header">
        <span className="sphere-eyebrow">Interactive 3D Product Sphere</span>
        <h1 className="sphere-title">
          Spin the <em>crimsonMart</em> Globe
        </h1>
        <p className="sphere-sub">
          Drag to rotate the 3D sphere, tap any product to add it to your cart,
          or scroll down to browse the full catalog.
        </p>
      </div>

      <div
        ref={stageRef}
        className="sphere-stage"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div
          className="sphere-world"
          style={{
            transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
          }}
        >
          {products.map((product, i) => {
            const y = 1 - (i / Math.max(1, N - 1)) * 2;
            const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
            const theta = goldenAngle * i;
            const px = Math.cos(theta) * rAtY * radius;
            const py = y * (radius * 0.72);
            const pz = Math.sin(theta) * rAtY * radius;

            const rotY = (Math.atan2(px, pz) * 180) / Math.PI;
            const rotX = (-Math.asin(py / radius) * 180) / Math.PI;

            return (
              <div
                key={product.id}
                className="sphere-card"
                style={{
                  transform: `translate3d(${px}px, ${py}px, ${pz}px) rotateY(${rotY}deg) rotateX(${rotX}deg)`,
                }}
                onClick={() => {
                  if (!dragRef.current || dragRef.current.moved < 6) {
                    onAddToCart(product);
                  }
                }}
                title={`Add ${product.name} ($${product.price.toFixed(2)}) to Cart`}
              >
                <img src={product.image} alt={product.name} draggable="false" />
                <div className="sphere-card-info">
                  <span>{product.name}</span>
                  <strong>${product.price.toFixed(2)}</strong>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="sphere-footer">
        <button type="button" className="sphere-cta" onClick={onBrowseStore}>
          Browse Full Catalog ↓
        </button>
      </div>
    </section>
  );
}
