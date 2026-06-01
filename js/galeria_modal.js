function obtenerLightbox() {
  return document.getElementById('lightboxObras');
}

function obtenerCarrusel() {
  return document.getElementById('carouselObras');
}

function obtenerIndiceDesdeTarjeta(tarjeta) {
  const indice = tarjeta?.getAttribute('data-bs-slide-to');
  return Number(indice || 0);
}

function moverCarruselAlIndice(indice) {
  const carruselElemento = obtenerCarrusel();
  if (carruselElemento && window.bootstrap) {
    const carrusel = bootstrap.Carousel.getOrCreateInstance(carruselElemento, { interval: false });
    carrusel.to(indice);
  }
}

function mostrarDetalleObra(evento) {
  const tarjeta = evento.relatedTarget;
  const indice = obtenerIndiceDesdeTarjeta(tarjeta);
  moverCarruselAlIndice(indice);
}

function iniciarModalGaleria() {
  const lightbox = obtenerLightbox();
  if (lightbox) {
    lightbox.addEventListener('show.bs.modal', mostrarDetalleObra);
  }
}

document.addEventListener('DOMContentLoaded', iniciarModalGaleria);
