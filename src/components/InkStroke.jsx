const strokes = [
  "M 8 26 C 52 14 104 30 148 20",
  "M 8 22 C 40 40 74 4 108 22 C 130 34 156 8 178 18",
  "M 8 30 C 44 4 84 34 116 18 C 136 8 162 16 148 26 C 136 34 152 4 178 14",
];

export default function InkStroke({ stage = 0 }) {
  return (
    <svg className="ink" viewBox="0 0 186 40" aria-hidden="true">
      <path key={stage} className="ink__path" d={strokes[stage % strokes.length]} />
    </svg>
  );
}
