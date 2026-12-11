import { Link, useParams } from "react-router-dom";
import PageHead from "../components/PageHead.jsx";
import Reveal from "../motion/Reveal.jsx";
import { STAGE_PHOTO } from "../content/photos.js";
import { site } from "../content/site.js";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import "../styles/stage-page.css";

export default function Stage() {
  const { slug } = useParams();
  const { t } = useLang();
  const stage = t.stages.items.find((item) => item.slug === slug) || t.stages.items[0];
  usePageTitle(`${stage.name} — ${t.common.name}`);

  return (
    <>
      <PageHead eyebrow={stage.age} title={stage.name} line={stage.line} photo={STAGE_PHOTO[stage.slug]} />

      <section className="section stage-page">
        <div className="container stage-page__grid">
          <div className="stage-page__block">
            <h2>{t.day.eyebrow}</h2>
            <ul className="stage-page__day">
              {stage.day.map((line, index) => (
                <Reveal as="li" key={line} delay={index * 60}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{line}</strong>
                </Reveal>
              ))}
            </ul>
          </div>

          <div className="stage-page__block">
            <h2>{t.approach.eyebrow}</h2>
            <ul className="stage-page__learn">
              {stage.learn.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <p className="stage-page__groups">{stage.groups}</p>
            <a className="btn btn--sun" href={site.visit} target="_blank" rel="noreferrer">
              {t.common.visit}
            </a>
          </div>
        </div>

        <div className="container stage-page__back">
          <Link className="morelink" to="/stages">
            {t.nav.stages}
            <i />
          </Link>
        </div>
      </section>

      <section className="stage-page__band">
        <div className="stage-page__band-photo photo">
          <img src={STAGE_PHOTO[stage.slug]} alt="" loading="lazy" decoding="async" />
        </div>
        <div className="container stage-page__band-body">
          <h2>{stage.name}</h2>
          <p>{stage.line}</p>
          <a className="btn btn--sun" href={site.visit} target="_blank" rel="noreferrer">
            {t.common.visit}
          </a>
        </div>
      </section>
    </>
  );
}
