// Paso 15: expresion regular para fechas
const regexFecha = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/(19|20)\d{2}$/;

function validarFecha() {
  const input = document.getElementById("fecha");
  const mensaje = document.getElementById("mensaje");
  const valor = input.value;

  if (regexFecha.test(valor)) {
    mensaje.textContent = "Fecha válida con formato dd/mm/yyyy.";
    mensaje.style.color = "green";
  } else {
    mensaje.textContent = "Fecha inválida. Usa el formato dd/mm/yyyy (ej: 05/11/2025).";
    mensaje.style.color = "red";
  }
}

document.getElementById("btn-validar").addEventListener("click", validarFecha);
