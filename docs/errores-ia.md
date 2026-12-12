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