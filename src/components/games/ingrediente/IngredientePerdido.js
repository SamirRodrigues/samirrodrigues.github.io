// Página do jogo O Ingrediente Perdido.
// Arte e textos vêm do design system, do estudo de arte e das fases das cidades
// (dezembro de 2026). Para trocar o logo, basta substituir logo.webp.
import React, { useState } from "react";
import InterestForm from "./InterestForm";
import ExternalMark from "../../body/ExternalMark";
import "./IngredientePerdido.css";

const A = "/assets/ingrediente-perdido";

const story = [
  {
    img: "aposentado-cinza",
    w: 400,
    h: 550,
    alt: "Senhor de chapéu de palha e bigode, todo cinza e abatido",
    text: "Em 2087, todo mundo come Cápsulas de Sustento. Ninguém lembra mais o gosto da comida.",
    tone: "cold",
  },
  {
    img: "ernestina-sepia",
    w: 434,
    h: 800,
    alt: "Retrato em sépia da bisavó Ernestina, de coque e gola rendada, com uma colher de pau",
    text: "Léo encontra o livro de receitas da bisavó Ernestina. Várias páginas estão apagadas.",
    tone: "sepia",
  },
  {
    img: "ernestina",
    w: 903,
    h: 640,
    alt: "Ernestina e Léo em cores, sorrindo lado a lado: ela com a colher de pau, ele com o batedor mecânico",
    text: "Cada prato que ele cozinha traz uma página de volta, e Ernestina ajuda no caminho.",
    tone: "warm",
  },
];

const people = [
  { id: "marisqueira", name: "Marisqueira", line: "Ri primeiro e contagia a fila." },
  { id: "estudante", name: "Estudante", line: "Pequena, com fome, não espera ninguém." },
  { id: "pescador", name: "Pescador", line: "O maior de todos e o mais tímido." },
  { id: "aposentado", name: "Aposentado", line: "Tira o chapéu para a comida boa." },
  { id: "rendeira", name: "Rendeira", line: "Fecha os olhos e saboreia sem pressa." },
];

const cities = [
  {
    id: "caico",
    city: "Caicó",
    dish: "Carne de sol",
    law: "2020",
    text: "Salgue a carne, ponha no varal e planeje a espera. Depois vêm a cebola, a macaxeira e a nata.",
    size: [400, 195],
  },
  {
    id: "tangara",
    city: "Tangará",
    dish: "Pastel de Tangará",
    law: "2020",
    text: "Queijo, carne, nata ou frango: combine os recheios que cada cliente pediu e frite na hora certa.",
    size: [400, 237],
  },
  {
    id: "redinha",
    city: "Redinha, Natal",
    dish: "Ginga com tapioca",
    law: "2019",
    text: "Peixinho no sal e no espeto, tapioca na chapa, com a Ponte Newton Navarro ao fundo.",
    size: [400, 282],
  },
  {
    id: "extremoz",
    city: "Extremoz",
    dish: "Grude",
    law: "2021",
    text: "Goma e coco assados na folha de bananeira, em fornadas. Tem quem peça com café.",
    size: [400, 224],
  },
  {
    id: "cearamirim",
    city: "Ceará-Mirim",
    dish: "Caldo de cana",
    law: "2020",
    text: "Passe a cana na moenda e encha a jarra na medida. Com limão, com gelo ou com pão doce.",
    size: [400, 291],
  },
];

const steps = [
  { title: "Veja o pedido", text: "O balão mostra o que o cliente quer. Os corações mostram a paciência." },
  { title: "Prepare", text: "Tempere, espete, misture, frite, asse e vire, com toques na tela." },
  { title: "Cuide do fogo", text: "A comida avisa quando está pronta e quando vai queimar." },
  { title: "Entregue", text: "Quem come recupera a cor. Sirva bastante gente para cumprir a meta do dia." },
];

