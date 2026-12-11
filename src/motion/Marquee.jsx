// شريط بيلف على نفسه. بيتكرر مرتين عشان اللفة تبان متصلة.
export default function Marquee({ items, speed = 38, reverse = false, className = "" }) {
  const row = (key) => (
    <ul className="marquee__run" key={key} aria-hidden={key === "b" ? "true" : undefined}>
      {items.map((item, i) => (
        <li className="marquee__item" key={`${key}-${i}`}>
          <span>{item}</span>
          <i className="marquee__dot" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className={`marquee ${reverse ? "marquee--reverse" : ""} ${className}`.trim()} style={{ "--speed": `${speed}s` }}>
      <div className="marquee__track">
        {row("a")}
        {row("b")}
      </div>
    </div>
  );
}
