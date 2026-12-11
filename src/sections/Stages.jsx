import { Link } from "react-router-dom";
import Reveal from "../motion/Reveal.jsx";
import { STAGE_PHOTO } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/stages.css";

export default function Stages() {
  const { t } = useLang();
  const s = t.stages;

  return (
    <section className="section stages" id="stages">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow">{s.eyebrow}</p>
          <h2 className="section__title">{s.title}</h2>
          <p className="section__line">{s.note}</p>
        </div>

        <ul className="stages__grid">
          {s.items.map((stage, index) => (
            <Reveal as="li" className="stage-card" key={stage.slug} delay={index * 90}>
              <Link to={`/stages/${stage.slug}`} className="stage-card__link">
                <span className="stage-card__photo photo">
                  <img src={STAGE_PHOTO[stage.slug]} alt="" loading="lazy" decoding="async" />
                  <span className="stage-card__age">{stage.age}</span>
                </span>
                <span className="stage-card__body">
                  <strong>{stage.name}</strong>
                  <span>{stage.line}</span>
                </span>
                <span className="stage-card__more">
                  <i />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
