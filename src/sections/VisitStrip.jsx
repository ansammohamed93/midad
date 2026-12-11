import Contacts from "../components/Contacts.jsx";
import Reveal from "../motion/Reveal.jsx";
import { site } from "../content/site.js";
import { SCENES } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/visit-strip.css";

export default function VisitStrip() {
  const { t } = useLang();
  const v = t.visit;

  return (
    <section className="section visit">
      <div className="container visit__grid">
        <Reveal className="visit__body">
          <p className="eyebrow">{v.eyebrow}</p>
          <h2 className="visit__title">{v.title}</h2>
          <p className="visit__address">{v.address}</p>
          <ul className="visit__hours">
            {v.hours.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <div className="visit__actions">
            <a className="btn btn--ink" href={site.visit} target="_blank" rel="noreferrer">
              {v.cta}
            </a>
            <a className="btn btn--ghost" href={site.map} target="_blank" rel="noreferrer">
              {v.map}
            </a>
          </div>
          <Contacts className="visit__contacts" />
        </Reveal>

        <Reveal className="visit__shot photo" delay={100}>
          <img src={SCENES.visit} alt="" loading="lazy" decoding="async" />
          <div className="visit__pin" aria-hidden="true">
            <span />
          </div>
          <p className="visit__street">{v.address}</p>
        </Reveal>
      </div>
    </section>
  );
}
