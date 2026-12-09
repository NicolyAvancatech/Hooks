import { useState } from "react";

function App() {
  const [valor, setValor] = useState(0);

  function aumentar() {
    setValor(anterior => anterior + 1);
  }

  function diminuir() {
    if (valor > 0)
      setValor(anterior => anterior -1);
  }

  function zerar() {
    setValor(0);
  }

  return(
    <>
      <h1> Contador </h1>

      <button onClick={aumentar}> 
        +1
      </button>

      <button onClick={diminuir}>
        -1
      </button>

      <button onClick={zerar}>
        Zerar
      </button>

      <h1>{valor}</h1>

    </>
  )
}

export default App;