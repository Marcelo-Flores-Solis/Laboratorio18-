// Alumno: TU NOMBRE - Colaboré con: IA

function cargarUsuario() {
  const url = "https://jsonplaceholder.typicode.com/users/10";

  fetch(url)
    .then((respuesta) => respuesta.json())
    .then((data) => {
      console.log("Paso 3 - Promesas");
      console.log("Name:", data.name);
      console.log("Username:", data.username);
      console.log("Email:", data.email);

      const resultado = document.getElementById("resultado");
      resultado.textContent =
        `Nombre: ${data.name} | Usuario: ${data.username} | Email: ${data.email}`;
    })
    .catch((error) => {
      console.error("Error al cargar usuario (paso 3):", error);
    });
}

cargarUsuario();
