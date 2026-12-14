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
const tituloAlta = document.querySelector('#titulo-alta');
const seccionAlta = document.querySelector('.admin-alta');
const botonCancelar = document.querySelector('.boton-cancelar');

let productosAdmin = [];
let idEditando = null;

const crearFilaProducto = (producto) => {
  const fila = document.createElement('tr');

  const celdaId = document.createElement('td');
  celdaId.className = 'tabla-id';
  celdaId.dataset.label = 'ID';
  celdaId.textContent = producto.id;

  const celdaPortada = document.createElement('td');
  celdaPortada.className = 'tabla-portada';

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
  celdaColeccion.dataset.label = 'Colección';
  celdaColeccion.textContent = producto.coleccion;

  const celdaPrecio = document.createElement('td');
  celdaPrecio.dataset.label = 'Precio';
  celdaPrecio.textContent = formatearPrecio(producto.precio);

  const celdaNovedad = document.createElement('td');
  celdaNovedad.dataset.label = 'Novedad';
  celdaNovedad.textContent = producto.novedad ? 'Sí' : 'No';

  const celdaAcciones = document.createElement('td');
  celdaAcciones.className = 'tabla-acciones';

  const botonEditar = document.createElement('button');
  botonEditar.type = 'button';
  botonEditar.className = 'boton-editar';
  botonEditar.textContent = 'Editar';
  botonEditar.dataset.accion = 'editar';
  botonEditar.dataset.id = producto.id;
  botonEditar.setAttribute('aria-label', `Editar ${producto.titulo}`);

  const botonEliminar = document.createElement('button');
  botonEliminar.type = 'button';
  botonEliminar.className = 'boton-eliminar';
  botonEliminar.textContent = 'Eliminar';
  botonEliminar.dataset.accion = 'eliminar';
  botonEliminar.dataset.id = producto.id;
  botonEliminar.setAttribute('aria-label', `Eliminar ${producto.titulo}`);

  celdaAcciones.append(botonEditar, botonEliminar);

  fila.append(
    celdaId,
    celdaPortada,
    celdaTitulo,
    celdaColeccion,
    celdaPrecio,
    celdaNovedad,
    celdaAcciones,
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

    productosAdmin = productos;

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

const entrarEnEdicion = (producto) => {
  idEditando = producto.id;
  document.querySelector('#producto-titulo').value = producto.titulo;
  document.querySelector('#producto-coleccion').value = producto.coleccion;
  document.querySelector('#producto-precio').value = producto.precio;
  document.querySelector('#producto-portada').value = producto.portada;
  document.querySelector('#producto-descripcion').value =
    producto.descripcion ?? '';
  document.querySelector('#producto-novedad').checked = producto.novedad;

  tituloAlta.textContent = 'Editar producto';
  botonGuardar.textContent = 'Guardar cambios';
  botonCancelar.hidden = false;

  mensajeProducto.textContent = '';
  mensajeProducto.classList.remove('mensaje-exito', 'mensaje-error');

  seccionAlta.scrollIntoView({ behavior: 'smooth' });
};

const salirDeEdicion = () => {
  idEditando = null;
  formProducto.reset();
  tituloAlta.textContent = 'Agregar producto';
  botonGuardar.textContent = 'Agregar producto';
  botonCancelar.hidden = true;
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

  salirDeEdicion();
  mensajeProducto.textContent = '';
  mensajeProducto.classList.remove('mensaje-exito', 'mensaje-error');
});

formProducto.addEventListener('submit', async (evento) => {
  evento.preventDefault();

  const titulo = document.querySelector('#producto-titulo').value.trim();
  const coleccion = document.querySelector('#producto-coleccion').value;
  const precio = Number(document.querySelector('#producto-precio').value);
  const portada = document.querySelector('#producto-portada').value.trim();
  const descripcionTexto = document
    .querySelector('#producto-descripcion')
    .value.trim();
  const descripcion = descripcionTexto || null;
  const novedad = document.querySelector('#producto-novedad').checked;

  const datos = {
    titulo,
    coleccion,
    precio,
    portada,
    novedad,
    descripcion,
  };

  mensajeProducto.textContent = '';
  mensajeProducto.classList.remove('mensaje-exito', 'mensaje-error');

  botonGuardar.disabled = true;
  botonGuardar.textContent = 'Guardando…';

  try {
    const producto =
      idEditando === null
        ? await crearProducto(datos)
        : await actualizarProducto(idEditando, datos);

    mensajeProducto.textContent =
      idEditando === null
        ? `Producto agregado: ${producto.titulo}`
        : `Producto actualizado: ${producto.titulo}`;
    mensajeProducto.classList.add('mensaje-exito');

    salirDeEdicion();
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
    botonGuardar.textContent =
      idEditando !== null ? 'Guardar cambios' : 'Agregar producto';
  }
});

botonCancelar.addEventListener('click', () => {
  salirDeEdicion();

  mensajeProducto.textContent = '';
  mensajeProducto.classList.remove('mensaje-exito', 'mensaje-error');
});

tablaCuerpo.addEventListener('click', async (evento) => {
  const boton = evento.target.closest('[data-accion]');

  if (!boton) {
    return;
  }

  const id = Number(boton.dataset.id);
  const producto = productosAdmin.find((item) => item.id === id);

  if (boton.dataset.accion === 'editar') {
    entrarEnEdicion(producto);
  }

  if (boton.dataset.accion === 'eliminar') {
    const confirmado = confirm(
      `¿Eliminar "${producto.titulo}"? Esta acción no se puede deshacer.`,
    );

    if (!confirmado) {
      return;
    }

    boton.disabled = true;

    try {
      await eliminarProducto(id);

      if (producto.id === idEditando) {
        salirDeEdicion();
      }

      mensajeProducto.textContent = `Producto eliminado: ${producto.titulo}`;
      mensajeProducto.classList.remove('mensaje-error');
      mensajeProducto.classList.add('mensaje-exito');

      renderizarTabla();
    } catch (error) {
      console.error(error);

      boton.disabled = false;
      mensajeProducto.textContent =
        error instanceof TypeError
          ? 'No pudimos conectar con el servidor. Intentá de nuevo.'
          : error.message;
      mensajeProducto.classList.remove('mensaje-exito');
      mensajeProducto.classList.add('mensaje-error');
    }
  }
});
