const formLogin = document.querySelector('#form-login');
const seccionLogin = document.querySelector('#seccion-login');
const seccionPanel = document.querySelector('#seccion-panel');
const usuarioEmail = document.querySelector('#usuario-email');
const mensajeLogin = document.querySelector('.mensaje-login');
const botonIngresar = document.querySelector('.boton-ingresar');
const botonCerrarSesion = document.querySelector('.boton-cerrar-sesion');
const mensajeTabla = document.querySelector('.mensaje-tabla');
const tablaContenedor = document.querySelector('.tabla-contenedor');
const tablaProductos = document.querySelector('.tabla-productos');
const tablaCuerpo = tablaProductos.querySelector('tbody');
const tablaCaption = tablaProductos.querySelector('caption');
const formProducto = document.querySelector('#form-producto');
const mensajeProducto = document.querySelector('.mensaje-producto');
const botonGuardar = document.querySelector('.boton-guardar');

const crearFilaProducto = (producto) => {
  const fila = document.createElement('tr');

  const celdaId = document.createElement('td');
  celdaId.className = 'tabla-id';
  celdaId.textContent = producto.id;

  const celdaPortada = document.createElement('td');

  const portada = document.createElement('img');
  portada.className = 'tabla-miniatura';
  portada.src = resolverPortada(producto.portada);
  portada.alt = '';
  portada.width = 40;
  portada.height = 60;
  portada.loading = 'lazy';

  celdaPortada.append(portada);

  const celdaTitulo = document.createElement('th');
  celdaTitulo.scope = 'row';
  celdaTitulo.textContent = producto.titulo;

  const celdaColeccion = document.createElement('td');
  celdaColeccion.textContent = producto.coleccion;

  const celdaPrecio = document.createElement('td');
  celdaPrecio.textContent = formatearPrecio(producto.precio);

  const celdaNovedad = document.createElement('td');
  celdaNovedad.textContent = producto.novedad ? 'Sí' : 'No';

  fila.append(
    celdaId,
    celdaPortada,
    celdaTitulo,
    celdaColeccion,
    celdaPrecio,
    celdaNovedad,
  );

  return fila;
};

const renderizarTabla = async () => {
  tablaContenedor.hidden = true;
  mensajeTabla.hidden = false;
  mensajeTabla.textContent = 'Cargando productos…';
  mensajeTabla.classList.remove('mensaje-error');

  try {
    const productos = await obtenerProductos();

    tablaCuerpo.replaceChildren(...productos.map(crearFilaProducto));
    tablaCaption.textContent = `Productos del catálogo (${productos.length})`;

    tablaContenedor.hidden = false;
    mensajeTabla.hidden = true;
  } catch (error) {
    console.error(error);

    mensajeTabla.textContent =
      'No pudimos cargar los productos. Intentá de nuevo más tarde.';
    mensajeTabla.classList.add('mensaje-error');
  }
};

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
    renderizarTabla();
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

formProducto.addEventListener('submit', async (evento) => {
  evento.preventDefault();

  const textoOriginal = botonGuardar.textContent;
  const titulo = document.querySelector('#producto-titulo').value.trim();
  const coleccion = document.querySelector('#producto-coleccion').value;
  const precio = Number(document.querySelector('#producto-precio').value);
  const portada = document.querySelector('#producto-portada').value.trim();
  const descripcionTexto = document
    .querySelector('#producto-descripcion')
    .value.trim();
  const descripcion = descripcionTexto || null;
  const novedad = document.querySelector('#producto-novedad').checked;

  mensajeProducto.textContent = '';
  mensajeProducto.classList.remove('mensaje-exito', 'mensaje-error');

  botonGuardar.disabled = true;
  botonGuardar.textContent = 'Guardando…';

  try {
    const producto = await crearProducto({
      titulo,
      coleccion,
      precio,
      portada,
      novedad,
      descripcion,
    });

    mensajeProducto.textContent = `Producto agregado: ${producto.titulo}`;
    mensajeProducto.classList.add('mensaje-exito');
    formProducto.reset();
    renderizarTabla();
  } catch (error) {
    console.error(error);

    mensajeProducto.textContent =
      error instanceof TypeError
        ? 'No pudimos conectar con el servidor. Intentá de nuevo.'
        : error.message;
    mensajeProducto.classList.add('mensaje-error');
  } finally {
    botonGuardar.disabled = false;
    botonGuardar.textContent = textoOriginal;
  }
});
