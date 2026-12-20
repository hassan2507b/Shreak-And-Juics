import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import Carousel from "../components/Carousel.jsx";
import ProductModal from "../components/ProductModal.jsx";
import { CATEGORIES, MENU, SLIDES, rs } from "../data/menu.js";

export default function Menu() {
  const [tab, setTab] = useState("all");
  const [q, setQ] = useState("");
  const [item, setItem] = useState(null);

  const groups = useMemo(() => {
    const term = q.trim().toLowerCase();
    return CATEGORIES.filter((c) => tab === "all" || tab === c.id)
      .map((c) => ({
        ...c,
        items: MENU.filter((m) => m.category === c.id && m.name.toLowerCase().includes(term)),
      }))
      .filter((g) => g.items.length);
  }, [tab, q]);

  return (
    <>
      <Carousel slides={SLIDES} />
      <div className="wrap section">
        <h1 className="page-title">Our menu</h1>
        <div className="toolbar">
          <div className="tabs" role="tablist" aria-label="Categories">
            {[{ id: "all", label: "All" }, ...CATEGORIES].map((c) => (
              <button key={c.id} role="tab" aria-selected={tab === c.id} className={tab === c.id ? "is-on" : ""} onClick={() => setTab(c.id)}>
                {c.label}
              </button>
            ))}
          </div>
          <label className="search">
            <Search size={18} aria-hidden="true" />
            <input type="search" placeholder="Search drinks" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search drinks" />
          </label>
        </div>

        {groups.length === 0 && <p className="empty">No drinks match "{q}". Try a different name.</p>}

        {groups.map((g) => (
          <section key={g.id} className="group">
            <h2>{g.label}</h2>
            <p className="group__blurb">{g.blurb}</p>
            <div className="grid grid--4">
              {g.items.map((m) => (
                <article key={m.id} className="card">
                  <img src={m.image} alt={m.name} loading="lazy" />
                  <h3>{m.name}</h3>
                  <p className="prices">
                    <span>Small {rs(m.small)}</span>
                    <span>Large {rs(m.large)}</span>
                  </p>
                  <button className="btn btn--solid btn--block" onClick={() => setItem(m)}>Buy now</button>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
      {item && <ProductModal item={item} onClose={() => setItem(null)} />}
    </>
  );
}
