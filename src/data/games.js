// Single source of truth for the games catalog.
// Order: newest game first (the list shows them left to right in this order).
// To add a game: add an item at the top, add its page content to GAME_PAGES in
// src/pages/GamePage.js and drop its poster in public/assets.
export const games = [
  {
    slug: "o-ingrediente-perdido",
    name: "O Ingrediente Perdido",
    summary:
      "Em 2087 a comida virou cápsula. Com o livro da bisavó, Léo cozinha em cinco cidades do Rio Grande do Norte e devolve a cor a quem esqueceu o sabor.",
    status: "Em breve",
    platforms: ["Android"],
    topics: ["Culinária", "Cultura alimentar potiguar"],
    poster: "/assets/ingrediente-perdido-poster.jpg", // 7:8 portrait
    banner: "/assets/ingrediente-perdido/cidade-redinha.webp",
    stores: {}, // no public download yet
  },
  {
    slug: "linhas-do-serido",
    name: "Linhas do Seridó",
    summary:
      "Separe anéis de lã por cor em pinos de madeira e borde, camada por camada, desenhos do Bordado Caicó.",
    status: "Em breve",
    platforms: ["Android"],
    topics: ["Quebra-cabeça", "Bordado seridoense"],
    poster: "/assets/linhas-do-serido-poster.jpg", // 7:8 portrait
    banner: "/assets/linhas-do-serido/bastidor.webp",
    stores: {}, // no public download yet
  },
  {
    slug: "brilhante-folclore",
    name: "Brilhante Folclore",
    summary:
      "Chapéu de couro na cabeça e espingarda na mão: Jesuíno Brilhante enfrenta as lendas do Rio Grande do Norte.",
    status: "Versão de teste",
    platforms: ["Android"],
    topics: ["Ação por ondas", "Folclore potiguar"],
    poster: "/assets/brilhante-poster.jpg", // 7:8 portrait
    banner: "/assets/brilhante/sky.webp",
    stores: {}, // test APK is linked from the game page (Google Drive)
  },
  {
    slug: "banze",
    name: "O Refúgio do Banzé",
    summary:
      "Administre um quilombo no período escravocrata e proteja a comunidade.",
    status: "Disponível",
    platforms: ["Android"],
    topics: ["Estratégia e história", "Cultura quilombola"],
    poster: "/assets/banze-poster.jpg", // 7:8 portrait
    banner: "/assets/refugio-banner.jpg", // 4:1 wide
    stores: {
      googlePlay:
        "https://play.google.com/store/apps/details?id=com.BaladeiraStudio.RefugioDoBanze&hl=en-US&ah=lV-6m4YJj7pD-UzKbO1YxH9voPw",
    },
  },
];

export const getGame = (slug) => games.find((g) => g.slug === slug);
