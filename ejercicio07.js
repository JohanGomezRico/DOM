const formulario = document.getElementById("formulario");
const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const password = document.getElementById("password");

formulario.addEventListener("submit", (e) => {
  e.preventDefault();
  validarFormulario();
});

function validarFormulario() {
  validarCampo(nombre, nombre.value.trim() !== "", "El nombre es obligatorio");
  validarCampo(
    correo,
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.value),
    "Correo inválido"
  );
  validarCampo(
    password,
    password.value.length >= 8,
    "La contraseña debe tener al menos 8 caracteres"
  );

  if (
    nombre.classList.contains("valido") &&
    correo.classList.contains("valido") &&
    password.classList.contains("valido")
  ) {
    alert("✅ Formulario enviado correctamente");
    formulario.reset();
    [nombre, correo, password].forEach((campo) =>
      campo.classList.remove("valido")
    );
    document
      .querySelectorAll(".error")
      .forEach((e) => (e.textContent = ""));
  }
}

function validarCampo(campo, condicion, mensaje) {
  const error = campo.nextElementSibling;
  if (condicion) {
    campo.classList.add("valido");
    campo.classList.remove("invalido");
    error.textContent = "";
  } else {
    campo.classList.add("invalido");
    campo.classList.remove("valido");
    error.textContent = mensaje;
  }
}