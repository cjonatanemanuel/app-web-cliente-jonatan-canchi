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

5. Banner, contenedor y footer: espero que el banner ocupe gran parte de la
   primera pantalla, con el collage de portadas a la derecha fundiéndose en
   negro hacia la izquierda, donde va el texto: una línea chica con letras
   espaciadas, el título grande (que se achica solo en pantallas chicas, sin
   media queries), el párrafo y el botón "Ver catálogo" rojo e inclinado como
   un paralelogramo, con el texto derecho, que cambia de color con una
   transición al pasar el mouse. El borde de abajo del banner queda cortado en
   diagonal. En pantallas anchas, el contenido del banner y del footer no se
   estira más allá de un ancho máximo, usando una clase contenedor
   reutilizable. El footer tiene fondo de superficie, una línea roja arriba y
   tres bloques en fila: la marca, los links a Novedades, Catálogo y Contacto,
   y el copyright. El logo del header se ve más chico (160 × 64) en el mismo
   lugar, y al hacer clic en Novedades o Catálogo la sección sigue sin quedar
   tapada por el header.

6. Datos y render del catálogo: espero que exista assets/js/productos.js con
   un array de 16 productos (id, titulo, coleccion, precio, portada, novedad y
   descripcion) y un assets/js/main.js, los dos cargados con defer. Al abrir
   la página, Novedades muestra solo las 4 historietas marcadas como novedad y
   el Catálogo muestra las 16, todas generadas con JavaScript con
   createElement, sin innerHTML. Cada card tiene la portada y el título como
   links a pages/producto.html?id=N, la colección, el precio con formato
   argentino ($14.999) y un botón "Agregar al carrito" con data-id. En el
   catálogo, los productos que son novedad muestran un badge "Nuevo". Las
   cards de ejemplo del HTML desaparecen y ya no hay imágenes rotas ni errores
   en la consola. Las cards todavía no tienen estilos y el botón todavía no
   hace nada.

7. Estilos del catálogo: espero que la zona de Novedades y Catálogo tenga
   fondo claro con texto oscuro, mientras el header, el banner y el footer
   siguen oscuros, y que el corte diagonal del banner deje ver el fondo claro.
   Novedades muestra sus 4 historietas en una fila, y el catálogo queda en dos
   columnas: los filtros a la izquierda y las 16 cards en filas de 4 a la
   derecha. Cada card muestra la portada en proporción 2:3 con sombra, el
   título en mayúsculas oscuro, la colección en gris, y abajo el precio y el
   botón alineados en la misma línea en todas las cards de la fila, aunque un
   título ocupe dos renglones. El badge "Nuevo" queda sobre la esquina de la
   portada. Al pasar el mouse, la portada sube un poco con una transición.
   Los controles de los filtros todavía no tienen estilos propios.

8. Cards con borde y estilos de los filtros: espero que cada card tenga fondo
   blanco, un borde gris fino y esquinas apenas redondeadas, con el precio
   arriba y el botón "Agregar al carrito" abajo ocupando todo el ancho. El
   panel de filtros se ve como las cards (fondo blanco y borde), con
   "Colección" y "Precio" como títulos de sección. Los checkboxes quedan uno
   debajo del otro, cada uno al lado de su nombre y en el color rojo de la
   marca. Los campos de precio tienen borde y, al enfocarlos con el teclado,
   se marcan con el color de acento; si escribo un número negativo, el campo
   se pone en rojo. El botón "Aplicar filtros" ocupa todo el ancho del panel.
   Los filtros todavía no filtran.

9. Conexión con Supabase: espero que el catálogo y las novedades se vean
   igual que antes, pero que los productos ahora lleguen desde la tabla
   productos de Supabase y no desde el array local, que se borra. Mientras
   cargan, aparece un mensaje "Cargando historietas…". En DevTools → Network
   se ve un pedido GET a /rest/v1/productos que responde 200 con los 16
   productos en JSON, con los headers apikey y Authorization. Si la conexión
   falla (por ejemplo, con una clave incorrecta), en lugar de las cards
   aparece un mensaje de error en la página y el detalle se ve en la consola.
   La clave que va en el código es la publishable, que es pública y está
   protegida por RLS.

10. Buscador y filtros: espero que arriba del panel de filtros aparezca un
    campo "Buscar" y que, a medida que escribo, el catálogo muestre solo las
    historietas cuyo nombre contiene lo escrito, sin apretar Enter y sin
    distinguir mayúsculas, tildes, guiones ni espacios ("spiderman"
    encuentra "The Amazing Spider-Man"). Los filtros se aplican al instante:
    al tildar una o más colecciones se muestran solo esas, y con precio
    mínimo y máximo solo las que están en ese rango. El buscador y los
    filtros se combinan. Si escribo un precio negativo, ese valor se ignora.
    El botón "Aplicar filtros" pasa a ser "Limpiar filtros" y deja todo como
    al principio, con las 16 historietas. Si nada coincide, aparece
    "No encontramos historietas con esos criterios.". Las novedades no
    cambian.

