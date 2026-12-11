import { useRef } from "react";
import { useViewVar } from "../hooks/useScrollMotion.js";
import { RAIL } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/film-rail.css";

// شريط صور طويل بيتزحزح عرضيًا مع نزول الصفحة، زي فيلم بيتسحب.
export default function FilmRail() {
  const { t } = useLang();
  const ref = useRef(null);
  useViewVar(ref);

  return (
    <section className="rail" ref={ref}>
      <div className="container rail__head">
        <p className="eyebrow">{t.rail.eyebrow}</p>
        <h2 className="rail__title">{t.rail.title}</h2>
      </div>
      <div className="rail__window">
        <ul className="rail__track">
          {RAIL.map((src, index) => (
            <li className="rail__frame" key={src}>
              <img src={src} alt="" loading="lazy" decoding="async" />
              <span className="rail__num">{String(index + 1).padStart(2, "0")}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
