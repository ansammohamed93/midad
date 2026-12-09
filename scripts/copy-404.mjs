// GitHub Pages serves 404.html for unknown paths. Every real route also gets its
// own directory with an index.html, so the path answers 200 and the app boots
// straight into the page.
import { copyFileSync, mkdirSync } from "node:fs";

const routes = ["stages", "day", "admissions", "contact"];

// One directory per stage page. Add the id here when a stage is added to
// src/content/ar/index.js and src/content/en/index.js.
const detailRoutes = ["stages/nursery", "stages/kg", "stages/primary"];

for (const route of [...routes, ...detailRoutes]) {
  mkdirSync(`docs/${route}`, { recursive: true });
  copyFileSync("docs/index.html", `docs/${route}/index.html`);
}

copyFileSync("docs/index.html", "docs/404.html");
console.log(`docs/404.html plus ${routes.length + detailRoutes.length} route entries written`);
