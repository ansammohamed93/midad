import Reveal from "../motion/Reveal.jsx";
import "../styles/page-head.css";

// رأس الصفحات الداخلية: عنوان كبير، وسطر واحد، وصورة تحته.
export default function PageHead({ eyebrow, title, line, photo }) {
  return (
    <header className="page-head">
      <div className="container page-head__inner">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="page-head__title">{title}</h1>
        {line ? <p className="page-head__line">{line}</p> : null}
      </div>
      {photo ? (
        <Reveal className="page-head__photo photo">
          <img src={photo} alt="" decoding="async" />
        </Reveal>
      ) : null}
    </header>
  );
}
