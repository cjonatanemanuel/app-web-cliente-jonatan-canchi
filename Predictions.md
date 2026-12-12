# Predicciones - MICOMIC

1. Estructura inicial: elimino el código del template y organizo el proyecto
   con index.html en la raíz, los demás HTML en pages/ y una carpeta assets/
   con css, js e img. Espero que tanto index.html como las páginas de pages/
   carguen el mismo styles.css (las de pages/ usando ../ en la ruta).

2. Estructura HTML del inicio: espero que index.html tenga un header con el
   logo y una nav con 5 links (Inicio, Novedades, Catálogo, Carrito y Contacto).
   Novedades y Catálogo son anclas que bajan a su sección; Carrito y Contacto
   llevan a pages/.
   Dentro del main: un banner con el h1, una section de novedades y una section
   de catálogo con un aside de filtros (fieldset con Spider-Man, Avengers, X-Men
   y Otros, más precio mínimo y máximo) y una card de ejemplo en un article.
   Al final, un footer. Todavía sin estilos.

3. Estilos base: espero que styles.css tenga un :root con variables para la
   paleta (fondo #121212, superficie, texto, texto suave, acento rojo y acento
   claro), las tipografías y los espaciados. Las fuentes Oswald (títulos) e
   Inter (texto) se cargan desde Google Fonts en el head del index. La página
   debería verse con fondo oscuro, texto claro, títulos en Oswald y botones
   rojos. Si cambio el valor de una variable de color, tiene que cambiar en
   toda la página. Todavía sin maquetar: sin Grid ni Flexbox.

4. Header: espero que el header tenga dos filas, al estilo de Marvel. En la
   primera, el logo (imagen) centrado con un Grid de tres columnas y el ícono
   SVG del carrito a la derecha, con una burbuja que muestra la cantidad (0)
   posicionada con absolute sobre el ícono, que tiene relative. En la segunda
   fila, los links Inicio, Novedades, Catálogo y Contacto centrados con
   Flexbox: Carrito sale del menú y pasa a ser el ícono. El header queda fijo
   arriba al hacer scroll (sticky, con z-index), y al hacer clic en Novedades
   o Catálogo la sección no queda tapada por el header.
