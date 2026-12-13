let productos = [];

const formatearPrecio = (precio) => `$${precio.toLocaleString('es-AR')}`;

const crearCard = (producto, mostrarBadge) => {
  const card = document.createElement('article');
  card.className = 'card-producto';

  const enlacePortada = document.createElement('a');
  enlacePortada.href = `pages/producto.html?id=${producto.id}`;
  enlacePortada.className = 'card-portada';
  enlacePortada.tabIndex = -1;
  enlacePortada.setAttribute('aria-hidden', 'true');

  const portada = document.createElement('img');
  portada.src = producto.portada;
  portada.alt = '';
  portada.loading = 'lazy';
  portada.width = 300;
  portada.height = 450;
  enlacePortada.append(portada);

  if (mostrarBadge && producto.novedad) {
    const badge = document.createElement('span');
    badge.className = 'card-badge';
    badge.textContent = 'Nuevo';
    enlacePortada.append(badge);
  }

  card.append(enlacePortada);

  const titulo = document.createElement('h3');
  titulo.className = 'card-titulo';

  const enlaceTitulo = document.createElement('a');
  enlaceTitulo.href = `pages/producto.html?id=${producto.id}`;
  enlaceTitulo.textContent = producto.titulo;

  titulo.append(enlaceTitulo);
  card.append(titulo);

  const coleccion = document.createElement('p');
  coleccion.className = 'card-coleccion';
  coleccion.textContent = producto.coleccion;
  card.append(coleccion);

  const precio = document.createElement('p');
  precio.className = 'card-precio';
  precio.textContent = formatearPrecio(producto.precio);
  card.append(precio);

  const boton = document.createElement('button');
  boton.type = 'button';
  boton.className = 'card-boton';
  boton.textContent = 'Agregar al carrito';
  boton.dataset.id = producto.id;
  card.append(boton);

  return card;
};

const renderizarProductos = (lista, contenedor, mostrarBadge) => {
  contenedor.replaceChildren();
  lista.forEach((producto) => {
    contenedor.append(crearCard(producto, mostrarBadge));
  });
};

const listaNovedades = document.querySelector('.lista-novedades');
const listaProductos = document.querySelector('.lista-productos');
const buscador = document.querySelector('#buscador');
const formFiltros = document.querySelector('.filtros form');
const precioMinimo = document.querySelector('#precio-minimo');
const precioMaximo = document.querySelector('#precio-maximo');

const mostrarMensaje = (contenedor, texto, esError = false) => {
  contenedor.replaceChildren();

  const mensaje = document.createElement('p');
  mensaje.className = 'mensaje-estado';
  if (esError) {
    mensaje.classList.add('mensaje-error');
  }
  mensaje.textContent = texto;

  contenedor.append(mensaje);
};

const normalizar = (texto) =>
  texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '');

const leerPrecio = (input) => {
  if (input.value.trim() === '' || !input.checkValidity()) {
    return null;
  }

  return Number(input.value);
};

const actualizarCatalogo = () => {
  const textoBuscado = normalizar(buscador.value);

  const coleccionesElegidas = [
    ...formFiltros.querySelectorAll('input[name="coleccion"]:checked'),
  ].map((input) => input.value);

  const minimo = leerPrecio(precioMinimo);
  const maximo = leerPrecio(precioMaximo);

  const filtrados = productos.filter((producto) => {
    const coincideTitulo = normalizar(producto.titulo).includes(textoBuscado);

    const coincideColeccion =
      coleccionesElegidas.length === 0 ||
      coleccionesElegidas.includes(normalizar(producto.coleccion));

    const coincideMinimo = minimo === null || producto.precio >= minimo;
    const coincideMaximo = maximo === null || producto.precio <= maximo;

    return (
      coincideTitulo && coincideColeccion && coincideMinimo && coincideMaximo
    );
  });

  if (filtrados.length === 0) {
    mostrarMensaje(
      listaProductos,
      'No encontramos historietas con esos criterios.',
    );
    return;
  }

  renderizarProductos(filtrados, listaProductos, true);
};

const iniciarFiltros = () => {
  buscador.addEventListener('input', actualizarCatalogo);
  formFiltros.addEventListener('input', actualizarCatalogo);

  formFiltros.addEventListener('submit', (evento) => {
    evento.preventDefault();
  });

  const botonLimpiar = formFiltros.querySelector('.boton-limpiar');

  botonLimpiar.addEventListener('click', () => {
    formFiltros.reset();
    buscador.value = '';
    actualizarCatalogo();
  });
};

const iniciarBotonesCarrito = () => {
  const manejarClick = (evento) => {
    const boton = evento.target.closest('.card-boton');

    if (!boton) {
      return;
    }

    agregarAlCarrito(Number(boton.dataset.id));

    boton.textContent = '¡Agregado!';
    setTimeout(() => {
      boton.textContent = 'Agregar al carrito';
    }, 1000);
  };

  listaNovedades.addEventListener('click', manejarClick);
  listaProductos.addEventListener('click', manejarClick);
};

const iniciarCatalogo = async () => {
  mostrarMensaje(listaNovedades, 'Cargando historietas…');
  mostrarMensaje(listaProductos, 'Cargando historietas…');

  try {
    productos = await obtenerProductos();

    renderizarProductos(
      productos.filter((producto) => producto.novedad),
      listaNovedades,
      false,
    );

    actualizarCatalogo();
  } catch (error) {
    console.error(error);

    const mensajeError =
      'No pudimos cargar el catálogo. Intentá de nuevo más tarde.';
    mostrarMensaje(listaNovedades, mensajeError, true);
    mostrarMensaje(listaProductos, mensajeError, true);
  }
};

iniciarFiltros();
iniciarBotonesCarrito();
iniciarCatalogo();

