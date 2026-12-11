import Parallax from "../motion/Parallax.jsx";
import Reveal from "../motion/Reveal.jsx";
import { SPACES } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/spaces.css";

export default function Spaces() {
  const { t } = useLang();
  const s = t.spaces;
  const [tall, wide, square, small, long] = SPACES;

  return (
    <section className="section spaces">
      <div className="container">
        <div className="spaces__head">
          <div className="section__head">
            <p className="eyebrow">{s.eyebrow}</p>
            <h2 className="section__title">{s.title}</h2>
          </div>
          <p className="spaces__line">{s.line}</p>
        </div>

        <div className="spaces__grid">
          <div className="spaces__col">
            <Reveal className="spaces__item spaces__item--tall photo">
              <Parallax shift={46}>
                <img src={tall.src} alt="" loading="lazy" decoding="async" />
              </Parallax>
            </Reveal>
            <Reveal className="spaces__item spaces__item--square photo" delay={80}>
              <img src={square.src} alt="" loading="lazy" decoding="async" />
            </Reveal>
          </div>
          <div className="spaces__col">
            <Reveal className="spaces__item spaces__item--wide photo" delay={40}>
              <img src={wide.src} alt="" loading="lazy" decoding="async" />
            </Reveal>
            <Reveal className="spaces__item spaces__item--small photo" delay={120}>
              <Parallax shift={-34}>
                <img src={small.src} alt="" loading="lazy" decoding="async" />
              </Parallax>
            </Reveal>
            <Reveal className="spaces__item spaces__item--long photo" delay={160}>
              <img src={long.src} alt="" loading="lazy" decoding="async" />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
