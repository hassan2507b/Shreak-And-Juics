import { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Menu as MenuIcon, X } from "lucide-react";

const LINKS = [
  ["/", "Home"],
  ["/menu", "Menu"],
  ["/about", "About"],
  ["/feedback", "Feedback"],
  ["/contact", "Contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="nav">
      <a className="skip" href="#main">Skip to content</a>
      <div className="nav__bar">
        <Link to="/" className="nav__brand">Shrek Juices</Link>
        <button
          className="nav__toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <MenuIcon size={22} />}
        </button>
        <nav className={`nav__links ${open ? "is-open" : ""}`} aria-label="Main">
          {LINKS.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"} className="nav__link">
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
