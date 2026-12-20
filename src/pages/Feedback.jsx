import { useState } from "react";
import { Send, Heart, Gift, Zap, Lightbulb, CheckCircle2 } from "lucide-react";

const RATINGS = [["☹️", "Poor"], ["😐", "Okay"], ["🙂", "Good"], ["😍", "Loved it"]];
const TYPES = ["Product", "Service", "Website", "Suggestion"];
const INFO = [
  [Heart, "We value your opinion", "Your feedback helps us improve juice quality, service and the overall experience."],
  [Gift, "Feedback rewards", "Submit feedback to get discount coupons and special offers."],
  [Zap, "Quick response", "We aim to respond to all feedback within 24 hours."],
  [Lightbulb, "Suggestions welcome", "Your ideas help us create new juices and improve our service."],
];
const EMPTY = { name: "", email: "", phone: "", type: "", rating: "", message: "", agree: false };

export default function Feedback() {
  const [f, setF] = useState(EMPTY);
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });

  const submit = (e) => {
    e.preventDefault();
    // TODO: send `f` to your backend (e.g. a Laravel API route) here.
    setSent(true);
    setF(EMPTY);
  };

  return (
    <div className="wrap section">
      <h1 className="page-title">Send us your feedback</h1>
      <div className="split">
        <div className="panel">
          {sent ? (
            <div className="success" role="status">
              <CheckCircle2 size={40} aria-hidden="true" />
              <h2>Thank you!</h2>
              <p>Your feedback has been submitted. Have a nice day.</p>
              <button className="btn btn--ghost" onClick={() => setSent(false)}>Send another</button>
            </div>
          ) : (
            <form onSubmit={submit}>
              <label className="field">Full name *<input className="input" required value={f.name} onChange={set("name")} placeholder="Your name" autoComplete="name" /></label>
              <label className="field">Email *<input className="input" type="email" required value={f.email} onChange={set("email")} placeholder="you@email.com" autoComplete="email" /></label>
              <label className="field">Phone<input className="input" type="tel" value={f.phone} onChange={set("phone")} placeholder="03xx xxxxxxx" autoComplete="tel" /></label>
              <label className="field">Feedback type *
                <select className="input" required value={f.type} onChange={set("type")}>
                  <option value="" disabled>Select a type</option>
                  {TYPES.map((t) => <option key={t}>{t}</option>)}
                </select>
              </label>
              <fieldset className="field">
                <legend>Rating *</legend>
                <div className="rating">
                  {RATINGS.map(([emoji, label]) => (
                    <label key={label} className="rating__opt">
                      <input type="radio" name="rating" required value={label} checked={f.rating === label} onChange={set("rating")} />
                      <span aria-hidden="true">{emoji}</span>
                      <small>{label}</small>
                    </label>
                  ))}
                </div>
              </fieldset>
              <label className="field">Your feedback *<textarea className="input" required rows={5} value={f.message} onChange={set("message")} /></label>
              <label className="check"><input type="checkbox" required checked={f.agree} onChange={set("agree")} /> I agree to the terms</label>
              <button className="btn btn--solid btn--block"><Send size={18} /> Submit feedback</button>
            </form>
          )}
        </div>
        <div className="panel panel--alt">
          <h2>Why your feedback matters</h2>
          {INFO.map(([Icon, title, text]) => (
            <div key={title} className="info">
              <h3><Icon size={20} aria-hidden="true" /> {title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
