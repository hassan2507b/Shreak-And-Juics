import { Apple, HeartPulse, Zap, Smile } from "lucide-react";

const WHY = [
  [Apple, "Fresh ingredients", "Only the freshest fruit and vegetables go into every juice and shake."],
  [HeartPulse, "Healthy and natural", "Packed with vitamins, nutrients and natural flavour."],
  [Zap, "Fast delivery", "Your favourite juices and shakes, delivered fresh and hassle-free."],
  [Smile, "Customer happiness", "We want every sip to be enjoyable and every customer to smile."],
];

export default function About() {
  return (
    <>
      <section className="wrap section prose">
        <h1 className="page-title">Our story</h1>
        <p>
          At <b>Shrek Juices</b>, our journey began with a simple idea: bring <b>fresh, healthy and delicious juices and shakes</b> to
          everyone in our community. We wanted a place where every sip tastes great and nourishes the body.
        </p>
        <p>
          Over the years we have built a menu of signature fruit juices, protein shakes and detox blends for every taste. Every
          ingredient is hand-picked, and every recipe is made with care. We are always exploring new combinations to keep your drink
          exciting.
        </p>
        <p>
          Our mission is simple: <b>freshness, health and happiness</b> in every cup. Whether you grab a juice on the go or enjoy a
          shake at home, we want it to feel like a boost for your day.
        </p>
      </section>

      <section className="section section--tint">
        <div className="wrap">
          <h2>Meet the team</h2>
          <div className="team">
            <img src="img/hassan.webp" alt="Muhammad Hassan" loading="lazy" />
            <h3>Muhammad Hassan</h3>
            <p>Frontend web developer</p>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <h2>Why choose Shrek Juices?</h2>
        <div className="grid grid--4">
          {WHY.map(([Icon, title, text]) => (
            <div key={title} className="why">
              <Icon size={28} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
