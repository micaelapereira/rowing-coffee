// ============================================================
// Barra superior de Inicio: transparente sobre el hero y con
// fondo desenfocado cuando la página se desliza hacia abajo.
// ============================================================
const header = document.querySelector(".site-header--overlay");

if (header) {
    const actualizar = () => header.classList.toggle("is-scrolled", window.scrollY > 20);

    window.addEventListener("scroll", actualizar, { passive: true });
    actualizar();
}
