/* ==========================================
   PARA GABRIANA
   Apertura del regalo y transición a galería
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const giftBox = document.getElementById("giftBox");
    const giftInstruction = document.getElementById("giftInstruction");

    const giftScreen = document.getElementById("giftScreen");
    const galleryScreen = document.getElementById("galleryScreen");

    if (
        !giftBox ||
        !giftInstruction ||
        !giftScreen ||
        !galleryScreen
    ) {
        console.error("No se encontraron todos los elementos del regalo y la galería.");
        return;
    }

    let giftOpened = false;

    function openGift() {

        if (giftOpened) return;

        giftOpened = true;

        giftBox.classList.add("is-opening");

        giftBox.setAttribute("aria-label", "Regalo abierto");
        giftBox.setAttribute("aria-disabled", "true");

        giftInstruction.textContent =
            "¡Una sorpresa especial está esperando por ti! ♥";

        // Esperar a que la tapa se levante antes de mostrar las fotografías.
        window.setTimeout(() => {

            giftScreen.classList.add("scene-exit");

            window.setTimeout(() => {

                giftScreen.hidden = true;
                giftScreen.classList.remove("scene-exit");

                galleryScreen.hidden = false;
                galleryScreen.classList.add("scene-enter");

                if (typeof window.revealGabrianaGallery === "function") {
                    window.revealGabrianaGallery();
                }

                window.setTimeout(() => {
                    galleryScreen.classList.remove("scene-enter");
                }, 900);

            }, 500);

        }, 1200);

    }

    giftBox.addEventListener("click", openGift);

    giftBox.addEventListener("keydown", (event) => {

        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openGift();
        }

    });

});