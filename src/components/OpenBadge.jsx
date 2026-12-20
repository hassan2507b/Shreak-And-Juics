import { useEffect, useState } from "react";
import { isOpenNow } from "../data/shop.js";

export default function OpenBadge() {
  const [open, setOpen] = useState(isOpenNow());
  useEffect(() => {
    const t = setInterval(() => setOpen(isOpenNow()), 60000);
    return () => clearInterval(t);
  }, []);
  return (
    <span className={`badge ${open ? "badge--open" : ""}`}>
      <i aria-hidden="true" />
      {open ? "Open now, until 11 PM" : "Closed, opens at 7 AM"}
    </span>
  );
}
