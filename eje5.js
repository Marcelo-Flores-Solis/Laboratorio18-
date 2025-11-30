// Paso 7: Actualizar el DOM usando datos obtenidos por AJAX

function cargarUsuario() {
  const url = "https://jsonplaceholder.typicode.com/users/2";

  fetch(url)
    .then((respuesta) => respuesta.json())
    .then((data) => {
      console.log("Paso 7 - Usuario 2 (promesas)");
      console.log("Nombre:", data.name);
      console.log("Email:", data.email);
      console.log("Ciudad:", data.address.city);

      document.getElementById("nombre").textContent = "Nombre: " + data.name;
      document.getElementById("email").textContent = "Email: " + data.email;
      document.getElementById("ciudad").textContent = "Ciudad: " + data.address.city;
    })
    .catch((error) => {
      console.error("Error al cargar usuario (paso 7):", error);
    });
}

const boton = document.getElementById("btn-cargar");
boton.addEventListener("click", cargarUsuario);
