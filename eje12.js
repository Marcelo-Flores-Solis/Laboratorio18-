// Paso 14: expresion regular para dividir texto en oraciones

const regexSeparadorOraciones = /[.!?]+/;

function dividirEnOraciones() {
  const texto = document.getElementById("texto").value;
  const resultado = document.getElementById("resultado");

  let partes = texto.split(regexSeparadorOraciones);

  partes = partes.filter((oracion) => oracion.length > 0);

  resultado.textContent = JSON.stringify(partes);
}

document.getElementById("btn-dividir").addEventListener("click", dividirEnOraciones);
