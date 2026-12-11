// GitHub Pages بيقدّم 404.html لأي مسار مش موجود. فبنسجّل كل مسار حقيقي
// كمجلد فيه index.html، والمسار بيرد 200 والتطبيق بيفتح على الصفحة الصح.
import { copyFileSync, mkdirSync } from "node:fs";

const routes = ["stages", "stages/nursery", "stages/kg", "stages/primary", "day", "admissions", "visit"];

for (const route of routes) {
  mkdirSync(`docs/${route}`, { recursive: true });
  copyFileSync("docs/index.html", `docs/${route}/index.html`);
}

copyFileSync("docs/index.html", "docs/404.html");
console.log(`docs/404.html plus ${routes.length} route entries written`);
