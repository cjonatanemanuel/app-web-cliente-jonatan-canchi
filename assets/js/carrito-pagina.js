let productos = [];

const listaCarrito = document.querySelector('.lista-carrito');
const resumen = document.querySelector('.resumen');
const resumenUnidades = document.querySelector('.resumen-unidades');
const resumenImporte = document.querySelector('.resumen-importe');
const resumenTotalImporte = document.querySelector('.resumen-total-importe');
const botonFinalizar = document.querySelector('.boton-finalizar');
const botonVaciar = document.querySelector('.boton-vaciar');
const dialogo = document.querySelector('#dialogo-compra');
const dialogoPedido = document.querySelector('.dialogo-pedido');
const dialogoCantidad = document.querySelector('.dialogo-cantidad');
const dialogoTotal = document.querySelector('.dialogo-total');
const botonVolver = document.querySelector('.boton-volver');

const resolverPortada = (ruta) =>
  ruta.startsWith('http') ? ruta : `../${ruta}`;

const obtenerItems = () =>
  obtenerCarrito()
    .map((item) => ({
      producto: productos.find((producto) => producto.id === item.id),
      cantidad: item.cantidad,
    }))
    .filter((item) => item.producto);

const calcularTotales = (items) => {
  const unidades = items.reduce((total, item) => total + item.cantidad, 0);
  const importe = items.reduce(
    (total, item) => total + item.producto.precio * item.cantidad,
    0,
  );

  return { unidades, importe };
};

const crearFila = (item) => {
  const { producto, cantidad } = item;

  const fila = document.createElement('article');
  fila.className = 'fila-carrito';

  const portada = document.createElement('img');
  portada.src = resolverPortada(producto.portada);
  portada.alt = '';
  portada.loading = 'lazy';

  const info = document.createElement('div');
  info.className = 'fila-info';

  const titulo = document.createElement('h3');
  titulo.textContent = producto.titulo;

  const coleccion = document.createElement('p');
  coleccion.textContent = producto.coleccion;

  const precioUnitario = document.createElement('p');
  precioUnitario.textContent = `${formatearPrecio(producto.precio)} c/u`;

  info.append(titulo, coleccion, precioUnitario);

  const controles = document.createElement('div');
  controles.className = 'fila-cantidad';

  const botonRestar = document.createElement('button');
  botonRestar.type = 'button';
  botonRestar.dataset.accion = 'restar';
  botonRestar.dataset.id = producto.id;
  botonRestar.setAttribute('aria-label', 'Quitar una unidad');
  botonRestar.textContent = '−';

  const cantidadTexto = document.createElement('span');
  cantidadTexto.textContent = cantidad;

  const botonSumar = document.createElement('button');
  botonSumar.type = 'button';
  botonSumar.dataset.accion = 'sumar';
  botonSumar.dataset.id = producto.id;
  botonSumar.setAttribute('aria-label', 'Sumar una unidad');
  botonSumar.textContent = '+';

  controles.append(botonRestar, cantidadTexto, botonSumar);

  const subtotal = document.createElement('p');
  subtotal.className = 'fila-subtotal';
  subtotal.textContent = formatearPrecio(producto.precio * cantidad);

  const eliminar = document.createElement('button');
  eliminar.type = 'button';
  eliminar.className = 'fila-eliminar';
  eliminar.dataset.accion = 'eliminar';
  eliminar.dataset.id = producto.id;
  eliminar.textContent = 'Eliminar';

  fila.append(portada, info, controles, subtotal, eliminar);

  return fila;
};

const mostrarMensajeLista = (texto) => {
  listaCarrito.replaceChildren();

  const mensaje = document.createElement('p');
  mensaje.className = 'carrito-vacio';
  mensaje.textContent = texto;
  listaCarrito.append(mensaje);
};

const renderizarCarrito = () => {
  const items = obtenerItems();

  listaCarrito.replaceChildren();

  if (items.length === 0) {
    resumen.hidden = true;

    const vacio = document.createElement('p');
    vacio.className = 'carrito-vacio';
    vacio.textContent = 'Tu carrito está vacío';

    const enlace = document.createElement('a');
    enlace.href = '../index.html#catalogo';
    enlace.textContent = 'Ver el catálogo';

    vacio.append(' ', enlace);
    listaCarrito.append(vacio);

    return;
  }

  resumen.hidden = false;

  items.forEach((item) => {
    listaCarrito.append(crearFila(item));
  });

  const { unidades, importe } = calcularTotales(items);

  resumenUnidades.textContent = unidades;
  resumenImporte.textContent = formatearPrecio(importe);
  resumenTotalImporte.textContent = formatearPrecio(importe);
};

const finalizarCompra = () => {
  const items = obtenerItems();
  const { unidades, importe } = calcularTotales(items);
  const numeroPedido = String(Date.now()).slice(-6);

  dialogoPedido.textContent = `Pedido N.° MC-${numeroPedido}`;
  dialogoCantidad.textContent = unidades;
  dialogoTotal.textContent = formatearPrecio(importe);
  dialogo.showModal();
};

listaCarrito.addEventListener('click', (evento) => {
  const boton = evento.target.closest('[data-accion]');

  if (!boton) {
    return;
  }

  const id = Number(boton.dataset.id);

  if (boton.dataset.accion === 'sumar') {
    cambiarCantidad(id, 1);
  } else if (boton.dataset.accion === 'restar') {
    cambiarCantidad(id, -1);
  } else if (boton.dataset.accion === 'eliminar') {
    eliminarDelCarrito(id);
  }

  renderizarCarrito();
});

botonVaciar.addEventListener('click', () => {
  if (confirm('¿Seguro que querés vaciar el carrito?')) {
    vaciarCarrito();
    renderizarCarrito();
  }
});

botonFinalizar.addEventListener('click', finalizarCompra);

botonVolver.addEventListener('click', () => {
  dialogo.close();
});

dialogo.addEventListener('close', () => {
  vaciarCarrito();
  window.location.href = '../index.html';
});

const iniciarPaginaCarrito = async () => {
  mostrarMensajeLista('Cargando tu carrito…');

  try {
    productos = await obtenerProductos();
    renderizarCarrito();
  } catch (error) {
    console.error(error);
    mostrarMensajeLista(
      'No pudimos cargar tu carrito. Intentá de nuevo más tarde.',
    );
    resumen.hidden = true;
  }
};

iniciarPaginaCarrito();
