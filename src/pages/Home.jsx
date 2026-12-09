import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { photo } from "../content/photos.js";
import Reveal from "../components/Reveal.jsx";
import DayDial from "../components/DayDial.jsx";
import "../styles/home.css";

export default function Home() {
  const { t, isAr } = useLang();
  const h = t.hero;

  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__copy">
            <span className="eyebrow">{h.badge}</span>
            <h1 className="hero__title">
              {h.title} <em>{h.titleAccent}</em>
            </h1>
            <p className="hero__text">{h.text}</p>
            <div className="hero__actions">
              <Link to="/admissions" className="btn btn--primary">{h.primaryCta}</Link>
              <a href={t.site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
                {h.secondaryCta}
              </a>
            </div>
            <ul className="hero__stats">
              {h.stats.map((s) => (
                <li key={s.label}>
                  <strong dir="ltr">{s.value}</strong>
                  <span>{s.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hero__art">
            <figure className="hero__photo hero__photo--main">
              <img src={photo(t.site.heroMain)} alt={h.imageAlt} />
            </figure>
            <figure className="hero__photo hero__photo--small">
              <img src={photo(t.site.heroSecond)} alt={h.imageAlt2} />
            </figure>
            <div className="hero__card">
              <strong>{h.cardTitle}</strong>
              <span>{h.cardText}</span>
            </div>
          </div>
        </div>

        <div className="ticker" aria-hidden="true">
          <div className="ticker__track">
            {[0, 1].map((k) => (
              <div className="ticker__group" key={k}>
                {h.ticker.map((item) => (
                  <span key={k + item} className="ticker__item">{item}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <header className="section__head">
            <span className="eyebrow">{t.stages.eyebrow}</span>
            <h2>{t.stages.title}</h2>
            <p>{t.stages.subtitle}</p>
          </header>
          <div className="stagegrid">
            {t.stages.items.map((s, i) => (
              <Reveal key={s.id} delay={i * 80}>
                <Link to={`/stages/${s.id}`} className="stagecard">
                  <div className="stagecard__media">
                    <img src={photo(s.image)} alt={s.alt} loading="lazy" />
                  </div>
                  <div className="stagecard__body">
                    <span className="stagecard__age">{s.age}</span>
                    <h3>{s.name}</h3>
                    <p>{s.text}</p>
                    <ul className="stagecard__tags">
                      {s.tags.map((tg) => <li key={tg}>{tg}</li>)}
                    </ul>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <p className="section__note">{t.stages.note}</p>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <header className="section__head">
            <span className="eyebrow">{t.day.eyebrow}</span>
            <h2>{t.day.title}</h2>
            <p>{t.day.subtitle}</p>
          </header>
          <DayDial moments={t.day.moments} labels={t.day} compact />
          <p className="section__link">
            <Link to="/day">{isAr ? "شوف اليوم كامل" : "See the whole day"}</Link>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <header className="section__head">
            <span className="eyebrow">{t.approach.eyebrow}</span>
            <h2>{t.approach.title}</h2>
            <p>{t.approach.subtitle}</p>
          </header>
          <ul className="approach">
            {t.approach.items.map((a, i) => (
              <Reveal as="li" key={a.title} delay={i * 60} className="approach__item">
                <span className="approach__tag">{a.tag}</span>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <header className="section__head">
            <span className="eyebrow">{t.life.eyebrow}</span>
            <h2>{t.life.title}</h2>
            <p>{t.life.subtitle}</p>
          </header>
          <div className="gallery">
            {t.life.items.map((it, i) => (
              <Reveal key={it.image} delay={i * 50} className={"gallery__cell gallery__cell--" + (i + 1)}>
                <figure>
                  <img src={photo(it.image)} alt={it.alt} loading="lazy" />
                  <figcaption>{it.caption}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <header className="section__head">
            <span className="eyebrow">{t.testimonials.eyebrow}</span>
            <h2>{t.testimonials.title}</h2>
            <p>{t.testimonials.subtitle}</p>
          </header>
          <div className="quotes">
            {t.testimonials.items.map((q, i) => (
              <Reveal key={q.name} delay={i * 70} className="quotes__item">
                <blockquote>{q.quote}</blockquote>
                <footer>
                  <span className="quotes__initial" aria-hidden="true">{q.name.trim()[0]}</span>
                  <span>
                    <strong>{q.name}</strong>
                    <small>{q.role}</small>
                  </span>
                </footer>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="container band__inner">
          <div>
            <h2>{t.admissions.title}</h2>
            <p>{t.admissions.subtitle}</p>
          </div>
          <Link to="/admissions" className="btn btn--light">{t.common.visitLong}</Link>
        </div>
      </section>
    </>
  );
}
