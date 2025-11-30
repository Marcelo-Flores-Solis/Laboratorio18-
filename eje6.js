// Paso 8: Actualizar el DOM usando datos obtenidos por AJAX

async function cargarUsuario() {
  const url = "https://jsonplaceholder.typicode.com/users/2";

  try {
    const respuesta = await fetch(url);
    const data = await respuesta.json();

    console.log("Paso 8 - Usuario 2 (async/await)");
    console.log("Nombre:", data.name);
    console.log("Email:", data.email);
    console.log("Ciudad:", data.address.city);

    document.getElementById("nombre").textContent = "Nombre: " + data.name;
    document.getElementById("email").textContent = "Email: " + data.email;
    document.getElementById("ciudad").textContent = "Ciudad: " + data.address.city;
  } catch (error) {
    console.error("Error al cargar usuario (paso 8):", error);
  }
}

const boton = document.getElementById("btn-cargar");
boton.addEventListener("click", cargarUsuario);
