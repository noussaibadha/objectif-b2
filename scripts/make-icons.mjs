// Génère les icônes de l'app (fond prune, "B2" en jaune) : npm run icons
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" fill="#1d1033"/>
  <g transform="translate(256 256) scale(.85) translate(-290 -256)" fill="none" stroke="#ffd23f" stroke-width="42" stroke-linecap="round" stroke-linejoin="round">
    <path d="M130 150 V362 H225 A53 53 0 0 0 225 256 H130 M130 256 H215 A53 53 0 0 0 215 150 H130"/>
    <path d="M332 205 A58 58 0 1 1 435 240 L332 362 H450"/>
  </g>
</svg>`;

mkdirSync("public/icons", { recursive: true });
for (const [size, name] of [[192, "icon-192.png"], [512, "icon-512.png"], [180, "apple-touch-icon.png"]]) {
  await sharp(Buffer.from(svg)).resize(size, size).png().toFile(`public/icons/${name}`);
  console.log("public/icons/" + name);
}
