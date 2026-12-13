import React, { useEffect, useRef, useState } from "react";

// Vídeos do jogo. Os cards têm todos o mesmo tamanho, com capa 16:9 gerada a
// partir do próprio vídeo; o player só é carregado no pop-up, no formato de
// cada vídeo. Todos ficam hospedados no site para o pop-up poder ler o tempo
// do vídeo: a legenda ao lado (arquivo .vtt em `legendas/`) acompanha esse
// tempo. Para corrigir um texto, edite só o .vtt.
const A = "/assets/brilhante";
const L = `${A}/legendas`;

const videos = [
  {
    key: "apresentacao",
    src: `${A}/apresentacao-brilhante-folclore.mp4`,
    vtt: `${L}/apresentacao.vtt`,
    capTitle: "Narração",
    capNote: "Tradução da narração, que é em inglês.",
    title: "Apresentação do jogo",
    text: "As lendas, as fases e o jogo na sala de aula.",
    duration: "3:10",
    poster: `${A}/video-apresentacao.webp`,
    vertical: false,
  },
  {
    key: "boitata",
    src: `${A}/boitata-brilhante-folclore.mp4`,
    vtt: `${L}/boitata.vtt`,
    capTitle: "Descrição",
    capNote: "O que aparece na tela.",
    title: "Boitatá",
    text: "Do traço à cor: a cobra de fogo do Caderno de Lendas.",
    duration: "2:12",
    poster: `${A}/video-boitata.webp`,
    vertical: true,
  },
  {
    key: "berrador",
    src: `${A}/berrador-brilhante-folclore.mp4`,
    vtt: `${L}/berrador.vtt`,
    capTitle: "Descrição",
    capNote: "O que aparece na tela.",
    title: "Berrador",
    text: "Do traço à cor: a criatura do berro do Caderno de Lendas.",
    duration: "2:39",
    poster: `${A}/video-berrador.webp`,
    vertical: true,
  },
  {
    key: "trocas",
    src: `${A}/trocas-visuais-brilhante-folclore.mp4`,
    vtt: `${L}/trocas.vtt`,
    capTitle: "Descrição",
    capNote: "O que aparece na tela.",
    title: "Trocas visuais",
    text: "Antes e depois do Boitatá, do Berrador e do Papa-figo.",
    duration: "1:12",
    poster: `${A}/video-trocas.webp`,
    vertical: true,
  },
];

// WebVTT simples: blocos separados por linha em branco, "início --> fim".
const toSec = (t) =>
  t
    .trim()
    .split(":")
    .reduce((acc, p) => acc * 60 + parseFloat(p), 0);
const parseVtt = (txt) =>
  txt
    .replace(/\r/g, "")
    .split(/\n\n+/)
    .map((block) => {
      const lines = block.split("\n");
      const i = lines.findIndex((l) => l.includes("-->"));
      if (i < 0) return null;
      return {
        start: toSec(lines[i].split("-->")[0]),
        text: lines.slice(i + 1).join(" ").trim(),
      };
    })
    .filter((c) => c && c.text);

