import { Link } from "react-router-dom";
import PageHead from "../components/PageHead.jsx";
import Reveal from "../motion/Reveal.jsx";
import { STAGE_PHOTO, SCENES } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import "../styles/stages-page.css";

export default function Stages() {
  const { t } = useLang();
  const s = t.stages;
  usePageTitle(`${s.title} — ${t.common.name}`);

  return (
    <>
      <PageHead eyebrow={s.eyebrow} title={s.title} line={s.note} photo={SCENES.library} />

      <section className="section">
        <div className="container">
          <ul className="stage-rows">
            {s.items.map((stage, index) => (
              <Reveal as="li" className="stage-row" key={stage.slug} delay={index * 70}>
                <Link to={`/stages/${stage.slug}`} className="stage-row__link">
                  <span className="stage-row__photo photo">
                    <img src={STAGE_PHOTO[stage.slug]} alt="" loading="lazy" decoding="async" />
                  </span>
                  <span className="stage-row__body">
                    <span className="stage-row__age">{stage.age}</span>
                    <strong>{stage.name}</strong>
                    <span className="stage-row__line">{stage.line}</span>
                    <span className="stage-row__meta">{stage.groups}</span>
                  </span>
                  <span className="stage-row__more">
                    <i />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
