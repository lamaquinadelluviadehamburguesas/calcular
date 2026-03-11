// Función para calcular la potencia
export function calcularPotencia(base, exponente) {
  if (base === "" || exponente === "") {
    return "Ingrese ambos valores";
  }

  const resultado = Math.pow(Number(base), Number(exponente));
  return resultado;
}
