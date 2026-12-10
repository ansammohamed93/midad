import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import Reveal from "../components/Reveal.jsx";
import "../styles/pages.css";

export default function Admissions() {
  const { t, isAr } = useLang();
  const a = t.admissions;
  const v = t.visit;
  usePageTitle(t.meta.title + " · " + a.eyebrow);

  return (
    <>
      <section className="pagehead">
        <div className="container pagehead__inner">
          <span className="eyebrow">{a.eyebrow}</span>
          <h1>{a.title}</h1>
          <p>{a.subtitle}</p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <ol className="steps">
            {a.steps.map((st, i) => (
              <Reveal as="li" key={st.title} delay={i * 60} className="steps__item">
                <span className="steps__n" aria-hidden="true">{st.n}</span>
                <h3>{st.title}</h3>
                <p>{st.text}</p>
              </Reveal>
            ))}
          </ol>

          <div className="docbox">
            <h2>{a.docsTitle}</h2>
            <ul>
              {a.docs.map((d) => <li key={d}>{d}</li>)}
            </ul>
            <p className="docbox__note">{a.feeNote}</p>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container visitbox">
          <div className="visitbox__intro">
            <span className="eyebrow">{v.eyebrow}</span>
            <h2>{v.title}</h2>
            <p>{v.subtitle}</p>
            <h3>{v.asideTitle}</h3>
            <ul className="visitbox__aside">
              {v.aside.map((x) => <li key={x}>{x}</li>)}
            </ul>
            <p className="visitbox__note">{v.asideNote}</p>
            <a href={t.site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
              {t.common.whatsapp}
            </a>
          </div>

          <div className="visitbox__form">
            <div className="visitbox__cta">
              <p>{v.form.ctaNote}</p>
              <a
                className="btn btn--primary btn--block"
                href={t.site.whatsapp + "?text=" + encodeURIComponent(v.form.whatsappIntro)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {v.form.cta}
              </a>
              <p className="formnote">
                {isAr
                  ? "الطلب بيتبعت على واتساب، مفيش دفع أونلاين."
                  : "The request goes out on WhatsApp. No payment online."}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
