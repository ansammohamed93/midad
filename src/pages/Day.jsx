import PageHead from "../components/PageHead.jsx";
import Reveal from "../motion/Reveal.jsx";
import { DAY_PHOTOS, SCENES } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import "../styles/day-page.css";

export default function Day() {
  const { t, isAr } = useLang();
  const d = t.day;
  usePageTitle(`${t.dayPage.title} — ${t.common.name}`);

  // نفس الأرقام اللي في الساعات، مش رقمين في سطر واحد.
  const number = (value) => {
    const latin = String(value).padStart(2, "0");
    return isAr ? [...latin].map((ch) => "٠١٢٣٤٥٦٧٨٩"[Number(ch)] ?? ch).join("") : latin;
  };

  return (
    <>
      <PageHead eyebrow={d.eyebrow} title={t.dayPage.title} line={t.dayPage.intro} photo={SCENES.stairs} />

      <section className="section day-page">
        <div className="container">
          <ol className="day-list">
            {d.moments.map((moment, index) => (
              <Reveal as="li" className="day-row" key={moment.name} delay={index * 50}>
                <span className="day-row__time">
                  <em>{number(index + 1)}</em>
                  {moment.time}
                </span>
                <span className="day-row__body">
                  <strong>{moment.name}</strong>
                  <span>{moment.line}</span>
                </span>
                <span className="day-row__photo photo">
                  <img src={DAY_PHOTOS[index]} alt="" loading="lazy" decoding="async" />
                </span>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
