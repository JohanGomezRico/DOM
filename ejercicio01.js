const input = document.getElementById('nuevaTarea');
const btnAgregar = document.getElementById('agregarBtn');
const lista = document.getElementById('listaTareas');
const mensaje = document.getElementById('mensajeVacio');

document.addEventListener('DOMContentLoaded', cargarTareas);

btnAgregar.addEventListener('click', agregarTarea);

function agregarTarea() {
  const texto = input.value.trim();
  if (texto === '') return;

  const li = document.createElement('li');
  li.textContent = texto;

  const btnEliminar = document.createElement('button');
  btnEliminar.textContent = 'Eliminar';
  btnEliminar.classList.add('eliminar');
  btnEliminar.addEventListener('click', () => {
    li.remove();
    guardarTareas();
    mostrarMensaje();
  });

  li.appendChild(btnEliminar);
  lista.appendChild(li);
  input.value = '';
  guardarTareas();
  mostrarMensaje();
}

function mostrarMensaje() {
  mensaje.style.display = lista.children.length === 0 ? 'block' : 'none';
}

function guardarTareas() {
  const tareas = [];
  lista.querySelectorAll('li').forEach(li => {
    tareas.push(li.firstChild.textContent);
  });
  localStorage.setItem('tareas', JSON.stringify(tareas));
}

function cargarTareas() {
  const tareasGuardadas = JSON.parse(localStorage.getItem('tareas')) || [];
  tareasGuardadas.forEach(t => {
    const li = document.createElement('li');
    li.textContent = t;

    const btnEliminar = document.createElement('button');
    btnEliminar.textContent = 'Eliminar';
    btnEliminar.classList.add('eliminar');
    btnEliminar.addEventListener('click', () => {
      li.remove();
      guardarTareas();
      mostrarMensaje();
    });

    li.appendChild(btnEliminar);
    lista.appendChild(li);
  });
  mostrarMensaje();
}