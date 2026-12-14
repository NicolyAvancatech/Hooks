import { useEffect, useState } from "react";

export default function Cronometro() {
  const [segundos, setSegundos] = useState(0);
  const [ativo, setAtivo] = useState(false);

  useEffect(() => {
    if (!ativo) return;

    const id = setInterval(() => {
      setSegundos((anterior) => anterior + 1);
    }, 1000);

    return () => clearInterval(id);
  }, [ativo]);

  function zerar() {
    setAtivo(false);
    setSegundos(0);
  }

  return (
    <div>
      <p className="valor" aria-live="off">{segundos}s</p>
      <div className="linha">
        <button onClick={() => setAtivo(true)}>Iniciar</button>
        <button onClick={() => setAtivo(false)}>Pausar</button>
        <button onClick={zerar}>Zerar</button>
      </div>
    </div>
  );
}