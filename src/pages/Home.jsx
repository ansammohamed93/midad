import { useState } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/home.css";
import LightHero from "../hero/LightHero.jsx";
import { site } from "../hero/midad.js";
import { useTheme } from "../hooks/useTheme.jsx";
import "../hero/midad.css";

export default function Home() {
  const { t, dir } = useLang();
  const { isDark } = useTheme();
  const h = t.hero;
  const st = t.stages;
  const dy = t.day;
  const ad = t.admissions;
  const [pick, setPick] = useState(0);
  const stage = st.items[pick];

  return (
    <>
      <LightHero site={site} dark={isDark} rtl={dir === "rtl"}>
            <p className="hero__kicker">{h.badge}</p>

            <h1 className="hero__title">
              {h.title}
              <em>{h.titleAccent}</em>
            </h1>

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
      </LightHero>

      <section className="daystrip">
        <div className="container">
          <p className="eyebrow">{dy.eyebrow}</p>
          <ol className="daystrip__row">
            {dy.moments.map((m) => (
              <li className="daystrip__item" key={m.id}>
                <span className="daystrip__time">{m.time}</span>
                <span className="daystrip__dot" aria-hidden="true" />
                <span className="daystrip__name">{m.title}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bring">
        <div className="container bring__grid">
          <div>
            <p className="eyebrow">{ad.eyebrow}</p>
            <h2 className="bring__title">{ad.title}</h2>
            <p className="bring__text">{ad.subtitle}</p>
          </div>
          <div>
            <p className="bring__label">{ad.docsTitle}</p>
            <ul className="bring__list">
              {ad.docs.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
