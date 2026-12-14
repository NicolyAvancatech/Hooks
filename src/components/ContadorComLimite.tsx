import { useState } from "react";

export default function ContadorComLimite() {
  const [contagem, setContagem] = useState(0);

  return (
    <div>
      <p className="valor" aria-live="polite">{contagem}</p>
      <div className="linha">
        <button onClick={() => setContagem((anterior) => anterior + 1)}>+1</button>
        <button
          onClick={() => setContagem((anterior) => anterior - 1)}
          disabled={contagem === 0}
        >
          −1
        </button>
        <button onClick={() => setContagem(0)}>Zerar</button>
      </div>
    </div>
  );
}