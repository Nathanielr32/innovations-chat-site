// Builds worker.js (single file) from src/. Run: node build.mjs
import fs from "node:fs";
const r = (f) => fs.readFileSync(new URL("./src/" + f, import.meta.url), "utf8");
const engine = r("engine.js").replace(/export\s+/g, "");
let w = r("worker.template.js")
  .replace("/*ENGINE*/", engine)
  .replace("/*WIDGET*/", JSON.stringify(r("widget.html")))
  .replace("/*ENGINE_SRC*/", JSON.stringify(engine))
  .replace("/*PRIVACY*/", JSON.stringify(r("privacy.html")))
  .replace("/*SUPPORT*/", JSON.stringify(r("support.html")))
  .replace("/*TERMS*/", JSON.stringify(r("terms.html")));
fs.writeFileSync(new URL("./worker.js", import.meta.url), w);
console.log("worker.js", w.length, "chars");
