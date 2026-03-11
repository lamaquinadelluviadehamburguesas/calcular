import { useState } from "react";
import { calcularPotencia } from "../Componetes/calcular";

function Vista() {

  const [base, setBase] = useState("");
  const [exponente, setExponente] = useState("");
  const [resultado, setResultado] = useState("");

  const calcular = () => {
    const res = calcularPotencia(base, exponente);
    setResultado(res);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Calculadora de Potencia</h2>

      <input
        type="number"
        placeholder="Base"
        value={base}
        onChange={(e) => setBase(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Exponente"
        value={exponente}
        onChange={(e) => setExponente(e.target.value)}
      />

      <br /><br />

      <button onClick={calcular}>
        Calcular
      </button>

      <h3>Resultado: {resultado}</h3>
    </div>
  );
}

export default Vista;
