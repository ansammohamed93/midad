import { Link, useParams, Navigate } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { photo } from "../content/photos.js";
import "../styles/stages.css";

export default function Stage() {
  const { t, isAr } = useLang();
  const { slug } = useParams();
  const items = t.stages.items;
  const i = items.findIndex((s) => s.id === slug);
  const stage = items[i];

  usePageTitle(stage ? stage.name + " · " + (isAr ? t.common.name : t.common.nameEn) : null);

  if (!stage) return <Navigate to="/stages" replace />;

  const next = items[(i + 1) % items.length];

  return (
    <article className="stagedetail">
      <div className="container stagedetail__top">
        <Link to="/stages" className="stagedetail__back">← {t.nav.stages}</Link>
        <span className="eyebrow">{stage.age}</span>
        <h1>{stage.name}</h1>
        <p className="stagedetail__lead">{stage.text}</p>
      </div>

      <div className="container">
        <figure className="stagedetail__photo">
          <img src={photo(stage.image)} alt={stage.alt} />
        </figure>
      </div>

      <div className="container stagedetail__grid">
        <dl className="stagedetail__facts">
          <div>
            <dt>{t.stages.ageLabel}</dt>
            <dd dir="auto">{stage.age}</dd>
          </div>
          <div>
            <dt>{t.stages.sizeLabel}</dt>
            <dd>{stage.size}</dd>
          </div>
          <div>
            <dt>{t.stages.ratioLabel}</dt>
            <dd dir="ltr">{stage.ratio}</dd>
          </div>
        </dl>

        <div className="stagedetail__side">
          <h2>{isAr ? "بيتعلم إيه في المرحلة دي" : "What this stage builds"}</h2>
          <ul className="stagedetail__tags">
            {stage.tags.map((tg) => <li key={tg}>{tg}</li>)}
          </ul>
          <p>{t.day.subtitle}</p>
          <div className="stagedetail__actions">
            <Link to="/day" className="btn btn--ghost">{t.nav.day}</Link>
            <Link to="/admissions" className="btn btn--primary">{t.stages.cta}</Link>
          </div>
        </div>
      </div>

      <div className="container stagedetail__next">
        <span>{isAr ? "المرحلة اللي بعدها" : "Next stage"}</span>
        <Link to={`/stages/${next.id}`}>{next.name} ←</Link>
      </div>
    </article>
  );
}
