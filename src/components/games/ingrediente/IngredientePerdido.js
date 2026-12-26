// Página do jogo O Ingrediente Perdido.
// Segue a direção de arte do GDD: o Rio Grande do Norte de 2087 em cores frias
// (azul neon, cinza metálico, branco clínico) contra a tradição em cores quentes
// (laranja sol, amarelo tapioca, marrom terra) e o caderno de receitas em papel.
// Texto tirado do GDD e do plano de trabalho; nada de dado pessoal do proponente.
import React, { useState } from "react";
import ExternalMark from "../../body/ExternalMark";
import "./IngredientePerdido.css";

const A = "/assets/ingrediente-perdido";

const steps = [
  {
    n: "1",
    title: "Escolha a cidade",
    text: "Um mapa holográfico do Rio Grande do Norte mostra as rotas. Cada cidade guarda um prato.",
  },
  {
    n: "2",
    title: "Ouça a memória",
    text: "Um morador dá a dica: a lembrança de um sabor que ele perdeu.",
  },
  {
    n: "3",
    title: "Cozinhe pelo caderno",
    text: "Corte, mexa e monte com toques e gestos, seguindo as receitas da bisavó Ernestina.",
  },
  {
    n: "4",
    title: "Sirva e desperte",
    text: "Quem come recupera a cor e a memória. Com o prato certo, o cliente volta a sorrir.",
  },
];

// Pratos e lugares citados no GDD. Só a Redinha está no protótipo.
const dishes = [
  { dish: "Ginga com tapioca", place: "Redinha, Natal", now: true },
  { dish: "Carne de sol", place: "Caicó" },
  { dish: "Pastel", place: "Tangará" },
  { dish: "Grude", place: "Extremoz" },
  { dish: "Caldo de cana", place: "Ceará-Mirim" },
  { dish: "Doces de rapadura", place: "Sertão potiguar" },
];

const access = [
  {
    title: "Toque Único",
    text: "Arrastar ou manter pressionado vira um toque só, para quem tem coordenação motora limitada.",
  },
  {
    title: "Modo Calmo",
    text: "Sem cronômetro nas receitas: o foco fica no prato e na história, não na pressa.",
  },
  {
    title: "Nunca só pela cor",
    text: "Cru, cozido e queimado aparecem com ícones e texturas, como fumaça e casca escura.",
  },
  {
    title: "Receita sempre à vista",
    text: "A lista de ingredientes fica no canto da tela durante todo o preparo. Ninguém precisa decorar.",
  },
  {
    title: "Ler e ouvir",
    text: "Texto com contraste alto e letra sem serifa, legendas nos diálogos, janela de LIBRAS nos conteúdos históricos e volume separado para música, efeitos e narração.",
  },
  {
    title: "Alvos grandes e vibração",
    text: "Botões e ingredientes com área de toque ampla, e vibrações diferentes para confirmar cada ação.",
  },
];

const Img = ({ name, w, h, alt = "", className, ...rest }) => (
  <img
    src={`${A}/${name}.webp`}
    alt={alt}
    width={w}
    height={h}
    className={className}
    loading="lazy"
    decoding="async"
    {...rest}
  />
);

