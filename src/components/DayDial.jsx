import { useEffect, useMemo, useRef, useState } from "react";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/day.css";

const SIZE = 340;
const C = SIZE / 2;
const R = 132;
const R_HAND = 132;

// "7:30" -> 450 minutes. The hand sits where a real clock hand would sit at that
// time, so the dial reads as a clock and not as a menu of eight equal slots.
function toMinutes(time) {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

function angleOf(time) {
  return (toMinutes(time) / 720) * 360; // 12 hours over the full circle
}

function point(angle, radius) {
  const rad = ((angle - 90) * Math.PI) / 180;
  return [C + Math.cos(rad) * radius, C + Math.sin(rad) * radius];
}

function clockLabel(time, isAr) {
  const [h, m] = time.split(":").map(Number);
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  const suffix = isAr ? (h < 12 ? "ص" : "م") : h < 12 ? "am" : "pm";
  return `${hour12}:${String(m).padStart(2, "0")} ${suffix}`;
}

export default function DayDial({ moments, labels, compact = false }) {
  const { isAr } = useLang();
  const [index, setIndex] = useState(0);
  const [touched, setTouched] = useState(false);
  const [reduced, setReduced] = useState(false);
  const svgRef = useRef(null);
  const dragging = useRef(false);

  const angles = useMemo(() => moments.map((m) => angleOf(m.time)), [moments]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  // الساعة بتلف لوحدها لحد ما الزائر يلمسها، وبعد كده تسيبه هو يتحكم.
  useEffect(() => {
    if (touched || reduced || dragging.current) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % moments.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [touched, reduced, moments.length]);

  function pickFromPointer(e) {
    const rect = svgRef.current.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    let deg = (Math.atan2(y, x) * 180) / Math.PI + 90;
    if (deg < 0) deg += 360;
    let best = 0;
    let bestD = 999;
    angles.forEach((a, i) => {
      let d = Math.abs(a - deg);
      if (d > 180) d = 360 - d;
      if (d < bestD) { bestD = d; best = i; }
    });
    setIndex(best);
  }

  function onDown(e) {
    dragging.current = true;
    setTouched(true);
    svgRef.current.setPointerCapture?.(e.pointerId);
    pickFromPointer(e);
  }

  function onMove(e) {
    if (!dragging.current) return;
    pickFromPointer(e);
  }

  function onUp(e) {
    dragging.current = false;
    svgRef.current.releasePointerCapture?.(e.pointerId);
  }

  function onKey(e) {
    const forward = isAr ? ["ArrowLeft", "ArrowDown"] : ["ArrowRight", "ArrowDown"];
    const back = isAr ? ["ArrowRight", "ArrowUp"] : ["ArrowLeft", "ArrowUp"];
    if (forward.includes(e.key)) {
      e.preventDefault();
      setTouched(true);
      setIndex((i) => (i + 1) % moments.length);
    } else if (back.includes(e.key)) {
      e.preventDefault();
      setTouched(true);
      setIndex((i) => (i - 1 + moments.length) % moments.length);
    }
  }

  const current = moments[index];
  const [hx, hy] = point(angles[index], R_HAND);
  const [tx, ty] = point(angles[index], R);

  return (
    <div className={"dial " + (compact ? "dial--compact" : "")}>
      <div className="dial__clock">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          className="dial__svg"
          role="slider"
          tabIndex={0}
          aria-label={labels.title}
          aria-valuemin={1}
          aria-valuemax={moments.length}
          aria-valuenow={index + 1}
          aria-valuetext={`${clockLabel(current.time, isAr)}، ${current.title}`}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onKeyDown={onKey}
        >
          <circle cx={C} cy={C} r={R} className="dial__face" />
          <circle cx={C} cy={C} r={R - 20} className="dial__ring" />
          {angles.map((a, i) => {
            const [x1, y1] = point(a, R - 14);
            const [x2, y2] = point(a, R - 4);
            return (
              <line
                key={moments[i].id}
                x1={x1} y1={y1} x2={x2} y2={y2}
                className={"dial__tick " + (i === index ? "is-on" : "")}
              />
            );
          })}
          <line x1={C} y1={C} x2={hx} y2={hy} className="dial__hand" />
          <circle cx={C} cy={C} r={5} className="dial__pin" />
          <circle cx={tx} cy={ty} r={11} className="dial__knob" />
        </svg>
        <div className="dial__readout" aria-hidden="true">
          <span className="dial__time" dir="ltr">{clockLabel(current.time, isAr)}</span>
          <span className="dial__count" dir="ltr">{index + 1} / {moments.length}</span>
        </div>
      </div>

      <div className="dial__panel">
        <h3 className="dial__title">{current.title}</h3>
        <p className="dial__text">{current.text}</p>
        <ul className="dial__chips">
          {current.chips.map((c) => <li key={c}>{c}</li>)}
        </ul>
        <div className="dial__energy">
          <span>{labels.energyLabel}</span>
          <div className="dial__bar">
            <i style={{ width: current.energy + "%" }} />
          </div>
          <strong>{current.energy}%</strong>
        </div>
        <div className="dial__nav">
          <button type="button" onClick={() => { setTouched(true); setIndex((i) => (i - 1 + moments.length) % moments.length); }}>
            {labels.prev}
          </button>
          <button type="button" onClick={() => { setTouched(true); setIndex((i) => (i + 1) % moments.length); }}>
            {labels.next}
          </button>
        </div>
        <p className="dial__hint">{touched ? labels.hint : labels.autoNote}</p>
      </div>
    </div>
  );
}