11. Agregar al carrito: espero que al tocar "Agregar al carrito" en
    cualquier card (de novedades o del catálogo), el botón cambie a
    "¡Agregado!" por un segundo y la burbuja del carrito en el header sume 1.
    Si agrego dos veces la misma historieta, la burbuja sigue sumando
    (cuenta unidades). En DevTools → Application → Local Storage aparece la
    clave micomic-carrito con un array de objetos con id y cantidad. Si
    recargo la página, la burbuja mantiene el número. Agregar sigue
    funcionando después de buscar o filtrar. La página del carrito todavía
    no muestra nada.

12. Página del carrito: espero que pages/carrito.html tenga el mismo header
    y footer que el inicio, con los links funcionando desde la carpeta
    pages, y que muestre una fila por cada historieta del carrito con su
    portada, título, colección, precio unitario, botones − y + para la
    cantidad, subtotal y un botón Eliminar. Los datos salen de Supabase
    cruzados con los ids del localStorage. Al cambiar cantidades o eliminar,
    se actualizan el subtotal, el total del resumen y la burbuja del header.
    "Vaciar carrito" pide confirmación y deja el mensaje "Tu carrito está
    vacío" con un link al catálogo. "Finalizar compra" abre un modal
    (dialog) con un check verde, "¡Gracias por tu compra!", un número de
    pedido, la cantidad de historietas y el total pagado; al cerrarlo, el
    carrito se vacía y vuelvo al inicio con la burbuja en 0.

13. Favoritos: espero que cada card (de novedades y del catálogo) tenga un
    corazón arriba a la derecha de la portada. Al tocarlo se rellena de
    rojo y al volver a tocarlo se vacía. En DevTools → Application → Local
    Storage aparece la clave micomic-favoritos con un array de ids. Al
    recargar, los corazones siguen marcados. En el panel de filtros hay un
    checkbox "Solo favoritos" que muestra solo los marcados y se combina con
    el buscador y los demás filtros; "Limpiar filtros" también lo destilda.
    Agregar al carrito sigue funcionando igual.

14. Login del administrador: espero que en el footer de todas las páginas
    aparezca un link "Administrar" que lleve a pages/admin.html, con el
    mismo header y footer. Ahí hay un formulario con email y contraseña:
    si los dejo vacíos o el email no tiene formato válido, el navegador no
    deja enviar. Si los datos son incorrectos, aparece "Email o contraseña
    incorrectos" sin recargar la página. Si son correctos, el formulario
    desaparece y se ve "Sesión iniciada como" con mi email y un botón
    "Cerrar sesión", que vuelve a mostrar el login. En Network se ve el
    POST a /auth/v1/token. El token no se guarda en localStorage ni en
    sessionStorage, así que al recargar la página tengo que volver a
    iniciar sesión.

15. Listado de productos en el admin: espero que al iniciar sesión en
    pages/admin.html, debajo del botón "Cerrar sesión", aparezca primero
    "Cargando productos…" y después una tabla con el título "Productos del
    catálogo (16)" y las columnas ID, Portada, Título, Colección, Precio y
    Novedad. Hay una fila por producto, con la miniatura de la portada, el
    precio con formato ($14.999) y "Sí" o "No" en novedad. En Network se ve
    el GET a /rest/v1/productos. Si bloqueo ese pedido en DevTools, aparece
    un mensaje de error en lugar de la tabla y el login no muestra ningún
    error. Si cierro sesión y vuelvo a entrar, la tabla se carga de nuevo
    sin filas repetidas. La página del carrito sigue mostrando las portadas
    igual que antes, aunque resolverPortada se haya movido a api.js.

16. Alta de productos: espero que en el panel del admin, arriba de la
    tabla, aparezca una card "Agregar producto" con título, colección
    (un select), precio, portada (con una ayuda debajo), descripción y un
    checkbox "Marcar como novedad" que no se estira a todo el ancho. Si
    intento enviar sin completar los campos obligatorios o con un precio
    negativo, el navegador no deja y el campo se marca en rojo recién
    después de tocarlo. Al completar los datos y tocar "Agregar producto",
    el botón dice "Guardando…", aparece en verde "Producto agregado:" con
    el título, el formulario se vacía y la tabla pasa a "Productos del
    catálogo (17)" con el producto nuevo al final. En Network se ve el
    POST a /rest/v1/productos con estado 201. El producto nuevo aparece
    también en el catálogo del inicio sin tocar el código, y si cargo la
    portada con una URL completa, la imagen se ve en la tabla y en la
    tienda.

