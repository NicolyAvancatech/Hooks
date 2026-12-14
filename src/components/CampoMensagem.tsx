import { useState } from "react";

const LIMITE = 80;

export default function CampoMensagem() {
  const [mensagem, setMensagem] = useState("");

  return (
    <div>
      <label htmlFor="mensagem">Mensagem</label>
      <input
        id="mensagem"
        type="text"
        value={mensagem}
        maxLength={LIMITE}
        onChange={(e) => setMensagem(e.target.value)}
      />
      <div className="linha">
        <span>{mensagem.length}/{LIMITE}</span>
        <button onClick={() => setMensagem("")}>Limpar</button>
      </div>
      {mensagem.length === LIMITE && <p className="aviso">Limite atingido</p>}
    </div>
  );
}