function obtenerFormularioContacto() {
  return document.getElementById('formularioContacto');
}

function obtenerValorCampo(idCampo) {
  return document.getElementById(idCampo)?.value.trim() || '';
}

function marcarCampo(idCampo, valido) {
  const campo = document.getElementById(idCampo);
  if (campo) {
    campo.classList.toggle('campo-error', !valido);
  }
}

function campoTieneContenido(idCampo) {
  const valido = obtenerValorCampo(idCampo).length > 0;
  marcarCampo(idCampo, valido);
  return valido;
}

function validarCorreoElectronico() {
  const correo = obtenerValorCampo('correo');
  const valido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
  marcarCampo('correo', valido);
  return valido;
}

function validarFormularioContacto() {
  const nombreValido = campoTieneContenido('nombre');
  const correoValido = validarCorreoElectronico();
  const solicitudValida = campoTieneContenido('solicitud');
  const mensajeValido = campoTieneContenido('mensaje');
  return nombreValido && correoValido && solicitudValida && mensajeValido;
}

function procesarEnvioFormulario(evento) {
  evento.preventDefault();
  if (validarFormularioContacto()) {
    mostrarMensajeExito('Formulario enviado correctamente. Gracias por comunicarte con nosotros.');
    obtenerFormularioContacto().reset();
  } else {
    mostrarMensajeError('Error: debe completar correctamente todos los campos obligatorios.');
  }
}

function iniciarValidacionFormulario() {
  const formulario = obtenerFormularioContacto();
  if (formulario) {
    formulario.addEventListener('submit', procesarEnvioFormulario);
  }
}

document.addEventListener('DOMContentLoaded', iniciarValidacionFormulario);
