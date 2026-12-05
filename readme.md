
# PEC 4 y PEC 5 — Portfolio personal

## Descripción

En la PEC 4 maqueté mi portfolio a partir del diseño realizado en Figma.

Trabajé la estructura HTML, la distribución de las secciones con CSS y la adaptación de las páginas a diferentes tamaños de pantalla.

En la PEC 5 añadí interacciones con Javascript para mejorar la navegación y la experiencia del usuario, manteniendo el diseño original.

## Herramientas utilizadas

- HTML
- CSS
- JavaScript
- Figma


## Páginas realizadas

**Inicio:** incluye la portada, el perfil, los proyectos, las habilidades y el contacto.

**Sobre mí:** incluye mi presentación, formación y conocimientos.

**B600 Banca Digital:** página de detalle con el objetivo, el proceso y el resultado del proyecto.

**Análisis de Datos · SQL:** página de detalle con contenido pendiente de desarrollar.

**Visualización de Datos · Power BI:** página de detalle con contenido pendiente de desarrollar.

## Estructura de carpetas

- `index.html`: página de inicio.
- `sobre-mi.html`: página de presentación y formación.
- `detalle-b600.html`: detalle del proyecto B600.
- `detalle-sql.html`: detalle del proyecto SQL.
- `detalle-powerbi.html`: detalle del proyecto de visualización de datos con Power BI.
- `css/main.css`: estilos generales y responsive.
- `js/interacciones.js`: interacciones realizadas con JavaScript.
- `assets/img`: imágenes de los proyectos y del portfolio.
- `assets/icons`: carpeta de iconos.
- `assets/favicon.png`: icono de la pestaña del navegador.

## Maquetación

Utilicé contenedores, Flexbox y Grid para organizar las secciones y distribuir los elementos.

También apliqué los colores, la tipografía y los estilos definidos en Figma, adaptando la maquetación a diferentes tamaños de pantalla.

## Componentes

Trabajé con una cabecera, un menú de navegación, tarjetas para los proyectos, una galería de imágenes y un pie de página.

## Interacciones JavaScript — PEC 5

### 1. Menú hamburguesa

Implementé un menú responsive que permite abrir y cerrar la navegación en pantallas pequeñas.

Utilicé Javascript para detectar el clic y modificar la clase del menú.

**Páginas:** todas las páginas del portfolio.

### 2. Galería de imágenes y Lightbox

En el proyecto B600 añadí una galería que permite cambiar entre dos imágenes mediante flechas.

También implementé un Lightbox para ampliar la imagen seleccionada.

Se puede cerrar mediante el botón de cierre, la tecla escape o haciendo click fuera de la imagen. También permite abrir la imagen utilizando el teclado.

**Página:** `detalle-b600.html`.

### 3. Botón «Volver arriba»

Añadí un botón que aparece cuando el usuario se desplaza hacia abajo en la página.

Al pulsarlo, la página vuelve suavemente al inicio.

**Página:** `index.html`.

## Organización de JavaScript

Las interacciones están desarrolladas en un archivo Javascript externo.

Utilicé `addEventListener` para gestionar los eventos, selección de elementos del DOM y funciones arrow.

Organicé el código dentro de una IIFE para mantener las variables encapsuladas.

## Estado del proyecto

La estructura principal del portfolio está maquetada en HTML y CSS.

En la PEC 5 incorporé las tres interacciones Javascript y completé la funcionalidad de la galería de B600.

Los proyectos de SQL y Power BI todavía tienen contenido provisional.

## Navegación

```mermaid
flowchart TD
    A[Inicio] --> B[Sobre mí]
    B --> A
    A --> C[Proyectos]
    A --> D[Contacto]
```

Proyectos y Contacto son secciones dentro de Inicio.

## Próximos pasos

Completar el contenido de los proyectos SQL y Power BI.

Continuar revisando los detalles visuales y responsive para mantener la fidelidad al diseño realizado en Figma.

## Enlace Figma

Diseño PEC 3:

https://www.figma.com/design/EDeeBSlTwagK5VLdYWXPRx/PEC3_Revision?node-id=0-1&t=m9e8xVF44PUKxAdK-1




