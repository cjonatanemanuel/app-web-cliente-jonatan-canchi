const alternarDesplegable = (boton, panel) => {
  const abierto = panel.classList.toggle('abierto');
  boton.setAttribute('aria-expanded', String(abierto));
  return abierto;
};

const botonMenu = document.querySelector('.boton-menu');
const menuPrincipal = document.querySelector('#menu-principal');

const cerrarMenu = () => {
  menuPrincipal.classList.remove('abierto');
  botonMenu.setAttribute('aria-expanded', 'false');
  botonMenu.setAttribute('aria-label', 'Abrir menú');
};

botonMenu.addEventListener('click', () => {
  const abierto = alternarDesplegable(botonMenu, menuPrincipal);
  botonMenu.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
});

menuPrincipal.addEventListener('click', (evento) => {
  const enlace = evento.target.closest('a');

  if (enlace) {
    cerrarMenu();
  }
});