const access = [
  { title: "Modo Calmo", text: "Sem relógio. O foco fica na receita e na história." },
  { title: "Ler em voz alta", text: "Uma voz lê as falas e as instruções." },
  { title: "Texto grande", text: "Letras maiores e mais espaço entre elas." },
  { title: "Alto contraste", text: "Texto e fundo mais separados." },
  { title: "Legendas e Libras", text: "Falas com legenda e intérprete de Libras nas receitas." },
  { title: "Menos movimento", text: "Sem brilhos nem objetos voando pela tela." },
];

const Img = ({ name, alt = "", ...rest }) => (
  <img src={`${A}/${name}.webp`} alt={alt} loading="lazy" decoding="async" {...rest} />
);

const Queue = () => {
  const [awake, setAwake] = useState([]);
  const toggle = (id) =>
    setAwake((v) => (v.includes(id) ? v.filter((x) => x !== id) : [...v, id]));

  return (
    <>
      <ul className="ip-queue">
        {people.map((p) => {
          const on = awake.includes(p.id);
          return (
            <li key={p.id}>
              <button
                type="button"
                className={`ip-person${on ? " is-awake" : ""}`}
                aria-pressed={on}
                aria-label={`Servir: ${p.name}`}
                onClick={() => toggle(p.id)}
              >
                <span className="ip-person-pic">
                  <Img name={`${p.id}-cinza`} width="400" height="550" />
                  <Img name={`${p.id}-cor`} width="400" height="550" className="ip-person-color" />
                </span>
                <span className="ip-person-tag" aria-hidden="true">
                  {on ? "Voltou!" : "Servir"}
                </span>
              </button>
              <h3>{p.name}</h3>
              <p>{p.line}</p>
            </li>
          );
        })}
      </ul>
      <p className="ip-queue-status" role="status">
        {awake.length === people.length
          ? "A fila inteira voltou a ter cor!"
          : `${awake.length} de ${people.length} voltaram a ter cor`}
      </p>
    </>
  );
};

