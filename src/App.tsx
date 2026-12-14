import ContadorComLimite from "./components/ContadorComLimite";
import CampoMensagem from "./components/CampoMensagem";
import ListaDeTarefas from "./components/ListaDeTarefas";
import TituloDaAba from "./components/TituloDaAba";
import Cronometro from "./components/Cronometro";
import "./App.css";

export default function App() {
  return (
    <main>
      <h1>Prática de React Hooks</h1>

      <section>
        <h2>1. Contador com limite</h2>
        <ContadorComLimite />
      </section>

      <section>
        <h2>2. Campo de mensagem com contador</h2>
        <CampoMensagem />
      </section>

      <section>
        <h2>3. Lista de tarefas interativa</h2>
        <ListaDeTarefas />
      </section>

      <section>
        <h2>4. Título da aba personalizado</h2>
        <TituloDaAba />
      </section>

      <section>
        <h2>5. Cronômetro com pausa</h2>
        <Cronometro />
      </section>
    </main>
  );
}