import { useRef } from "react";
import { useViewVar } from "../hooks/useScrollMotion.js";
import { SCENES } from "../content/photos.js";
import { site } from "../content/site.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/closing.css";

export default function ClosingCta() {
  const { t } = useLang();
  const ref = useRef(null);
  useViewVar(ref);

  return (
    <section className="closing" ref={ref}>
      <div className="closing__photo">
        <img src={SCENES.closing} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="container closing__body">
        <h2 className="closing__line">{t.closing.line}</h2>
        <a className="btn btn--sun" href={site.visit} target="_blank" rel="noreferrer">
          {t.closing.cta}
        </a>
      </div>
    </section>
  );
}
