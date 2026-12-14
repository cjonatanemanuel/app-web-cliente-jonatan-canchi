# MICOMIC · Tienda de historietas

E-commerce de historietas hecho con HTML, CSS y JavaScript vanilla, con Supabase como base de datos, para la materia Aplicaciones Web Cliente (ISTEA, 2026).

[Ver el sitio](https://cjonatanemanuel.github.io/app-web-cliente-jonatan-canchi/) · [Ver el repositorio](https://github.com/cjonatanemanuel/app-web-cliente-jonatan-canchi)

![Inicio de MICOMIC en escritorio](docs/capturas/inicio-escritorio.jpg)

## Funcionalidades

- Inicio con novedades de la semana y catálogo completo cargados desde Supabase.
- Buscador que ignora mayúsculas, tildes y espacios, y filtros por colección, rango de precio y favoritos.
- Página de detalle de cada historieta (`pages/producto.html?id=N`) con portada, colección, precio y sinopsis.
- Carrito con cantidades, total y finalizar compra; se guarda en localStorage.
- Favoritos con el corazón de cada historieta; se guardan en localStorage.
- Formulario de contacto con validación.
- Panel de administración con login para agregar, editar y eliminar productos.
- Diseño responsive (mobile-first) con menú hamburguesa y filtros desplegables en celular.

<table>
  <tr>
    <td><img src="docs/capturas/detalle.jpg" alt="Página de detalle de una historieta"></td>
    <td><img src="docs/capturas/carrito.jpg" alt="Carrito con productos"></td>
  </tr>
</table>

<img src="docs/capturas/inicio-celular.jpg" alt="Inicio de MICOMIC en celular" width="280">

## Cómo usar el sitio

1. Navegá el catálogo o usá el buscador.
2. Abrí una historieta para ver su detalle.
3. Agregala al carrito o marcala como favorita.
4. Revisá el carrito y finalizá la compra (es una simulación: no hay pagos reales).

## Panel de administración

Se entra desde "Administrar" en el footer (`pages/admin.html`). El acceso es solo para el administrador con una cuenta de Supabase Auth; las credenciales no se publican.

Con la sesión iniciada se puede agregar, editar y eliminar productos (eliminar pide confirmación).

![Panel de administración con la tabla de productos](docs/capturas/admin.jpg)

## Tecnologías y conceptos

- HTML semántico y accesible (`label`, `aria-expanded`, `aria-pressed`, `aria-live`, `alt`).
- CSS mobile-first con variables, Grid, Flexbox, media queries de 768px y 1024px, transiciones y `prefers-reduced-motion`.
- JavaScript vanilla: `fetch` con `async/await` y `try/catch`, creación de elementos con `createElement` y `textContent`, delegación de eventos, métodos de arrays (`filter`, `map`, `find`, `reduce`) y localStorage.
- Supabase: API REST (GET, POST, PATCH, DELETE) y Auth para el login.
- Publicado con GitHub Pages.

## Seguridad

- En el código está solo la clave publishable de Supabase, que es pública por diseño. La clave secreta nunca se usa en el proyecto.
- La tabla `productos` está protegida con RLS (Row Level Security): cualquiera puede leer, pero agregar, editar y eliminar requiere sesión iniciada. El SQL está en `docs/supabase.sql`.
- El token de sesión del administrador se guarda solo en memoria (una variable en `assets/js/auth.js`) y no en localStorage ni sessionStorage: al recargar la página hay que volver a iniciar sesión.
- Los datos se muestran con `textContent`, nunca con `innerHTML`, para evitar inyección de HTML.

## Estructura del proyecto

```text
index.html                 Inicio: novedades, buscador, filtros y catálogo
pages/
  producto.html            Detalle de una historieta
  carrito.html             Carrito y finalizar compra
  contacto.html            Formulario de contacto
  admin.html               Login y panel de administración
assets/
  css/styles.css           Estilos (mobile-first)
  js/config.js             URL y clave publishable de Supabase
  js/api.js                Llamadas fetch a la API de Supabase
  js/auth.js               Login y logout del administrador
  js/storage.js            Lectura y escritura en localStorage
  js/carrito.js            Lógica del carrito y burbuja del header
  js/favoritos.js          Lógica de favoritos
  js/menu.js               Menú hamburguesa y desplegables
  js/main.js               Catálogo, buscador y filtros del inicio
  js/producto.js           Página de detalle
  js/carrito-pagina.js     Página del carrito
  js/contacto.js           Formulario de contacto
  js/admin.js              Panel de administración
  img/                     Logo, favicon, banner y portadas
docs/
  capturas/                Capturas de este README
  logs/                    Historial de cada sesión con OpenCode
  errores-ia.md            Bitácora de errores de la IA
  supabase.sql             Tabla y políticas RLS
Predictions.md             Predicciones de cada PR
```

## Resultados de Lighthouse

En las pruebas con Lighthouse (modo celular), Accesibilidad dio 100 en todas las páginas; Buenas prácticas y SEO dieron 100 en las páginas medidas.

## Metodología

Cada funcionalidad se hizo en su propia rama y Pull Request, con este flujo:

- Primero un commit con la predicción de lo que se espera (en `Predictions.md`).
- Después el código generado con OpenCode a partir de un prompt.
- Revisión archivo por archivo con `git diff`.
- Pruebas en el navegador con DevTools.
- Commit `feat:` con el código de la IA tal cual.
- Correcciones manuales en commits `fix:` aparte.
- Registro de los errores de la IA en la bitácora y el log de la sesión en `docs/logs`.

Cada PR se integró con merge commit.

Documentación del proceso: [Predicciones](Predictions.md) · [Bitácora de errores de la IA](docs/errores-ia.md) · [Logs de OpenCode](docs/logs/).

## Mejoras pendientes

- La burbuja del carrito sigue contando unidades de productos que se eliminaron desde el admin (la página del carrito ya los ignora).
- En la página del carrito, las filas aparecen después de la respuesta de Supabase y desplazan el resumen (layout shift).
- Si falla la carga del catálogo y se escribe en el buscador, el mensaje de error se reemplaza por "No encontramos historietas con esos criterios".

## Aviso

Las portadas y los títulos de las historietas pertenecen a sus respectivos titulares y se usan solo con fines educativos.

## Autor

Jonatan Canchi · GitHub: https://github.com/cjonatanemanuel