const IngredientePerdido = () => (
  <div className="ip">
    {/* ---------- Abertura ---------- */}
    <section
      className="ip-hero"
      aria-labelledby="ip-title"
      style={{ "--ip-hero-bg": `url(${A}/cidade-redinha.webp)` }}
    >
      <div className="ip-awning" aria-hidden="true" />
      <div className="ip-wrap ip-hero-grid">
        <h1 id="ip-title" className="ip-logo">
          <Img
            name="logo"
            width="1008"
            height="1226"
            alt="O Ingrediente Perdido"
            loading="eager"
            fetchpriority="high"
          />
        </h1>
        <div className="ip-board">
          <p className="ip-lead">
            Cozinhe os pratos do Rio Grande do Norte e devolva a cor a quem
            esqueceu o sabor.
          </p>
          <p>
            Cinco cidades, cinco receitas tradicionais e uma fila de gente com
            fome. Jogo de cozinha para celular, gratuito, da Baladeira Studio.
          </p>
          <div className="ip-actions">
            <a className="ip-btn" href="#lista-de-interesse">
              Avise-me quando sair
            </a>
            <span className="ip-soon">Em breve para Android</span>
          </div>
        </div>
      </div>
    </section>

    {/* ---------- História ---------- */}
    <section className="ip-stripes" aria-labelledby="ip-story">
      <div className="ip-wrap">
        <h2 id="ip-story" className="ip-heading">
          O livro da bisavó Ernestina
        </h2>
        <ol className="ip-story">
          {story.map((s) => (
            <li key={s.img} className={`ip-frame ip-frame-${s.tone}`}>
              <div className="ip-frame-pic">
                <Img name={s.img} width={s.w} height={s.h} alt={s.alt} />
              </div>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    {/* ---------- A fila volta a ter cor ---------- */}
    <section className="ip-night" aria-labelledby="ip-queue">
      <div className="ip-wrap">
        <h2 id="ip-queue" className="ip-heading">
          Quem come volta a ter cor
        </h2>
        <p className="ip-intro">
          Sem a memória do sabor, as pessoas ficaram cinza. Toque em cada uma
          para servir uma ginga com tapioca.
        </p>
        <Queue />
      </div>
    </section>

    {/* ---------- Cidades ---------- */}
    <section className="ip-paper" aria-labelledby="ip-cities">
      <div className="ip-wrap">
        <h2 id="ip-cities" className="ip-heading">
          Cinco cidades, 25 dias de banca
        </h2>
        <p className="ip-intro">
          Cada cidade tem sua cozinha, seu jeito de preparar e cinco dias de
          trabalho. Os cinco pratos são reconhecidos por lei como patrimônio do
          Rio Grande do Norte.
        </p>
        <ul className="ip-cities">
          {cities.map((c) => (
            <li key={c.id} className="ip-city">
              <div
                className="ip-city-view"
                style={{ backgroundImage: `url(${A}/cidade-${c.id}.webp)` }}
              >
                <Img name={`prato-${c.id}`} width={c.size[0]} height={c.size[1]} />
              </div>
              <div className="ip-city-text">
                <p className="ip-city-name">{c.city}</p>
                <h3>{c.dish}</h3>
                <p>{c.text}</p>
                <p className="ip-stamp">Patrimônio desde {c.law}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>

    {/* ---------- Como se joga ---------- */}
    <section className="ip-stripes" id="como-se-joga" aria-labelledby="ip-how">
      <div className="ip-wrap ip-how">
        <figure className="ip-phone">
          <Img
            name="tela"
            width="624"
            height="1350"
            alt="Tela do jogo na Redinha: a fila de clientes, os pedidos, os pratos, as frigideiras no fogo e a bandeja com ginga, sal, espeto e tapioca"
          />
          <figcaption>Tela em desenvolvimento</figcaption>
        </figure>
        <div>
          <h2 id="ip-how" className="ip-heading">
            Como se joga
          </h2>
          <ol className="ip-steps">
            {steps.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>

    {/* ---------- Acessibilidade ---------- */}
    <section className="ip-night" aria-labelledby="ip-access">
      <div className="ip-wrap">
        <h2 id="ip-access" className="ip-heading">
          Cada um joga do seu jeito
        </h2>
        <p className="ip-intro">
          O jogo pergunta como você prefere jogar antes da primeira partida. Dá
          para mudar depois, em Ajustes.
        </p>
        <ul className="ip-access">
          {access.map((a) => (
            <li key={a.title}>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>

    {/* ---------- Escola ---------- */}
    <section className="ip-paper" aria-labelledby="ip-school">
      <div className="ip-wrap ip-school">
        <Img name="leo" width="600" height="860" className="ip-school-leo" />
        <div>
          <h2 id="ip-school" className="ip-heading">
            Na sala de aula
          </h2>
          <p>
            Feito para estudantes de 6 a 15 anos. A Área do professor prepara o
            aparelho para o próximo estudante, e o livro de receitas conta a
            história de cada prato.
          </p>
          <a
            className="ip-btn"
            href="https://instagram.com/baladeirastudio"
            target="_blank"
            rel="noopener noreferrer"
          >
            Acompanhar no Instagram
            <ExternalMark />
          </a>
        </div>
      </div>
    </section>

    {/* ---------- Lista de interesse ---------- */}
    <section className="ip-night" id="lista-de-interesse" aria-labelledby="ip-list">
      <div className="ip-wrap ip-list">
        <div>
          <h2 id="ip-list" className="ip-heading">
            O jogo fica pronto em breve
          </h2>
          <p>
            Entre na lista de interesse e avisamos por e-mail quando ele puder
            ser baixado.
          </p>
          <p>
            É de escola, da imprensa ou quer falar com a equipe? Conte na
            mensagem.
          </p>
        </div>
        <InterestForm />
      </div>
    </section>
  </div>
);

export default IngredientePerdido;
