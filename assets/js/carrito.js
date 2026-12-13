const CLAVE_CARRITO = 'micomic-carrito';

const obtenerCarrito = () => leer(CLAVE_CARRITO, []);

const contarUnidades = (carrito) =>
  carrito.reduce((total, item) => total + item.cantidad, 0);

const actualizarContador = () => {
  const contador = document.querySelector('.carrito-contador');

  if (!contador) {
    return;
  }

  contador.textContent = contarUnidades(obtenerCarrito());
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

actualizarContador();
