// Paso3: Usar  fetch  con  promesas  para  leer  datos  de  una  API:  crear  una  función  cargarUsuario(),  consultar  al  API  jsonplaceholder sobre el usuario 10, convertir la respuesta a JSON y mostrar en consola el name, username y el email del usuario

function cargarUsuario() {
  const url = "https://jsonplaceholder.typicode.com/users/10";

  fetch(url)
    .then((respuesta) => respuesta.json())
    .then((data) => {
      console.log("Paso 3 - Promesas");
      console.log("Name:", data.name);
      console.log("Username:", data.username);
      console.log("Email:", data.email);
    })
    .catch((error) => {
      console.error("Error al cargar usuario (paso 3):", error);
    });
}


cargarUsuario();
