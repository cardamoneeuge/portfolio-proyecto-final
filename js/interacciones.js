
/*
 * Interacciones del portfolio.
 * Incluye el menú móvil, la galería de B600,
 * el lightbox y el botón para volver arriba.
 * La IIFE evita crear variables globales.
 */

(() => {
    "use strict";

    // MENU DE NAVEGACIÓN MOVIL

    // Seleccionamos el botón y el menú para controlar su apertura.
    const botonMenu = document.querySelector(".menu-toggle");
    const menu = document.querySelector(".menu");

    // Comprobamos que los elementos existan antes de añadir eventos.
    if (botonMenu && menu) {

        // Permite abrir y cerrar el menú y actualizar su estado accesible.
        botonMenu.addEventListener("click", () => {
            const abierto = menu.classList.toggle("is-open");
            botonMenu.setAttribute("aria-expanded", String(abierto));
        });
    }


    // GALERÍA DE IMAGENES DEL PROYECTO B600

    const imagenGaleria = document.querySelector("#imagen-galeria");

    // La galería solo se ejecuta en las páginas donde existe.
    if (imagenGaleria) {

        // Imágenes que forman parte de la galería.
        const imagenes = [
            "assets/img/b600-overview.webp",
            "assets/img/b600-overview2.webp"
        ];

        // Guarda la posición de la imagen que se está mostrando.
        let imagenActual = 0;

        // Elementos utilizados para navegar por la galería.
        const botonAnterior = document.querySelector("#galeria-anterior");
        const botonSiguiente = document.querySelector("#galeria-siguiente");
        const contadorGaleria = document.querySelector("#galeria-contador");

        // Actualiza la imagen visible y el contador de la galería.
        const mostrarImagen = () => {
            imagenGaleria.src = imagenes[imagenActual];
            contadorGaleria.textContent = `${imagenActual + 1} / ${imagenes.length}`;
        };

        // Muestra la imagen anterior y vuelve al final si es necesario.
        botonAnterior.addEventListener("click", () => {
            imagenActual = (imagenActual - 1 + imagenes.length) % imagenes.length;
            mostrarImagen();
        });

        // Muestra la siguiente imagen y vuelve al principio al terminar.
        botonSiguiente.addEventListener("click", () => {
            imagenActual = (imagenActual + 1) % imagenes.length;
            mostrarImagen();
        });


        // LIGHTBOX DE LA GALERÍA

        // Elementos necesarios para mostrar la imagen ampliada.
        const lightbox = document.querySelector("#lightbox");
        const imagenLightbox = document.querySelector("#lightbox-imagen");

        // Abre el lightbox con la imagen seleccionada.
        // El foco pasa al botón de cierre para facilitar la navegación.
        imagenGaleria.addEventListener("click", () => {
            imagenLightbox.src = imagenGaleria.src;
            imagenLightbox.alt = imagenGaleria.alt;
            lightbox.hidden = false;
            botonCerrar.focus();
        });

        // Permite abrir el lightbox usando Enter o la barra espaciadora.
        imagenGaleria.addEventListener("keydown", (evento) => {
            if (evento.key === "Enter" || evento.key === " ") {
                evento.preventDefault();
                imagenGaleria.click();
            }
        });

        // Botón para cerrar la imagen ampliada.
        const botonCerrar = document.querySelector(".lightbox-cerrar");

        // Cierra el lightbox y devuelve el foco a la galería.
        botonCerrar.addEventListener("click", () => {
            lightbox.hidden = true;
            imagenGaleria.focus();
        });

        // Permite cerrar el lightbox al hacer clic fuera de la imagen.
        lightbox.addEventListener("click", (evento) => {
            if (evento.target === lightbox) {
                lightbox.hidden = true;
                imagenGaleria.focus();
            }
        });

        // Controla el teclado mientras el lightbox está abierto.
        // Escape permite cerrarlo y Tab mantiene el foco en el botón de cierre.
        document.addEventListener("keydown", (evento) => {
            if (lightbox.hidden) return;

            if (evento.key === "Escape") {
                lightbox.hidden = true;
                imagenGaleria.focus();
            }

            if (evento.key === "Tab") {
                evento.preventDefault();
                botonCerrar.focus();
            }
        });
    }


    // BOTÓN VOLVER ARRIBA

    const botonVolverArriba = document.querySelector(".volver-arriba");

    // Solo se ejecuta cuando el botón existe en la página.
    if (botonVolverArriba) {

        // Muestra el botón cuando el usuario ha bajado más de 300 píxeles.
        window.addEventListener("scroll", () => {
            botonVolverArriba.style.display = window.scrollY > 300 ? "flex" : "none";
        });

        // Devuelve al usuario al inicio con desplazamiento suave.
        botonVolverArriba.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }
})();



