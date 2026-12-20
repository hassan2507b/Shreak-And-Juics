import { useEffect, useRef, useState } from "react";
import { X, MessageCircle } from "lucide-react";
import { rs } from "../data/menu.js";
import { waLink } from "../data/shop.js";

export default function ProductModal({ item, onClose }) {
  const [size, setSize] = useState("small");
  const closeRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const price = item[size];
  const message = `Hello! I'd like to order 1 ${size} ${item.name} (${rs(price)}).`;

  return (
    <div className="modal" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal__box" role="dialog" aria-modal="true" aria-labelledby="pm-title">
        <button ref={closeRef} className="modal__close" aria-label="Close" onClick={onClose}>
          <X size={20} />
        </button>
        <img src={item.image} alt={item.name} />
        <div className="modal__body">
          <h2 id="pm-title">{item.name}</h2>
          <div className="sizes" role="radiogroup" aria-label="Size">
            {["small", "large"].map((s) => (
              <button key={s} role="radio" aria-checked={size === s} className={size === s ? "is-on" : ""} onClick={() => setSize(s)}>
                <span>{s === "small" ? "Small" : "Large"}</span>
                <b>{rs(item[s])}</b>
              </button>
            ))}
          </div>
          <a className="btn btn--solid btn--block" href={waLink(message)} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={18} /> Order on WhatsApp · {rs(price)}
          </a>
        </div>
      </div>
    </div>
  );
}
