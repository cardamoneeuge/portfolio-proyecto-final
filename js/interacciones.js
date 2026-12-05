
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


    // Galeria de imágenes B600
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

        // Abrir el lightbox con la imagen actual
        const lightbox = document.querySelector("#lightbox");
        const imagenLightbox = document.querySelector("#lightbox-imagen");

        imagenGaleria.addEventListener("click", () => {
            imagenLightbox.src = imagenGaleria.src;
            imagenLightbox.alt = imagenGaleria.alt;
            lightbox.hidden = false;
            botonCerrar.focus();

        });

        // Abrir el Lightbox con el teclado
        imagenGaleria.addEventListener("keydown", (evento) => {
            if (evento.key === "Enter" || evento.key === " ") {
                evento.preventDefault();
                imagenGaleria.click();
            }
        });

        // Cerrar  lightbox
        const botonCerrar = document.querySelector(".lightbox-cerrar");

        botonCerrar.addEventListener("click", () => {
            lightbox.hidden = true;
            imagenGaleria.focus();

        });

        // Cerrar al hacer click fuera de  imagen
        lightbox.addEventListener("click", (evento) => {
            if (evento.target === lightbox) {
                lightbox.hidden = true;
                imagenGaleria.focus();
            }
        });


        // Control del teclado en el lightbox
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

    // Botón de ir arriba
    const botonVolverArriba = document.querySelector(".volver-arriba");

    if (botonVolverArriba) {
        window.addEventListener("scroll", () => {
            botonVolverArriba.style.display = window.scrollY > 300 ? "flex" : "none";
        });

        botonVolverArriba.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }
})();


