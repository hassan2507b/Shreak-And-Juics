import { Link } from "react-router-dom";
import { SHOP } from "../data/shop.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__in">
        <div>
          <strong>{SHOP.name}</strong>
          <p>{SHOP.address}</p>
          <p>Open daily, 7:00 AM to 11:00 PM</p>
        </div>
        <nav aria-label="Footer">
          <Link to="/menu">Menu</Link>
          <Link to="/feedback">Feedback</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </div>
      <p className="footer__copy">© {new Date().getFullYear()} Shrek Juice Centre. All rights reserved.</p>
    </footer>
  );
}
