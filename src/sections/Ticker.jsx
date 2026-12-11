import Marquee from "../motion/Marquee.jsx";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/ticker.css";

export default function Ticker() {
  const { t } = useLang();
  return (
    <div className="ticker" aria-hidden="true">
      <Marquee items={t.ticker} speed={42} />
    </div>
  );
}
