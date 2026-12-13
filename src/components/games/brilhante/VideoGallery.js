import React, { useEffect, useRef, useState } from "react";

// Vídeos do jogo. Os cards têm todos o mesmo tamanho, com capa 16:9 gerada a
// partir do próprio vídeo; o player só é carregado no pop-up, no formato de
// cada vídeo. `src` = arquivo hospedado no site (player do navegador);
// `id` = arquivo no Google Drive com link aberto (player do Drive).
const A = "/assets/brilhante";

const videos = [
  {
    key: "apresentacao",
    src: `${A}/apresentacao-brilhante-folclore.mp4`,
    title: "Apresentação do jogo",
    text: "As lendas, as fases e o jogo na sala de aula.",
    duration: "3:10",
    poster: `${A}/video-apresentacao.webp`,
    vertical: false,
  },
  {
    id: "1cxcDMsdTO3-xEyCplzYA-wTqLgDHHgmV",
    title: "Boitatá",
    text: "Do traço à cor: a cobra de fogo do Caderno de Lendas.",
    duration: "2:12",
    poster: `${A}/video-boitata.webp`,
    vertical: true,
  },
  {
    id: "1PKpwdGZ3PYdWI7V4bomQIR5suY0PDcv7",
    title: "Berrador",
    text: "Do traço à cor: a criatura do berro do Caderno de Lendas.",
    duration: "2:39",
    poster: `${A}/video-berrador.webp`,
    vertical: true,
  },
  {
    key: "trocas",
    src: `${A}/trocas-visuais-brilhante-folclore.mp4`,
    title: "Trocas visuais",
    text: "Antes e depois do Boitatá, do Berrador e do Papa-figo.",
    duration: "1:12",
    poster: `${A}/video-trocas.webp`,
    vertical: true,
  },
];

const VideoGallery = () => {
  const [open, setOpen] = useState(null);
  const dialogRef = useRef(null);
  const openerRef = useRef(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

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
            <li key={v.key || v.id} className="bf-video bf-paper">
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
            className={`bf-video-player${
              open.vertical ? " bf-video-player-v" : ""
            }`}
          >
            <button
              type="button"
              className="bf-video-close"
              onClick={() => dialogRef.current.close()}
              aria-label="Fechar o vídeo"
            >
              ×
            </button>
            {open.src ? (
              <video
                src={open.src}
                poster={open.poster}
                controls
                autoPlay
                playsInline
                preload="metadata"
              />
            ) : (
              <iframe
                src={`https://drive.google.com/file/d/${open.id}/preview`}
                title={`Vídeo: ${open.title}`}
                allow="autoplay; fullscreen"
                allowFullScreen
              />
            )}
          </div>
        )}
      </dialog>
    </section>
  );
};

export default VideoGallery;
