import { useState } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import InkStroke from "../components/InkStroke.jsx";
import "../styles/home.css";

export default function Home() {
  const { t } = useLang();
  const h = t.hero;
  const st = t.stages;
  const [pick, setPick] = useState(0);
  const stage = st.items[pick];

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__block">
            <p className="hero__kicker">{h.badge}</p>

            <h1 className="hero__title">
              {h.title}
              <em>{h.titleAccent}</em>
            </h1>

            <InkStroke stage={pick} />

            <p className="hero__line" key={stage.id}>{stage.text}</p>

            <div className="hero__pick" role="group" aria-label={st.eyebrow}>
              {st.items.map((it, i) => (
                <button
                  key={it.id}
                  type="button"
                  className="hero__pick-btn"
                  aria-pressed={i === pick}
                  onClick={() => setPick(i)}
                >
                  <span>{it.name}</span>
                  <small>{it.age}</small>
                </button>
              ))}
            </div>

            <div className="hero__actions">
              <Link className="hero__cta" to="/admissions">{h.primaryCta}</Link>
              <a className="hero__link" href={t.site.whatsapp} target="_blank" rel="noopener noreferrer">
                {h.secondaryCta}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
