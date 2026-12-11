import Reveal from "../motion/Reveal.jsx";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/reviews.css";

export default function Reviews() {
  const { t } = useLang();
  const r = t.reviews;

  return (
    <section className="section reviews">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow">{r.eyebrow}</p>
          <h2 className="section__title">{r.title}</h2>
        </div>

        <ul className="reviews__grid">
          {r.items.map((item, index) => (
            <Reveal as="li" className="review" key={item.name} delay={index * 80}>
              <p className="review__text">{item.text}</p>
              <div className="review__by">
                <strong>{item.name}</strong>
                <span>{item.role}</span>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
