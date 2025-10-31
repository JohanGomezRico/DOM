const reloj = document.getElementById('reloj');

function actualizarReloj() {
  const ahora = new Date();

  let horas = ahora.getHours().toString().padStart(2, '0');
  let minutos = ahora.getMinutes().toString().padStart(2, '0');
  let segundos = ahora.getSeconds().toString().padStart(2, '0');

  reloj.textContent = `${horas}:${minutos}:${segundos}`;

  if (ahora.getHours() >= 6 && ahora.getHours() < 12) {
    reloj.style.color = '#ffb300'; 
    reloj.style.boxShadow = '0 0 15px rgba(255,179,0,0.5)';
  } else if (ahora.getHours() >= 12 && ahora.getHours() < 18) {
    reloj.style.color = '#00bcd4';
    reloj.style.boxShadow = '0 0 15px rgba(0,188,212,0.5)';
  } else {
    reloj.style.color = '#00ff00'; 
    reloj.style.boxShadow = '0 0 15px rgba(0,255,0,0.5)';
  }
}

setInterval(actualizarReloj, 1000);

actualizarReloj();