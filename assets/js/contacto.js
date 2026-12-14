const formularioContacto = document.querySelector('#form-contacto');
const mensajeContacto = document.querySelector('.mensaje-contacto');

const enviarFormularioContacto = (evento) => {
  evento.preventDefault();

  const nombre = document.querySelector('#contacto-nombre').value.trim();
  const email = document.querySelector('#contacto-email').value.trim();

  mensajeContacto.textContent = `¡Gracias, ${nombre}! Te vamos a responder a ${email}`;
  mensajeContacto.classList.add('mensaje-exito');
  formularioContacto.reset();
};

if (formularioContacto && mensajeContacto) {
  formularioContacto.addEventListener('submit', enviarFormularioContacto);
}
