function obtenerCuerposTarjetas() {
  return document.querySelectorAll('.gallery-card .card-body');
}

function crearBotonEliminar() {
  const boton = document.createElement('button');
  boton.type = 'button';
  boton.textContent = 'Eliminar imagen';
  boton.className = 'btn-eliminar-obra mt-3';
  return boton;
}

function agregarBotonEliminar(cuerpoTarjeta) {
  const boton = crearBotonEliminar();
  boton.addEventListener('click', eliminarImagenDeGrilla);
  cuerpoTarjeta.appendChild(boton);
}

function obtenerContenedorObra(boton) {
  return boton.closest('.col');
}

function evitarAperturaModal(evento) {
  evento.preventDefault();
  evento.stopPropagation();
}

function eliminarImagenDeGrilla(evento) {
  evitarAperturaModal(evento);
  const contenedor = obtenerContenedorObra(evento.currentTarget);
  if (contenedor) {
    contenedor.remove();
  }
}

function agregarBotonesEliminar() {
  obtenerCuerposTarjetas().forEach(function(cuerpoTarjeta) {
    agregarBotonEliminar(cuerpoTarjeta);
  });
}

function iniciarEliminarImagen() {
  agregarBotonesEliminar();
}

document.addEventListener('DOMContentLoaded', iniciarEliminarImagen);
