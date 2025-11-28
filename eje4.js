// Paso 6: Manipular  arreglos  devueltos  por  AJAX:  consultar  todos  los  usuarios  del  API  jsonplaceholder,  mostrar  en  consola  sólo  los nombres de los usuarios. Usa un forEach para mostrarlos. Usar fetch con async/await
async function cargarUsuarios() {
  const url = "https://jsonplaceholder.typicode.com/users";

  try {
    const respuesta = await fetch(url);
    const usuarios = await respuesta.json();

    console.log("Paso 6 - Nombres de usuarios:");
    usuarios.forEach((usuario) => {
      console.log(usuario.name);
    });
  } catch (error) {
    console.error("Error al cargar usuarios (paso 6):", error);
  }
}

cargarUsuarios();
