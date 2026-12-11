import PageHead from "../components/PageHead.jsx";
import Contacts from "../components/Contacts.jsx";
import Reveal from "../motion/Reveal.jsx";
import { SCENES } from "../content/photos.js";
import { site } from "../content/site.js";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import "../styles/visit-page.css";

export default function Visit() {
  const { t, isAr } = useLang();
  const v = t.visit;
  usePageTitle(`${t.visitPage.title} — ${t.common.name}`);

  return (
    <>
      <PageHead eyebrow={v.eyebrow} title={t.visitPage.title} line={t.visitPage.intro} photo={SCENES.visit} />

      <section className="section visit-page">
        <div className="container visit-page__grid">
          <Reveal className="visit-page__block">
            <h2>{t.footer.contactTitle}</h2>
            <p className="visit-page__address">{isAr ? site.addressAr : site.addressEn}</p>
            <Contacts />
            <a className="btn btn--ink visit-page__cta" href={site.visit} target="_blank" rel="noreferrer">
              {t.visitPage.cta}
            </a>
          </Reveal>

          <Reveal className="visit-page__block" delay={80}>
            <h2>{t.footer.hoursTitle}</h2>
            <ul className="visit-page__hours">
              {(isAr ? site.hoursAr : site.hoursEn).map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <a className="morelink visit-page__map" href={site.map} target="_blank" rel="noreferrer">
              {v.map}
              <i />
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
