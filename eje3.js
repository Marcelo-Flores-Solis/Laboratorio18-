// Paso 5: Manipular  arreglos  devueltos  por  AJAX:  consultar  todos  los  usuarios  del  API  jsonplaceholder,  mostrar  en  consola  sólo  los nombres de los usuarios. Usa un forEach para mostrarlos. Usar fetch con promesas

function cargarUsuarios() {
  const url = "https://jsonplaceholder.typicode.com/users";

  fetch(url)
    .then((respuesta) => respuesta.json())
    .then((usuarios) => {
      console.log("Paso 5 - Nombres de usuarios:");
      usuarios.forEach((usuario) => {
        console.log(usuario.name);
      });
    })
    .catch((error) => {
      console.error("Error al cargar usuarios (paso 5):", error);
    });
}


cargarUsuarios();