const fmt = (s) =>
  `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

const readPref = (k, fallback) => {
  try {
    const v = localStorage.getItem(k);
    return v === null ? fallback : v === "1";
  } catch (e) {
    return fallback;
  }
};
const savePref = (k, on) => {
  try {
    localStorage.setItem(k, on ? "1" : "0");
  } catch (e) {
    /* sem armazenamento: vale só nesta visita */
  }
};

const VideoGallery = () => {
  const [open, setOpen] = useState(null);
  const [cues, setCues] = useState([]);
  const [active, setActive] = useState(-1);
  const [cc, setCc] = useState(() => readPref("bf-legenda", true));
  const [big, setBig] = useState(() => readPref("bf-legenda-grande", false));
  const dialogRef = useRef(null);
  const openerRef = useRef(null);
  const videoRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  // carrega a legenda do vídeo aberto
  useEffect(() => {
    setCues([]);
    setActive(-1);
    if (!open) return undefined;
    let live = true;
    fetch(open.vtt)
      .then((r) => (r.ok ? r.text() : ""))
      .then((t) => live && setCues(parseVtt(t)))
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [open]);

  // mantém a frase atual no meio da lista (rola só a lista, nunca a página)
  useEffect(() => {
    const list = listRef.current;
    if (!list || active < 0) return;
    const item = list.children[active];
    if (!item) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches;
    list.scrollTo({
      top: item.offsetTop - list.clientHeight / 2 + item.offsetHeight / 2,
      behavior: reduce ? "auto" : "smooth",
    });
  }, [active, cc, big]);

  const sync = () => {
    const v = videoRef.current;
    if (!v) return;
    let i = -1;
    cues.forEach((c, k) => {
      if (v.currentTime >= c.start) i = k;
    });
    if (i !== active) setActive(i);
  };

  const seek = (c) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = c.start + 0.01;
    const p = v.play();
    if (p && p.catch) p.catch(() => {});
  };

  const toggleCc = () => {
    setCc(!cc);
    savePref("bf-legenda", !cc);
  };
  const toggleBig = () => {
    setBig(!big);
    savePref("bf-legenda-grande", !big);
  };

  const show = (v, e) => {
    openerRef.current = e.currentTarget;
    setOpen(v);
  };

  // fecha pelo botão, pela tecla Esc (evento "close") ou tocando fora do vídeo
  const onClose = () => {
    setOpen(null);
    if (openerRef.current) openerRef.current.focus();
  };
  const onBackdrop = (e) => {
    if (e.target === dialogRef.current) dialogRef.current.close();
  };

  const now = active >= 0 ? cues[active] : null;

  return (
    <section
      className="bf-sand bf-videos"
      id="videos"
      aria-labelledby="bf-videos-title"
    >
      <div className="bf-wrap">
        <h2 id="bf-videos-title" className="bf-heading">
          Vídeos
        </h2>
        <ul className="bf-video-list">
          {videos.map((v) => (
            <li key={v.key} className="bf-video bf-paper">
              <button
                type="button"
                className="bf-video-open"
                onClick={(e) => show(v, e)}
                aria-label={`Assistir: ${v.title} (${v.duration})`}
              >
                <span className="bf-video-thumb">
                  <img
                    src={v.poster}
                    alt=""
                    width="960"
                    height="540"
                    loading="lazy"
                  />
                  <span className="bf-video-play" aria-hidden="true" />
                  <span className="bf-video-time">{v.duration}</span>
                </span>
                <span className="bf-video-title">{v.title}</span>
              </button>
              <p>{v.text}</p>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        className="bf-video-dialog"
        aria-label={open ? open.title : "Vídeo"}
        onClose={onClose}
        onClick={onBackdrop}
      >
        {open && (
          <div
            className={`bf-vbox${open.vertical ? " bf-vbox-v" : ""}${
              cc ? " bf-vbox-cc" : ""
            }${big ? " bf-vbox-big" : ""}`}
          >
            <div className="bf-vbar">
              <button
                type="button"
                className="bf-vbtn"
                aria-pressed={cc}
                onClick={toggleCc}
              >
                <span className="bf-vbtn-cc" aria-hidden="true">
                  CC
                </span>
                Legenda<span className="bf-vbtn-long"> ao lado</span>
              </button>
              {cc && (
                <button
                  type="button"
                  className="bf-vbtn"
                  aria-pressed={big}
                  onClick={toggleBig}
                >
                  <span className="bf-vbtn-icon" aria-hidden="true">
                    A+
                  </span>
                  Texto maior
                </button>
              )}
              <button
                type="button"
                className="bf-video-close"
                onClick={() => dialogRef.current.close()}
                aria-label="Fechar o vídeo"
              >
                ×
              </button>
            </div>

            <div className="bf-vstage">
              <div className="bf-video-player">
                <video
                  ref={videoRef}
                  src={open.src}
                  poster={open.poster}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  onTimeUpdate={sync}
                  onSeeked={sync}
                >
                  <track
                    kind="captions"
                    src={open.vtt}
                    srcLang="pt-BR"
                    label="Português"
                  />
                </video>
              </div>

              {cc && (
                <section className="bf-cap" aria-label={open.capTitle}>
                  <div className="bf-cap-head">
                    <h3>{open.capTitle}</h3>
                    <p>{open.capNote}</p>
                  </div>
                  <p className="bf-cap-now">
                    <span>{now ? `Agora · ${fmt(now.start)}` : "Agora"}</span>
                    {now ? now.text : "Dê play para acompanhar."}
                  </p>
                  <ol className="bf-cap-list" ref={listRef}>
                    {cues.map((c, k) => (
                      <li
                        key={c.start}
                        className={
                          k === active ? "is-on" : k < active ? "is-past" : ""
                        }
                      >
                        <button
                          type="button"
                          onClick={() => seek(c)}
                          aria-current={k === active ? "true" : undefined}
                        >
                          <time>{fmt(c.start)}</time>
                          <span>{c.text}</span>
                        </button>
                      </li>
                    ))}
                  </ol>
                </section>
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};

export default VideoGallery;
