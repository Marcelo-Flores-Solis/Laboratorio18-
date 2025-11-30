// Paso 13:  Crear la expresión regular para quitar etiquetas HTML 
const regexEtiquetasHtml = /<[^>]*>/g;

function quitarEtiquetas() {
  const textoOriginal = document.getElementById("texto").value;
  const resultado = document.getElementById("resultado");

  const textoLimpio = textoOriginal.replace(regexEtiquetasHtml, "");

  resultado.textContent = textoLimpio;
}

document.getElementById("btn-limpiar").addEventListener("click", quitarEtiquetas);
