# Bitácora: cuándo la IA se equivocó

Registro de los errores del código generado con OpenCode y cómo
los corregí.

## 1. Sin contenedor para las cards (PR #2)
- **Qué generó:** el `article` de la card quedó suelto dentro de la section de
  novedades, mientras que en el catálogo estaba dentro de un `div` contenedor.
- **Problema:** cuando JavaScript genere varias cards, necesita un contenedor
  donde insertarlas. Además era inconsistente con la sección del catálogo.
- **Corrección:** agregué `<div class="lista-novedades">` envolviendo la card.

## 2. Precios que aceptaban números negativos (PR #2)
- **Qué generó:** los `input type="number"` de precio mínimo y máximo sin
  límite inferior.
- **Problema:** se podía ingresar un precio negativo en los filtros.
- **Corrección:** agregué `min="0"`, que es validación nativa de HTML.


## 3. Los botones no usaban la fuente de la página (PR #3)
- **Qué generó:** los estilos base definían la fuente Inter en el `body`, pero
  no hacían que los controles de formulario la heredaran.
- **Problema:** los navegadores no aplican la herencia de fuente a `button`,
  `input`, `select` y `textarea`: les ponen una fuente propia del sistema.
  Los botones y los campos de los filtros se veían con una letra distinta al
  resto de la página.
- **Corrección:** agregué `font: inherit` para esos cuatro elementos, así toman
  la fuente del elemento que los contiene.


## 4. Estilos aplicados según la posición de los elementos (PR #4)
- **Qué generó:** para ubicar el logo y el carrito en el Grid del header uso
  selectores por posición: `.cabecera-superior > a:first-child` para el logo y
  `a:last-child` para el carrito, sin darles una clase propia.
- **Problema:** los estilos dependían del orden de los elementos, no de lo que
  son. Si se agregaba otro elemento en esa fila (por ejemplo, el botón del menú
  para celular), el logo deja de ser el primer hijo y los estilos se aplican al
  elemento equivocado.
- **Corrección:** agregué las clases `cabecera-logo` y `cabecera-carrito` en el
  HTML y las usé en el CSS en lugar de los selectores por posición.

## 5. Ancho aplicado a todos los inputs de los filtros (PR #7)
- **Qué generó:** `.filtros input { width: 100%; }`, tal como lo pedí en el
  prompt.
- **Problema:** el selector alcanza a todos los `input` del aside, también a
  los checkbox de colección. Cada checkbox quedó ocupando una fila entera,
  centrado y con su etiqueta abajo. El error estuvo en mi prompt: pedí "los
  input de .filtros" sin aclarar el tipo, y la IA lo aplicó al pie de la letra.
- **Corrección:** usé un selector de atributo, `.filtros input[type="number"]`,
  para que el ancho se aplique solo a los campos de precio.

## 6. Regla CSS repetida en lugar de modificar la existente (PR #17)
- **Qué generó:** una regla nueva `.admin-alta { scroll-margin-top: 140px; }`
  al final de los estilos del admin, aunque ya existía una regla `.admin-alta`
  más arriba en el archivo.
- **Problema:** el mismo selector quedó en dos lugares. Funcionaba, porque el
  navegador combina las dos reglas, pero quien busque los estilos de
  `.admin-alta` encuentra la primera y no ve el `scroll-margin-top`. El error
  estuvo en mi prompt: pedí "después de la regla .mensaje-exito, agregá
  .admin-alta con scroll-margin-top" y esta vez no incluí la restricción
  "modificá la regla existente en lugar de repetirla". La IA lo hizo al pie
  de la letra.
- **Corrección:** moví `scroll-margin-top: 140px` a la regla `.admin-alta`
  original y borré la repetida. Cuando un prompt toque una regla que ya
  existe, lo tengo que decir explícitamente.

## 7. Afirmación falsa sobre un archivo del proyecto (PR #20)
- **Qué generó:** el código del menú hamburguesa y de los filtros desplegables
  estaba bien, pero en el resumen final OpenCode afirmó que
  `pages/producto.html` tenía un header sin el botón del menú y que, con la
  nueva regla `.cabecera nav { display: none; }`, su nav iba a quedar oculto
  en celular. Además, ofreció actualizar ese archivo.
- **Problema:** `pages/producto.html` todavía es un esqueleto con solo un
  `h1`: no tiene header ni nav, así que la regla no lo afecta. La IA describió
  un problema que no existía, y si aceptaba su ofrecimiento iba a tocar un
  archivo que estaba fuera del alcance del PR.
- **Corrección:** no acepté el ofrecimiento. Abrí el archivo para comprobarlo
  y verifiqué con `git status` que no se había modificado. No hubo que cambiar
  código: lo que la IA dice sobre el proyecto también hay que verificarlo.