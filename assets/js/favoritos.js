const CLAVE_FAVORITOS = 'micomic-favoritos';

const obtenerFavoritos = () => leer(CLAVE_FAVORITOS, []);

const esFavorito = (id) => obtenerFavoritos().includes(id);

const alternarFavorito = (id) => {
  const favoritos = obtenerFavoritos();
  const yaEraFavorito = favoritos.includes(id);

  const actualizados = yaEraFavorito
    ? favoritos.filter((favorito) => favorito !== id)
    : [...favoritos, id];

  guardar(CLAVE_FAVORITOS, actualizados);

  return !yaEraFavorito;
};
