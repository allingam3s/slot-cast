import { copyFile, mkdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const output = fileURLToPath(new URL("../dist/public/", import.meta.url));
const legal = JSON.parse(await readFile(join(output, "data/legal.json"), "utf8"));
const required = ["provider", "address", "email", "telephone", "responsible"];
const keys = Object.keys(legal).sort();
const expected = ["releaseMode", "reviewStatus", "profile", "impressum", "datenschutz"].sort();
if (legal.releaseMode !== "podcast-preview" || JSON.stringify(keys) !== JSON.stringify(expected)) {
  throw new Error("Nur Podcast und Merch-Vorschau erlaubt; Shop-Rechtstexte gehören nicht in dieses Release.");
}
const unresolved = required.filter(key => typeof legal.profile?.[key] !== "string" ||
  !legal.profile[key].trim() || legal.profile[key].includes("["));
if (unresolved.length) throw new Error("Fehlende Anbieterangaben: " + unresolved.join(", "));
if (legal.reviewStatus !== "approved") {
  const message = "Podcast-Veröffentlichung noch nicht bestätigt.";
  if (process.env.GITHUB_ACTIONS === "true") throw new Error(message + " Veröffentlichung gesperrt.");
  console.warn(message + " Nur lokale Vorschau.");
}
for (const route of ["impressum", "kontakt", "datenschutz", "merch-info"]) {
  const dir = join(output, route);
  await mkdir(dir, { recursive: true });
  await copyFile(join(output, "index.html"), join(dir, "index.html"));
}
console.log("Direct entry files created for 4 preview routes. No shop routes.");
