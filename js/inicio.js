function obtenerFechaActual() {
  return new Date().getFullYear();
}

function obtenerElemento(selector) {
  return document.querySelector(selector);
}

function actualizarDerechosReservados() {
  const footerTexto = obtenerElemento('.footer p');
  if (footerTexto) {
    footerTexto.textContent = `Todos los derechos reservados. ${obtenerFechaActual()}.`;
  }
}

function destacarEnlaceActivo() {
  const enlaceInicio = obtenerElemento('a[href="index.html"]');
  if (enlaceInicio) {
    enlaceInicio.classList.add('active');
  }
}

function iniciarPaginaInicio() {
  actualizarDerechosReservados();
  destacarEnlaceActivo();
}

document.addEventListener('DOMContentLoaded', iniciarPaginaInicio);
