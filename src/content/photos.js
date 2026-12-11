// كل الصور ملفات في الريبو، فمفيش طلب خارجي بيتعلق في نص الصفحة.
const BASE = import.meta.env.BASE_URL;

export const photo = (name) => `${BASE}img/${name}.jpg`;

// الهيرو: تلات لقطات بتتبدل مع السكرول — الجري، الحكاية، الفسحة.
export const HERO_SHOTS = ["hero-running", "hero-reading", "hero-yard"].map(photo);

export const STAGE_PHOTO = {
  nursery: photo("stage-nursery"),
  kg: photo("stage-kg"),
  primary: photo("stage-primary"),
};

// لحظات اليوم على القرص: صورة لكل لحظة.
// شريط أسفل صفحة المرحلة: صورة واسعة من غير شعارات على القميص.
export const BAND_PHOTO = {
  nursery: photo("space-carpet"),
  kg: photo("rail-circle"),
  primary: photo("library"),
};

export const DAY_PHOTOS = [
  photo("day-1"),
  photo("day-2"),
  photo("rail-class"),
  photo("day-4"),
  photo("day-lunch"),
  photo("space-carpet"),
  photo("rail-teacher"),
  photo("day-5"),
];

export const RAIL = [
  photo("rail-circle"),
  photo("rail-fence"),
  photo("rail-teacher"),
  photo("rail-class"),
  photo("rail-colour"),
  photo("rail-crayons"),
  photo("space-draw"),
];

export const SPACES = [
  { src: photo("space-play"), tall: true },
  { src: photo("space-carpet") },
  { src: photo("space-books") },
  { src: photo("space-draw") },
  { src: photo("space-hall") },
];

export const TEACHERS = [photo("teacher-1"), photo("teacher-2"), photo("teacher-3")];

export const SCENES = {
  approach: photo("approach-desk"),
  visit: photo("visit-hall"),
  closing: photo("closing-play"),
  library: photo("library"),
  stairs: photo("stairs"),
};
