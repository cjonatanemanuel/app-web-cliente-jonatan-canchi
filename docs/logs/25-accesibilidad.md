> Nota: por privacidad se reemplazó el nombre de usuario de Windows en las rutas. El resto del log está sin modificar.

# Correcciones de accesibilidad en el carrito

**Session ID:** ses_d8c5d2e34ffeUu6DPsOss4pX30
**Created:** 14/12/2026, 5:19:40
**Updated:** 14/12/2026, 5:20:12

---

## User

Estoy haciendo MICOMIC, un e-commerce de historietas con HTML, CSS y JavaScript vanilla. Corrí Lighthouse (categoría Accessibility) y la página del carrito marca tres problemas. Quiero corregir solo esos.

Restricciones:
- Modificá SOLO: assets/css/styles.css, assets/js/carrito-pagina.js y assets/js/carrito.js. No toques ningún HTML.
- No cambies nada que no esté en esta lista.

1. Contraste de links en el carrito. Los links "Seguir comprando" (dentro de .resumen) y "Ver el catálogo" (dentro de .carrito-vacio, cuando el carrito está vacío) usan el color por defecto de los links, #ff4d4f, que no llega al contraste 4.5:1 sobre fondo claro. Además "Ver el catálogo" está dentro de un párrafo y solo se distingue por el color.
   En assets/css/styles.css, justo después de la regla .carrito-vacio, dejá una línea en blanco y agregá una regla nueva:
   .resumen a, .carrito-vacio a: color var(--color-acento); text-decoration underline.

2. Orden de los títulos. La página del carrito tiene un h1 y los títulos de cada producto son h3, así que se saltea el h2.
   - En assets/js/carrito-pagina.js, en crearFila, cambiá document.createElement('h3') por document.createElement('h2') para el título del producto.
   - En assets/css/styles.css, cambiá el selector .fila-info h3 por .fila-info h2, sin tocar sus propiedades.

3. Nombre accesible del ícono del carrito. El link .cabecera-carrito tiene aria-label="Ver carrito", pero adentro se ve el número de la burbuja (.carrito-contador), y Lighthouse pide que el nombre accesible incluya el texto visible.
   En assets/js/carrito.js, modificá actualizarContador:
   - guardá contarUnidades(obtenerCarrito()) en una constante unidades y usala para el textContent del contador;
   - después, actualizá el aria-label del link que contiene al contador (contador.closest('.cabecera-carrito')) con el texto `Ver carrito (${unidades} producto)` si unidades es 1, o `Ver carrito (${unidades} productos)` en cualquier otro caso.
   No cambies el resto de carrito.js. 

---

## Assistant

I'll start by reading the relevant files to see the current state.

**Tool: read**

**Input:**
```json
{
  "path": "C:\\Users\\usuario\\Desktop\\project-web-cliente\\app-web-cliente-jonatan-canchi\\app-web-cliente-jonatan-canchi\\assets\\js\\carrito-pagina.js"
}
```

