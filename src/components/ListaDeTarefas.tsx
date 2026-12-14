import { useState } from "react";
import type { FormEvent } from "react";

type Tarefa = {
  id: number;
  texto: string;
  concluida: boolean;
};

export default function ListaDeTarefas() {
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);
  const [texto, setTexto] = useState("");
  const [proximoId, setProximoId] = useState(1);

  const pendentes = tarefas.filter((t) => !t.concluida).length;

  function adicionar(e: FormEvent) {
    e.preventDefault();
    const limpo = texto.trim();
    if (limpo === "") return;
    setTarefas((anteriores) => [
      ...anteriores,
      { id: proximoId, texto: limpo, concluida: false },
    ]);
    setProximoId((anterior) => anterior + 1);
    setTexto("");
  }

  function alternar(id: number) {
    setTarefas((anteriores) =>
      anteriores.map((t) => (t.id === id ? { ...t, concluida: !t.concluida } : t))
    );
  }

  function remover(id: number) {
    setTarefas((anteriores) => anteriores.filter((t) => t.id !== id));
  }

  return (
    <div>
      <form onSubmit={adicionar} className="linha">
        <input
          type="text"
          value={texto}
          placeholder="Nova tarefa"
          aria-label="Nova tarefa"
          onChange={(e) => setTexto(e.target.value)}
        />
        <button type="submit">Adicionar</button>
      </form>

      <p>
        {pendentes} {pendentes === 1 ? "tarefa pendente" : "tarefas pendentes"}
      </p>

      <ul className="tarefas">
        {tarefas.map((t) => (
          <li key={t.id}>
            <label className={t.concluida ? "concluida" : ""}>
              <input
                type="checkbox"
                checked={t.concluida}
                onChange={() => alternar(t.id)}
              />
              {t.texto}
            </label>
            <button onClick={() => remover(t.id)}>Remover</button>
          </li>
        ))}
      </ul>
    </div>
  );
}