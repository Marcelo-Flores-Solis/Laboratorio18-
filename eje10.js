// Paso 12: expresion regular para direcciones url seguras 

const regexUrlSegura = /https:\/\/[^\s"]+/g;

function buscarUrlsSeguras() {
  const texto = document.getElementById("texto").value;
  const lista = document.getElementById("lista-urls");

  lista.innerHTML = "";

  const coincidencias = texto.match(regexUrlSegura);

  if (!coincidencias) {
    const li = document.createElement("li");
    li.textContent = "No se encontraron URLs seguras.";
    lista.appendChild(li);
    return;
  }

  coincidencias.forEach((url) => {
    const li = document.createElement("li");
    li.textContent = url;
    lista.appendChild(li);
  });
}

document.getElementById("btn-buscar").addEventListener("click", buscarUrlsSeguras);