17. Editar y eliminar productos: espero que la tabla del admin tenga una
    columna "Acciones" con los botones "Editar" y "Eliminar" en cada
    fila. Al tocar "Editar", la página sube hasta el formulario, que se
    completa con los datos de ese producto: el título cambia a "Editar
    producto", el botón a "Guardar cambios" y aparece un botón
    "Cancelar". Si cambio la portada del producto 18 por
    assets/img/portadas/portada-05.webp y guardo, aparece "Producto
    actualizado", el formulario vuelve al modo alta y la fila 18 muestra
    la portada nueva. En Network se ve un PATCH a productos?id=eq.18 con
    estado 200. "Cancelar" vacía el formulario y lo vuelve al modo alta
    sin guardar nada. Al tocar "Eliminar" aparece un cuadro de
    confirmación: si cancelo no pasa nada, y si acepto el producto
    desaparece de la tabla y en Network se ve un DELETE a
    productos?id=eq.17 con estado 204. Después de eliminar los productos
    de prueba 17 y 18, la tabla vuelve a "Productos del catálogo (16)" y
    el catálogo del inicio tampoco los muestra.

18. Página de contacto: espero que pages/contacto.html tenga el mismo
    header y footer que las demás páginas, con la burbuja del carrito
    mostrando la cantidad guardada. Debajo del título "Contacto" aparece
    un formulario con nombre y email en dos columnas, un asunto que se
    elige de una lista y un mensaje con la ayuda "Mínimo 20 caracteres".
    A la derecha hay una card "Atención al cliente" con el email, el
    horario y el tiempo de respuesta. Si intento enviar con campos
    vacíos, con un email sin arroba o con un mensaje de menos de veinte
    caracteres, el navegador no deja y el campo se marca en rojo recién
    después de tocarlo. Al completar todo y tocar "Enviar mensaje", la
    página no se recarga, aparece en verde "¡Gracias, Nombre! Te vamos a
    responder a email" con los datos que escribí, y el formulario se
    vacía. En Network no aparece ningún pedido al enviar, porque el
    envío es simulado.

19. Layout responsive: espero que en DevTools, en modo dispositivo con un
    ancho de celular (390 px), la página no tenga scroll horizontal: las
    novedades y el catálogo muestran dos cards por fila, los filtros
    aparecen arriba del catálogo, el banner muestra el texto sobre el
    collage oscurecido y el footer se apila centrado. En el carrito, cada
    fila se reacomoda con la portada a la izquierda y la cantidad y el
    subtotal debajo del título, y el resumen queda abajo. El contacto y
    el formulario del admin se ven en una sola columna, y la tabla del
    admin se desplaza de costado sin que "Spider-Man" se corte. Con un
    ancho de tablet (768 px), las novedades pasan a cuatro por fila, el
    catálogo a tres y los filtros se ordenan en tres columnas. Con un
    ancho de computadora (1280 px), todo se ve igual que antes de este
    PR: filtros a la izquierda, cuatro cards por fila y el resumen del
    carrito fijo al costado.

20. Menú hamburguesa y filtros desplegables: espero que en DevTools, con
    un ancho de celular, el header muestre a la izquierda un botón con
    tres líneas y que los links del menú no se vean. Al tocarlo, el menú
    se abre debajo del header con los links uno debajo del otro, el
    ícono cambia a una X y en Elements el botón pasa a tener
    aria-expanded="true". Al tocar la X o un link, el menú se cierra.
    Funciona igual en el inicio, el carrito, el contacto y el admin. En
    el catálogo, debajo del buscador aparece un botón "Filtros" con una
    flecha: los filtros arrancan ocultos, y al tocarlo se despliegan y la
    flecha gira. Con un ancho de tablet, el botón del menú desaparece y
    los links vuelven a verse en una fila, pero los filtros siguen
    desplegables. En la computadora no se ve ninguno de los dos botones
    y todo queda como antes de este PR. La consola no muestra errores.

21. Tabla del admin como cards: espero que en DevTools, con un ancho de
    celular, al iniciar sesión en el admin la tabla ya no tenga
    encabezados ni scroll horizontal: cada producto se ve como una card
    con la portada a la izquierda y, a la derecha, el título y los datos
    con su nombre adelante ("Colección: Spider-Man", "Precio: $14.999",
    "Novedad: Sí", "ID: 1"), y abajo los botones Editar y Eliminar. En
    Elements, las celdas tienen el atributo data-label. Con un ancho de
    tablet, las cards se ven de a dos por fila. En la computadora se ve
    la tabla de siempre, con encabezados y sin las etiquetas. Editar y
    Eliminar siguen funcionando en todos los anchos.

