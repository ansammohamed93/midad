import Reveal from "../motion/Reveal.jsx";
import { TEACHERS } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/teachers.css";

export default function Teachers() {
  const { t } = useLang();
  const s = t.teachers;

  return (
    <section className="section teachers">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow">{s.eyebrow}</p>
          <h2 className="section__title">{s.title}</h2>
        </div>

        <ul className="teachers__grid">
          {s.items.map((person, index) => (
            <Reveal as="li" className="teacher" key={person.name} delay={index * 80}>
              <div className="teacher__photo photo">
                <img src={TEACHERS[index]} alt="" loading="lazy" decoding="async" />
              </div>
              <div className="teacher__meta">
                <strong>{person.name}</strong>
                <span>{person.role}</span>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
