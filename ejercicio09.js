const entrada = document.getElementById("entradaTexto");
const salida = document.getElementById("salidaTexto");

entrada.addEventListener("input", () => {
  const texto = entrada.value;
  salida.innerHTML = ""; 

  for (let char of texto) {
    const span = document.createElement("span");

    if (/[aeiouáéíóú]/i.test(char)) {
      span.textContent = char.toUpperCase();
      span.style.color = "#e91e63"; 
    } else if (/[0-9]/.test(char)) {
      span.textContent = char;
      span.style.color = "#2196f3";
    } else {
      span.textContent = char.toLowerCase();
      span.style.color = "#333";
    }

    span.style.opacity = "0";
    span.style.transform = "scale(0.5)";
    salida.appendChild(span);

    setTimeout(() => {
      span.style.opacity = "1";
      span.style.transform = "scale(1)";
    }, 50);
  }
});