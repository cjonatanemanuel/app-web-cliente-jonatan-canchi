const headersBase = {
  apikey: SUPABASE_KEY,
  Authorization: `Bearer ${SUPABASE_KEY}`,
};

// Resuelve la portada para las páginas dentro de pages/: antepone "../" a las
// rutas relativas. Las URL completas no se modifican.
const resolverPortada = (ruta) =>
  ruta.startsWith('http') ? ruta : `../${ruta}`;

const obtenerProductos = async () => {
  const respuesta = await fetch(
    `${SUPABASE_URL}/rest/v1/productos?select=*&order=id.asc`,
    { headers: headersBase },
  );

  if (!respuesta.ok) {
    throw new Error(`Error ${respuesta.status} al obtener los productos`);
  }

  return respuesta.json();
};

const crearProducto = async (producto) => {
  const respuesta = await fetch(`${SUPABASE_URL}/rest/v1/productos`, {
    method: 'POST',
    headers: {
      ...headersAutenticados(),
      Prefer: 'return=representation',
    },
    body: JSON.stringify(producto),
  });

  if (respuesta.status === 401) {
    throw new Error('Tu sesión venció. Volvé a iniciar sesión.');
  }

  if (!respuesta.ok) {
    throw new Error('No pudimos guardar el producto. Intentá de nuevo.');
  }

  const [productoCreado] = await respuesta.json();

  return productoCreado;
};
