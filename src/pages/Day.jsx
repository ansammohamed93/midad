import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import DayDial from "../components/DayDial.jsx";
import Reveal from "../components/Reveal.jsx";
import "../styles/day.css";

export default function Day() {
  const { t } = useLang();
  const d = t.day;
  usePageTitle(t.meta.title + " · " + d.eyebrow);

  return (
    <>
      <section className="pagehead">
        <div className="container pagehead__inner">
          <span className="eyebrow">{d.eyebrow}</span>
          <h1>{d.title}</h1>
          <p>{d.subtitle}</p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <DayDial moments={d.moments} labels={d} />
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <h2 className="moments__title">{d.eyebrow}</h2>
          <ol className="moments">
            {d.moments.map((m, i) => (
              <Reveal as="li" key={m.id} delay={i * 40} className="moments__item">
                <span className="moments__time" dir="ltr">{m.time}</span>
                <div>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                  <ul className="moments__chips">
                    {m.chips.map((c) => <li key={c}>{c}</li>)}
                  </ul>
                </div>
                <span className="moments__energy">{m.energy}%</span>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
