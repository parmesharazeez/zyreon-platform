import { copyFileSync, mkdirSync } from "node:fs";

mkdirSync("showcase/out/assets", { recursive: true });
for (const name of [
  "brand.webp",
  "creative.webp",
  "growth.webp",
  "horizon.webp",
  "favicon.png",
  "zyreon-wordmark.png",
]) {
  copyFileSync("public/assets/" + name, "showcase/out/assets/" + name);
}
