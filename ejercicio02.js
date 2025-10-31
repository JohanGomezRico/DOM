const botonTema = document.getElementById('botonTema');
const cuerpo = document.body;

document.addEventListener('DOMContentLoaded', () => {
  const modoGuardado = localStorage.getItem('modo');
  if (modoGuardado === 'oscuro') {
    cuerpo.classList.add('dark-mode');
  }
});

botonTema.addEventListener('click', () => {
  cuerpo.classList.toggle('dark-mode');

  if (cuerpo.classList.contains('dark-mode')) {
    localStorage.setItem('modo', 'oscuro');
  } else {
    localStorage.setItem('modo', 'claro');
  }
});