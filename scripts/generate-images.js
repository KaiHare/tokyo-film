const fs = require("fs");
const path = require("path");

const images = [
  ["tokyo-1.svg", "#0a101c", "#58263e"],
  ["tokyo-2.svg", "#0c0a18", "#4a305a"],
  ["tokyo-3.svg", "#08141e", "#1e3c46"],
  ["kamakura-1.svg", "#142030", "#46484e"],
  ["kamakura-2.svg", "#0c2228", "#284e48"],
  ["kamakura-3.svg", "#1a1a1e", "#463c3c"],
  ["fuji-1.svg", "#121c2e", "#4e5a6e"],
  ["fuji-2.svg", "#0e1222", "#2e3e58"],
  ["fuji-3.svg", "#0c0c18", "#322846"],
  ["izu-1.svg", "#201612", "#644628"],
  ["izu-2.svg", "#1e1814", "#5a3c32"],
  ["izu-3.svg", "#101c20", "#3c4e48"],
  ["tower-1.svg", "#1a0a0a", "#6e2828"],
  ["tower-2.svg", "#1c160a", "#785a28"]
];

const outDir = path.join("public", "images");
fs.mkdirSync(outDir, { recursive: true });

for (const [name, c1, c2] of images) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='1600' height='900' viewBox='0 0 1600 900'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='${c1}'/><stop offset='100%' stop-color='${c2}'/></linearGradient></defs><rect width='1600' height='900' fill='url(#g)'/><rect width='1600' height='900' fill='rgba(0,0,0,0.12)'/></svg>`;
  fs.writeFileSync(path.join(outDir, name), svg);
}

console.log(`Wrote ${images.length} images to ${outDir}`);
