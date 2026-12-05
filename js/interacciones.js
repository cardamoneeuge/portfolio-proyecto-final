
(() => {
    "use strict";

    // Menu de navegación móvil
    const botonMenu = document.querySelector(".menu-toggle");
    const menu = document.querySelector(".menu");

    if (botonMenu && menu) {
        botonMenu.addEventListener("click", () => {
            const abierto = menu.classList.toggle("is-open");
            botonMenu.setAttribute("aria-expanded", String(abierto));
        });
    }
})();

// Galería de imágenes B600
const imagenGaleria = document.querySelector("#imagen-galeria");

if (imagenGaleria) {

    const imagenes = [
        "assets/img/b600-overview.png",
        "assets/img/b600-overview2.png"
    ];

    let imagenActual = 0;

    // Botones y contador
    const botonAnterior = document.querySelector("#galeria-anterior");
    const botonSiguiente = document.querySelector("#galeria-siguiente");
    const contadorGaleria = document.querySelector("#galeria-contador");

    // Actualizar imagen y contador
    const mostrarImagen = () => {
        imagenGaleria.src = imagenes[imagenActual];
        contadorGaleria.textContent = `${imagenActual + 1} / ${imagenes.length}`;
    };

    // Imagen anterior
    botonAnterior.addEventListener("click", () => {
        imagenActual = (imagenActual - 1 + imagenes.length) % imagenes.length;
        mostrarImagen();
    });

    // Imagen siguiente
    botonSiguiente.addEventListener("click", () => {
        imagenActual = (imagenActual + 1) % imagenes.length;
        mostrarImagen();
    });
}