Read file C:\Users\usuario\Desktop\project-web-cliente\app-web-cliente-jonatan-canchi\app-web-cliente-jonatan-canchi\assets\js\carrito-pagina.js, lines 1-205
1: let productos = [];
2: 
3: const listaCarrito = document.querySelector('.lista-carrito');
4: const resumen = document.querySelector('.resumen');
5: const resumenUnidades = document.querySelector('.resumen-unidades');
6: const resumenImporte = document.querySelector('.resumen-importe');
7: const resumenTotalImporte = document.querySelector('.resumen-total-importe');
8: const botonFinalizar = document.querySelector('.boton-finalizar');
9: const botonVaciar = document.querySelector('.boton-vaciar');
10: const dialogo = document.querySelector('#dialogo-compra');
11: const dialogoPedido = document.querySelector('.dialogo-pedido');
12: const dialogoCantidad = document.querySelector('.dialogo-cantidad');
13: const dialogoTotal = document.querySelector('.dialogo-total');
14: const botonVolver = document.querySelector('.boton-volver');
15: 
16: const obtenerItems = () =>
17:   obtenerCarrito()
18:     .map((item) => ({
19:       producto: productos.find((producto) => producto.id === item.id),
20:       cantidad: item.cantidad,
21:     }))
22:     .filter((item) => item.producto);
23: 
24: const calcularTotales = (items) => {
25:   const unidades = items.reduce((total, item) => total + item.cantidad, 0);
26:   const importe = items.reduce(
27:     (total, item) => total + item.producto.precio * item.cantidad,
28:     0,
29:   );
30: 
31:   return { unidades, importe };
32: };
33: 
34: const crearFila = (item) => {
35:   const { producto, cantidad } = item;
36: 
37:   const fila = document.createElement('article');
38:   fila.className = 'fila-carrito';
39: 
40:   const portada = document.createElement('img');
41:   portada.src = resolverPortada(producto.portada);
42:   portada.alt = '';
43:   portada.loading = 'lazy';
44: 
45:   const info = document.createElement('div');
46:   info.className = 'fila-info';
47: 
48:   const titulo = document.createElement('h3');
49:   titulo.textContent = producto.titulo;
50: 
51:   const coleccion = document.createElement('p');
52:   coleccion.textContent = producto.coleccion;
53: 
54:   const precioUnitario = document.createElement('p');
55:   precioUnitario.textContent = `${formatearPrecio(producto.precio)} c/u`;
56: 
57:   info.append(titulo, coleccion, precioUnitario);
58: 
59:   const controles = document.createElement('div');
60:   controles.className = 'fila-cantidad';
61: 
62:   const botonRestar = document.createElement('button');
63:   botonRestar.type = 'button';
64:   botonRestar.dataset.accion = 'restar';
65:   botonRestar.dataset.id = producto.id;
66:   botonRestar.setAttribute('aria-label', 'Quitar una unidad');
67:   botonRestar.textContent = '−';
68: 
69:   const cantidadTexto = document.createElement('span');
70:   cantidadTexto.textContent = cantidad;
71: 
72:   const botonSumar = document.createElement('button');
73:   botonSumar.type = 'button';
74:   botonSumar.dataset.accion = 'sumar';
75:   botonSumar.dataset.id = producto.id;
76:   botonSumar.setAttribute('aria-label', 'Sumar una unidad');
77:   botonSumar.textContent = '+';
78: 
79:   controles.append(botonRestar, cantidadTexto, botonSumar);
80: 
81:   const subtotal = document.createElement('p');
82:   subtotal.className = 'fila-subtotal';
83:   subtotal.textContent = formatearPrecio(producto.precio * cantidad);
84: 
85:   const eliminar = document.createElement('button');
86:   eliminar.type = 'button';
87:   eliminar.className = 'fila-eliminar';
88:   eliminar.dataset.accion = 'eliminar';
89:   eliminar.dataset.id = producto.id;
90:   eliminar.textContent = 'Eliminar';
91: 
92:   fila.append(portada, info, controles, subtotal, eliminar);
93: 
94:   return fila;
95: };
96: 
97: const mostrarMensajeLista = (texto) => {
98:   listaCarrito.replaceChildren();
99: 
100:   const mensaje = document.createElement('p');
101:   mensaje.className = 'carrito-vacio';
102:   mensaje.textContent = texto;
103:   listaCarrito.append(mensaje);
104: };
105: 
106: const renderizarCarrito = () => {
107:   const items = obtenerItems();
108: 
109:   listaCarrito.replaceChildren();
110: 
111:   if (items.length === 0) {
112:     resumen.hidden = true;
113: 
114:     const vacio = document.createElement('p');
115:     vacio.className = 'carrito-vacio';
116:     vacio.textContent = 'Tu carrito está vacío';
117: 
118:     const enlace = document.createElement('a');
119:     enlace.href = '../index.html#catalogo';
120:     enlace.textContent = 'Ver el catálogo';
121: 
122:     vacio.append(' ', enlace);
123:     listaCarrito.append(vacio);
124: 
125:     return;
126:   }
127: 
128:   resumen.hidden = false;
129: 
130:   items.forEach((item) => {
131:     listaCarrito.append(crearFila(item));
132:   });
133: 
134:   const { unidades, importe } = calcularTotales(items);
135: 
136:   resumenUnidades.textContent = unidades;
137:   resumenImporte.textContent = formatearPrecio(importe);
138:   resumenTotalImporte.textContent = formatearPrecio(importe);
139: };
140: 
141: const finalizarCompra = () => {
142:   const items = obtenerItems();
143:   const { unidades, importe } = calcularTotales(items);
144:   const numeroPedido = String(Date.now()).slice(-6);
145: 
146:   dialogoPedido.textContent = `Pedido N.° MC-${numeroPedido}`;
147:   dialogoCantidad.textContent = unidades;
148:   dialogoTotal.textContent = formatearPrecio(importe);
149:   dialogo.showModal();
150: };
151: 
152: listaCarrito.addEventListener('click', (evento) => {
153:   const boton = evento.target.closest('[data-accion]');
154: 
155:   if (!boton) {
156:     return;
157:   }
158: 
159:   const id = Number(boton.dataset.id);
160: 
161:   if (boton.dataset.accion === 'sumar') {
162:     cambiarCantidad(id, 1);
163:   } else if (boton.dataset.accion === 'restar') {
164:     cambiarCantidad(id, -1);
165:   } else if (boton.dataset.accion === 'eliminar') {
166:     eliminarDelCarrito(id);
167:   }
168: 
169:   renderizarCarrito();
170: });
171: 
172: botonVaciar.addEventListener('click', () => {
173:   if (confirm('¿Seguro que querés vaciar el carrito?')) {
174:     vaciarCarrito();
175:     renderizarCarrito();
176:   }
177: });
178: 
179: botonFinalizar.addEventListener('click', finalizarCompra);
180: 
181: botonVolver.addEventListener('click', () => {
182:   dialogo.close();
183: });
184: 
185: dialogo.addEventListener('close', () => {
186:   vaciarCarrito();
187:   window.location.href = '../index.html';
188: });
189: 
190: const iniciarPaginaCarrito = async () => {
191:   mostrarMensajeLista('Cargando tu carrito…');
192: 
193:   try {
194:     productos = await obtenerProductos();
195:     renderizarCarrito();
196:   } catch (error) {
197:     console.error(error);
198:     mostrarMensajeLista(
199:       'No pudimos cargar tu carrito. Intentá de nuevo más tarde.',
200:     );
201:     resumen.hidden = true;
202:   }
203: };
204: 
205: iniciarPaginaCarrito();

