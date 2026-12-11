import { Link } from "react-router-dom";
import Reveal from "../motion/Reveal.jsx";
import Parallax from "../motion/Parallax.jsx";
import { SCENES } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/approach.css";

export default function Approach() {
  const { t } = useLang();
  const a = t.approach;

  return (
    <section className="section approach">
      <div className="container approach__grid">
        <Reveal className="approach__photo photo">
          <Parallax shift={54}>
            <img src={SCENES.approach} alt="" loading="lazy" decoding="async" />
          </Parallax>
        </Reveal>

        <div className="approach__body">
          <p className="eyebrow">{a.eyebrow}</p>
          <h2 className="approach__title">{a.title}</h2>
          <ul className="approach__list">
            {a.items.map((item, index) => (
              <Reveal as="li" key={item} delay={index * 70}>
                <span className="approach__mark" aria-hidden="true" />
                <span>{item}</span>
              </Reveal>
            ))}
          </ul>
          <Link className="morelink approach__more" to="/day">
            {a.more}
            <i />
          </Link>
        </div>
      </div>
    </section>
  );
}
