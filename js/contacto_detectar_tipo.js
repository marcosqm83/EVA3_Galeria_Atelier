function obtenerCampoMensaje() {
  return document.getElementById('mensaje');
}

function obtenerCampoSolicitud() {
  return document.getElementById('solicitud');
}

function normalizarTexto(texto) {
  return texto.toLowerCase().trim();
}

function textoIncluyeCompra(texto) {
  return normalizarTexto(texto).includes('compra');
}

function textoIncluyeVenta(texto) {
  return normalizarTexto(texto).includes('venta');
}

function actualizarTipoSolicitud() {
  const mensaje = obtenerCampoMensaje();
  const solicitud = obtenerCampoSolicitud();
  const texto = mensaje?.value || '';
  if (!solicitud) return;
  if (textoIncluyeCompra(texto)) {
    solicitud.value = 'compra';
  } else if (textoIncluyeVenta(texto)) {
    solicitud.value = 'venta';
  }
}

function iniciarDeteccionTipoSolicitud() {
  const mensaje = obtenerCampoMensaje();
  if (mensaje) {
    mensaje.addEventListener('input', actualizarTipoSolicitud);
  }
}

document.addEventListener('DOMContentLoaded', iniciarDeteccionTipoSolicitud);
