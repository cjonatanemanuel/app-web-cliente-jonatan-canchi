const headersBase = {
  apikey: SUPABASE_KEY,
  Authorization: `Bearer ${SUPABASE_KEY}`,
};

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
