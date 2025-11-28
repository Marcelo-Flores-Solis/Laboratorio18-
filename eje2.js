// Paso 4: Usar fetch con async/await  para leer datos de una API: crear una función cargarUsuario(), consultar  al API jsonplaceholder sobre el usuario 10, convertir la respuesta a JSON y mostrar en consola el name, username y el email del usuario
async function cargarUsuario() {
  const url = "https://jsonplaceholder.typicode.com/users/10";

  try {
    const respuesta = await fetch(url);
    const data = await respuesta.json();

    console.log("Paso 4 - Async/Await");
    console.log("Name:", data.name);
    console.log("Username:", data.username);
    console.log("Email:", data.email);
  } catch (error) {
    console.error("Error al cargar usuario (paso 4):", error);
  }
}


cargarUsuario();
