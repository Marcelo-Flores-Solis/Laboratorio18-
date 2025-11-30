// Paso 11: Expresion regular para validar contraseñas

const regexPasswordFuerte = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

function validarPassword() {
  const input = document.getElementById("password");
  const mensaje = document.getElementById("mensaje");
  const password = input.value;

  if (regexPasswordFuerte.test(password)) {
    mensaje.textContent = "Contraseña válida, debil.";
    mensaje.style.color = "green";
  } else {
    mensaje.textContent = "Contraseña inválida. Debe tener mínimo 8 caracteres, 1 mayúscula, 1 minúscula y 1 número.";
    mensaje.style.color = "red";
  }
}

document.getElementById("btn-validar").addEventListener("click", validarPassword);
