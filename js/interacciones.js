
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
    const botonMenu = document.querySelector(".Header-menuToggle");
    const menu = document.querySelector(".Header-menu");

    // Comprobamos que los elementos existan antes de añadir eventos.
    if (botonMenu && menu) {

        // Abre y cierra el menú móvil.
        const handleMenuClick = () => {
            const abierto = menu.classList.toggle("is-open");
            botonMenu.setAttribute("aria-expanded", String(abierto));
        };

        botonMenu.addEventListener("click", handleMenuClick);
    }


    // GALERÍA DE IMAGENES DEL PROYECTO B600

    // Selecciona el contenedor de la galería.
    const contenedorGaleria = document.querySelector(".CasoEstudio-imagenResultado");

    // Busca la imagen únicamente dentro de ese contenedor.
    const imagenGaleria = contenedorGaleria?.querySelector("#imagen-galeria");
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
        const botonAnterior = contenedorGaleria.querySelector("#galeria-anterior");
        const botonSiguiente = contenedorGaleria.querySelector("#galeria-siguiente");
        const contadorGaleria = contenedorGaleria.querySelector("#galeria-contador");

        // Actualiza la imagen visible y el contador de la galería.
        const mostrarImagen = () => {
            imagenGaleria.src = imagenes[imagenActual];
            contadorGaleria.textContent = `${imagenActual + 1} / ${imagenes.length}`;
        };

        // Muestra la imagen anterior y vuelve al final si es necesario.
        const handleAnteriorClick = () => {
            imagenActual = (imagenActual - 1 + imagenes.length) % imagenes.length;
            mostrarImagen();
        };

        // Muestra la siguiente imagen y vuelve al principio al terminar.
        const handleSiguienteClick = () => {
            imagenActual = (imagenActual + 1) % imagenes.length;
            mostrarImagen();
        };

        // Asigna los eventos a los botones de la galería.
        botonAnterior.addEventListener("click", handleAnteriorClick);
        botonSiguiente.addEventListener("click", handleSiguienteClick);


        // LIGHTBOX DE LA GALERÍA

        // Busca el lightbox dentro de la galería.
        const lightbox = contenedorGaleria.querySelector("#lightbox");

        // Busca la imagen ampliada dentro del lightbox.
        const imagenLightbox = lightbox.querySelector("#lightbox-imagen");

        // Abre el lightbox con la imagen seleccionada.
        // El foco pasa al botón de cierre para facilitar la navegación.
        const handleAbrirLightbox = () => {
            imagenLightbox.src = imagenGaleria.src;
            imagenLightbox.alt = imagenGaleria.alt;
            lightbox.hidden = false;
            botonCerrar.focus();
        };

        // Asigna el evento a la imagen de la galería.
        imagenGaleria.addEventListener("click", handleAbrirLightbox);

        // Permite abrir el lightbox usando Enter o la barra espaciadora.
        const handleGaleriaKeydown = (evento) => {
            if (evento.key === "Enter" || evento.key === " ") {
                evento.preventDefault();
                imagenGaleria.click();
            }
        };

        // Asigna el evento de teclado a la imagen.
        imagenGaleria.addEventListener("keydown", handleGaleriaKeydown);

        // Busca el botón de cierre dentro del lightbox.
        const botonCerrar = lightbox.querySelector(".Lightbox-cerrar");

        // Cierra el lightbox y devuelve el foco a la galería.
        const handleCerrarLightbox = () => {
            lightbox.hidden = true;
            imagenGaleria.focus();
        };

        // Asigna el evento al botón de cierre.
        botonCerrar.addEventListener("click", handleCerrarLightbox);

        /// Cierra el lightbox al hacer clic en el fondo oscuro.
        const handleLightboxClick = (evento) => {
            if (evento.target === lightbox) {
                handleCerrarLightbox();
            }
        };

        // Asigna el evento al fondo del lightbox.
        lightbox.addEventListener("click", handleLightboxClick);

        // Controla el teclado mientras el lightbox está abierto.
        // Escape permite cerrarlo y Tab mantiene el foco en el botón de cierre.
        const handleLightboxKeydown = (evento) => {
            if (lightbox.hidden) return;

            if (evento.key === "Escape") {
                handleCerrarLightbox();
            }

            if (evento.key === "Tab") {
                evento.preventDefault();
                botonCerrar.focus();
            }
        };

        // Asigna el evento de teclado.
        document.addEventListener("keydown", handleLightboxKeydown);
    }


    // BOTÓN VOLVER ARRIBA

    const botonVolverArriba = document.querySelector(".VolverArriba");

    // Solo se ejecuta cuando el botón existe en la página.
    if (botonVolverArriba) {

        // Muestra u oculta el botón según la posición del scroll.
        const handleScroll = () => {
            botonVolverArriba.classList.toggle("isVisible", window.scrollY > 300);
        };

        // Ejecuta la comprobación al cargar la página y al desplazarse.
        handleScroll();
        window.addEventListener("scroll", handleScroll);

        // Devuelve al usuario al inicio con desplazamiento suave.
        const handleVolverArribaClick = () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        };

        // Asigna el evento al botón Volver arriba.
        botonVolverArriba.addEventListener("click", handleVolverArribaClick);
    }
})();



