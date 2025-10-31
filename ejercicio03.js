document.addEventListener("DOMContentLoaded", () => {
  const galeria = document.querySelector(".ejercicio3 .galeria");
  const visor = document.getElementById("visor");
  const imagenAmpliada = document.getElementById("imagenAmpliada");
  const cerrarBtn = document.getElementById("cerrarBtn");

  galeria.addEventListener("click", (e) => {
    if (e.target.classList.contains("miniatura")) {
      imagenAmpliada.src = e.target.src;
      visor.classList.remove("oculto");
    }
  });

  cerrarBtn.addEventListener("click", () => {
    visor.classList.add("oculto");
  });

  visor.addEventListener("click", (e) => {
    if (e.target === visor) {
      visor.classList.add("oculto");
    }
  });
});