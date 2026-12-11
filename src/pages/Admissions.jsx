import PageHead from "../components/PageHead.jsx";
import Reveal from "../motion/Reveal.jsx";
import Contacts from "../components/Contacts.jsx";
import { SCENES } from "../content/photos.js";
import { site } from "../content/site.js";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import "../styles/admissions-page.css";

export default function Admissions() {
  const { t } = useLang();
  const a = t.admissions;
  usePageTitle(`${a.title} — ${t.common.name}`);

  return (
    <>
      <PageHead eyebrow={t.steps.eyebrow} title={a.title} line={a.intro} photo={SCENES.visit} />

      <section className="section admissions-page">
        <div className="container admissions-page__grid">
          <ol className="admissions-page__steps">
            {t.steps.items.map((item, index) => (
              <Reveal as="li" key={item.title} delay={index * 70}>
                <span className="admissions-page__num">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.line}</p>
                </div>
              </Reveal>
            ))}
          </ol>

          <div className="admissions-page__side">
            <h2>{a.papers.title}</h2>
            <ul>
              {a.papers.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="admissions-page__answer">{a.answer}</p>
            <a className="btn btn--sun" href={site.visit} target="_blank" rel="noreferrer">
              {a.cta}
            </a>
            <Contacts />
          </div>
        </div>
      </section>
    </>
  );
}