22. Footer estilo y favicon: espero que en la pestaña del
    navegador se vea el favicon con la M roja del logo en el inicio, el
    carrito, el contacto y el admin, y que ya no aparezca en la consola
    el error 404 de favicon.ico. En el footer de esas cuatro páginas, en
    la computadora, se ve el logo a la izquierda, los links Novedades,
    Catálogo y Carrito en una columna y Contacto y Administrar en otra, en
    mayúsculas, y a la derecha "Seguinos" con los íconos de Instagram,
    Facebook, X y YouTube, que se ponen rojos al pasar el mouse y abren
    la red en otra pestaña. Abajo, separada por una línea, hay una fila
    centrada con el copyright. En celular todo queda apilado y centrado,
    sin scroll horizontal. Los links del footer siguen llevando a la
    sección o la página correcta.

23. Scroll suave: espero que al tocar "Ver catálogo" en el banner, o
    Novedades y Catálogo en el menú o en el footer del inicio, la página
    baje con una animación suave en lugar de saltar de golpe, y que la
    sección siga quedando debajo del header, sin taparse. Si en DevTools,
    en la pestaña Rendering, activo la emulación de
    prefers-reduced-motion: reduce, el salto vuelve a ser inmediato. En
    el resto del sitio no cambia nada.

24. Página de detalle del producto: espero que al tocar la portada o
    el título de una historieta en el inicio se abra producto.html con
    el id en la URL, y que la página tenga el mismo header, menú, footer
    y favicon que las demás. Arriba aparece una banda oscura con la
    portada desenfocada de fondo; adelante, la portada nítida, la
    colección en rojo, el título, el precio y la sinopsis. El título de
    la pestaña pasa a ser el nombre de la historieta. "Agregar al
    carrito" suma una unidad a la burbuja del carrito, y el corazón se
    marca y desmarca; al volver al inicio, esa historieta aparece con el
    mismo estado de favorito. Si cambio el id de la URL por uno que no
    existe, o lo borro, se ve "No encontramos esa historieta". El link
    "Volver al catálogo" me deja en la sección del catálogo, con el
    título visible y sin que la página quede cortada. En celular todo
    queda en una columna, sin scroll horizontal.

25. Accesibilidad: espero que, al correr Lighthouse en la categoría
    Accessibility, la página del carrito pase de 91 (vacío) y 93 (con
    productos) a 100, igual que el resto del sitio. En el carrito, los
    links "Seguir comprando" y "Ver el catálogo" se ven en el rojo
    oscuro del sitio y subrayados, y la consola de Lighthouse ya no
    marca problemas de contraste. Los títulos de cada producto del
    carrito pasan a ser h2, se ven igual que antes y el orden de los
    títulos queda h1, h2. Al pasar el lector de pantalla por el ícono
    del carrito, o al inspeccionarlo en DevTools, su nombre incluye la
    cantidad, por ejemplo "Ver carrito (3 productos)", y se actualiza al
    agregar o quitar productos. El resto del sitio se ve y funciona
    igual que antes.

26. Limpieza y SEO: espero que en GitHub las predicciones 5, 6 y 11 se
    vean con el mismo formato que las demás (numeradas, sin sangría de
    más y sin una lista dentro de la 11), sin que cambie ninguna
    palabra. Las carpetas assets/img y assets/js ya no tienen el archivo
    .gitkeep y siguen teniendo sus archivos. La regla de la tabla del
    admin en el bloque de 1024px queda con la misma sangría que el resto.
    Cada página tiene su propio meta description en el head, y al correr
    Lighthouse en la categoría SEO las cinco páginas pasan de 91 a 100.
    El sitio se ve y funciona exactamente igual que antes.

27. Ajuste del header: espero que en la computadora el logo quede
    pegado al borde de arriba de la pantalla, sin margen encima, y que
    una línea sutil separe la fila del logo de la fila de los links.
    Los links quedan un poco más chicos, con más separación entre
    letras y con aire arriba y abajo, sin quedar pegados al borde
    inferior del header. En celular, la fila del logo es más baja, el
    ícono de menú y el del carrito siguen centrados en altura, y al
    abrir el menú se ve una sola línea entre el logo y los links. Al
    tocar Novedades o Catálogo, el título de la sección sigue quedando
    visible debajo del header. El resto del sitio no cambia.

28. Actualización del README: espero que el README ya no hable de
    funcionalidades "previstas" sino de las que están hechas, con
    capturas del inicio, del detalle, del carrito, de la vista de
    celular y del admin, que se vean en GitHub. Explica cómo usar el
    sitio y cómo entrar al admin sin mostrar el usuario ni la
    contraseña, las tecnologías, cómo se protegen los datos con
    Supabase, la estructura de carpetas, los resultados de Lighthouse,
    la metodología con links a las predicciones, a la bitácora y a los
    logs, y las mejoras pendientes. Todos los links del README abren
    bien y la línea del autor queda corregida.