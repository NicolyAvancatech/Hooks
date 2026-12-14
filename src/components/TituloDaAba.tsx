import { useEffect, useState } from "react";

const TITULO_PADRAO = "Prática de React Hooks";

export default function TituloDaAba() {
  const [nome, setNome] = useState("");

  useEffect(() => {
    const limpo = nome.trim();
    document.title = limpo === "" ? TITULO_PADRAO : `Olá, ${limpo}!`;
  }, [nome]);

  return (
    <div>
      <label htmlFor="nome">Seu nome</label>
      <input
        id="nome"
        type="text"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />
      <p>Olhe o título da aba do navegador.</p>
    </div>
  );
}