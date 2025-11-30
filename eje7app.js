// Paso 9:

import multiplicar,  {dividir } from "./eje7multplicacionDivision.js";
import { sumar, restar } from "./eje7sumaResta.js";

const a = 10;
const b = 0;

console.log("Suma:", sumar(a, b));
console.log("Resta:", restar(a, b));
console.log("Multiplicación:", multiplicar(a, b));

try {
  const resultadoDivision = dividir(a, b);
  console.log("División:", resultadoDivision);
} catch (error) {
  console.log("Error en división:", error.message);
}
