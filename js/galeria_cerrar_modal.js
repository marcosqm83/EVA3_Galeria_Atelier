function obtenerBotonCerrarModal() {
  return document.querySelector('#lightboxObras .btn-close');
}

function obtenerInstanciaModal() {
  const modal = document.getElementById('lightboxObras');
  if (modal && window.bootstrap) {
    return bootstrap.Modal.getOrCreateInstance(modal);
  }
  return null;
}

function cerrarModalGaleria() {
  const instanciaModal = obtenerInstanciaModal();
  if (instanciaModal) {
    instanciaModal.hide();
  }
}

function asignarEventoCerrarModal() {
  const botonCerrar = obtenerBotonCerrarModal();
  if (botonCerrar) {
    botonCerrar.addEventListener('click', cerrarModalGaleria);
  }
}

function iniciarCierreModalGaleria() {
  asignarEventoCerrarModal();
}

document.addEventListener('DOMContentLoaded', iniciarCierreModalGaleria);
