import { Link } from "react-router-dom";
import { Apple, HeartPulse, Zap, Smile } from "lucide-react";
import OpenBadge from "../components/OpenBadge.jsx";
import { MENU, rs } from "../data/menu.js";

const PICKS = ["juices-orange-juice", "shakes-mango-shake", "shakes-oreo-shake", "falooda-signature-falooda"]
  .map((id) => MENU.find((m) => m.id === id));

const WHY = [
  [Apple, "Fresh ingredients", "Only the freshest fruit and vegetables go into every glass."],
  [HeartPulse, "Healthy and natural", "Vitamins and real flavour, with nothing artificial."],
  [Zap, "Fast delivery", "Your order arrives cold, fresh and without a long wait."],
  [Smile, "Happy customers", "We want every sip to be one you enjoy."],
];

export default function Home() {
  return (
    <>
      <section className="hero" style={{ "--hero": "url(img/fruites.webp)" }}>
        <div className="wrap hero__in">
          <OpenBadge />
          <h1>Fresh juices and shakes, made while you wait.</h1>
          <p>Fruit pressed to order in Orangi Town, Karachi. Healthy, cold and fast.</p>
          <div className="hero__cta">
            <Link to="/menu" className="btn btn--solid">Order now</Link>
            <Link to="/contact" className="btn btn--ghost">Find the shop</Link>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <div className="section__head">
          <h2>Customer favourites</h2>
          <Link to="/menu" className="link">See the full menu</Link>
        </div>
        <div className="grid grid--4">
          {PICKS.map((p) => (
            <Link key={p.id} to="/menu" className="card card--link">
              <img src={p.image} alt={p.name} loading="lazy" />
              <h3>{p.name}</h3>
              <p>From {rs(p.small)}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="section section--tint">
        <div className="wrap">
          <h2>Why people choose Shrek Juices</h2>
          <div className="grid grid--4">
            {WHY.map(([Icon, title, text]) => (
              <div key={title} className="why">
                <Icon size={28} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
