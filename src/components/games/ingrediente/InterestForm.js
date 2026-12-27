import React, { useState } from "react";
import emailjs from "emailjs-com";

const EMPTY = { name: "", email: "", message: "" };

// Same EmailJS service and template as the Contato page: each entry arrives as an email.
const InterestForm = () => {
  const [data, setData] = useState(EMPTY);
  const [state, setState] = useState("idle"); // idle | sending | done | error

  const change = (e) => setData({ ...data, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (state === "sending") return;
    setState("sending");
    emailjs
      .send(
        "service_ghyov34",
        "template_olzuvwj",
        {
          name: data.name,
          email: data.email,
          message: `[Lista de interesse: O Ingrediente Perdido] ${data.message.trim() || "Sem mensagem."}`,
        },
        "Am1lQvZa94MJmF-2l"
      )
      .then(
        () => {
          setData(EMPTY);
          setState("done");
        },
        () => setState("error")
      );
  };

  return (
    <form className="ip-form" onSubmit={submit}>
      <label htmlFor="ip-name">Nome</label>
      <input
        id="ip-name"
        name="name"
        type="text"
        autoComplete="name"
        maxLength={120}
        required
        value={data.name}
        onChange={change}
      />
      <label htmlFor="ip-email">E-mail</label>
      <input
        id="ip-email"
        name="email"
        type="email"
        autoComplete="email"
        maxLength={200}
        required
        value={data.email}
        onChange={change}
      />
      <label htmlFor="ip-message">Mensagem (opcional)</label>
      <textarea
        id="ip-message"
        name="message"
        rows={3}
        maxLength={1000}
        value={data.message}
        onChange={change}
      />
      <p className="ip-form-note">
        Usamos seus dados só para avisar sobre o jogo e responder sua mensagem.
        Para sair da lista, escreva para{" "}
        <a href="mailto:baladeirastudio@gmail.com">baladeirastudio@gmail.com</a>.
        Se você tem menos de 18 anos, peça a um responsável para se inscrever.
      </p>
      <button type="submit" className="ip-btn" aria-disabled={state === "sending"}>
        {state === "sending" ? "Enviando..." : "Entrar na lista"}
      </button>
      <p className="ip-form-status" role="status">
        {state === "done" && "Pronto! Você está na lista."}
        {state === "error" &&
          "Não foi possível enviar. Confira a internet e tente de novo."}
      </p>
    </form>
  );
};

export default InterestForm;
