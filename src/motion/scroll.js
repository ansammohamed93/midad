// السكرول بيتقرا مرة واحدة في الفريم، وكل عنصر بياخد نتيجته كمتغير CSS.
const clamp01 = (n) => Math.min(1, Math.max(0, n));

export const prefersReduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// نسبة التقدم جوه سكشن مثبّت: صفر أول ما يلمس أعلى الشاشة، وواحد لما يخلص.
export function stageProgress(el) {
  const rect = el.getBoundingClientRect();
  const span = rect.height - window.innerHeight;
  if (span <= 0) return 0;
  return clamp01(-rect.top / span);
}

// نسبة عبور العنصر للشاشة، بتتستخدم للبارالاكس.
export function viewProgress(el) {
  const rect = el.getBoundingClientRect();
  const span = window.innerHeight + rect.height;
  return clamp01((window.innerHeight - rect.top) / span);
}

const readers = new Set();
let frame = 0;

function run() {
  frame = 0;
  readers.forEach((read) => read());
}

function schedule() {
  if (frame) return;
  frame = window.requestAnimationFrame(run);
}

export function onFrame(read) {
  readers.add(read);
  if (readers.size === 1) {
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
  }
  schedule();
  return () => {
    readers.delete(read);
    if (!readers.size) {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
    }
  };
}

export function paint(el, name, value) {
  el.style.setProperty(`--${name}`, value.toFixed(4));
}