**Tool: read**

**Input:**
```json
{
  "path": "C:\\Users\\usuario\\Desktop\\project-web-cliente\\app-web-cliente-jonatan-canchi\\app-web-cliente-jonatan-canchi\\assets\\js\\carrito.js"
}
```

Read file C:\Users\usuario\Desktop\project-web-cliente\app-web-cliente-jonatan-canchi\app-web-cliente-jonatan-canchi\assets\js\carrito.js, lines 1-65
1: const CLAVE_CARRITO = 'micomic-carrito';
2: 
3: const formatearPrecio = (precio) => `$${precio.toLocaleString('es-AR')}`;
4: 
5: const obtenerCarrito = () => leer(CLAVE_CARRITO, []);
6: 
7: const contarUnidades = (carrito) =>
8:   carrito.reduce((total, item) => total + item.cantidad, 0);
9: 
10: const actualizarContador = () => {
11:   const contador = document.querySelector('.carrito-contador');
12: 
13:   if (!contador) {
14:     return;
15:   }
16: 
17:   contador.textContent = contarUnidades(obtenerCarrito());
18: };
19: 
20: const agregarAlCarrito = (id) => {
21:   const carrito = obtenerCarrito();
22:   const producto = carrito.find((item) => item.id === id);
23: 
24:   if (producto) {
25:     producto.cantidad += 1;
26:   } else {
27:     carrito.push({ id, cantidad: 1 });
28:   }
29: 
30:   guardar(CLAVE_CARRITO, carrito);
31:   actualizarContador();
32: };
33: 
34: const cambiarCantidad = (id, diferencia) => {
35:   const carrito = obtenerCarrito();
36:   const producto = carrito.find((item) => item.id === id);
37: 
38:   if (!producto) {
39:     return;
40:   }
41: 
42:   producto.cantidad += diferencia;
43: 
44:   const actualizado =
45:     producto.cantidad > 0
46:       ? carrito
47:       : carrito.filter((item) => item.id !== id);
48: 
49:   guardar(CLAVE_CARRITO, actualizado);
50:   actualizarContador();
51: };
52: 
53: const eliminarDelCarrito = (id) => {
54:   const carrito = obtenerCarrito().filter((item) => item.id !== id);
55: 
56:   guardar(CLAVE_CARRITO, carrito);
57:   actualizarContador();
58: };
59: 
60: const vaciarCarrito = () => {
61:   guardar(CLAVE_CARRITO, []);
62:   actualizarContador();
63: };
64: 
65: actualizarContador();