const IngredientePerdido = () => {
  const [served, setServed] = useState(false);

  return (
    <div className="ip">
      {/* ---------- Abertura: 2087 ---------- */}
      <section className="ip-hero" aria-labelledby="ip-title">
        <div className="ip-wrap ip-hero-grid">
          <div className="ip-hero-text">
            <p className="ip-kicker">Rio Grande do Norte, 2087</p>
            <h1 id="ip-title" className="ip-title">
              O Ingrediente <span>Perdido</span>
            </h1>
            <p className="ip-lead">
              A comida virou cápsula: nutre o corpo e não tem gosto de nada. No
              sótão de casa, Léo encontra o caderno de receitas da bisavó
              Ernestina e descobre que cada ingrediente é uma âncora de memória.
              Cozinhe os pratos do Rio Grande do Norte e devolva o sabor a quem
              esqueceu.
            </p>
            <div className="ip-actions">
              <span className="ip-btn ip-btn-off" role="note">
                Download em breve
              </span>
              <a className="ip-btn ip-btn-ghost" href="#como-se-joga">
                Como se joga
              </a>
            </div>
            <p className="ip-fine">
              Protótipo em desenvolvimento para Android, gratuito. Para
              estudantes de 6 a 15 anos e para professores.
            </p>
          </div>
          <figure className="ip-hero-art">
            <Img
              name="leo"
              w={666}
              h={667}
              alt="Léo, um menino de jaleco e chapéu de cozinheiro, com uma lupa no olho e um batedor mecânico na mão, ao lado de um fogão a lenha"
              loading="eager"
              fetchpriority="high"
            />
            <figcaption>Léo · arte conceitual</figcaption>
          </figure>
        </div>
      </section>

      {/* ---------- A história ---------- */}
      <section className="ip-story" aria-labelledby="ip-story">
        <div className="ip-wrap ip-story-grid">
          <div className="ip-story-text">
            <h2 id="ip-story" className="ip-heading ip-heading-cold">
              A Crise do Sabor
            </h2>
            <p>
              Em 2087 ninguém mais cozinha. As Cápsulas de Sustento deixam
              todo mundo nutrido e vazio por dentro, e a culinária potiguar foi
              esquecida pela pressa da era digital.
            </p>
            <p>
              Léo tem 10 anos e mora em Natal. Num baú antigo, acha o Diário
              Mágico de Ernestina: páginas de papel manchadas de gordura, com
              receitas e anotações à mão. Ao abrir o livro, os ingredientes
              ganham vida, e a bisavó aparece como guia, em ilustrações sépia.
            </p>
            <p>
              Na cozinha de casa, um laboratório cheio de sintetizadores, Léo
              monta escondido um fogão a lenha. É dali que sai a primeira
              receita.
            </p>
          </div>
          <div className="ip-story-art">
            <figure className="ip-sepia">
              <Img
                name="ernestina"
                w={675}
                h={670}
                alt="Retrato em sépia da bisavó Ernestina, de coque e blusa rendada, desenhado por uma caneta-tinteiro"
              />
              <figcaption>Bisavó Ernestina · arte conceitual</figcaption>
            </figure>
            <Img
              name="livro"
              w={628}
              h={633}
              className="ip-book"
              alt="O caderno de receitas: um livro de capa marrom gasta, com cantos ornamentados e uma fita"
            />
          </div>
        </div>
      </section>

      {/* ---------- Como se joga ---------- */}
      <section className="ip-paper" id="como-se-joga" aria-labelledby="ip-how">
        <div className="ip-wrap">
          <h2 id="ip-how" className="ip-heading">
            Como se joga
          </h2>
          <ol className="ip-steps">
            {steps.map((s) => (
              <li key={s.n} className="ip-step">
                <span className="ip-step-n" aria-hidden="true">
                  {s.n}
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>

          <div className="ip-wake">
            <div className="ip-wake-text">
              <h3 className="ip-subheading">Os Desmemorizados</h3>
              <p>
                Os clientes chegam cinzentos e sem graça. A cada prato bem
                feito, uma onda de cor passa pela comida e pelo lugar, e eles
                ganham de volta detalhes da cidade de origem, como o chapéu de
                couro de quem é de Caicó.
              </p>
              <p>
                As receitas ficam mais difíceis aos poucos, e os clientes, menos
                pacientes. Se muita gente sair insatisfeita, o negócio fecha.
                Cada vitória libera utensílios, ingredientes e verbetes sobre a
                cultura potiguar.
              </p>
              <button
                type="button"
                className="ip-btn ip-btn-warm"
                aria-pressed={served}
                onClick={() => setServed((v) => !v)}
              >
                {served ? "Ver de novo sem cor" : "Servir o prato"}
              </button>
            </div>
            <figure className={`ip-wake-art${served ? " is-awake" : ""}`}>
              <Img
                name="cozinha"
                w={364}
                h={638}
                alt="Esboço da tela de jogo: a Ponte Newton Navarro ao fundo e, embaixo, a bancada com fogão, panelas e pratos"
              />
              <figcaption aria-live="polite">
                {served ? "Memória desperta" : "Mundo sem sabor"}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ---------- Primeira parada e mapa ---------- */}
      <section className="ip-tapioca" aria-labelledby="ip-map">
        <div className="ip-wrap">
          <h2 id="ip-map" className="ip-heading">
            Primeira parada: Mercado da Redinha
          </h2>
          <p className="ip-intro">
            O protótipo começa em Natal, com a ginga com tapioca da Redinha,
            numa praia futurista com a Ponte Newton Navarro acesa em neon. Daí
            em diante, Léo segue pelo mapa para conhecer os pratos nas cidades
            de origem.
          </p>
          <ul className="ip-recipes">
            {dishes.map((d) => (
              <li
                key={d.dish}
                className={`ip-recipe${d.now ? " ip-recipe-now" : ""}`}
              >
                <span className="ip-recipe-dish">{d.dish}</span>
                <span className="ip-recipe-place">{d.place}</span>
                <span className="ip-recipe-tag">
                  {d.now ? "No protótipo" : "Planejado"}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Acessibilidade ---------- */}
      <section className="ip-paper" aria-labelledby="ip-access">
        <div className="ip-wrap">
          <h2 id="ip-access" className="ip-heading">
            Pensado para todo mundo
          </h2>
          <p className="ip-intro">
            O jogo segue as Xbox Accessibility Guidelines para que estudantes
            com diferentes capacidades motoras, visuais, auditivas e cognitivas
            joguem juntos.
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
      <section className="ip-school" aria-labelledby="ip-school">
        <div className="ip-wrap ip-school-grid">
          <div>
            <h2 id="ip-school" className="ip-heading ip-heading-cold">
              Na sala de aula
            </h2>
            <p>
              O jogo vem com planos de aula para professores, gratuitos aqui no
              site, para trabalhar a cultura alimentar do Rio Grande do Norte
              com a turma.
            </p>
          </div>
          <div className="ip-mostra">
            <h3>III Mostra Itinerante de Jogos</h3>
            <p>Visitas a escolas públicas de</p>
            <ul>
              <li>Natal</li>
              <li>Parnamirim</li>
              <li>Ceará-Mirim</li>
              <li>Poço Branco</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- Fecho ---------- */}
      <section className="ip-closing" aria-labelledby="ip-closing">
        <div className="ip-wrap">
          <h2 id="ip-closing" className="ip-heading">
            O sabor está voltando
          </h2>
          <p>
            Acompanhe o desenvolvimento e saiba quando o download abrir.
          </p>
          <a
            className="ip-btn ip-btn-warm"
            href="https://instagram.com/baladeirastudio"
            target="_blank"
            rel="noopener noreferrer"
          >
            Seguir a Baladeira no Instagram
            <ExternalMark />
          </a>
        </div>
      </section>
    </div>
  );
};

export default IngredientePerdido;
