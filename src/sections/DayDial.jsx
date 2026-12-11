import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ScrollStage from "../motion/ScrollStage.jsx";
import { onFrame, stageProgress } from "../motion/scroll.js";
import { DAY_PHOTOS } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/day-dial.css";

const START = -140;
const SWEEP = 280;

// علامات القرص: تمن لحظات موزعة على قوس واحد.
const TICKS = Array.from({ length: 8 }, (_, index) => {
  const angle = ((START + (SWEEP / 8) * index) * Math.PI) / 180;
  const outer = 168;
  const inner = index % 2 === 0 ? 144 : 154;
  return {
    x1: 200 + Math.sin(angle) * inner,
    y1: 200 - Math.cos(angle) * inner,
    x2: 200 + Math.sin(angle) * outer,
    y2: 200 - Math.cos(angle) * outer,
  };
});

// القرص: السكرول بيلف العقرب، وكل لحظة بتفتح صورتها وكلامها في نفس اللحظة.
export default function DayDial() {
  const { t } = useLang();
  const d = t.day;
  // اللحظة اللي العقرب واقف عليها: رقم واحد بيحرك العقرب واللون والكلام،
  // عشان الساعة واللي مكتوب ما يختلفوش أبداً.
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = document.querySelector(".dial");
    if (!el) return;
    const count = d.moments.length;
    const read = () => {
      const k = stageProgress(el) * count;
      el.style.setProperty("--k", k.toFixed(3));
      setActive(Math.min(count - 1, Math.max(0, Math.round(k))));
    };
    return onFrame(read);
  }, [d.moments.length]);

  return (
    <ScrollStage className="dial" height={330} label={d.title}>
      <div className="dial__inner container">
        <div className="dial__head">
          <p className="eyebrow">{d.eyebrow}</p>
          <h2 className="dial__title">{d.title}</h2>
          <p className="dial__hint">{d.hint}</p>
        </div>

        <div className="dial__body">
          <div className="dial__panel">
            <div className="dial__frames">
              {d.moments.map((moment, index) => (
                <figure key={moment.name} data-on={index === active}>
                  <img src={DAY_PHOTOS[index]} alt="" loading="lazy" decoding="async" />
                </figure>
              ))}
            </div>

            <div className="dial__labels">
              {d.moments.map((moment, index) => (
                <div className="dial__label" key={moment.name} data-on={index === active}>
                  <span className="dial__label-num">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{moment.name}</h3>
                  <p>{moment.line}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="dial__wheel" aria-hidden="true">
            <svg viewBox="0 0 400 400" className="dial__face">
              <circle className="dial__ring" cx="200" cy="200" r="170" />
              <circle className="dial__ring dial__ring--inner" cx="200" cy="200" r="118" />
              {TICKS.map((tick, index) => (
                <line
                  key={index}
                  className="dial__tick"
                  data-on={index === active}
                  x1={tick.x1}
                  y1={tick.y1}
                  x2={tick.x2}
                  y2={tick.y2}
                />
              ))}
              <g className="dial__hand">
                <line x1="200" y1="200" x2="200" y2="66" />
                <circle cx="200" cy="200" r="7" />
              </g>
            </svg>
          </div>

          <ol className="dial__times">
            {d.moments.map((moment, index) => (
              <li key={moment.time}>
                <span className={`dial__hour${index === active ? " dial__hour--on" : ""}`}>
                  {moment.time}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <Link className="morelink dial__more" to="/day">
          {d.open}
          <i />
        </Link>
      </div>
    </ScrollStage>
  );
}
