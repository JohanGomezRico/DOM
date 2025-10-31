
document.addEventListener('DOMContentLoaded', () => {
  const root = document.querySelector('.ejercicio6');
  if (!root) return;

  const preguntas = [
    {
      texto: "¿Cuál es el lenguaje que se ejecuta en el navegador?",
      opciones: ["Python", "C#", "JavaScript", "Java"],
      correcta: 2
    },
    {
      texto: "¿Qué etiqueta se usa para vincular un archivo CSS?",
      opciones: ["<script>", "<link>", "<style>", "<css>"],
      correcta: 1
    },
    {
      texto: "¿Qué significa DOM?",
      opciones: [
        "Document Object Model",
        "Data Object Model",
        "Dynamic Output Method",
        "Document Order Management"
      ],
      correcta: 0
    },
    {
      texto: "¿Cuál de estas es una estructura de datos?",
      opciones: ["Stack", "HTML", "CSS", "HTTP"],
      correcta: 0
    }
  ];

  const textoPregunta = root.querySelector('#textoPregunta');
  const contenedorOpciones = root.querySelector('#contenedorOpciones');
  const barraProgreso = root.querySelector('#barraProgreso');
  const indiceActualEl = root.querySelector('#indiceActual');
  const totalPreguntasEl = root.querySelector('#totalPreguntas');
  const feedbackEl = root.querySelector('#feedback');
  const finalEl = root.querySelector('#final');
  const resultadoFinalEl = root.querySelector('#resultadoFinal');
  const reiniciarBtn = root.querySelector('#reiniciarBtn');

  let indice = 0;
  let puntaje = 0;
  const total = preguntas.length;
  let bloqueado = false; 

  totalPreguntasEl.textContent = total;

  function mostrarPregunta() {
    bloqueado = false;
    finalEl.classList.add('oculto');
    feedbackEl.textContent = '';
    const q = preguntas[indice];
    textoPregunta.textContent = q.texto;
    indiceActualEl.textContent = indice + 1;

    const porcentaje = Math.round((indice / total) * 100);
    barraProgreso.style.width = porcentaje + '%';

    contenedorOpciones.innerHTML = '';
    q.opciones.forEach((op, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = op;
      btn.dataset.index = i;
      btn.addEventListener('click', () => seleccionarOpcion(i, btn));
      contenedorOpciones.appendChild(btn);
    });
  }

  function seleccionarOpcion(seleccion, boton) {
    if (bloqueado) return;
    bloqueado = true;

    const q = preguntas[indice];
    const botones = Array.from(contenedorOpciones.querySelectorAll('button'));

    botones.forEach(b => b.setAttribute('disabled', 'disabled'));

    const correcto = q.correcta === seleccion;
    if (correcto) {
      puntaje++;
      boton.classList.add('correct');
      feedbackEl.textContent = '✅ ¡Correcto!';
      feedbackEl.style.color = '#2e7d32';
    } else {
      boton.classList.add('wrong');
      feedbackEl.textContent = '❌ Incorrecto';
      feedbackEl.style.color = '#c62828';
      const correctoBtn = botones.find(b => Number(b.dataset.index) === q.correcta);
      if (correctoBtn) correctoBtn.classList.add('correct');
    }

    setTimeout(() => {
      indice++;
      if (indice < total) {
        mostrarPregunta();
      } else {
        mostrarResultadoFinal();
      }
    }, 900);
  }

  function mostrarResultadoFinal() {
    textoPregunta.textContent = ' Quiz terminado';
    contenedorOpciones.innerHTML = '';
    barraProgreso.style.width = '100%';
    feedbackEl.textContent = '';
    resultadoFinalEl.textContent = `Tu puntaje: ${puntaje} de ${total} (${Math.round((puntaje/total)*100)}%)`;
    finalEl.classList.remove('oculto');
    indice = 0;
    puntaje = 0;
  }

  reiniciarBtn.addEventListener('click', () => {
    indice = 0;
    puntaje = 0;
    mostrarPregunta();
  });

  mostrarPregunta();
});