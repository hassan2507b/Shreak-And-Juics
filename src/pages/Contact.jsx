import { useState } from "react";
import { MapPin, Clock, MessageCircle, CheckCircle2 } from "lucide-react";
import OpenBadge from "../components/OpenBadge.jsx";
import { SHOP, waLink } from "../data/shop.js";

const EMPTY = { name: "", email: "", phone: "", message: "" };

export default function Contact() {
  const [f, setF] = useState(EMPTY);
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    // TODO: send `f` to your backend (e.g. a Laravel API route) here.
    setSent(true);
    setF(EMPTY);
  };

  return (
    <div className="wrap section">
      <h1 className="page-title">Let's connect</h1>
      <div className="grid grid--3">
        <div className="why">
          <MapPin size={28} aria-hidden="true" />
          <h3>Our location</h3>
          <p>{SHOP.address}</p>
        </div>
        <div className="why">
          <Clock size={28} aria-hidden="true" />
          <h3>Opening hours</h3>
          <p>Monday to Sunday, 7:00 AM to 11:00 PM</p>
          <OpenBadge />
        </div>
        <div className="why">
          <MessageCircle size={28} aria-hidden="true" />
          <h3>Order or ask on WhatsApp</h3>
          <a className="btn btn--solid" href={waLink("Hello! I want to contact you regarding Shrek Juices.")} target="_blank" rel="noopener noreferrer">Chat with us</a>
        </div>
      </div>

      <div className="split split--gap">
        <div className="panel">
          <h2>Send a message</h2>
          {sent ? (
            <div className="success" role="status">
              <CheckCircle2 size={40} aria-hidden="true" />
              <p>Thanks for getting in touch. We will reply soon.</p>
              <button className="btn btn--ghost" onClick={() => setSent(false)}>Send another</button>
            </div>
          ) : (
            <form onSubmit={submit}>
              <label className="field">Your name<input className="input" required value={f.name} onChange={set("name")} placeholder="Enter your name" autoComplete="name" /></label>
              <label className="field">Email<input className="input" type="email" required value={f.email} onChange={set("email")} placeholder="you@email.com" autoComplete="email" /></label>
              <label className="field">Phone<input className="input" type="tel" value={f.phone} onChange={set("phone")} placeholder="03xx xxxxxxx" autoComplete="tel" /></label>
              <label className="field">Message<textarea className="input" required rows={5} value={f.message} onChange={set("message")} placeholder="Write your message here" /></label>
              <button className="btn btn--solid btn--block">Send message</button>
            </form>
          )}
        </div>
        <div className="panel map">
          <iframe title="Shrek Juices on Google Maps" src={SHOP.mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </div>
    </div>
  );
}
