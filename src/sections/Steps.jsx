import { Link } from "react-router-dom";
import Reveal from "../motion/Reveal.jsx";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/steps.css";

export default function Steps() {
  const { t } = useLang();
  const s = t.steps;

  return (
    <section className="section steps">
      <div className="container">
        <div className="steps__head">
          <div className="section__head">
            <p className="eyebrow">{s.eyebrow}</p>
            <h2 className="section__title">{s.title}</h2>
          </div>
          <Link className="morelink steps__cta" to="/admissions">
            {s.cta}
            <i />
          </Link>
        </div>

        <ol className="steps__list">
          {s.items.map((item, index) => (
            <Reveal as="li" className="step" key={item.title} delay={index * 80}>
              <span className="step__num">{String(index + 1).padStart(2, "0")}</span>
              <strong>{item.title}</strong>
              <span className="step__line">{item.line}</span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
