import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ScrollStage from "../motion/ScrollStage.jsx";
import { onFrame, stageProgress } from "../motion/scroll.js";
import { DAY_PHOTOS } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/day-dial.css";

const AR = "٠١٢٣٤٥٦٧٨٩";

// "١٠:٤٥" ← دقايق من نص الليل. أي ساعة أقل من ٧ يبقى بعد الضهر.
function minutesOf(text) {
  const [h, m] = text.split(":");
  const num = (part) => [...part].reduce((sum, ch) => sum * 10 + Math.max(0, AR.indexOf(ch)), 0);
  const hour = num(h) < 7 ? num(h) + 12 : num(h);
  return hour * 60 + num(m);
}

// زاوية الساعة على قرص ١٢ ساعة، من فوق ومع عقارب الساعة.
const clockAngle = (minutes) => ((minutes % 720) / 720) * 360;

const polar = (angle, radius) => {
  const rad = (angle * Math.PI) / 180;
  return [200 + Math.sin(rad) * radius, 200 - Math.cos(rad) * radius];
};

// القرص: عقرب على الساعة الحقيقية، واللحظة اللي هو واقف عليها مكتوبة جوه الحلقة.
export default function DayDial() {
  const { t } = useLang();
  const d = t.day;
  const count = d.moments.length;
  const [active, setActive] = useState(0);
  const [hand, setHand] = useState(0);

  // الزوايا متسلسلة: لو الساعة رجعت لورا (١٢ بعد ١٠:٤٥) بنكمّل لفة، مش بنرجع.
  const angles = (() => {
    const out = [];
    d.moments.forEach((moment, index) => {
      const raw = clockAngle(minutesOf(moment.time));
      out.push(index === 0 ? raw : out[index - 1] + ((raw - (out[index - 1] % 360) + 360) % 360));
    });
    return out;
  })();

  useEffect(() => {
    const el = document.querySelector(".dial");
    if (!el) return;
    const read = () => {
      const k = stageProgress(el) * count;
      const index = Math.min(count - 1, Math.max(0, Math.round(k)));
      const from = Math.min(count - 1, Math.max(0, Math.floor(k)));
      const to = Math.min(count - 1, from + 1);
      const frac = Math.min(1, Math.max(0, k - from));
      setActive(index);
      setHand(angles[from] + (angles[to] - angles[from]) * frac);
    };
    return onFrame(read);
  }, [count]);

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
              <circle className="dial__ring dial__ring--inner" cx="200" cy="200" r="104" />
              {Array.from({ length: 12 }, (_, hour) => {
                const [x, y] = polar(hour * 30, 140);
                return (
                  <text className="dial__hournum" key={hour} x={x} y={y + 4.5} textAnchor="middle">
                    {hour === 0 ? "١٢" : AR[hour]}
                  </text>
                );
              })}
              {angles.map((angle, index) => {
                const [x1, y1] = polar(angle, index === active ? 146 : 154);
                const [x2, y2] = polar(angle, 170);
                return (
                  <line
                    key={index}
                    className="dial__tick"
                    data-on={index === active}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                  />
                );
              })}
              <g className="dial__hand" style={{ "--hand": `${hand}deg` }}>
                <line x1="200" y1="144" x2="200" y2="62" />
              </g>
            </svg>

            <div className="dial__readout">
              <span className="dial__readout-time">{d.moments[active].time}</span>
              <span className="dial__readout-name">{d.moments[active].name}</span>
            </div>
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
