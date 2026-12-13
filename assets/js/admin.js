const formLogin = document.querySelector('#form-login');
const seccionLogin = document.querySelector('#seccion-login');
const seccionPanel = document.querySelector('#seccion-panel');
const usuarioEmail = document.querySelector('#usuario-email');
const mensajeLogin = document.querySelector('.mensaje-login');
const botonIngresar = document.querySelector('.boton-ingresar');
const botonCerrarSesion = document.querySelector('.boton-cerrar-sesion');

formLogin.addEventListener('submit', async (evento) => {
  evento.preventDefault();

  const textoOriginal = botonIngresar.textContent;
  const email = document.querySelector('#login-email').value.trim();
  const password = document.querySelector('#login-password').value;

  mensajeLogin.textContent = '';
  botonIngresar.disabled = true;
  botonIngresar.textContent = 'Ingresando…';

  try {
    await iniciarSesion(email, password);

    seccionLogin.hidden = true;
    seccionPanel.hidden = false;
    usuarioEmail.textContent = sesion.user.email;
    formLogin.reset();
  } catch (error) {
    console.error(error);

    mensajeLogin.textContent =
      error instanceof TypeError
        ? 'No pudimos conectar con el servidor. Intentá de nuevo.'
        : error.message;
  } finally {
    botonIngresar.disabled = false;
    botonIngresar.textContent = textoOriginal;
  }
});

botonCerrarSesion.addEventListener('click', async () => {
  await cerrarSesion();

  seccionPanel.hidden = true;
  seccionLogin.hidden = false;
  document.querySelector('#login-email').focus();
});
