import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { photo } from "../content/photos.js";
import Reveal from "../components/Reveal.jsx";
import "../styles/stages.css";

export default function Stages() {
  const { t } = useLang();
  const s = t.stages;
  usePageTitle(t.meta.title + " · " + s.eyebrow);

  return (
    <>
      <section className="pagehead">
        <div className="container pagehead__inner">
          <span className="eyebrow">{s.eyebrow}</span>
          <h1>{s.title}</h1>
          <p>{s.subtitle}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="stagelist">
            {s.items.map((it, i) => (
              <Reveal key={it.id} delay={i * 70}>
                <article className="stagerow">
                  <div className="stagerow__media">
                    <img src={photo(it.image)} alt={it.alt} loading="lazy" />
                  </div>
                  <div className="stagerow__body">
                    <span className="stagerow__age">{it.age}</span>
                    <h2>{it.name}</h2>
                    <p>{it.text}</p>
                    <dl className="stagerow__facts">
                      <div>
                        <dt>{s.ageLabel}</dt>
                        <dd dir="auto">{it.age}</dd>
                      </div>
                      <div>
                        <dt>{s.sizeLabel}</dt>
                        <dd>{it.size}</dd>
                      </div>
                      <div>
                        <dt>{s.ratioLabel}</dt>
                        <dd dir="ltr">{it.ratio}</dd>
                      </div>
                    </dl>
                    <ul className="stagerow__tags">
                      {it.tags.map((tg) => <li key={tg}>{tg}</li>)}
                    </ul>
                    <div className="stagerow__actions">
                      <Link to={`/stages/${it.id}`} className="btn btn--primary">{s.cta}</Link>
                      <Link to={`/stages/${it.id}`} className="link-arrow">
                        {t.stages.detail}
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="section__note">{s.note}</p>
        </div>
      </section>
    </>
  );
}