**Tool: grep**

**Input:**
```json
{
  "pattern": "carrito-vacio|fila-info|resumen",
  "path": "C:\\Users\\usuario\\Desktop\\project-web-cliente\\app-web-cliente-jonatan-canchi\\app-web-cliente-jonatan-canchi\\assets\\css\\styles.css"
}
```

Found 11 matches
C:\Users\usuario\Desktop\project-web-cliente\app-web-cliente-jonatan-canchi\app-web-cliente-jonatan-canchi\assets\css\styles.css:
  Line 577: .fila-info {

  Line 581: .fila-info h3 {

  Line 586: .fila-info p {

  Line 628: .resumen {

  Line 637: .resumen[hidden] {

  Line 641: .resumen h2 {

  Line 645: .resumen-linea {

  Line 651: .resumen-total {

  Line 673: .carrito-vacio {

  Line 727: .dialogo-resumen {

  Line 1424:   .resumen {


---

## Assistant

**Tool: read**

**Input:**
```json
{
  "path": "C:\\Users\\usuario\\Desktop\\project-web-cliente\\app-web-cliente-jonatan-canchi\\app-web-cliente-jonatan-canchi\\assets\\css\\styles.css",
  "offset": 570,
  "limit": 120
}
```

Read file C:\Users\usuario\Desktop\project-web-cliente\app-web-cliente-jonatan-canchi\app-web-cliente-jonatan-canchi\assets\css\styles.css, lines 570-689
570:   grid-area: imagen;
571:   width: 72px;
572:   aspect-ratio: 2 / 3;
573:   object-fit: cover;
574:   box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
575: }
576: 
577: .fila-info {
578:   grid-area: info;
579: }
580: 
581: .fila-info h3 {
582:   font-size: 1.05rem;
583:   line-height: 1.25;
584: }
585: 
586: .fila-info p {
587:   font-size: 0.85rem;
588:   color: var(--color-texto-gris);
589: }
590: 
591: .fila-cantidad {
592:   grid-area: cantidad;
593:   justify-self: start;
594:   display: flex;
595:   align-items: center;
596:   border: 1px solid var(--color-borde);
597:   border-radius: 4px;
598: }
599: 
600: .fila-cantidad button {
601:   width: 2.2rem;
602:   height: 2.2rem;
603:   background-color: var(--color-card);
604:   color: var(--color-texto-oscuro);
605: }
606: 
607: .fila-cantidad span {
608:   min-width: 2.2rem;
609:   text-align: center;
610:   font-weight: 600;
611: }
612: 
613: .fila-subtotal {
614:   grid-area: subtotal;
615:   font-weight: 600;
616:   text-align: right;
617: }
618: 
619: .fila-eliminar {
620:   grid-area: eliminar;
621:   align-self: start;
622:   background-color: transparent;
623:   color: var(--color-acento);
624:   font-size: 0.8rem;
625:   text-decoration: underline;
626: }
627: 
628: .resumen {
629:   display: grid;
630:   gap: 0.75rem;
631:   padding: 1.25rem;
632:   background-color: var(--color-card);
633:   border: 1px solid var(--color-borde);
634:   border-radius: 6px;
635: }
636: 
637: .resumen[hidden] {
638:   display: none;
639: }
640: 
641: .resumen h2 {
642:   font-size: 1.3rem;
643: }
644: 
645: .resumen-linea {
646:   display: flex;
647:   justify-content: space-between;
648:   gap: var(--espacio-medio);
649: }
650: 
651: .resumen-total {
652:   border-top: 1px solid var(--color-borde);
653:   padding-top: 0.75rem;
654:   font-size: 1.15rem;
655:   font-weight: 600;
656: }
657: 
658: .boton-finalizar {
659:   width: 100%;
660:   padding: 0.8rem;
661:   font-family: var(--fuente-titulos);
662:   text-transform: uppercase;
663: }
664: 
665: .boton-vaciar {
666:   width: 100%;
667:   padding-block: 0.6rem;
668:   background-color: transparent;
669:   border: 1px solid var(--color-borde);
670:   color: var(--color-texto-gris);
671: }
672: 
673: .carrito-vacio {
674:   padding-block: var(--espacio-grande);
675:   text-align: center;
676:   color: var(--color-texto-gris);
677: }
678: 
679: #dialogo-compra {
680:   width: min(420px, 90vw);
681:   margin: auto;
682:   padding: 2.5rem 2rem 2rem;
683:   border: none;
684:   border-radius: 10px;
685:   background-color: var(--color-card);
686:   color: var(--color-texto-oscuro);
687:   text-align: center;
688:   box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
689: }
[Output truncated. Continue reading with offset: 690]

---

## Assistant

_Thinking:_

Now make the three changes.

1. CSS: after .carrito-vacio rule, blank line then new rule. The .carrito-vacio block ends at line 677, followed by blank line 678 then #dialogo-compra. Insert new rule.

2. CSS: .fila-info h3 -> h2.

3. JS changes.

**Tool: edit**

**Input:**
```json
{
  "path": "C:\\Users\\usuario\\Desktop\\project-web-cliente\\app-web-cliente-jonatan-canchi\\app-web-cliente-jonatan-canchi\\assets\\css\\styles.css",
  "oldString": ".fila-info h3 {",
  "newString": ".fila-info h2 {"
}
```

Edited assets/css/styles.css (1 replacement)

**Tool: edit**

**Input:**
```json
{
  "path": "C:\\Users\\usuario\\Desktop\\project-web-cliente\\app-web-cliente-jonatan-canchi\\app-web-cliente-jonatan-canchi\\assets\\css\\styles.css",
  "oldString": ".carrito-vacio {\n  padding-block: var(--espacio-grande);\n  text-align: center;\n  color: var(--color-texto-gris);\n}\n\n#dialogo-compra {",
  "newString": ".carrito-vacio {\n  padding-block: var(--espacio-grande);\n  text-align: center;\n  color: var(--color-texto-gris);\n}\n\n.resumen a,\n.carrito-vacio a {\n  color: var(--color-acento);\n  text-decoration: underline;\n}\n\n#dialogo-compra {"
}
```

Edited assets/css/styles.css (1 replacement)

**Tool: edit**

**Input:**
```json
{
  "path": "C:\\Users\\usuario\\Desktop\\project-web-cliente\\app-web-cliente-jonatan-canchi\\app-web-cliente-jonatan-canchi\\assets\\js\\carrito-pagina.js",
  "oldString": "  const titulo = document.createElement('h3');",
  "newString": "  const titulo = document.createElement('h2');"
}
```

Edited assets/js/carrito-pagina.js (1 replacement)

**Tool: edit**

**Input:**
```json
{
  "path": "C:\\Users\\usuario\\Desktop\\project-web-cliente\\app-web-cliente-jonatan-canchi\\app-web-cliente-jonatan-canchi\\assets\\js\\carrito.js",
  "oldString": "  contador.textContent = contarUnidades(obtenerCarrito());\n};",
  "newString": "  const unidades = contarUnidades(obtenerCarrito());\n\n  contador.textContent = unidades;\n\n  const enlace = contador.closest('.cabecera-carrito');\n\n  if (enlace) {\n    enlace.setAttribute(\n      'aria-label',\n      unidades === 1\n        ? `Ver carrito (${unidades} producto)`\n        : `Ver carrito (${unidades} productos)`,\n    );\n  }\n};"
}
```

Edited assets/js/carrito.js (1 replacement)

---

## Assistant

Let me verify the resulting code.

**Tool: read**

**Input:**
```json
{
  "path": "C:\\Users\\usuario\\Desktop\\project-web-cliente\\app-web-cliente-jonatan-canchi\\app-web-cliente-jonatan-canchi\\assets\\js\\carrito.js",
  "limit": 35
}
```

Read file C:\Users\usuario\Desktop\project-web-cliente\app-web-cliente-jonatan-canchi\app-web-cliente-jonatan-canchi\assets\js\carrito.js, lines 1-35
1: const CLAVE_CARRITO = 'micomic-carrito';
2: 
3: const formatearPrecio = (precio) => `$${precio.toLocaleString('es-AR')}`;
4: 
5: const obtenerCarrito = () => leer(CLAVE_CARRITO, []);
6: 
7: const contarUnidades = (carrito) =>
8:   carrito.reduce((total, item) => total + item.cantidad, 0);
9: 
10: const actualizarContador = () => {
11:   const contador = document.querySelector('.carrito-contador');
12: 
13:   if (!contador) {
14:     return;
15:   }
16: 
17:   const unidades = contarUnidades(obtenerCarrito());
18: 
19:   contador.textContent = unidades;
20: 
21:   const enlace = contador.closest('.cabecera-carrito');
22: 
23:   if (enlace) {
24:     enlace.setAttribute(
25:       'aria-label',
26:       unidades === 1
27:         ? `Ver carrito (${unidades} producto)`
28:         : `Ver carrito (${unidades} productos)`,
29:     );
30:   }
31: };
32: 
33: const agregarAlCarrito = (id) => {
34:   const carrito = obtenerCarrito();
35:   const producto = carrito.find((item) => item.id === id);
[Output truncated. Continue reading with offset: 36]

**Tool: read**

**Input:**
```json
{
  "path": "C:\\Users\\usuario\\Desktop\\project-web-cliente\\app-web-cliente-jonatan-canchi\\app-web-cliente-jonatan-canchi\\assets\\css\\styles.css",
  "offset": 576,
  "limit": 20
}
```

Read file C:\Users\usuario\Desktop\project-web-cliente\app-web-cliente-jonatan-canchi\app-web-cliente-jonatan-canchi\assets\css\styles.css, lines 576-595
576: 
577: .fila-info {
578:   grid-area: info;
579: }
580: 
581: .fila-info h2 {
582:   font-size: 1.05rem;
583:   line-height: 1.25;
584: }
585: 
586: .fila-info p {
587:   font-size: 0.85rem;
588:   color: var(--color-texto-gris);
589: }
590: 
591: .fila-cantidad {
592:   grid-area: cantidad;
593:   justify-self: start;
594:   display: flex;
595:   align-items: center;
[Output truncated. Continue reading with offset: 596]

**Tool: read**

**Input:**
```json
{
  "path": "C:\\Users\\usuario\\Desktop\\project-web-cliente\\app-web-cliente-jonatan-canchi\\app-web-cliente-jonatan-canchi\\assets\\css\\styles.css",
  "offset": 670,
  "limit": 20
}
```

Read file C:\Users\usuario\Desktop\project-web-cliente\app-web-cliente-jonatan-canchi\app-web-cliente-jonatan-canchi\assets\css\styles.css, lines 670-689
670:   color: var(--color-texto-gris);
671: }
672: 
673: .carrito-vacio {
674:   padding-block: var(--espacio-grande);
675:   text-align: center;
676:   color: var(--color-texto-gris);
677: }
678: 
679: .resumen a,
680: .carrito-vacio a {
681:   color: var(--color-acento);
682:   text-decoration: underline;
683: }
684: 
685: #dialogo-compra {
686:   width: min(420px, 90vw);
687:   margin: auto;
688:   padding: 2.5rem 2rem 2rem;
689:   border: none;
[Output truncated. Continue reading with offset: 690]

---

## Assistant

_Thinking:_

All good. Let me check git diff to confirm only intended changes.

**Tool: shell**

**Input:**
```json
{
  "command": "git --no-pager diff --stat; git --no-pager diff",
  "workdir": "C:\\Users\\usuario\\Desktop\\project-web-cliente\\app-web-cliente-jonatan-canchi\\app-web-cliente-jonatan-canchi"
}
```

 assets/css/styles.css       |  8 +++++++-
 assets/js/carrito-pagina.js |  2 +-
 assets/js/carrito.js        | 15 ++++++++++++++-
 3 files changed, 22 insertions(+), 3 deletions(-)
diff --git a/assets/css/styles.css b/assets/css/styles.css
index e48b588..a9203b0 100644
--- a/assets/css/styles.css
+++ b/assets/css/styles.css
@@ -578,7 +578,7 @@ main {
   grid-area: info;
 }
 
-.fila-info h3 {
+.fila-info h2 {
   font-size: 1.05rem;
   line-height: 1.25;
 }
@@ -676,6 +676,12 @@ main {
   color: var(--color-texto-gris);
 }
 
+.resumen a,
+.carrito-vacio a {
+  color: var(--color-acento);
+  text-decoration: underline;
+}
+
 #dialogo-compra {
   width: min(420px, 90vw);
   margin: auto;
diff --git a/assets/js/carrito-pagina.js b/assets/js/carrito-pagina.js
index 468a2a8..96c2553 100644
--- a/assets/js/carrito-pagina.js
+++ b/assets/js/carrito-pagina.js
@@ -45,7 +45,7 @@ const crearFila = (item) => {
   const info = document.createElement('div');
   info.className = 'fila-info';
 
-  const titulo = document.createElement('h3');
+  const titulo = document.createElement('h2');
   titulo.textContent = producto.titulo;
 
   const coleccion = document.createElement('p');
diff --git a/assets/js/carrito.js b/assets/js/carrito.js
index 23ab373..9b83b23 100644
--- a/assets/js/carrito.js
+++ b/assets/js/carrito.js
@@ -14,7 +14,20 @@ const actualizarContador = () => {
     return;
   }
 
-  contador.textContent = contarUnidades(obtenerCarrito());
+  const unidades = contarUnidades(obtenerCarrito());
+
+  contador.textContent = unidades;
+
+  const enlace = contador.closest('.cabecera-carrito');
+
+  if (enlace) {
+    enlace.setAttribute(
+      'aria-label',
+      unidades === 1
+        ? `Ver carrito (${unidades} producto)`
+        : `Ver carrito (${unidades} productos)`,
+    );
+  }
 };
 
 const agregarAlCarrito = (id) => {


---

## Assistant

Listo. Solo cambié los tres archivos permitidos:

**1. Contraste de links** — `assets/css/styles.css`
Nueva regla justo después de `.carrito-vacio` (con línea en blanco antes y después):
```css
.resumen a,
.carrito-vacio a {
  color: var(--color-acento);
  text-decoration: underline;
}
```
Cubre "Seguir comprando" y "Ver el catálogo", y el subrayado hace que el link dentro del párrafo no dependa solo del color.

**2. Orden de títulos**
- `assets/js/carrito-pagina.js`: en `crearFila`, el título del producto ahora es `h2`.
- `assets/css/styles.css`: selector `.fila-info h3` → `.fila-info h2`, con las mismas propiedades.

**3. Nombre accesible del ícono del carrito** — `assets/js/carrito.js`
`actualizarContador` guarda `const unidades = contarUnidades(obtenerCarrito())`, lo usa para el `textContent` del contador y actualiza el `aria-label` de `contador.closest('.cabecera-carrito')` a `Ver carrito (N producto)` / `Ver carrito (N productos)` según corresponda. El resto del archivo quedó intacto.

No toqué ningún HTML. El `aria-label` sí se ajusta por JS en tiempo de ejecución, así que el texto visible de la burbuja queda incluido en el nombre accesible.
