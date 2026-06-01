function obtenerContenedorMensaje() {
  return document.getElementById('mensajeConfirmacion');
}

function limpiarClasesMensaje() {
  const mensaje = obtenerContenedorMensaje();
  if (mensaje) {
    mensaje.classList.remove('mostrar', 'error');
  }
}

function configurarTextoMensaje(texto) {
  const mensaje = obtenerContenedorMensaje();
  if (mensaje) {
    mensaje.textContent = texto;
  }
}

function mostrarMensajeExito(texto) {
  limpiarClasesMensaje();
  configurarTextoMensaje(texto);
  obtenerContenedorMensaje()?.classList.add('mostrar');
}

function mostrarMensajeError(texto) {
  limpiarClasesMensaje();
  configurarTextoMensaje(texto);
  obtenerContenedorMensaje()?.classList.add('mostrar', 'error');
}
