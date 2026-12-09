import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { photo } from "../content/photos.js";
import "../styles/pages.css";

export default function Contact() {
  const { t } = useLang();
  const c = t.contact;
  const site = t.site;
  usePageTitle(t.meta.title + " · " + c.eyebrow);

  return (
    <>
      <section className="pagehead">
        <div className="container pagehead__inner">
          <span className="eyebrow">{c.eyebrow}</span>
          <h1>{c.title}</h1>
          <p>{c.subtitle}</p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container contactgrid">
          <div className="contactcard">
            <dl>
              <div>
                <dt>{c.addressTitle}</dt>
                <dd>{site.address}</dd>
              </div>
              <div>
                <dt>{c.phoneTitle}</dt>
                <dd><a href={site.phoneHref} dir="ltr">{site.phone}</a></dd>
              </div>
              <div>
                <dt>{c.emailTitle}</dt>
                <dd><a href={"mailto:" + site.email}>{site.email}</a></dd>
              </div>
              <div>
                <dt>{c.hoursTitle}</dt>
                <dd>
                  <ul className="contactcard__hours">
                    {c.hours.map((h) => (
                      <li key={h.days}>
                        <span>{h.days}</span>
                        <strong dir="auto">{h.time}</strong>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
            <p className="contactcard__note">{c.note}</p>
            <div className="contactcard__actions">
              <a href={site.map} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">{c.mapCta}</a>
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn--primary">{t.common.whatsapp}</a>
            </div>
          </div>

          <figure className="contactphoto">
            <img src={photo(site.wide)} alt={t.life.items[2].alt} loading="lazy" />
          </figure>
        </div>
      </section>
    </>
  );
}
