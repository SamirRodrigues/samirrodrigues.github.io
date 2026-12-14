// O GitHub Pages só responde 200 para arquivos que existem. Sem isto, um
// endereço interno (ex.: /games/brilhante-folclore) caía no 404.html: a página
// aparecia no navegador, mas o servidor respondia 404. Aqui cada rota do
// React Router ganha um .html próprio (cópia do index.html), servido com 200.
// O 404.html continua para endereços que não existem.
const fs = require("fs");
const path = require("path");

const build = path.join(__dirname, "..", "build");
const html = fs.readFileSync(path.join(build, "index.html"));
fs.writeFileSync(path.join(build, "404.html"), html);

// rotas fixas de src/App.js + uma por jogo de src/data/games.js
const games = fs.readFileSync(
  path.join(__dirname, "..", "src", "data", "games.js"),
  "utf8"
);
const slugs = [...games.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
const routes = [
  "details",
  "games",
  "contact",
  "privacy-policy",
  "terms-conditions",
  ...slugs.map((s) => `games/${s}`),
];

for (const r of routes) {
  const file = path.join(build, `${r}.html`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}
// "games" também é pasta (games/<jogo>.html): sem index.html dentro dela,
// /games/ daria 404
for (const r of routes) {
  const dir = path.join(build, r);
  if (fs.existsSync(dir) && fs.statSync(dir).isDirectory())
    fs.writeFileSync(path.join(dir, "index.html"), html);
}
console.log(`static-routes: ${routes.length} rotas com 200`);
