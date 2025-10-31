const objetivo = document.getElementById('objetivo');
const areaJuego = document.getElementById('areaJuego');
const puntajeSpan = document.getElementById('puntaje');
const tiempoSpan = document.getElementById('tiempo');
const iniciarBtn = document.getElementById('iniciarJuego');
const mensajeFinal = document.getElementById('mensajeFinal');

let puntaje = 0;
let tiempoRestante = 30;
let intervaloTiempo;
let intervaloMovimiento;
let juegoActivo = false;

iniciarBtn.addEventListener('click', () => {
  if (juegoActivo) return;
  juegoActivo = true;
  puntaje = 0;
  tiempoRestante = 30;
  puntajeSpan.textContent = puntaje;
  tiempoSpan.textContent = tiempoRestante;
  mensajeFinal.classList.add('oculto');
  objetivo.style.display = 'block';
  moverObjetivo();

  intervaloTiempo = setInterval(() => {
    tiempoRestante--;
    tiempoSpan.textContent = tiempoRestante;
    if (tiempoRestante <= 0) {
      terminarJuego();
    }
  }, 1000);

  intervaloMovimiento = setInterval(moverObjetivo, 700);
});

objetivo.addEventListener('click', () => {
  if (!juegoActivo) return;
  puntaje++;
  puntajeSpan.textContent = puntaje;
  moverObjetivo();
});

function moverObjetivo() {
  const areaWidth = areaJuego.clientWidth;
  const areaHeight = areaJuego.clientHeight;
  const objetivoSize = objetivo.clientWidth;

  const x = Math.random() * (areaWidth - objetivoSize);
  const y = Math.random() * (areaHeight - objetivoSize);

  objetivo.style.left = `${x}px`;
  objetivo.style.top = `${y}px`;
}

function terminarJuego() {
  juegoActivo = false;
  clearInterval(intervaloTiempo);
  clearInterval(intervaloMovimiento);
  objetivo.style.display = 'none';
  mensajeFinal.textContent = `¡Tiempo terminado! Tu puntaje final fue: ${puntaje}`;
  mensajeFinal.classList.remove('oculto');
}