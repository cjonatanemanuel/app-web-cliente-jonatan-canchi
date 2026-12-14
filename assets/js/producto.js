const idProducto = Number(new URLSearchParams(location.search).get('id'));

const detalleFondo = document.querySelector('.detalle-fondo');
const detallePortada = document.querySelector('.detalle-portada');
const detalleColeccion = document.querySelector('.detalle-coleccion');
const detalleTitulo = document.querySelector('.detalle-titulo');
const detallePrecio = document.querySelector('.detalle-precio');
const detalleDescripcion = document.querySelector('.detalle-descripcion');
const detalleAcciones = document.querySelector('.detalle-acciones');
const detalleBoton = document.querySelector('.detalle-boton');
const detalleFavorito = document.querySelector('.detalle-favorito');

const mostrarMensaje = (titulo, texto) => {
  detalleTitulo.textContent = titulo;
  detalleDescripcion.textContent = texto;
  document.title = `${titulo} | MICOMIC`;
};

const actualizarFavorito = (esFavoritoAhora) => {
  detalleFavorito.setAttribute('aria-pressed', String(esFavoritoAhora));
  detalleFavorito.setAttribute(
    'aria-label',
    esFavoritoAhora ? 'Quitar de favoritos' : 'Agregar a favoritos',
  );
};

const mostrarProducto = (producto) => {
  const portada = resolverPortada(producto.portada);

  document.title = `${producto.titulo} | MICOMIC`;

  detalleFondo.src = portada;

  detallePortada.src = portada;
  detallePortada.alt = `Portada de ${producto.titulo}`;

  detalleColeccion.textContent = producto.coleccion;
  detalleTitulo.textContent = producto.titulo;
  detallePrecio.textContent = formatearPrecio(producto.precio);
  detalleDescripcion.textContent =
    producto.descripcion ||
    'Muy pronto vas a encontrar acá la sinopsis de esta historieta.';

  detallePortada.hidden = false;
  detalleAcciones.hidden = false;

  actualizarFavorito(esFavorito(producto.id));

  detalleBoton.addEventListener('click', () => {
    agregarAlCarrito(producto.id);

    detalleBoton.textContent = '¡Agregado!';
    setTimeout(() => {
      detalleBoton.textContent = 'Agregar al carrito';
    }, 1000);
  });

  detalleFavorito.addEventListener('click', () => {
    actualizarFavorito(alternarFavorito(producto.id));
  });
};

const iniciarDetalle = async () => {
  if (!Number.isInteger(idProducto) || idProducto <= 0) {
    mostrarMensaje(
      'No encontramos esa historieta',
      'Puede que el enlace esté mal o que la historieta ya no esté en el catálogo.',
    );
    return;
  }

  try {
    const producto = await obtenerProductoPorId(idProducto);

    if (!producto) {
      mostrarMensaje(
        'No encontramos esa historieta',
        'Puede que el enlace esté mal o que la historieta ya no esté en el catálogo.',
      );
      return;
    }

    mostrarProducto(producto);
  } catch (error) {
    console.error(error);
    mostrarMensaje(
      'No pudimos cargar la historieta',
      'Revisá tu conexión e intentá de nuevo más tarde.',
    );
  }
};

iniciarDetalle();
