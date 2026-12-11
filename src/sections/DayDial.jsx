import { Link } from "react-router-dom";
import ScrollStage from "../motion/ScrollStage.jsx";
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
                <figure key={moment.name} style={{ "--i": index }}>
                  <img src={DAY_PHOTOS[index]} alt="" loading="lazy" decoding="async" />
                </figure>
              ))}
            </div>

            <div className="dial__labels">
              {d.moments.map((moment, index) => (
                <div className="dial__label" key={moment.name} style={{ "--i": index }}>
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
                  style={{ "--i": index }}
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
              <li key={moment.time} style={{ "--i": index }}>
                <span className="dial__hour">{moment.time}</span>
                <span className="dial__hour dial__hour--on" aria-hidden="true">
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
