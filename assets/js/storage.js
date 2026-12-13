const leer = (clave, valorPorDefecto) => {
  try {
    const guardado = localStorage.getItem(clave);

    if (guardado === null) {
      return valorPorDefecto;
    }

    return JSON.parse(guardado);
  } catch (error) {
    console.error(error);
    return valorPorDefecto;
  }
};

const guardar = (clave, valor) => {
  try {
    localStorage.setItem(clave, JSON.stringify(valor));
  } catch (error) {
    console.error(error);
  }
};
