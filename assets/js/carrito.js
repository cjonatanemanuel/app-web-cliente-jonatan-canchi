const CLAVE_CARRITO = 'micomic-carrito';

const formatearPrecio = (precio) => `$${precio.toLocaleString('es-AR')}`;

const obtenerCarrito = () => leer(CLAVE_CARRITO, []);

const contarUnidades = (carrito) =>
  carrito.reduce((total, item) => total + item.cantidad, 0);

const actualizarContador = () => {
  const contador = document.querySelector('.carrito-contador');

  if (!contador) {
    return;
  }

  const unidades = contarUnidades(obtenerCarrito());

  contador.textContent = unidades;

  const enlace = contador.closest('.cabecera-carrito');

  if (enlace) {
    enlace.setAttribute(
      'aria-label',
      unidades === 1
        ? `Ver carrito (${unidades} producto)`
        : `Ver carrito (${unidades} productos)`,
    );
  }
};

const agregarAlCarrito = (id) => {
  const carrito = obtenerCarrito();
  const producto = carrito.find((item) => item.id === id);

  if (producto) {
    producto.cantidad += 1;
  } else {
    carrito.push({ id, cantidad: 1 });
  }

  guardar(CLAVE_CARRITO, carrito);
  actualizarContador();
};

const cambiarCantidad = (id, diferencia) => {
  const carrito = obtenerCarrito();
  const producto = carrito.find((item) => item.id === id);

  if (!producto) {
    return;
  }

  producto.cantidad += diferencia;

  const actualizado =
    producto.cantidad > 0
      ? carrito
      : carrito.filter((item) => item.id !== id);

  guardar(CLAVE_CARRITO, actualizado);
  actualizarContador();
};

const eliminarDelCarrito = (id) => {
  const carrito = obtenerCarrito().filter((item) => item.id !== id);

  guardar(CLAVE_CARRITO, carrito);
  actualizarContador();
};

const vaciarCarrito = () => {
  guardar(CLAVE_CARRITO, []);
  actualizarContador();
};

actualizarContador();
